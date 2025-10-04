import models from "../models/index.js";
const { Course, Question, User } = models;
import path from "path";
import fs from "fs";
import pdf from "pdf-parse";

export const createCourse = async (req, res) => {
  try {
    const { title } = req.body;
    const teacher_id = req.userId;

    const course = await Course.create({ title, teacher_id });

    const ext = path.extname(req.file.originalname);
    const newFilename = `course_${course.id}${ext}`;
    const oldPath = req.file.path;

    const newPath = path.join(process.cwd(), "src", "uploads", newFilename);

    fs.renameSync(oldPath, newPath);

    const dataBuffer = fs.readFileSync(newPath);
    const data = await pdf(dataBuffer);

    course.pdfText = data.text;
    course.pdfPath = newFilename;

    await course.save();

    res.json(course);
  } catch (err) {
    console.error("Error creating course:", err);
    res.status(500).json({ message: "Error uploading course" });
  }
};


export const getCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({
      include: [
        { model: User, as: "teacher", attributes: ["id", "name", "email"] },
        { model: Question, as: "questions" }
      ]
    });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCoursesByTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    const courses = await Course.findAll({
      where: { teacher_id: id },
    });

    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await Course.findByPk(id);

    const courseData = {
      id: course.id,
      title: course.title,
      pdfUrl: `http://localhost:5000/uploads/${course.pdfPath}`,
    };

    res.json(courseData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


export const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);
    if (!course) return res.status(404).json({ message: "Course not found" });

    // Remove file from local storage
    if (course.pdfPath) {
      const filePath = path.resolve(course.pdfPath);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await course.deleteOne();
    res.json({ message: "Course deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
