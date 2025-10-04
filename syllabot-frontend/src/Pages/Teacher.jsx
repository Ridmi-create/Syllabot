import React, { useEffect, useState } from "react";
import CourseCard from "../Components/CourseCard";
import Header from "../Components/Header";
import { createCourse } from "../Services/courseService";
import { useSelector, useDispatch } from "react-redux";
import { fetchCoursesByTeacher, addCourse } from "../features/courses/courseSlice";

const TeacherCourses = () => {
  const [title, setTitle] = useState("");
  const [pdf, setPdf] = useState(null);
  const user = useSelector((state) => state.auth.user);
  const { list: courses, status } = useSelector((state) => state.courses);
  const dispatch = useDispatch();

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchCoursesByTeacher(user.id));
    }
  }, [dispatch, user]);

  // Handle new course submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !pdf) return alert("Please fill all fields");

    try {
      const newCourse = {title: title, pdf: pdf};
      const res = await createCourse(newCourse);
      setTitle("");
      setPdf(null);
      await dispatch(addCourse(res));
    } catch (err) {
      console.error("Error uploading course:", err);
    }
  };

  return (
    <div>
      <Header />
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">My Courses</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10 ">
          {courses.length > 0 ? (
            courses.map((course, index) => (
              <CourseCard
                key={index}
                course = {course}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No courses available.
            </p>
          )}
        </div>

        {/* Add New Course Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow rounded-2xl py-6 space-y-4 border-2 bg-gray-900 border-gray-300 flex flex-col items-center pb-10 mb-10"
        >
          <h2 className="text-xl font-semibold text-center">Add New Course</h2>

          <div className="w-3/4 flex flex-row justify-around items-center">
            <label htmlFor="courseTitle" className="font-medium ">
              Title
            </label>
            <input
              type="text"
              placeholder="Course Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-2/3 border rounded-lg p-2"
            />
          </div>

          <div className="w-3/4 flex flex-row justify-around items-center pb-4">
            <label htmlFor="coursePdf" className="font-medium">
              PDF
            </label>
            <input
              id="coursePdf"
              type="file"
              accept="application/pdf"
              onChange={(e) => setPdf(e.target.files[0])}
              className="w-2/3 border rounded-lg p-2 text-center"
            />
          </div>

          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Upload Course
          </button>
        </form>
      </div>
    </div>
  );
};

export default TeacherCourses;
