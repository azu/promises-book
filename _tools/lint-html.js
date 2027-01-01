#!/usr/bin/env node
"use strict";
// index.html の内部リンクと、本文に直接書かれたサンプルコードの構文をチェックする
const fs = require("node:fs");
const path = require("node:path");
const { checkInternalLinks } = require("../test/html/missing-internal-link");
const { checkInlineScript } = require("../test/inline-script/inline-script-tester");

const rootDir = path.join(__dirname, "..");
const linkErrors = checkInternalLinks(fs.readFileSync(path.join(rootDir, "index.html"), "utf-8"));
linkErrors.forEach((error) => console.error(error.message));
const scriptErrors = checkInlineScript(rootDir);
if (linkErrors.length > 0 || scriptErrors.length > 0) {
    console.error(`Found lint error: ${linkErrors.length + scriptErrors.length}`);
    process.exitCode = 1;
}
