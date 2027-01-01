"use strict";
// tag::example[]
function loadUser() {
    return Promise.reject(new Error("ユーザーが見つかりません"));
}
// end::example[]

module.exports = loadUser;
