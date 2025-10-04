import { useState, useEffect } from "react";
import { submitAnswer, getAnswerByQuestion } from "../Services/answerService";
import useTypingEffect from "../Hooks/useTypingEffect";

const TYPING_SPEED_MS = 30;

const AnswerQuestionForm = ({ questionId, courseId, studentId }) => {
  const [answer, setAnswer] = useState("");
  const [evaluation, setEvaluation] = useState(null); // backend answer + feedback
  const [loading, setLoading] = useState(false);

  const { displayedText: displayedFeedback, startTyping, showText } = useTypingEffect("", TYPING_SPEED_MS);

  useEffect(() => {
    setAnswer("");
    setEvaluation(null);
  }, [questionId]);

  useEffect(() => {
    const fetchAnswer = async () => {
      try {
        const res = await getAnswerByQuestion({ question_id: questionId, student_id: studentId });
        if (res) {
          setEvaluation(res);
          setAnswer(res.answer || "");
          showText(res.feedback || "");
        }
      } catch (err) {
        console.error("Error fetching answer:", err);
      }
    };
    fetchAnswer();
  }, [questionId, studentId]);

  const handleSubmit = async () => {
    if (!answer.trim()) return;
    showText("");

    setLoading(true);
    try {
      const res = await submitAnswer({
        question_id: questionId,
        course_id: courseId,
        student_id: studentId,
        answer,
      });

      setEvaluation(res);
      startTyping(res.feedback);
    } catch (err) {
      console.error("Error submitting answer:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-4 w-full">
      {!evaluation ? (
        <>
          <textarea
            className="w-full p-2 border rounded mb-2"
            rows={3}
            placeholder="Type your answer here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Answer"}
          </button>
        </>
      ) : (
        <div className="p-2 border rounded">
          <h3 className="font-semibold mb-1">Your Answer:</h3>
          <p className="mb-2">{evaluation.answer}</p>

          <div className="bg-gray-100 p-4">
            <h3 className="font-semibold mb-1">Feedback:</h3>
            <p className="whitespace-pre-line">{displayedFeedback}</p>
          </div>

          {evaluation.score !== undefined && (
            <p className="mt-4 font-bold text-red-600">Score: {evaluation.score}</p>
          )}

          <textarea
            className="w-full p-2 border rounded mt-4"
            rows={3}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mt-2"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Answer"}
          </button>
        </div>
      )}
    </div>
  );
};

export default AnswerQuestionForm;
