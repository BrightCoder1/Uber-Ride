import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserDataContext } from "../context/UserContext";
import { ToastContainer, toast } from 'react-toastify';

const UserSignup = () => {
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const { user, setUser } = React.useContext(UserDataContext);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newData = {
            fullname: {
                firstname,
                lastname
            },
            email,
            password
        }

        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`, newData);

        if (response.status === 201) {
            const user = response.data;
            setUser(user);
            localStorage.setItem("token", user.token);
            alert("User registered successfully!");

            navigate("/home");
        } else {
            alert("Failed to register user. Please try again.");
        }
    };

    return (
        <div className="h-screen w-full bg-gray-100 flex flex-col px-6 pt-8">
            <ToastContainer/>
            <h1 className="text-2xl font-semibold mb-8">Uber</h1>

            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>

                <div>
                    <label className="block text-sm font-medium mb-2">
                        What's your name
                    </label>

                    <div className="flex gap-3">
                        <input
                            type="text"
                            placeholder="First name"
                            className="w-1/2 bg-gray-200 rounded-lg px-4 py-3 outline-none"
                            value={firstname}
                            onChange={(e) => setFirstname(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Last name"
                            className="w-1/2 bg-gray-200 rounded-lg px-4 py-3 outline-none"
                            value={lastname}
                            onChange={(e) => setLastname(e.target.value)}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">
                        What's your email
                    </label>
                    <input
                        type="email"
                        placeholder="email@example.com"
                        className="w-full bg-gray-200 rounded-lg px-4 py-3 outline-none"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">
                        Enter Password
                    </label>
                    <input
                        type="password"
                        placeholder="password"
                        className="w-full bg-gray-200 rounded-lg px-4 py-3 outline-none"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-black text-white py-3 rounded-lg font-medium mt-2"
                >
                    Sign Up
                </button>
            </form>

            <p className="text-sm mt-4">
                New here?{" "}
                <Link to="/login" className="text-blue-600">
                    User Login
                </Link>
            </p>

            <div className="mt-6">
                <Link
                    to="/captain-login"
                    className="block w-full text-center bg-green-500 text-white py-3 rounded-lg font-medium"
                >
                    Sign in as Captain
                </Link>
            </div>

        </div>
    );
};

export default UserSignup;