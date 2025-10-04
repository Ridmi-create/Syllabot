import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const verifyToken = (req, res, next) => {
  const token = req.cookies.token; 
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.userRole = decoded.role;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized! Invalid token" });
  }
};

export const isTeacher = (req, res, next) => {
  if (req.userRole === "teacher") {
    return next();
  }
  return res.status(403).json({ message: "Require Teacher Role!" });
};

export const isStudent = (req, res, next) => {
  if (req.userRole === "student") {
    return next();
  }
  return res.status(403).json({ message: "Require Student Role!" });
};
