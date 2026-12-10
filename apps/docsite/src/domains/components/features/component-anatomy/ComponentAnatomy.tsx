'use client';

import { Text } from '@alma-oss/spirit-web-react';
import classNames from 'classnames';
import { type ReactNode, useRef, useState } from 'react';
import { type AnatomyDefinition } from './anatomyDefinition';
import { COMPACT_STAGE_WIDTH } from './anatomyLayout';
import { useAnatomyLayout } from './useAnatomyLayout';
import './ComponentAnatomy.scss';

export interface ComponentAnatomyProps {
  definition: AnatomyDefinition;
  /** The real Spirit component preview. It is wrapped, never modified. */
  children: ReactNode;
  /** Accessible name for the anatomy section. */
  label: string;
}

const ComponentAnatomy = ({ definition, children, label }: ComponentAnatomyProps) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const { placements, targets, statuses, stageSize } = useAnatomyLayout(definition, stageRef, previewRef);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Keyboard focus and pointer hover share one highlight. A selected part stays highlighted until unselected.
  const activeId = focusedId ?? hoveredId ?? selectedId;
  const activeTarget = activeId ? targets[activeId] : undefined;
  const isCompact = stageSize.width > 0 && stageSize.width < COMPACT_STAGE_WIDTH;
  // The active leader line is drawn last, so it stays on top of the others.
  const drawOrder = [
    ...placements.filter(({ id }) => id !== activeId),
    ...placements.filter(({ id }) => id === activeId),
  ];

  return (
    <section aria-label={label} className={classNames('ComponentAnatomy', { 'ComponentAnatomy--compact': isCompact })}>
      <Text elementType="p" size="small" textColor="secondary">
        Hover or focus a part to highlight it. Numbers match the list below.
      </Text>

      <div className="ComponentAnatomy__stage" ref={stageRef}>
        <div className="ComponentAnatomy__preview" ref={previewRef}>
          {children}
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
          </svg>
        )}

        <div aria-hidden="true" className="ComponentAnatomy__markers">
          {placements.map((placement) => (
            <span
              className={classNames('ComponentAnatomy__marker', 'typography-body-small-semibold', {
                'ComponentAnatomy__marker--active': placement.id === activeId,
                'ComponentAnatomy__marker--crowded': placement.status === 'crowded',
              })}
              key={placement.id}
              style={{ left: placement.centre.x, top: placement.centre.y }}
            >
              {placement.number}
            </span>
          ))}
        </div>
      </div>

      <ol className="ComponentAnatomy__legend">
        {definition.parts.map((part, index) => {
          const isActive = part.id === activeId;
          const isSelected = part.id === selectedId;
          const isMissing = statuses[part.id] === 'missing' && !part.optional;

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
                  {isMissing && (
                    <span className="typography-body-small-regular text-secondary text-italic">
                      Not rendered in this example.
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
