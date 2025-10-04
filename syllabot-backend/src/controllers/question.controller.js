import models from "../models/index.js";
const { Question } = models;

export const addQuestion = async (req, res) => {
  try {
    const { course_id, text } = req.body;
    const question = await Question.create({ course_id, text });
    res.status(201).json(question);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getQuestionsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const questions = await Question.findAll({ where: { course_id: courseId } });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
