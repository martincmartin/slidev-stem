// The time scale's number and text (components/TimeScale.vue; docs/watch.md,
// "The time scale"). A speed-up of 1 or more shows as "1440×". Under 1 (slow
// motion, the Keeps Swinging slide) it shows as "50× slower": "0.02×" reads poorly.

/** The speed-up that the gauge shows, for `speedUp`: to the nearest whole
 *  number, and under 1, the reciprocal of a whole number. */
export function gaugeSpeedUp(speedUp: number): number {
  if (!(speedUp > 0) || !Number.isFinite(speedUp)) {
    throw new Error(`a speed-up of ${String(speedUp)}`);
  }
  if (speedUp >= 1) return Math.max(1, Math.round(speedUp));
  const slower = Math.round(1 / speedUp);
  return slower <= 1 ? 1 : 1 / slower;
}

/** The gauge's text for `speedUp`, as `gaugeSpeedUp` rounds it. */
export function speedUpText(speedUp: number): string {
  const shown = gaugeSpeedUp(speedUp);
  return shown >= 1
    ? `${String(shown)}×`
    : `${String(Math.round(1 / shown))}× slower`;
}
