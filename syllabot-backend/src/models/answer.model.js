import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Answer = sequelize.define("Answer", {
  answer: { type: DataTypes.TEXT, allowNull: false },
  score: { type: DataTypes.INTEGER },
  feedback: { type: DataTypes.TEXT},
});

export default Answer;
