const express = require('express');
const routes = express.Router();
const user = require("./Authontatioin");
const taskRoutes = require("./TaskOperations");

routes.get("/", (req, res) => {
    res.status(200).send("Everything is working porperly");
});

routes.use("/user", user);
routes.use("/tasks", taskRoutes);

module.exports = routes;