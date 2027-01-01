#!/usr/bin/env node
"use strict";
// サイトで読み込むJavaScriptとCSSを public/{js,css}/build/ に生成する
const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");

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

function buildJS() {
    esbuild.buildSync({
        entryPoints: [path.join(rootDir, "public/js/index.js")],
        outfile: path.join(rootDir, "public/js/build/app.js"),
        bundle: true,
        platform: "browser",
        target: "es2015", // 推奨ブラウザはES2015以降
        minify: true,
        charset: "utf8",
        logLevel: "warning"
    });
}

buildCSS();
buildJS();
