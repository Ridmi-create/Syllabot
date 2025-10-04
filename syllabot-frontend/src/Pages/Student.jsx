import React, { useEffect, useState } from "react";
import CourseCard from "../Components/CourseCard";
import Header from "../Components/Header";
import { useSelector, useDispatch } from "react-redux";
import { fetchCourses } from "../features/courses/courseSlice";

const Student = () => {
  const { list: courses, status } = useSelector((state) => state.courses);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  return (
    <div>
      <Header />
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Available Courses</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10 ">
          {courses.length > 0 ? (
            courses.map((course, index) => (
              <CourseCard
                key={index}
                course={course}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No courses available.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Student;