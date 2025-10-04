import axios from "axios";
import API_URL from "../config";

export const getQuestionsByCourse = async (courseId) => {
  const res =  await axios.get(`${API_URL}/questions/${courseId}`, {
    withCredentials: true
  });

  return res.data;
}

export const addQuestion = async (data) => {
  const res =  await axios.post(`${API_URL}/questions`, data, {
    withCredentials: true
  });

  return res.data;
}