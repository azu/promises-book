"use strict";
const assert = require("power-assert");
const loadUser = require("../src/promise-reject");

describe("Promise.reject", () => {
    it("preserves the error and its stack trace", () => {
        return loadUser().then(() => {
            assert.fail("Expected loadUser to reject");
        }, (error) => {
            assert(error instanceof Error);
            assert.strictEqual(error.message, "ユーザーが見つかりません");
            assert(error.stack.includes("loadUser"));
        });
    });
});
