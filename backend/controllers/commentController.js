const Comment = require("../models/Comment");

// Create Comment (Protected)
exports.createComment = async (req, res) => {
  const { text } = req.body;

  try {
    const comment = await Comment.create({
      text,
      post: req.params.postId,
      author: req.user
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Comments By Post
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("author", "name")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};