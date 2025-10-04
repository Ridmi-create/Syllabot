import express from "express";
import { evaluateAnswer, getAnswersByStudent} from "../controllers/answer.controller.js";
import { verifyToken, isStudent } from "../middleware/authJwt.js";

const router = express.Router();
router.post("/", verifyToken, isStudent, evaluateAnswer);
router.get("/", verifyToken, isStudent, getAnswersByStudent);

export default router;
