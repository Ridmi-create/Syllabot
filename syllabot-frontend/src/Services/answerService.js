import axios from "axios";
import API_URL from "../config";

export const submitAnswer = async (data) => {
    const res = await axios.post(`${API_URL}/answers`, data, {
        withCredentials: true
    });

    return res.data;
}

export const getAnswerByQuestion = async ({question_id, student_id}) => {
    const res = await axios.get(`${API_URL}/answers`, {
        params: { student_id, question_id },
        withCredentials: true,
    });

    return res.data;
}