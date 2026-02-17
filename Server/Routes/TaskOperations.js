const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../Controller/Tasks");

router.post("/", createTask);
router.get("/", getTasks);
router.put("/update/:text", updateTask);
router.delete("/delete", deleteTask);

module.exports = router;
