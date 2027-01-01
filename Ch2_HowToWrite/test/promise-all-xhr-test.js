/**
 * Created by azu on 2014/03/16.
 * LICENSE : MIT
 */
"use strict";
const assert = require("assert");
const { mock } = require("node:test");
const xhr = require("../src/promise-all-xhr");
describe("promise-all-xhr", () => {
    beforeEach(() => {
        mock.method(xhr.request, "comment", () => Promise.resolve(1));
        mock.method(xhr.request, "people", () => Promise.resolve(2));
    });
    afterEach(() => {
        mock.restoreAll();
    });
    it("should passing result of request callback", () => {
        return shouldFulfilled(xhr.main()).then((value) => {
            assert.deepEqual(value, [1, 2]);
        });
    });
});

