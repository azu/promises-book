"use strict";
const assert = require("assert");
const { mock } = require("node:test");
const xhr = require("../src/multiple-xhr-callback");
describe("multiple-xhr-callback", () => {
    beforeEach(() => {
        mock.method(xhr.request, "comment", (callback) => {
            callback(null, 1);
        });
        mock.method(xhr.request, "people", (callback) => {
            callback(null, 2);
        });
    });
    afterEach(() => {
        mock.restoreAll();
    });
    it("should passing result of request callback", (done) => {
        xhr.main((error, value) => {
            assert.deepEqual(value, [1, 2]);
            done();
        });
    });
});

