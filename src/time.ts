/**
 * Pure time + dial-geometry helpers.
 *
 * Everything trigonometric or format-related lives here so it can be unit
 * tested without a DOM. No imports, no side effects.
 */

/** Inner (13–23, 00) ring radius, as a fraction of the outer ring radius. */
export const INNER_RING_RATIO = 0.6;

/**
 * Fraction of the outer radius below which a touch counts as the inner ring.
 * Sits exactly halfway between the two rings so each gets the same slack —
 * biasing it toward either ring makes that ring's numbers hard to hit.
 */
export const INNER_RING_THRESHOLD = (1 + INNER_RING_RATIO) / 2;

export interface Time {
  hour: number;
  minute: number;
}

const TAU = Math.PI * 2;

/** Clamp `n` into `[min, max]`, mapping NaN to `min`. */
function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

/**
 * Parse a Home Assistant `input_datetime` time state.
 *
 * Accepts `"HH:MM:SS"`, `"HH:MM"` and sloppy variants like `"7:5"`. Anything
 * unparseable — `"unknown"`, `"unavailable"`, `""` — falls back to midnight,
 * so a card never renders NaN.
 */
export function parseTime(value: unknown): Time {
  if (typeof value !== 'string') return { hour: 0, minute: 0 };
  const match = /^\s*(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?\s*$/.exec(value);
  if (!match) return { hour: 0, minute: 0 };
  return {
    hour: clamp(Number(match[1]), 0, 23),
    minute: clamp(Number(match[2]), 0, 59),
  };
}

const pad2 = (n: number): string => String(n).padStart(2, '0');

/** `"07:30:00"` — the shape `input_datetime.set_datetime` expects. */
export function formatHHMMSS(hour: number, minute: number): string {
  return `${pad2(clamp(hour, 0, 23))}:${pad2(clamp(minute, 0, 59))}:00`;
}

/** `"07"` / `"30"` for the two halves of the big display. */
export function formatUnit(value: number): string {
  return pad2(clamp(value, 0, 59));
}

/** `"07:30"` — used for the accessible label and the demo page. */
export function formatDisplay(hour: number, minute: number): string {
  return `${formatUnit(hour)}:${formatUnit(minute)}`;
}

/**
 * Angle in radians for a value on a dial of `steps` positions, measured
 * clockwise from 12 o'clock. `angleFor(0, 12) === 0`, `angleFor(3, 12) === π/2`.
 */
export function angleFor(value: number, steps: number): number {
  return ((value % steps) * TAU) / steps;
}

/**
 * Cartesian position of a dial value, in SVG coordinates (y grows downward)
 * relative to the dial centre.
 */
export function pointFor(
  value: number,
  steps: number,
  radius: number
): { x: number; y: number } {
  const angle = angleFor(value, steps);
  return { x: Math.sin(angle) * radius, y: -Math.cos(angle) * radius };
}

/**
 * Which of `steps` dial positions a pointer at offset (`dx`, `dy`) from the
 * centre is closest to. `dy` is in SVG coordinates (downward positive), so 12
 * o'clock is negative `dy`. Returns `0 .. steps - 1`.
 */
export function valueFromPoint(dx: number, dy: number, steps: number): number {
  // Dead centre has no angle, and `atan2(0, -0)` is π — which would snap a
  // centre tap to 6 o'clock. Treat it as the top of the dial instead.
  if (dx === 0 && dy === 0) return 0;
  const angle = (Math.atan2(dx, -dy) + TAU) % TAU;
  return Math.round(angle / (TAU / steps)) % steps;
}

/**
 * Hour under the pointer on a 24-hour two-ring dial.
 *
 * Outer ring reads 1–12 with 12 at the top; inner ring reads 13–23 with 0 at
 * the top. `radius` is the outer ring radius in the same units as `dx`/`dy`.
 */
export function hourFromPoint(
  dx: number,
  dy: number,
  radius: number
): number {
  const position = valueFromPoint(dx, dy, 12);
  const distance = Math.hypot(dx, dy);
  const inner = distance < radius * INNER_RING_THRESHOLD;
  if (inner) {
    // Top of the inner ring is 0, then 13..23 clockwise.
    return position === 0 ? 0 : position + 12;
  }
  // Top of the outer ring is 12, then 1..11 clockwise.
  return position === 0 ? 12 : position;
}

/** Minute under the pointer, snapped to `step`. */
export function minuteFromPoint(
  dx: number,
  dy: number,
  step: number
): number {
  return snapMinute(valueFromPoint(dx, dy, 60), step);
}

/**
 * Snap a minute to the nearest multiple of `step`, wrapping 60 back to 0 so
 * e.g. minute 58 with step 5 lands on 0 rather than an invalid 60.
 */
export function snapMinute(minute: number, step: number): number {
  const size = Number.isFinite(step) && step >= 1 ? Math.floor(step) : 1;
  return (Math.round(minute / size) * size) % 60;
}

/** Is `hour` drawn on the inner (13–23, 00) ring? */
export function isInnerHour(hour: number): boolean {
  return hour === 0 || hour > 12;
}

/**
 * Dial position 0–11 at which `hour` is drawn. Mirrors `hourFromPoint`:
 * 12 and 0 both sit at the top of their respective rings.
 */
export function hourDialPosition(hour: number): number {
  return hour % 12;
}

/**
 * Step a value by `delta` with wraparound — used by the keyboard handlers.
 * `wrapStep(0, -1, 24) === 23`.
 */
export function wrapStep(value: number, delta: number, size: number): number {
  return (((value + delta) % size) + size) % size;
}
