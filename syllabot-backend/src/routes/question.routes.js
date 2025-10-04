import express from "express";
import { addQuestion, getQuestionsByCourse } from "../controllers/question.controller.js";
import { verifyToken, isTeacher } from "../middleware/authJwt.js";

const router = express.Router();
router.post("/", verifyToken, isTeacher, addQuestion);
router.get("/:courseId", verifyToken, getQuestionsByCourse);

export default router;
