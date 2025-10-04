import User from "./user.model.js";
import Course from "./course.model.js";
import Question from "./question.model.js";
import Answer from "./answer.model.js";
import sequelize from "../config/db.js";

// Associations
User.hasMany(Course, { foreignKey: "teacher_id", as: "courses" });
Course.belongsTo(User, { foreignKey: "teacher_id", as: "teacher" });

Course.hasMany(Question, { foreignKey: "course_id", as: "questions" });
Question.belongsTo(Course, { foreignKey: "course_id", as: "course" });

User.hasMany(Answer, { foreignKey: "student_id", as: "answers" });
Answer.belongsTo(User, { foreignKey: "student_id", as: "student" });

Question.hasMany(Answer, { foreignKey: "question_id", as: "answers" });
Answer.belongsTo(Question, { foreignKey: "question_id", as: "question" });

const models = { User, Course, Question, Answer };

export { sequelize };
export default models;
