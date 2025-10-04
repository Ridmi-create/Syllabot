import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Student from "./Pages/Student";
import Teacher from "./Pages/Teacher";
import ProtectedRoute from "./Components/ProtectedRoute";
import Navbar from "./Components/Navbar";
import CourseView from "./Pages/CourseView";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<Layout />}>
          <Route
            path="/student"
            element={
              <ProtectedRoute role="student">
                <Student />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route element={<Layout />}>
          <Route
            path="/teacher"
            element={
              <ProtectedRoute role="teacher">
                <Teacher />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route element={<Layout />}>
          <Route path="/courses/:courseId" element={<CourseView />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
