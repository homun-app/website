import assert from "node:assert/strict";
import { copyText } from "../src/scripts/clipboard.mjs";

// A clipboard that answers, one that refuses, one that never answers, none.
assert.equal(await copyText("x", 50, { writeText: async () => {} }), true);
assert.equal(await copyText("x", 50, { writeText: async () => { throw new DOMException("no", "NotAllowedError"); } }), false);
const started = Date.now();
assert.equal(await copyText("x", 50, { writeText: () => new Promise(() => {}) }), false, "a clipboard that never answers is a failed copy");
assert.ok(Date.now() - started < 1000, "the limit stops the wait");
assert.equal(await copyText("x", 50, undefined), false);
console.log("Clipboard contract passed");
