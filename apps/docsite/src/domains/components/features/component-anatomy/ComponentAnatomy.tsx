'use client';

import { Text } from '@alma-oss/spirit-web-react';
import classNames from 'classnames';
import React, { type SyntheticEvent, useRef, useState } from 'react';
import { type AnatomyEntry } from './anatomyDefinition';
import { COMPACT_STAGE_WIDTH, DEFAULT_LAYOUT_CONFIG } from './anatomyLayout';
import { findPartIdAt } from './resolveAnatomyTargets';
import { useAnatomyLayout } from './useAnatomyLayout';
import './ComponentAnatomy.scss';

export interface ComponentAnatomyProps {
  /** The parts to annotate and the real Spirit component they describe. The component is wrapped, never modified. */
  anatomy: AnatomyEntry;
}

const MARKER_RADIUS = DEFAULT_LAYOUT_CONFIG.markerSize / 2;

const ComponentAnatomy = ({ anatomy }: ComponentAnatomyProps) => {
  const { definition, example, label } = anatomy;
  const stageRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const { placements, targets, statuses, stageSize } = useAnatomyLayout(definition, stageRef, previewRef);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Hover wins over focus, because a clicked legend button keeps focus while the pointer moves on to the preview.
  // A selected part stays highlighted until unselected.
  const activeId = hoveredId ?? focusedId ?? selectedId;
  const activeTarget = activeId ? targets[activeId] : undefined;
  const isCompact = stageSize.width > 0 && stageSize.width < COMPACT_STAGE_WIDTH;
  // The active part is drawn last, so it stays on top of the others.
  const drawOrder = [
    ...placements.filter(({ id }) => id !== activeId),
    ...placements.filter(({ id }) => id === activeId),
  ];

  const getPartIdFromEvent = ({ target }: SyntheticEvent) =>
    previewRef.current && target instanceof Element ? findPartIdAt(previewRef.current, definition, target) : null;

  return (
    <section aria-label={label} className={classNames('ComponentAnatomy', { 'ComponentAnatomy--compact': isCompact })}>
      <Text elementType="p" size="small" textColor="secondary">
        Hover or focus a part in the preview or in the list to highlight it.
      </Text>

      <div className="ComponentAnatomy__stage" ref={stageRef}>
        <div
          className="ComponentAnatomy__preview"
          onBlur={() => setFocusedId(null)}
          onFocus={(event) => setFocusedId(getPartIdFromEvent(event))}
          onMouseLeave={() => setHoveredId(null)}
          onMouseOver={(event) => setHoveredId(getPartIdFromEvent(event))}
          ref={previewRef}
        >
          {example}
        </div>

        {stageSize.width > 0 && (
          <svg
            aria-hidden="true"
            className="ComponentAnatomy__leaders"
            focusable="false"
            viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
          >
            {activeTarget && (
              <rect
                className="ComponentAnatomy__highlight"
                height={activeTarget.height}
                rx={4}
                width={activeTarget.width}
                x={activeTarget.x}
                y={activeTarget.y}
              />
            )}
            {drawOrder.map(({ id, centre, targetAnchor }) => {
              const isActive = id === activeId;

              return (
                <g
                  className={classNames('ComponentAnatomy__leader', { 'ComponentAnatomy__leader--active': isActive })}
                  key={id}
                >
                  <line
                    className="ComponentAnatomy__line"
                    x1={centre.x}
                    x2={targetAnchor.x}
                    y1={centre.y}
                    y2={targetAnchor.y}
                  />
                  <circle
                    className="ComponentAnatomy__dot"
                    cx={targetAnchor.x}
                    cy={targetAnchor.y}
                    r={isActive ? 4 : 3}
                  />
                </g>
              );
            })}
            {drawOrder.map(({ id, centre, number, status }) => (
              <g
                className={classNames('ComponentAnatomy__marker', {
                  'ComponentAnatomy__marker--active': id === activeId,
                })}
                key={id}
              >
                {status === 'crowded' && (
                  <circle
                    className="ComponentAnatomy__markerWarning"
                    cx={centre.x}
                    cy={centre.y}
                    r={MARKER_RADIUS + 4}
                  />
                )}
                <circle className="ComponentAnatomy__markerShape" cx={centre.x} cy={centre.y} r={MARKER_RADIUS + 1} />
                <text
                  className={classNames('ComponentAnatomy__markerNumber', 'typography-body-small-semibold')}
                  x={centre.x}
                  y={centre.y}
                >
                  {number}
                </text>
              </g>
            ))}
          </svg>
        )}
      </div>

      <ol className="ComponentAnatomy__legend">
        {definition.parts.map((part, index) => {
          const isActive = part.id === activeId;
          const isSelected = part.id === selectedId;
          // Without a status the part is not measured yet, so the note must not flash before the first layout.
          const isUnmarked = statuses[part.id] !== undefined && targets[part.id] === undefined;

          return (
            <li
              className={classNames('ComponentAnatomy__legendItem', {
                'ComponentAnatomy__legendItem--nested': part.parentId !== undefined,
              })}
              key={part.id}
            >
              <button
                aria-pressed={isSelected}
                className={classNames('ComponentAnatomy__legendButton', {
                  'ComponentAnatomy__legendButton--active': isActive,
                })}
                onBlur={() => setFocusedId(null)}
                onClick={() => setSelectedId((current) => (current === part.id ? null : part.id))}
                onFocus={() => setFocusedId(part.id)}
                onMouseEnter={() => setHoveredId(part.id)}
                onMouseLeave={() => setHoveredId(null)}
                type="button"
              >
                <span
                  aria-hidden="true"
                  className={classNames('ComponentAnatomy__number', 'typography-body-small-semibold')}
                >
                  {index + 1}
                </span>
                <span className="ComponentAnatomy__text">
                  <span className="typography-body-medium-semibold">{part.label}</span>
                  {part.description && (
                    <span className="typography-body-small-regular text-secondary">{part.description}</span>
                  )}
                  {isUnmarked && (
                    <span className="typography-body-small-regular text-secondary text-italic">
                      Not shown in this example.
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default ComponentAnatomy;
