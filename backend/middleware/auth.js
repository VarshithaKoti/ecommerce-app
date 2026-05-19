const jwt = require("jsonwebtoken");


// ==========================
// VERIFY TOKEN
// ==========================
const verifyToken = (req, res, next) => {
  try {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, "secretkey");

    req.user = decoded;

    next();

  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};


// ==========================
// ADMIN CHECK
// ==========================
const isAdmin = (req, res, next) => {
  try {

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }

    next();

  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = { verifyToken, isAdmin };