#!/usr/bin/env node
"use strict";
// サイトで読み込むJavaScriptとCSSを public/{js,css}/build/ に生成する
const fs = require("node:fs");
const path = require("node:path");
const { build } = require("rolldown");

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
    await build({
        input: path.join(rootDir, "public/js/index.js"),
        platform: "browser",
        transform: {
            target: "es2015" // 推奨ブラウザはES2015以降
        },
        output: {
            file: path.join(rootDir, "public/js/build/app.js"),
            format: "iife",
            minify: true
        }
    });
}

buildCSS();
buildJS().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
