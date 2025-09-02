const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.adminAuth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    req.user = user; // ✅ attach full user to req
    next();
  } catch (error) {
    console.error("Admin auth error:", error);
    res.status(401).json({ message: "Unauthorized" });
  }
};
