const Task = require("../models/Task");
const Project = require("../models/Project");
const Comment = require("../models/Comment");

// @desc    Create a new task under a project
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res, next) => {
  try {
    const { title, description, status, project } = req.body;

    if (!title || !project) {
      res.status(400);
      throw new Error("Please provide task title and project id");
    }

    const projectExists = await Project.findById(project);

    if (!projectExists) {
      res.status(404);
      throw new Error("Project not found");
    }

    if (projectExists.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error("Not authorized to add tasks to this project");
    }

    const task = await Task.create({
      title,
      description,
      status,
      project,
      user: req.user._id,
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all tasks for logged-in user (optionally filter by project)
// @route   GET /api/tasks?project=<projectId>
// @access  Private
const getTasks = async (req, res, next) => {
  try {
    const filter = { user: req.user._id };

    if (req.query.project) {
      filter.project = req.query.project;
    }

    const tasks = await Task.find(filter)
      .populate("project", "name")
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single task by ID
// @route   GET /api/tasks/:id
// @access  Private
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate("project", "name");

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error("Not authorized to view this task");
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task (title, description, status)
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error("Not authorized to update this task");
    }

    task.title = req.body.title || task.title;
    task.description =
      req.body.description !== undefined ? req.body.description : task.description;
    task.status = req.body.status || task.status;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task (and its comments)
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error("Not authorized to delete this task");
    }

    await Comment.deleteMany({ task: task._id });
    await task.deleteOne();

    res.json({ message: "Task and its comments removed" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
