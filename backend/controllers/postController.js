const Post = require("../models/Post");
const cloudinary = require("../config/cloudinary");

/* ===============================
   CREATE POST (WITH IMAGE)
================================= */
const createPost = async (req, res) => {
  try {
    let imageUrl = "";

    if (req.file) {
      const b64 = Buffer.from(req.file.buffer).toString("base64");
      const dataURI = "data:" + req.file.mimetype + ";base64," + b64;

      const result = await cloudinary.uploader.upload(dataURI, {
        folder: "problem_posts",
      });

      imageUrl = result.secure_url;
    }

    const post = await Post.create({
      title: req.body.title,
      description: req.body.description,
      image: imageUrl,
      author: req.user,
    });

    res.status(201).json(post);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

/* ===============================
   GET ALL POSTS
================================= */
const getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  createPost,
  getPosts,
  deletePost,
};