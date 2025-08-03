import assert from "assert";
import { safeHead } from "../src/safeHead.js";

assert.strictEqual(safeHead("🇬🇧", 1), "🇬");
assert.strictEqual(safeHead("hello", 2), "he");

console.log("All tests passed!");
