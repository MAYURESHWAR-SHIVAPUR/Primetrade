const bcrypt = require("bcrypt");
const userModel = require("../model/user"); // Adjust the import path
const jwt = require("jsonwebtoken");
const express = require('express');
const cookieParser = require('cookie-parser');
const Router = express();
const DB_PASS = process.env.DB_PASS;





module.exports.SignUp = async function (req, res) {
    try {
        const { userName, email, password } = req.body;

        if (!userName || !email || !password) {
            res.status(400).json({ error: "All fields are required." });
            return;
        }

        // Generate Salt and Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const users = await userModel.findOne({ email });
        if (users) {
            return res.status(400).json({ error: "User already exists" });
        }

        else {
            // Create New User
            const user = await userModel.create({
                userName,
                email,
                password: hashedPassword
            });

            // Generate Token
            const token = jwt.sign({ email: user.email }, DB_PASS);
            res.cookie("token", token, { maxAge: 30 * 24 * 60 * 60 * 1000 });
            res.status(200).json({ message: "Registration successful! You can now log in.", token });
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Internal Server Error. Please try again." });
    }
};

