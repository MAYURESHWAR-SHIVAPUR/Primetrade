const Task = require("../Model/Task");

exports.createTask = async (req, res) => {
  try {
    const { text, completed } = req.body;

    const existingtext = await Task.findOne({ text });
    if (existingtext) {
      return res.status(400).json({ message: "Task already exists" });
    }

    const task = await Task.create({
      text,
      completed,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.updateTask = async (req, res) => {
  try {
    const { text } = req.params; // Get the original task text from URL params
    const { text: newText, completed } = req.body; // Get updated data from body

    // Check if trying to update to a text that already exists (excluding current task)
    if (newText && newText !== text) {
      const existingTask = await Task.findOne({ text: newText });
      if (existingTask) {
        return res.status(400).json({ message: "Task with this text already exists" });
      }
    }

    const task = await Task.findOneAndUpdate(
      { text: text }, // Find by original text
      { text: newText, completed }, // Update with new values
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { text } = req.body; // Get text from URL params

    console.log("Deleting task with text:", text);

    // Decode the text in case it has special characters
    const decodedText = decodeURIComponent(text);
    
    const task = await Task.findOneAndDelete({
      text: decodedText
    });

    if (!task) {
      return res.status(404).json({ 
        message: `Task with text "${decodedText}" not found` 
      });
    }

    res.status(200).json({ 
      message: "Task deleted successfully",
      deletedTask: task 
    });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: "Server error" });
  }
};