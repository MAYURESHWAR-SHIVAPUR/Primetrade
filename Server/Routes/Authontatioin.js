const express = require('express');
const routes = express.Router();
const { updateProfile } = require("../Controller/UpdateProfile");
// const {SignIn} = require("../Controller/SignIn");
// const { SignUp } = require("../Controller/SignUp");

const { signIn: SignIn, signUp: SignUp } = require("../Controller/Sign");

routes.get("/", (req, res) => {
    res.status(200).send("Everything is login sign up");
});

routes.post("/signUp", SignUp);   // done
routes.post("/signIn", SignIn);
routes.post("/signOut", (req, res) => {
    res.status(200).send("Sign Out");
});

routes.post("/updateProfile", updateProfile);

module.exports = routes;