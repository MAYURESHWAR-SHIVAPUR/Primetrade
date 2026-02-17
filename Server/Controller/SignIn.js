const userSchema = require("../Model/User");
const bcrypt = require('bcrypt');
const { generate_tokens, decodeToken } = require("../Config/token");


module.exports.SignIn = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ msg: "Email and password are required" });
    }

    try {
        const user = await userSchema.findOne({ email });
        if (user) {
            bcrypt.compare(password, user.password, (err, result) => {

                if (result) {
                    const token = generate_tokens(user);
                    res.cookie("token", token, {
                        httpOnly: true,          // Can't access via JS
                        secure: true,            // Only over HTTPS
                        sameSite: "Strict",      // Prevent CSRF (or "Lax")
                        maxAge: process.env.maxAge * 24 * 60 * 60 * 1000 // 1 day
                    });
                    res.status(200).json({ token: token });
                }
                else {
                    return res.status(401).json({ msg: "Email or password was incorrect" });
                }
            });
        }
    } catch (error) {
        res.status(401).json(`There was an error  :${error}`);
    }
}

