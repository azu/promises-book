"use strict";
const baseConfig = require("./eslint.config.js");

module.exports = [
    ...baseConfig,
    {
        "rules": {
            "indent": "off",
            "no-undef": "off",
            "no-unused-vars": "off"
        }
    }
];
