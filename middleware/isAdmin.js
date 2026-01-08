const User = require("../model/userModel");

// Admin role middleware
const isAdmin = async (req, res, next) => {
  try {
    // Make sure auth middleware ran first
    if (!req.userId) return res.status(401).json({ message: "Unauthorized" });

    const user = await User.findByPk(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.role !== "admin") {
      return res.status(403).json({ message: "Admin access only" });
    }

    req.user = user; // attach full user to request
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = isAdmin;
