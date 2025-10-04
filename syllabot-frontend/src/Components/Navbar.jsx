import { useSelector, useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import NavbarLogo from "../assets/NavbarLogo.png";
import { logoutUser } from "../Services/authService";
import { logout } from "../features/auth/authSlice";
import "../style.css";

const Navbar = () => {
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onLogout = async () => {
        const res = await logoutUser();
        if(res.message === "Logged out successfully"){
            dispatch(logout());
            navigate("/");
        }
    }

    return (
        <nav className="w-full bg-white shadow-md px-16 py-5 flex items-center justify-between">
            <img
                src={NavbarLogo}
                alt="Logo"
                className="w-[8vw]"
            />
            <div className="flex gap-12 items-center">
                <NavLink
                    to={user?.role === "student" ? "/student" : user?.role === "teacher" ? "/teacher" : "/home"}
                    className={({ isActive }) =>
                        `transition ${isActive ? "text-gray-700 font-semibold underline" : "text-gray-700 hover:text-red-600"
                        }`
                    }
                >
                    Home
                </NavLink>
                <button
                    onClick={onLogout}
                    className="btn-primary"
                >
                    Logout
                </button>
            </div>
        </nav>
    )
}

export default Navbar;