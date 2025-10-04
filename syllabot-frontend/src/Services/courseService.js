import axios from "axios";
import API_URL from "../config";

// Create new course (title + pdf)
export const createCourse = async (courseData) => {
  const formData = new FormData();
  formData.append("title", courseData.title);
  formData.append("pdf", courseData.pdf);

  const res = await axios.post(`${API_URL}/courses`, formData, {
    withCredentials: true,
  });

  return res.data;
};

// Fetch all courses
export const getCourses = async () => {
  const res = await axios.get(`${API_URL}/courses`, {
    withCredentials: true,
  });
  return res.data;
};

// Fetch courses by teacher
export const getCoursesByTeacher = async (teacherId) => {
  const res = await axios.get(`${API_URL}/courses/teacher/${teacherId}`, {
    withCredentials: true,
  });

  return res.data;
};

export const getCourseById = async (courseId) => {
  const res =  await axios.get(`${API_URL}/courses/${courseId}`, {
    withCredentials: true
  });

  return res.data;
}
