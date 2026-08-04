import test from 'node:test';
import assert from 'node:assert/strict';

import {
  INNER_RING_RATIO,
  INNER_RING_THRESHOLD,
  angleFor,
  formatDisplay,
  formatHHMMSS,
  hourDialPosition,
  hourFromPoint,
  isInnerHour,
  minuteFromPoint,
  parseTime,
  pointFor,
  snapMinute,
  valueFromPoint,
  wrapStep,
} from './time.ts';

test('parseTime reads the states Home Assistant actually sends', () => {
  assert.deepEqual(parseTime('07:30:00'), { hour: 7, minute: 30 });
  assert.deepEqual(parseTime('23:59:59'), { hour: 23, minute: 59 });
  assert.deepEqual(parseTime('00:00:00'), { hour: 0, minute: 0 });
  assert.deepEqual(parseTime('7:05'), { hour: 7, minute: 5 });
  assert.deepEqual(parseTime(' 08:15:00 '), { hour: 8, minute: 15 });
});

test('parseTime falls back to midnight for unusable states', () => {
  for (const value of [
    'unknown',
    'unavailable',
    '',
    'not a time',
    '2026-08-04 07:30:00',
    undefined,
    null,
    42,
  ]) {
    assert.deepEqual(parseTime(value), { hour: 0, minute: 0 }, String(value));
  }
});

test('parseTime clamps out-of-range components instead of propagating them', () => {
  assert.deepEqual(parseTime('99:99:00'), { hour: 23, minute: 59 });
});

test('formatHHMMSS produces the service payload shape', () => {
  assert.equal(formatHHMMSS(7, 30), '07:30:00');
  assert.equal(formatHHMMSS(0, 0), '00:00:00');
  assert.equal(formatHHMMSS(23, 59), '23:59:00');
  // Seconds are always zeroed — the card has no seconds affordance.
  assert.match(formatHHMMSS(12, 1), /:00$/);
});

test('formatDisplay zero-pads both halves', () => {
  assert.equal(formatDisplay(0, 0), '00:00');
  assert.equal(formatDisplay(9, 5), '09:05');
});

test('angleFor measures clockwise from 12 o_clock', () => {
  assert.equal(angleFor(0, 12), 0);
  assert.equal(angleFor(3, 12), Math.PI / 2);
  assert.equal(angleFor(6, 12), Math.PI);
  // A full turn wraps back to zero rather than exceeding 2π.
  assert.equal(angleFor(12, 12), 0);
});

test('pointFor puts position 0 at the top in SVG coordinates', () => {
  const top = pointFor(0, 12, 100);
  assert.ok(Math.abs(top.x) < 1e-9);
  assert.equal(Math.round(top.y), -100);

  const quarter = pointFor(3, 12, 100);
  assert.equal(Math.round(quarter.x), 100);
  assert.ok(Math.abs(quarter.y) < 1e-9);
});

test('valueFromPoint inverts pointFor for every dial position', () => {
  for (const steps of [12, 60]) {
    for (let value = 0; value < steps; value++) {
      const { x, y } = pointFor(value, steps, 100);
      assert.equal(valueFromPoint(x, y, steps), value, `${value}/${steps}`);
    }
  }
});

test('valueFromPoint rounds to the nearest position and wraps past the top', () => {
  // Just shy of 12 o'clock going clockwise should land back on 0, not 12.
  const almostFullTurn = pointFor(11.9, 12, 100);
  assert.equal(valueFromPoint(almostFullTurn.x, almostFullTurn.y, 12), 0);
  // Dead centre is degenerate; it must still return a valid position.
  assert.equal(valueFromPoint(0, 0, 12), 0);
});

test('hourFromPoint reads 12 at the top of the outer ring, not 0', () => {
  const radius = 100;
  assert.equal(hourFromPoint(0, -radius, radius), 12);
  assert.equal(hourFromPoint(radius, 0, radius), 3);
  assert.equal(hourFromPoint(0, radius, radius), 6);
  assert.equal(hourFromPoint(-radius, 0, radius), 9);
});

test('hourFromPoint reads 00 at the top of the inner ring, then 13..23', () => {
  const radius = 100;
  const innerRadius = radius * INNER_RING_RATIO;
  assert.equal(hourFromPoint(0, -innerRadius, radius), 0);
  assert.equal(hourFromPoint(innerRadius, 0, radius), 15);
  assert.equal(hourFromPoint(0, innerRadius, radius), 18);
  assert.equal(hourFromPoint(-innerRadius, 0, radius), 21);
});

test('hourFromPoint switches rings exactly at the threshold radius', () => {
  const radius = 100;
  const boundary = radius * INNER_RING_THRESHOLD;
  // Straight up: outer -> 12, inner -> 0. A clean way to see which ring won.
  assert.equal(hourFromPoint(0, -(boundary + 0.5), radius), 12);
  assert.equal(hourFromPoint(0, -(boundary - 0.5), radius), 0);
});

test('the ring boundary gives both rings equal slack', () => {
  // A boundary biased toward one ring makes that ring's numbers hard to hit.
  const innerSlack = INNER_RING_THRESHOLD - INNER_RING_RATIO;
  const outerSlack = 1 - INNER_RING_THRESHOLD;
  assert.ok(
    Math.abs(innerSlack - outerSlack) < 1e-9,
    `inner slack ${innerSlack} vs outer slack ${outerSlack}`
  );
  assert.ok(innerSlack > 0.1, `slack ${innerSlack} is too tight to hit reliably`);
});

test('a tap anywhere in a ring band resolves to that ring', () => {
  const radius = 100;
  // Sweep the full band each ring owns and confirm the hour never crosses over.
  for (let r = radius * INNER_RING_RATIO * 0.7; r < radius * INNER_RING_THRESHOLD; r += 2) {
    assert.equal(hourFromPoint(0, -r, radius), 0, `inner band at r=${r}`);
  }
  for (let r = radius * INNER_RING_THRESHOLD + 1; r <= radius * 1.15; r += 2) {
    assert.equal(hourFromPoint(0, -r, radius), 12, `outer band at r=${r}`);
  }
});

test('hourFromPoint covers all 24 hours as radius and angle vary', () => {
  const radius = 100;
  const seen = new Set<number>();
  for (let hour = 0; hour < 24; hour++) {
    // Exactly where the dial component draws each ring's labels.
    const ringRadius = isInnerHour(hour) ? radius * INNER_RING_RATIO : radius;
    const { x, y } = pointFor(hourDialPosition(hour), 12, ringRadius);
    const read = hourFromPoint(x, y, radius);
    assert.equal(read, hour, `hour ${hour} round-tripped as ${read}`);
    seen.add(read);
  }
  assert.equal(seen.size, 24);
});

test('minuteFromPoint snaps to the configured step', () => {
  const radius = 100;
  const at = (minute: number) => pointFor(minute, 60, radius);

  const { x: x32, y: y32 } = at(32);
  assert.equal(minuteFromPoint(x32, y32, 1), 32);
  assert.equal(minuteFromPoint(x32, y32, 5), 30);
  assert.equal(minuteFromPoint(x32, y32, 15), 30);

  const { x: x38, y: y38 } = at(38);
  assert.equal(minuteFromPoint(x38, y38, 5), 40);
});

test('snapMinute wraps 60 back to 0 rather than emitting an invalid minute', () => {
  assert.equal(snapMinute(58, 5), 0);
  assert.equal(snapMinute(59, 1), 59);
  assert.equal(snapMinute(0, 5), 0);
  assert.equal(snapMinute(53, 15), 0);
  assert.equal(snapMinute(45, 15), 45);
});

test('snapMinute tolerates a nonsense step from user YAML', () => {
  for (const step of [0, -5, 0.5, NaN, Infinity]) {
    const result = snapMinute(37, step);
    assert.ok(
      Number.isInteger(result) && result >= 0 && result < 60,
      `step ${step} gave ${result}`
    );
  }
  assert.equal(snapMinute(37, 0), 37);
});

test('snapMinute output is always a legal minute for every input and step', () => {
  for (const step of [1, 5, 10, 15, 30]) {
    for (let minute = 0; minute < 60; minute++) {
      const result = snapMinute(minute, step);
      assert.ok(result >= 0 && result < 60, `${minute}/${step} -> ${result}`);
      assert.equal(result % step, 0);
    }
  }
});

test('isInnerHour and hourDialPosition agree with the two-ring layout', () => {
  assert.equal(isInnerHour(0), true);
  assert.equal(isInnerHour(12), false);
  assert.equal(isInnerHour(13), true);
  assert.equal(isInnerHour(23), true);
  assert.equal(isInnerHour(1), false);

  // 12 and 0 both sit at the top of their own ring.
  assert.equal(hourDialPosition(12), 0);
  assert.equal(hourDialPosition(0), 0);
  assert.equal(hourDialPosition(13), 1);
  assert.equal(hourDialPosition(23), 11);
});

test('wrapStep moves keyboard focus across the midnight boundary', () => {
  assert.equal(wrapStep(0, -1, 24), 23);
  assert.equal(wrapStep(23, 1, 24), 0);
  assert.equal(wrapStep(0, -5, 60), 55);
  assert.equal(wrapStep(59, 1, 60), 0);
  assert.equal(wrapStep(30, 5, 60), 35);
});
