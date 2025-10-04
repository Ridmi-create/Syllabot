import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Course = sequelize.define("Course", {
  title: { type: DataTypes.STRING, allowNull: false },
  pdfPath: { type: DataTypes.STRING },
  pdfText: { type: DataTypes.TEXT("long")},
});

export default Course;
