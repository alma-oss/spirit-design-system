export interface FormattedColorValue {
  /** The value as shown in the palette, e.g. `#7847FF` or `#1A1B1B (15%)`. */
  label: string;
  /** The value for the clipboard: a hex color, with the opacity as its last two digits when it has one. */
  copyValue: string;
  /** True when the color has an opacity, so its sample needs a backdrop to be visible. */
  hasOpacity: boolean;
}

const RGBA = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*([\d.]+)\s*)?\)$/i;
const HEX = /^#[\da-f]{3,8}$/i;
const PERCENT = 100;
const MAX_CHANNEL = 255;

const toHexChannel = (channel: number) =>
  Math.min(MAX_CHANNEL, Math.max(0, Math.round(channel)))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();

/**
 * Formats a color of the palette Page for reading: hex colors in capitals, and transparent colors
 * as a hex color with the opacity in percent. Other values stay as they are.
 *
 * @param value
 */
export const formatColorValue = (value: string): FormattedColorValue => {
  const rgba = RGBA.exec(value.trim());

  if (rgba) {
    const [, red, green, blue, alpha] = rgba;
    const hex = `#${[red, green, blue].map((channel) => toHexChannel(Number(channel))).join('')}`;

    if (alpha === undefined) {
      return { label: hex, copyValue: hex, hasOpacity: false };
    }

    const opacity = Math.min(1, Math.max(0, Number(alpha)));

    return {
      label: `${hex} (${Math.round(opacity * PERCENT)}%)`,
      copyValue: `${hex}${toHexChannel(opacity * MAX_CHANNEL)}`,
      hasOpacity: true,
    };
  }

  if (HEX.test(value.trim())) {
    const hex = value.trim().toUpperCase();

    return { label: hex, copyValue: hex, hasOpacity: false };
  }

  return { label: value, copyValue: value, hasOpacity: false };
};
