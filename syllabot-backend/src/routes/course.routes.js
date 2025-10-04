import express from "express";
import { createCourse, getCourses, getCoursesByTeacher, getCourseById, deleteCourse } from "../controllers/course.controller.js";
import { verifyToken, isTeacher } from "../middleware/authJwt.js";
import {upload} from "../middleware/upload.js";

const router = express.Router();
router.post("/", verifyToken, isTeacher,  upload.single("pdf"), createCourse);
router.get("/", verifyToken, getCourses);
router.get("/teacher/:id", getCoursesByTeacher);
router.get("/:id", getCourseById);
router.delete("/:id", deleteCourse);

export default router;
