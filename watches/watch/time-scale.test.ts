// The time scale's number and text (watch/time-scale.ts).

import assert from "node:assert/strict";
import { test } from "node:test";
import { gaugeSpeedUp, speedUpText } from "./time-scale.ts";

test("a speed-up of 1 or more is a whole number; under 1, so many times slower", () => {
  assert.equal(speedUpText(1440), "1440×");
  assert.equal(speedUpText(1.4), "1×");
  assert.equal(speedUpText(1), "1×");
  assert.equal(speedUpText(0.8), "1×");
  assert.equal(speedUpText(0.02), "50× slower");
  assert.equal(speedUpText(0.3), "3× slower");
  // the gauge's number is the click's exactly, so the gauge is not busy
  assert.equal(gaugeSpeedUp(1 / 50), 1 / 50);
  assert.equal(gaugeSpeedUp(2.4), 2);
  for (const bad of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(() => gaugeSpeedUp(bad), /speed-up/);
  }
});
