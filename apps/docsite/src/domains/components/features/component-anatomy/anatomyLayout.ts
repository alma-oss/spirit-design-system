import { type AnatomySide } from './anatomyDefinition';

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

export type PlacedSide = Exclude<AnatomySide, 'auto'>;

export interface LayoutInputPart {
  id: string;
  /** Number shown on the marker. Derived from definition order by the caller. */
  number: number;
  target: Rect;
  preferredSide: AnatomySide;
}

export interface LayoutBounds {
  width: number;
  height: number;
}

export interface LayoutConfig {
  markerSize: number;
  /** Distance from the edge of the annotated component to the centre of a marker column or row. */
  gutter: number;
  /** Minimum distance between a marker and the edge of the stage. */
  edgePadding: number;
  /** Minimum free space between two neighbouring markers. */
  markerGap: number;
}

export const DEFAULT_LAYOUT_CONFIG: LayoutConfig = {
  markerSize: 24,
  gutter: 40,
  edgePadding: 8,
  markerGap: 8,
};

/** Shorter leader lines, so the markers still fit around a narrow component. */
export const COMPACT_LAYOUT_CONFIG: LayoutConfig = {
  ...DEFAULT_LAYOUT_CONFIG,
  gutter: 28,
};

/** Below this stage width the compact configuration and the compact stage padding apply. */
export const COMPACT_STAGE_WIDTH = 640;

export const getLayoutConfig = (stageWidth: number): LayoutConfig =>
  stageWidth > 0 && stageWidth < COMPACT_STAGE_WIDTH ? COMPACT_LAYOUT_CONFIG : DEFAULT_LAYOUT_CONFIG;

export interface MarkerPlacement {
  id: string;
  number: number;
  side: PlacedSide;
  /** Where the leader line touches the target: the midpoint of the chosen edge. */
  targetAnchor: Point;
  /** Centre of the numbered marker. The leader line is the straight segment from here to `targetAnchor`. */
  centre: Point;
  /** `crowded` when the stage is too small to keep this marker clear of its neighbours. */
  status: 'placed' | 'crowded';
}

const AUTO_SIDE_ORDER: readonly PlacedSide[] = ['right', 'left', 'top', 'bottom'];

const getTargetAnchor = (rect: Rect, side: PlacedSide): Point => {
  switch (side) {
    case 'right':
      return { x: rect.x + rect.width, y: rect.y + rect.height / 2 };
    case 'left':
      return { x: rect.x, y: rect.y + rect.height / 2 };
    case 'top':
      return { x: rect.x + rect.width / 2, y: rect.y };
    default:
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height };
  }
};

/**
 * Smallest rectangle that contains every target. Markers are laid out around it, never inside it.
 *
 * @param rects
 */
const getSubjectBox = (rects: readonly Rect[]): Rect => {
  const left = Math.min(...rects.map(({ x }) => x));
  const top = Math.min(...rects.map(({ y }) => y));
  const right = Math.max(...rects.map(({ x, width }) => x + width));
  const bottom = Math.max(...rects.map(({ y, height }) => y + height));

  return { x: left, y: top, width: right - left, height: bottom - top };
};

/**
 * An `auto` side is the edge of the subject box the target sits closest to. Ties follow right, left, top, bottom.
 *
 * @param part
 * @param subject
 */
const resolveSide = (part: LayoutInputPart, subject: Rect): PlacedSide => {
  if (part.preferredSide !== 'auto') {
    return part.preferredSide;
  }

  const { target } = part;
  const distances: Record<PlacedSide, number> = {
    right: subject.x + subject.width - (target.x + target.width),
    left: target.x - subject.x,
    top: target.y - subject.y,
    bottom: subject.y + subject.height - (target.y + target.height),
  };

  return AUTO_SIDE_ORDER.reduce((nearest, side) => (distances[side] < distances[nearest] ? side : nearest));
};

const getColumnCoordinate = (subject: Rect, side: PlacedSide, gutter: number): number => {
  switch (side) {
    case 'right':
      return subject.x + subject.width + gutter;
    case 'left':
      return subject.x - gutter;
    case 'top':
      return subject.y - gutter;
    default:
      return subject.y + subject.height + gutter;
  }
};

interface Cluster {
  count: number;
  /** Sum of each member's wanted position minus its offset inside the cluster. */
  sum: number;
  position: number;
}

/**
 * Spreads markers along one column or row so neighbours keep `distance` between their centres. Each marker stays as
 * close as possible to its wanted position: markers that collide form a group centred on their wanted positions.
 *
 * @param wanted Wanted positions, sorted ascending.
 * @param min Lowest allowed centre.
 * @param max Highest allowed centre.
 * @param distance Minimum distance between two centres.
 */
const spreadAlongAxis = (
  wanted: readonly number[],
  min: number,
  max: number,
  distance: number,
): { positions: number[]; fits: boolean } => {
  const place = ({ count, sum }: Pick<Cluster, 'count' | 'sum'>) =>
    Math.max(min, Math.min(sum / count, max - (count - 1) * distance));
  const clusters: Cluster[] = [];

  wanted.forEach((value) => {
    let cluster: Cluster = { count: 1, sum: value, position: place({ count: 1, sum: value }) };
    let previous = clusters.at(-1);

    while (previous && previous.position + previous.count * distance > cluster.position) {
      clusters.pop();

      const merged = {
        count: previous.count + cluster.count,
        sum: previous.sum + cluster.sum - previous.count * distance * cluster.count,
      };

      cluster = { ...merged, position: place(merged) };
      previous = clusters.at(-1);
    }

    clusters.push(cluster);
  });

  const positions = clusters.flatMap(({ count, position }) =>
    Array.from({ length: count }, (_, index) => position + index * distance),
  );
  const fits = clusters.every(({ count }) => max - (count - 1) * distance >= min);

  return { positions, fits };
};

/**
 * Deterministic marker placement. Markers sit in columns left and right of the annotated component and in rows above
 * and below it, never next to the targets themselves. Within a column a marker stays near its target and is only
 * moved as far as needed to clear its neighbours. Reads no DOM: every number comes from the caller.
 *
 * @param parts Parts in definition order, with rectangles already normalised to the stage.
 * @param bounds Stage size in the same coordinate space.
 * @param config Spacing constants.
 */
export const layoutAnnotations = (
  parts: readonly LayoutInputPart[],
  bounds: LayoutBounds,
  config: LayoutConfig = DEFAULT_LAYOUT_CONFIG,
): MarkerPlacement[] => {
  if (parts.length === 0) {
    return [];
  }

  const half = config.markerSize / 2;
  const subject = getSubjectBox(parts.map(({ target }) => target));
  const distance = config.markerSize + config.markerGap;
  const placements = new Map<string, MarkerPlacement>();

  AUTO_SIDE_ORDER.forEach((side) => {
    const isVertical = side === 'left' || side === 'right';
    const members = parts
      .filter((part) => resolveSide(part, subject) === side)
      .map((part) => ({ part, anchor: getTargetAnchor(part.target, side) }));

    if (members.length === 0) {
      return;
    }

    const alongAxis = (point: Point) => (isVertical ? point.y : point.x);
    const sorted = [...members].sort((a, b) => alongAxis(a.anchor) - alongAxis(b.anchor));
    const crossAxisLength = isVertical ? bounds.width : bounds.height;
    const axisLength = isVertical ? bounds.height : bounds.width;
    const lowest = config.edgePadding + half;
    const column = Math.max(
      lowest,
      Math.min(getColumnCoordinate(subject, side, config.gutter), crossAxisLength - lowest),
    );
    const { positions, fits } = spreadAlongAxis(
      sorted.map(({ anchor }) => alongAxis(anchor)),
      lowest,
      Math.max(lowest, axisLength - lowest),
      distance,
    );

    sorted.forEach(({ part, anchor }, index) => {
      const position = positions[index] ?? lowest;

      placements.set(part.id, {
        id: part.id,
        number: part.number,
        side,
        targetAnchor: anchor,
        centre: isVertical ? { x: column, y: position } : { x: position, y: column },
        status: fits ? 'placed' : 'crowded',
      });
    });
  });

  return parts.flatMap(({ id }) => placements.get(id) ?? []);
};

/**
 * True when a rectangle has visible area. Zero-size targets (for example `display: none`) produce no marker.
 *
 * @param rect
 */
export const isRenderableRect = (rect: Rect): boolean => rect.width > 0 && rect.height > 0;
