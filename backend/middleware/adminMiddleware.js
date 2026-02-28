const User = require("../models/user");

const adminOnly = async (req, res, next) => {
  const user = await User.findById(req.user);

  if (user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }

  next();
};

module.exports = adminOnly;