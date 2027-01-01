#!/usr/bin/env node
"use strict";
// サイトで読み込むJavaScriptとCSSを public/{js,css}/build/ に生成する
const fs = require("node:fs");
const path = require("node:path");
const { pipeline } = require("node:stream/promises");
const browserify = require("browserify");

const rootDir = path.join(__dirname, "..");
const cssFiles = [
    "node_modules/codemirror/lib/codemirror.css",
    "public/css/mirror-console-component.css",
    "public/css/overload.css"
];

function buildCSS() {
    const destDir = path.join(rootDir, "public/css/build");
    fs.mkdirSync(destDir, { recursive: true });
    const contents = cssFiles.map((filePath) => fs.readFileSync(path.join(rootDir, filePath), "utf-8"));
    fs.writeFileSync(path.join(destDir, "all.css"), contents.join("\n"));
}

async function buildJS() {
    const destDir = path.join(rootDir, "public/js/build");
    fs.mkdirSync(destDir, { recursive: true });
    await pipeline(
        browserify(path.join(rootDir, "public/js/index.js")).bundle(),
        fs.createWriteStream(path.join(destDir, "app.js"))
    );
}

buildCSS();
buildJS().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
