const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const adminOnly = require("../middleware/adminMiddleware");

const {
  createPost,
  getPosts,
  deletePost
} = require("../controllers/postController");

router.get("/", getPosts);
router.post("/", protect, upload.single("image"), createPost);
router.delete("/:id", protect, adminOnly, deletePost);

module.exports = router;