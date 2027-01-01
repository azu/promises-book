/**
 * Created by azu on 2014/06/11.
 * LICENSE : MIT
 */
"use strict";
var consoleUI = require("codemirror-console-ui");
module.exports.initialize = function () {
    var attachToElement = consoleUI.attachToElement;
    var codeBlocks = document.querySelectorAll(".executable");
    for (var i = 0; i < codeBlocks.length; i++) {
        var codeBlock = codeBlocks[i];
        var code = codeBlock.getElementsByTagName("code")[0];
        if (!code) {
            continue
        }
        attachToElement(codeBlock, code.textContent);
    }
};
