import React, { useState } from "react";
import { loginUser } from "../Services/authService";
import LoginLeftImage from "../assets/LoginPage/LoginLeftImage.png";
import LoginLogo from "../assets/LoginPage/LoginLogo.png"
import "../style.css";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth/authSlice";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const dispatch = useDispatch();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await loginUser({
            email: email,
            password: password,
        });

        if (res.user) {
            dispatch(loginSuccess(res.user));

            if (res.user.role == "student") {
                navigate("/student");
            }
            if (res.user.role == "teacher") {
                navigate("/teacher");
            }
        }
        else {
            setMessage(res.message || "Login failed!");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-4/6 mx-4 bg-gradient-to-r from-[#777777] via-[#333333] to-[#777777] flex items-center justify-center">
                <div className="relative w-2/5">
                    <img
                        src={LoginLeftImage}
                        alt="Image of executives"
                        className="h-full w-full object-cover"
                    />

                    <img
                        src={LoginLogo}
                        alt="Image of Logo"
                        className="absolute top-4 left-4 z-10 w-24"
                    />
                </div>
                <div className="w-3/5 flex flex-col items-center justify-center">
                    <h1 className="text-3xl font-bold text-center text-white">Welcome</h1>
                    <p className="text-center text-gray-400 mb-10">Login to your account</p>
                    <form onSubmit={handleSubmit} className="space-y-5 flex flex-col items-center">
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-80 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 hover:ring-red-600 hover:ring-1 outline-none"
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-80 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 hover:ring-red-600 hover:ring-1 outline-none"
                            required
                        />

                        <button
                            type="submit"
                            className="btn-primary"
                        >
                            Login
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-400">
                        Don’t have an account?{" "}
                        <a href="/register" className="text-red-500 font-medium hover:underline">
                            Sign up
                        </a>
                    </p>
                    {message && (
                        <div className="mt-4 text-center">
                            {!success && (
                                <p className="text-red-400">
                                    {message}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
