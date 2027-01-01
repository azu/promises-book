"use strict";
const assert = require("assert");
const { mock } = require("node:test");
const xhr = require("../src/sequence/promise-foreach-xhr");
describe("promise-reduce-chain", () => {
    beforeEach(() => {
        let lock = true;
        mock.method(xhr.request, "comment", () => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    lock = false;
                    resolve(1);
                }, 50);
            });
        });
        mock.method(xhr.request, "people", () => {
            return new Promise((resolve, reject) => {
                if (!lock) {
                    resolve(2);
                } else {
                    reject(new Error("promise is locked"));
                }
            });
        });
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
