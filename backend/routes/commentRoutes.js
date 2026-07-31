const express = require("express");
const router = express.Router();
const {
  addComment,
  getCommentsByTask,
  deleteComment,
} = require("../controllers/commentController");
const { protect } = require("../middleware/authMiddleware");

router.route("/").post(protect, addComment);
router.route("/:taskId").get(protect, getCommentsByTask);
router.route("/:id").delete(protect, deleteComment);

module.exports = router;
