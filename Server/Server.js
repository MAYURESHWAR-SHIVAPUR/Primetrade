const express = require('express');
const app = express();
const path = require('path');
const userModel = require("./model/User.js");
const db = require('./config/mongoose')

const dotenv = require('dotenv').config();
const dbgr = require('debug')('development:home');
const cors = require('cors');
const mongoose = require("./Config/db");
const routes = require('./Routes/index');
const cookieParser = require("cookie-parser");
const session = require('express-session'); // Make sure this is included


app.use(cors({
    origin: 'http://localhost:5173',  // Replace with frontend URL
    credentials: true  // ✅ Allows cookies to be sent/received
}));


app.use(session({
    secret: 'mySecretKey', // Change this to a strong secret key
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 } // 1-minute expiry for session cookies
}));


app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/", routes);



app.listen(process.env.PORT, () => {
    dbgr("Running on Port " + process.env.PORT);
});