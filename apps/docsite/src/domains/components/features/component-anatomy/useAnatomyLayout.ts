'use client';

import { type RefObject, useEffect, useState } from 'react';
import { type AnatomyDefinition, type AnatomyPart } from './anatomyDefinition';
import {
  type LayoutInputPart,
  type MarkerPlacement,
  type Rect,
  getLayoutConfig,
  isRenderableRect,
  layoutAnnotations,
} from './anatomyLayout';
import { type ResolveStatus, resolveAnatomyTargets } from './resolveAnatomyTargets';

/** Longest time to wait for web fonts before measuring anyway. */
const FONT_WAIT_LIMIT = 1000;

export type MeasuredStatus = ResolveStatus | 'hidden';

export interface AnatomyMeasurement {
  placements: MarkerPlacement[];
  /** Target rectangles in stage coordinates, keyed by part id. Only renderable targets appear here. */
  targets: Record<string, Rect>;
  statuses: Record<string, MeasuredStatus>;
  stageSize: { width: number; height: number };
}

const EMPTY_MEASUREMENT: AnatomyMeasurement = {
  placements: [],
  targets: {},
  statuses: {},
  stageSize: { width: 0, height: 0 },
};

const getRelativeRect = (element: Element, stageRect: DOMRect): Rect => {
  const rect = element.getBoundingClientRect();

  return {
    x: rect.left - stageRect.left,
    y: rect.top - stageRect.top,
    width: rect.width,
    height: rect.height,
  };
};

/**
 * Measures the anatomy targets inside the preview and lays out the markers. Measurement only happens in the browser,
 * so the first server render has no markers. Reads are batched into one frame, and no layout is written from here.
 *
 * @param definition The anatomy to measure.
 * @param stageRef Element that positions the overlay. Its border box is the coordinate origin.
 * @param previewRef Element that wraps the rendered component. Selectors are scoped to it.
 */
export const useAnatomyLayout = (
  definition: AnatomyDefinition,
  stageRef: RefObject<HTMLDivElement | null>,
  previewRef: RefObject<HTMLDivElement | null>,
): AnatomyMeasurement => {
  const [measurement, setMeasurement] = useState<AnatomyMeasurement>(EMPTY_MEASUREMENT);

  useEffect(() => {
    const stage = stageRef.current;
    const preview = previewRef.current;

    if (!stage || !preview) {
      return undefined;
    }

    let disposed = false;
    let frame: number | null = null;
    let fontTimer: ReturnType<typeof setTimeout> | undefined;
    let observedTargets: Element[] = [];
    let observer: ResizeObserver | null = null;
    const warnedParts = new Set<string>();

    // Measuring repeats on every resize, so each authoring mistake is reported once.
    const warnOnce = (part: AnatomyPart, status: ResolveStatus) => {
      const isExpected = status === 'resolved' || (status === 'missing' && part.optional);

      if (process.env.NODE_ENV === 'production' || isExpected || warnedParts.has(part.id)) {
        return;
      }

      const { warn: logWarning } = console;

      warnedParts.add(part.id);
      logWarning(
        `[ComponentAnatomy] "${definition.id}": selector "${part.target.selector}" of part "${part.id}" is ${status}.`,
      );
    };

    const syncObservedTargets = (elements: Element[]) => {
      observedTargets.forEach((element) => {
        if (!elements.includes(element)) {
          observer?.unobserve(element);
        }
      });
      elements.forEach((element) => observer?.observe(element));
      observedTargets = elements;
    };

    const measure = () => {
      if (disposed) {
        return;
      }

      const stageRect = stage.getBoundingClientRect();
      const resolved = resolveAnatomyTargets(preview, definition);
      const layoutParts: LayoutInputPart[] = [];
      const targets: Record<string, Rect> = {};
      const statuses: Record<string, MeasuredStatus> = {};
      const elements: Element[] = [];

      resolved.forEach(({ part, element, status }) => {
        warnOnce(part, status);

        if (element) {
          elements.push(element);
        }

        if (!element || status === 'missing' || status === 'out-of-range') {
          statuses[part.id] = status;

          return;
        }

        const rect = getRelativeRect(element, stageRect);

        if (!isRenderableRect(rect)) {
          statuses[part.id] = 'hidden';

          return;
        }

        statuses[part.id] = status;
        targets[part.id] = rect;
        layoutParts.push({
          id: part.id,
          number: definition.parts.indexOf(part) + 1,
          target: rect,
          preferredSide: part.side ?? 'auto',
        });
      });

      const stageSize = { width: stageRect.width, height: stageRect.height };

      setMeasurement({
        placements: layoutAnnotations(layoutParts, stageSize, getLayoutConfig(stageSize.width)),
        targets,
        statuses,
        stageSize,
      });
      syncObservedTargets(elements);
    };

    // Coalesces every event within one frame into a single measurement.
    const scheduleMeasure = () => {
      if (frame !== null || disposed) {
        return;
      }

      frame = requestAnimationFrame(() => {
        frame = null;
        measure();
      });
    };

    observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(scheduleMeasure);
    observer?.observe(stage);
    observer?.observe(preview);
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    // Wait one frame, then for fonts (bounded), so metrics are not read before the text has settled.
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const fontLimit = new Promise<void>((resolve) => {
      fontTimer = setTimeout(resolve, FONT_WAIT_LIMIT);
    });

    frame = requestAnimationFrame(() => {
      frame = null;
      Promise.race([fontsReady, fontLimit]).then(() => {
        if (!disposed) {
          scheduleMeasure();
        }
      });
    });

    return () => {
      disposed = true;

      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      clearTimeout(fontTimer);
      observer?.disconnect();
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, [definition, stageRef, previewRef]);

  return measurement;
};
