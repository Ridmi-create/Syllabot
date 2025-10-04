import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import QuestionItem from "../Components/QuestionItem";
import AddQuestionForm from "../Components/AddQuestionForm";
import AnswerQuestionForm from "../Components/AnswerQuestionForm";
import { getCourseById } from "../Services/courseService";
import { getQuestionsByCourse, addQuestion } from "../Services/question";
import { useSelector } from "react-redux";

const CourseView = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0); // for student slider
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    getCourseById(courseId).then(setCourse);
    getQuestionsByCourse(courseId).then(setQuestions);
  }, [courseId]);

  const handleAddQuestion = async (text) => {
    const newQuestion = await addQuestion({ course_id: courseId, text });
    setQuestions((prev) => [...prev, newQuestion]);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1));
  };

  if (!course) return <p>Loading...</p>;

  return (
    <div>
      <div className="w-full bg-[#BE0D17] h-[10vh] flex items-center justify-center">
        <h1 className="text-3xl font-bold mb-4 text-white">{course.title}</h1>
      </div>

      <div className="p-5 flex flex-row justify-between">
        <div className="w-1/2 sticky top-5 h-[90vh]">
          <iframe
            src={`${course.pdfUrl}#navpanes=0`}
            width="100%"
            height="100%"
            className="border rounded"
            title="Course PDF"
          />
        </div>

        <div className="flex flex-col items-center w-[40vw] mx-4">
          <h2 className="text-xl font-semibold mb-2">Questions</h2>

          {questions.length === 0 ? (
            <p>No questions added yet.</p>
          ) : user?.role === "student" ? (
            <div className="w-full">
  
              <div className="mb-4 w-full border-b pb-2">
                <QuestionItem question={questions[currentIndex]} index={currentIndex} />
                <AnswerQuestionForm
                  questionId={questions[currentIndex].id}
                  studentId={user?.id}
                  courseId={courseId}
                />
              </div>

              <div className="flex justify-between mt-4 w-full">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                >
                  Previous
                </button>
                <span>
                  {currentIndex + 1} / {questions.length}
                </span>
                <button
                  onClick={handleNext}
                  disabled={currentIndex === questions.length - 1}
                  className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          ) : (
            <>
              {questions.map((q, i) => (
                <div key={q.id} className="mb-4 w-full border-b pb-2">
                  <QuestionItem question={q} index={i} />
                  {user?.role === "student" && (
                    <AnswerQuestionForm
                      questionId={q.id}
                      studentId={user?.id}
                      courseId={courseId}
                    />
                  )}
                </div>
              ))}
            </>
          )}
          {user?.role === "teacher" && (
            <AddQuestionForm
              onAdd={handleAddQuestion}
              currentCount={questions.length}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseView;