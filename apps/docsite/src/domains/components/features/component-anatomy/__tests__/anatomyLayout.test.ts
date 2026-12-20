import {
  COMPACT_LAYOUT_CONFIG,
  DEFAULT_LAYOUT_CONFIG,
  type LayoutInputPart,
  getLayoutConfig,
  isRenderableRect,
  layoutAnnotations,
} from '../anatomyLayout';

const BOUNDS = { width: 600, height: 400 };
const { gutter, markerSize, markerGap, edgePadding } = DEFAULT_LAYOUT_CONFIG;
const DISTANCE = markerSize + markerGap;

const part = (overrides: Partial<LayoutInputPart> & Pick<LayoutInputPart, 'id'>): LayoutInputPart => ({
  number: 1,
  target: { x: 200, y: 150, width: 100, height: 40 },
  preferredSide: 'auto',
  ...overrides,
});

describe('layoutAnnotations', () => {
  it('should return no placements when there are no parts', () => {
    expect(layoutAnnotations([], BOUNDS)).toEqual([]);
  });

  it('should keep numbers exactly as given so they follow definition order', () => {
    const placements = layoutAnnotations(
      [part({ id: 'a', number: 1 }), part({ id: 'b', number: 3, target: { x: 50, y: 50, width: 10, height: 10 } })],
      BOUNDS,
    );

    expect(placements.map(({ id, number }) => ({ id, number }))).toEqual([
      { id: 'a', number: 1 },
      { id: 'b', number: 3 },
    ]);
  });

  it('should return placements in the order of the given parts', () => {
    const placements = layoutAnnotations(
      [
        part({ id: 'bottom', preferredSide: 'bottom' }),
        part({ id: 'left', preferredSide: 'left' }),
        part({ id: 'right', preferredSide: 'right' }),
      ],
      BOUNDS,
    );

    expect(placements.map(({ id }) => id)).toEqual(['bottom', 'left', 'right']);
  });

  it('should place a marker in the gutter on the right of the target when the side is right', () => {
    const [placement] = layoutAnnotations([part({ id: 'a', preferredSide: 'right' })], BOUNDS);

    expect(placement?.side).toBe('right');
    expect(placement?.targetAnchor).toEqual({ x: 300, y: 170 });
    expect(placement?.centre).toEqual({ x: 300 + gutter, y: 170 });
  });

  it('should place a marker in the gutter on the left of the target when the side is left', () => {
    const [placement] = layoutAnnotations([part({ id: 'a', preferredSide: 'left' })], BOUNDS);

    expect(placement?.targetAnchor).toEqual({ x: 200, y: 170 });
    expect(placement?.centre).toEqual({ x: 200 - gutter, y: 170 });
  });

  it('should place a marker in the gutter above the target when the side is top', () => {
    const [placement] = layoutAnnotations([part({ id: 'a', preferredSide: 'top' })], BOUNDS);

    expect(placement?.targetAnchor).toEqual({ x: 250, y: 150 });
    expect(placement?.centre).toEqual({ x: 250, y: 150 - gutter });
  });

  it('should place a marker in the gutter below the target when the side is bottom', () => {
    const [placement] = layoutAnnotations([part({ id: 'a', preferredSide: 'bottom' })], BOUNDS);

    expect(placement?.targetAnchor).toEqual({ x: 250, y: 190 });
    expect(placement?.centre).toEqual({ x: 250, y: 190 + gutter });
  });

  it('should align every marker of one side in a column outside the whole component', () => {
    const container = { x: 100, y: 100, width: 400, height: 200 };
    const inner = { x: 150, y: 150, width: 100, height: 40 };
    const [outer, nested] = layoutAnnotations(
      [
        part({ id: 'container', preferredSide: 'left', target: container }),
        part({ id: 'inner', number: 2, preferredSide: 'left', target: inner }),
      ],
      BOUNDS,
    );

    expect(outer?.centre.x).toBe(container.x - gutter);
    expect(nested?.centre.x).toBe(container.x - gutter);
    expect(nested?.targetAnchor).toEqual({ x: inner.x, y: 170 });
  });

  it('should choose the nearest edge of the whole component when the side is auto', () => {
    const container = { x: 100, y: 100, width: 400, height: 200 };
    const [nearLeft, nearTop, nearBottom] = layoutAnnotations(
      [
        part({ id: 'container', preferredSide: 'right', target: container }),
        part({ id: 'left', number: 2, target: { x: 110, y: 150, width: 50, height: 40 } }),
        part({ id: 'top', number: 3, target: { x: 200, y: 105, width: 50, height: 40 } }),
        part({ id: 'bottom', number: 4, target: { x: 200, y: 250, width: 50, height: 40 } }),
      ],
      BOUNDS,
    ).slice(1);

    expect(nearLeft?.side).toBe('left');
    expect(nearTop?.side).toBe('top');
    expect(nearBottom?.side).toBe('bottom');
  });

  it('should prefer the right side when the target is equally close to several edges', () => {
    const [placement] = layoutAnnotations([part({ id: 'a' })], BOUNDS);

    expect(placement?.side).toBe('right');
  });

  it('should keep a marker on its target row when nothing else is in its column', () => {
    const [placement] = layoutAnnotations(
      [part({ id: 'a', preferredSide: 'right', target: { x: 200, y: 50, width: 100, height: 20 } })],
      BOUNDS,
    );

    expect(placement?.centre.y).toBe(60);
    expect(placement?.status).toBe('placed');
  });

  it('should spread two colliding markers evenly around their shared row', () => {
    const [first, second] = layoutAnnotations(
      [part({ id: 'a', preferredSide: 'right' }), part({ id: 'b', number: 2, preferredSide: 'right' })],
      BOUNDS,
    );

    expect(first?.centre.y).toBe(170 - DISTANCE / 2);
    expect(second?.centre.y).toBe(170 + DISTANCE / 2);
    expect(second?.centre.x).toBe(first?.centre.x);
    expect(first?.status).toBe('placed');
    expect(second?.status).toBe('placed');
  });

  it('should keep neighbouring markers of a column a full marker apart', () => {
    const placements = layoutAnnotations(
      [0, 1, 2, 3].map((index) => part({ id: `p${index}`, number: index + 1, preferredSide: 'right' })),
      BOUNDS,
    );
    const rows = placements.map(({ centre }) => centre.y).sort((a, b) => a - b);

    rows.slice(1).forEach((row, index) => {
      expect(row - (rows[index] ?? 0)).toBeGreaterThanOrEqual(DISTANCE);
    });

    expect(placements.every(({ status }) => status === 'placed')).toBe(true);
  });

  it('should keep markers apart along a row above the component', () => {
    const [first, second] = layoutAnnotations(
      [
        part({ id: 'a', preferredSide: 'top', target: { x: 200, y: 150, width: 10, height: 40 } }),
        part({ id: 'b', number: 2, preferredSide: 'top', target: { x: 205, y: 150, width: 10, height: 40 } }),
      ],
      BOUNDS,
    );

    expect(first?.centre.y).toBe(second?.centre.y);
    expect(Math.abs((second?.centre.x ?? 0) - (first?.centre.x ?? 0))).toBeGreaterThanOrEqual(DISTANCE);
  });

  it('should clamp markers inside the stage bounds', () => {
    const [placement] = layoutAnnotations(
      [part({ id: 'a', preferredSide: 'left', target: { x: 0, y: 0, width: 10, height: 10 } })],
      BOUNDS,
    );
    const minimum = edgePadding + markerSize / 2;

    expect(placement?.centre.x).toBe(minimum);
    expect(placement?.centre.y).toBe(minimum);
  });

  it('should mark markers crowded when the column is too short to separate them', () => {
    const placements = layoutAnnotations(
      [0, 1, 2].map((index) => part({ id: `p${index}`, number: index + 1, preferredSide: 'right' })),
      { width: 600, height: 60 },
    );

    expect(placements.every(({ status }) => status === 'crowded')).toBe(true);
  });

  it('should return the same output for the same input', () => {
    const parts = [
      part({ id: 'a', preferredSide: 'right' }),
      part({ id: 'b', number: 2, preferredSide: 'right' }),
      part({ id: 'c', number: 3, target: { x: 20, y: 20, width: 30, height: 30 } }),
    ];

    expect(layoutAnnotations(parts, BOUNDS)).toEqual(layoutAnnotations(parts, BOUNDS));
  });

  it('should keep markers inside a compact stage without throwing', () => {
    const [placement] = layoutAnnotations(
      [part({ id: 'a', preferredSide: 'right', target: { x: 10, y: 10, width: 80, height: 40 } })],
      { width: 120, height: 120 },
      COMPACT_LAYOUT_CONFIG,
    );

    expect(placement?.centre.x).toBeLessThanOrEqual(120 - edgePadding);
  });
});

describe('getLayoutConfig', () => {
  it('should return the compact configuration below the compact stage width', () => {
    expect(getLayoutConfig(639)).toBe(COMPACT_LAYOUT_CONFIG);
  });

  it('should return the default configuration from the compact stage width up', () => {
    expect(getLayoutConfig(640)).toBe(DEFAULT_LAYOUT_CONFIG);
  });

  it('should return the default configuration before the stage is measured', () => {
    expect(getLayoutConfig(0)).toBe(DEFAULT_LAYOUT_CONFIG);
  });
});

describe('isRenderableRect', () => {
  it('should return false for a rectangle with no visible area', () => {
    expect(isRenderableRect({ x: 0, y: 0, width: 0, height: 10 })).toBe(false);
    expect(isRenderableRect({ x: 0, y: 0, width: 10, height: 0 })).toBe(false);
  });

  it('should return true for a rectangle with visible area', () => {
    expect(isRenderableRect({ x: 0, y: 0, width: 1, height: 1 })).toBe(true);
  });
});
