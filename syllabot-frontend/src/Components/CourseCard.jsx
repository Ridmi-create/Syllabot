import courseCardImg from "../assets/TeacherPage/Courses.png";
import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  const handleClick = () => {

  }

  return (
    <Link to={`/courses/${course.id}`} >
      <div onClick={handleClick} className="bg-white shadow rounded-2xl p-4  mb-4 flex flex-col items-center justify-center hover:bg-gray-200 hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer">
        <img
          src={courseCardImg}
          alt="Course"
          className="w-36 h-36 object-cover"
        />
      </div>
      <h2 className="text-lg text-center font-semibold mb-2 hover:text-gray-800 hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer">{course.title}</h2>
    </Link>
  );
};

export default CourseCard;
