const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  createComment,
  getComments
} = require("../controllers/commentController");

router.get("/:postId", getComments);
router.post("/:postId", protect, createComment);

module.exports = router;