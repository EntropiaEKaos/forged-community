import assert from "node:assert/strict";
import { test } from "node:test";
import { playFxTimeline } from "../src/game/fx-timeline-renderer.ts";

test("native timeline cleans up after finish, cancellation, or an unsupported browser", async () => {
  const target = { isConnected: true, getBoundingClientRect: () => ({ width: 60, height: 80, top: 10, left: 20 }) };
  const event = { type: "UNIT_DIED" };
  const plan = { renderer: "timeline", durationMs: 500, comboDepth: 2, comboScale: 1 };
  let resolve, reject, removed = 0, appended = 0, duration = 0;
  let allowAnimation = true;
  globalThis.document = {
    createElement: () => ({
      style: {}, dataset: {},
      setAttribute(name, value) { assert.deepEqual([name, value], ["aria-hidden", "true"]); },
      ...(allowAnimation ? { animate(frames, timing) {
        assert.deepEqual(frames.map(frame => frame.offset), [0, 0.34, 1]);
        duration = timing.duration;
        return { finished: new Promise((res, rej) => { resolve = res; reject = rej; }), cancel: () => reject(new Error("cancelled")) };
      } } : {}),
      remove: () => { removed++; },
    }),
    body: { appendChild: () => { appended++; } },
  };
  try {
    await playFxTimeline(target, event, plan);
    assert.equal(duration, 570);
    assert.equal(appended, 1);
    resolve();
    await Promise.resolve();
    assert.equal(removed, 1);
    const handle = await playFxTimeline(target, event, plan);
    handle.cancel();
    handle.cancel();
    assert.equal(removed, 2);
    await Promise.resolve();
    assert.equal(removed, 2);
    allowAnimation = false;
    await playFxTimeline(target, event, plan);
    assert.equal(appended, 2);
  } finally {
    delete globalThis.document;
  }
});
