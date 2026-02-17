const bcrypt = require("bcrypt"); 
const userModel = require("../model/user"); // Adjust path
const jwt = require("jsonwebtoken");
const express = require('express');
const Router = express();
const DB_PASS = process.env.DB_PASS;

// Middleware to verify JWT token from cookies (optional but recommended)
const authenticateUser = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: "Unauthorized. No token provided." });

    const decoded = jwt.verify(token, DB_PASS);
    req.userEmail = decoded.email; // Save email for later queries
    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ error: "Unauthorized. Invalid token." });
  }
};

module.exports.updateProfile = [
  authenticateUser, // add authentication
  async (req, res) => {
    try {
      const { name, password } = req.body;

      if (!name && !password) {
        return res.status(400).json({ error: "At least one field (name or password) is required to update." });
      }

      const user = await userModel.findOne({ email: req.userEmail });
      if (!user) return res.status(404).json({ error: "User not found." });

      // Update name if provided
      if (name) user.userName = name;

      // Update password if provided
      if (password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
      }

      await user.save();

      res.status(200).json({ message: "Profile updated successfully." });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Internal Server Error. Please try again." });
    }
  }
];
