import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { UserDataContext } from "../context/UserContext"
import { useNavigate } from "react-router-dom"

const UserLogin = () => {
  const [emmail, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [userData, setUserData] = useState({})

  const { user, setUser } = useContext(UserDataContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userData = {
      email: emmail,
      password: password
    }

    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`, userData)

    if (response.status === 200) {
      const data = response.data
      setUser(data.user)
      localStorage.setItem("token", data.token)
      navigate("/home")
    } else {
      alert("Login failed")
    }
  }

  return (
    <div className="h-screen w-full bg-gray-100 flex flex-col px-6 pt-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Uber</h1>

        {/* Home Button */}
        <Link
          to="/"
          className="text-sm bg-black text-white px-4 py-2 rounded-lg"
        >
          Home
        </Link>
      </div>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>

        <div>
          <label className="block text-sm font-medium mb-2">
            What's your email
          </label>
          <input
            type="email"
            placeholder="email@example.com"
            className="w-full bg-gray-200 rounded-lg px-4 py-3 outline-none"
            value={emmail}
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
          Login
        </button>
      </form>

      {/* Create Account */}

      <Link
        to="/signup"
        className="text-blue-600 text-sm mt-4"
      >
        Create new Account'User
      </Link>

      {/* Captain Button */}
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

export default UserLogin;