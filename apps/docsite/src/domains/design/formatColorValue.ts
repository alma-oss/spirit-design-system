export interface FormattedColorValue {
  /** The value as shown on the page, e.g. `#7847FF` or `(15%) #1A1B1B`. */
  label: string;
  /** True when the color has an opacity, so its sample needs a backdrop to be visible. */
  hasOpacity: boolean;
}

const RGBA = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*([\d.]+)\s*)?\)$/i;
const HEX = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
const SHORT_HEX_LENGTHS = [3, 4];
const HEX_COLOR_LENGTH = 6;
const PERCENT = 100;
const MAX_CHANNEL = 255;

const toHexChannel = (channel: number) =>
  Math.min(MAX_CHANNEL, Math.max(0, Math.round(channel)))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();

const withOpacity = (hex: string, opacity: number): FormattedColorValue => ({
  label: `(${Math.round(opacity * PERCENT)}%) ${hex}`,
  hasOpacity: true,
});

const solid = (hex: string): FormattedColorValue => ({ label: hex, hasOpacity: false });

/**
 * Formats a color for reading: hex colors in capitals and in the long form, and transparent colors
 * as a hex color with the opacity in percent. Other values stay as they are.
 *
 * @param value
 */
export const formatColorValue = (value: string): FormattedColorValue => {
  const trimmed = value.trim();
  const rgba = RGBA.exec(trimmed);

  if (rgba) {
    const [, red, green, blue, alpha] = rgba;
    const hex = `#${[red, green, blue].map((channel) => toHexChannel(Number(channel))).join('')}`;

    return alpha === undefined ? solid(hex) : withOpacity(hex, Math.min(1, Math.max(0, Number(alpha))));
  }

  if (HEX.test(trimmed)) {
    const digits = trimmed.slice(1).toUpperCase();
    const long = SHORT_HEX_LENGTHS.includes(digits.length)
      ? [...digits].map((digit) => digit + digit).join('')
      : digits;
    const hex = `#${long.slice(0, HEX_COLOR_LENGTH)}`;
    const alpha = long.slice(HEX_COLOR_LENGTH);

    return alpha ? withOpacity(hex, parseInt(alpha, 16) / MAX_CHANNEL) : solid(hex);
  }

  return { label: value, hasOpacity: false };
};
