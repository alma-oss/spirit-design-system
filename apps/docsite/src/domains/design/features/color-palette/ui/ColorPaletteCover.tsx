import { type CSSProperties } from 'react';
import './ColorPaletteCover.scss';

interface ColorPaletteCoverProps {
  /** CSS colors of the circles, from left to right. */
  colors: string[];
}

// Decorative cover art of the palette Page: a row of circles in the base colors that fades out to both sides.
const ColorPaletteCover = ({ colors }: ColorPaletteCoverProps) => (
  <div className="ColorPaletteCover" aria-hidden="true">
    {colors.map((color) => (
      <span key={color} className="ColorPaletteCover__circle" style={{ '--color-swatch': color } as CSSProperties} />
    ))}
  </div>
);

export default ColorPaletteCover;
