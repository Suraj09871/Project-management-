const Comment = require("../models/Comment");
const Task = require("../models/Task");

// @desc    Add a comment to a task
// @route   POST /api/comments
// @access  Private
const addComment = async (req, res, next) => {
  try {
    const { text, task } = req.body;

    if (!text || !task) {
      res.status(400);
      throw new Error("Please provide comment text and task id");
    }

    const taskExists = await Task.findById(task);

    if (!taskExists) {
      res.status(404);
      throw new Error("Task not found");
    }

    const comment = await Comment.create({
      text,
      task,
      user: req.user._id,
    });

    const populatedComment = await comment.populate("user", "name email");

    res.status(201).json(populatedComment);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all comments for a task
// @route   GET /api/comments/:taskId
// @access  Private
const getCommentsByTask = async (req, res, next) => {
  try {
    const comments = await Comment.find({ task: req.params.taskId })
      .populate("user", "name email")
      .sort({ createdAt: 1 });

    res.json(comments);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a comment
// @route   DELETE /api/comments/:id
// @access  Private
const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      res.status(404);
      throw new Error("Comment not found");
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error("Not authorized to delete this comment");
    }

    await comment.deleteOne();
    res.json({ message: "Comment removed" });
  } catch (error) {
    next(error);
  }
};

module.exports = { addComment, getCommentsByTask, deleteComment };
