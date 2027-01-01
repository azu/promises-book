"use strict";
const fs = require("fs");
const pather = require("path");
const vm = require("vm");
const { globbySync } = require("globby");
// http://www.regexr.com/38t47
const inlineCodeReg = /\[source.*?javascript\]\n[\s\S]*?----([\s\S]*?)----/gm;
const includeCodeReg = /include::/;
const skipContentPattern = /Syntax Error/;
function trimIncludeCode(code) {
    const replaceRegExp = /include::.*/g;
    const trimedCode = code.replace(replaceRegExp, "");
    return trimedCode.trim();
}
function pickupContent(content) {
    const results = [];
    let matches;
    while ((matches = inlineCodeReg.exec(content)) !== null) {
        const code = matches[1];
        if (includeCodeReg.test(code)) {
            const trimedCode = trimIncludeCode(code);
            if (trimedCode.length > 0) {
                results.push(trimedCode);
            }
        } else {
            results.push(code);
        }
    }
    return results;
}
function parseContents(content, filePath) {
    // skip
    if (skipContentPattern.test(content)) {
        return;
    }
    try {
        // 実行はせずに構文だけをチェックする
        new vm.Script(content);
    } catch (error) {
        error.filePath = filePath;
        error.fileContent = content;
        return error;
    }
}

function printErrors(errors) {
    errors.forEach((error) => {
        console.error(">> filePath : " + error.filePath + "\n"
                + "----\n" + error.fileContent.trim() + "\n----\n",
        error,
        "\n\n"
        );
    });
}

module.exports.checkInlineScript = function checkInlineScript(rootPath) {
    const filePathList = globbySync("**/*.adoc", {
        cwd: rootPath,
        absolute: true,
        ignore: ["**/node_modules/**", "vendor/**"]
    });
    const errors = filePathList.flatMap((filePath) => {
        return pickupContent(fs.readFileSync(filePath, "utf-8"))
            .map((content) => parseContents(content, filePath))
            .filter((error) => error instanceof Error);
    });
    printErrors(errors);
    return errors;
};
