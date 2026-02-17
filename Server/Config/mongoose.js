const mongoose = require('mongoose');
const dbgr = require('debug')('development:mongoose');
const config = require("config");

mongoose.connect(`${config.get("MONGODB_URI")}/primetrade`)
    .then(function () {
        dbgr("running");
    })
    .catch(() => {
        dbgr("not running");
    })

module.exports = mongoose.connect;