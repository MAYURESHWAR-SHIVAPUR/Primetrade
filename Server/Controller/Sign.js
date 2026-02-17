const bcrypt = require("bcrypt");
const userModel = require("../model/user");
const jwt = require("jsonwebtoken");
require("dotenv").config();   // <-- YOU SAID I DIDN'T IMPORT IT, NOW IT IS IMPORTED

const DB_PASS = process.env.DB_PASS;


/* ================= SIGN UP ================= */
module.exports.signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      userName: name,
      email,
      password: hashedPassword,
    });

    // ✅ TOKEN WITH ID + EMAIL (YOUR REQUEST)
    const token = jwt.sign(
      { id: user._id, email: user.email },
      DB_PASS
    );

    res.cookie("token", token);

    res.status(201).json({
      message: "User registered successfully",
      token,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


/* ================= SIGN IN ================= */
module.exports.signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // ✅ TOKEN WITH ID + EMAIL (YOUR REQUEST)
    const token = jwt.sign(
      { id: user._id, email: user.email },
      DB_PASS
    );

    res.cookie("token", token);

    res.status(200).json({
      message: "Login successful",
      token,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


/* ================= UPDATE PROFILE ================= */
module.exports.updateProfile = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, DB_PASS);

    const { name, password } = req.body;

    const user = await userModel.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (name) user.userName = name;

    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }

    await user.save();

    res.status(200).json({ message: "Profile updated successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
