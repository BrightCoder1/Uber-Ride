import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { CaptainDataContext } from "../context/CaptainContext.jsx"


const CaptainLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { captain, setCaptain } = useContext(CaptainDataContext)
    const navigate = useNavigate()


    const handleSubmit = async (e) => {
        e.preventDefault();

        const captainData = {
            email: email,
            password
        };

        try {
            const response = await axios.post(
                `${import.meta.env.VITE_BASE_URL}/captains/login`,
                captainData
            );

            console.log(response.data.message)
            if (response.status === 200) {
                const data = response.data;
                setCaptain(data.captain)
                localStorage.setItem('token', data.token)
                alert(data.message)
                navigate("/captainhome")
            }

            setEmail('')
            setPassword('')
        } catch (error) {
            console.log(error)
        }

    };

    return (
        <div className="h-screen w-full bg-gray-100 flex flex-col px-6 pt-8">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold">Uber</h1>

                <Link
                    to="/"
                    className="text-sm bg-black text-white px-4 py-2 rounded-lg"
                >
                    Home
                </Link>
            </div>

            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>

                {/* Email */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Captain Email
                    </label>
                    <input
                        type="email"
                        placeholder="captain@email.com"
                        className="w-full bg-gray-200 rounded-lg px-4 py-3 outline-none"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                {/* Password */}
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

                {/* Button */}
                <button
                    type="submit"
                    className="w-full bg-black text-white py-3 rounded-lg font-medium mt-2"
                >
                    Login as Captain
                </button>
            </form>

            {/* Signup */}
            <Link
                to="/captain-signup"
                className="text-blue-600 text-sm mt-4"
            >
                Create new Captain Account
            </Link>

            {/* Switch to User */}
            <div className="mt-6">
                <Link
                    to="/login"
                    className="block w-full text-center bg-yellow-500 text-white py-3 rounded-lg font-medium"
                >
                    Sign in as User
                </Link>
            </div>

        </div>
    );
};

export default CaptainLogin;