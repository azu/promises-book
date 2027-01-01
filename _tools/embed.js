#!/usr/bin/env node
"use strict";
// 本文から include するサンプルコードを Ch*/embed/ に生成する
const fs = require("node:fs");
const path = require("node:path");
const { globbySync } = require("globby");
const inlining = require("inlining-node-require");

const rootDir = path.join(__dirname, "..");
const patterns = ["Ch*/src/**/*.js", "Ch*/lib/*.js", "Ch3_Testing/test/*.js"];

function formatCode(code) {
    // power-assert -> assert
    // strict use strict
    return code
        .replace(/require\(["']power-assert["']\)/g, "require(\"assert\")")
        .replace(/["']use strict["'];?\n/g, "");
}

// Ch*/src/foo.js -> Ch*/embed/embed-foo.js
// Ch*/src/dir/foo.js -> Ch*/embed/embed-foo.js
function getEmbedPath(filePath) {
    const [chapterDir] = filePath.split("/");
    return path.join(rootDir, chapterDir, "embed", `embed-${path.basename(filePath)}`);
}

for (const filePath of globbySync(patterns, { cwd: rootDir })) {
    const embedPath = getEmbedPath(filePath);
    fs.mkdirSync(path.dirname(embedPath), { recursive: true });
    fs.writeFileSync(embedPath, formatCode(inlining(path.join(rootDir, filePath))));
}
