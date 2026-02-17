const mongoose = require('mongoose');


const dbgr = require("debug")("development:mongoose");



try {

    mongoose.connect(process.env.moConnection, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    }).then(() => {
        dbgr("connected");
    }).catch(err => {
        dbgr("Cound not connect : " + err);
    });

} catch (error) {
    dbgr("cathch : " + error);
}

module.exports = mongoose.connection;