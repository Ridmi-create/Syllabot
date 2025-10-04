import models from "../models/index.js";
import { askAI } from "../middleware/askAI.js";
const { Answer, Question, Course } = models;

export const evaluateAnswer = async (req, res) => {
  try {
    const { student_id, course_id, question_id, answer } = req.body;

    const course = await Course.findByPk(course_id);
    const question = await Question.findByPk(question_id);
    if (!course || !question) {
      return res.status(404).json({ message: "Course or Question not found" });
    }

    const { score, feedback } = await askAI({
      context: course.pdfText,
      question: question.text,
      answer,
    });

    let existingAnswer = await Answer.findOne({
      where: { student_id, question_id },
    });

    if (existingAnswer) {
      existingAnswer.answer = answer;
      existingAnswer.score = score;
      existingAnswer.feedback = feedback;
      await existingAnswer.save();
    } else {
      existingAnswer = await Answer.create({
        student_id,
        question_id,
        answer,
        score,
        feedback,
      });
    }

    res.json(existingAnswer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error evaluating answer" });
  }
};


export const getAnswersByStudent = async (req, res) => {
  try {
    const {student_id, question_id} = req.query;

    const answer = await Answer.findOne({
      where: {
        student_id,
        question_id,
      },
    });

    res.json(answer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
