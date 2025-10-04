import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Question = sequelize.define("Question", {
  text: { type: DataTypes.TEXT, allowNull: false }
});

export default Question;
