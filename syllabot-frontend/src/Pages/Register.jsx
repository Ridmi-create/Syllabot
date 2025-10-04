import React, { useState } from "react";
import { registerUser } from "../Services/authService";
import "../style.css";

const Register = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        userType: "Student",
    });
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.password !== form.confirmPassword) {
            setMessage("Passwords do not match!");
            setSuccess(false);
            return;
        }

        const res = await registerUser({
            name: form.name,
            email: form.email,
            password: form.password,
            role: form.userType,
        });

        if (res.message && res.message.toLowerCase().includes("success")) {
            setMessage("Registered successfully!");
            setSuccess(true);
        } else {
            setMessage(res.message || "Registration failed!");
            setSuccess(false);
        }

    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-3/6 py-16 mx-4 bg-gradient-to-r from-[#777777] via-[#333333] to-[#777777] flex flex-col items-center justify-center">
                <h1 className="text-3xl font-bold text-center text-white mb-8">Sign Up</h1>
                <form onSubmit={handleSubmit} className="space-y-5 w-2/5 flex flex-col items-center">
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full p-2 mb-4 rounded  focus:ring-2 focus:ring-red-500 hover:ring-red-600 hover:ring-1 outline-none"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full p-2 mb-4 rounded"
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full p-2 mb-4 rounded"
                        required
                    />

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        className="w-full p-2 mb-4 rounded"
                        required
                    />

                    <select
                        name="userType"
                        value={form.userType}
                        onChange={handleChange}
                        className="w-full p-2 mb-4 rounded bg-gray-400 text-gray-800"
                    >
                        <option value="Student">Student</option>
                        <option value="Teacher">Teacher</option>
                    </select>

                    <button
                        type="submit"
                        className="btn-primary"
                    >
                        Register
                    </button>
                    {message && (
                        <div className="mt-4 text-center">
                            <p className={success ? "text-gray-400" : "text-red-400"}>
                                {message}
                            </p>
                            {success && (
                                <a href="/" className="text-blue-400 underline mt-2 block">
                                    Login
                                </a>
                            )}
                        </div>
                    )}
                </form>
            </div>
        </div>

    );
};

export default Register;