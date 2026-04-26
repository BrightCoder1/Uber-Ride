import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { CaptainDataContext } from "../context/CaptainContext.jsx";

const CaptainSignup = () => {
    const navigate = useNavigate();
    const { setCaptain } = useContext(CaptainDataContext);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [vehicleColor, setVehicleColor] = useState("");
    const [vehiclePlate, setVehiclePlate] = useState("");
    const [vehicleCapacity, setVehicleCapacity] = useState("");
    const [vehicleType, setVehicleType] = useState("");

    const submitHandler = async (e) => {
        e.preventDefault();

        const captainData = {
            fullname: {
                firstname: firstName,
                lastname: lastName,
            },
            email,
            password,
            vehicle: {
                color: vehicleColor,
                plate: vehiclePlate,
                capacity: Number(vehicleCapacity),
                vehicleType,
            },
        };

        try {
            const response = await axios.post(
                `${import.meta.env.VITE_BASE_URL}/captains/register`,
                captainData
            );

            if (response.status === 201) {
                const data = response.data;
                setCaptain(data.captain);
                localStorage.setItem("token", data.token);
                navigate("/captainhome");
            }
        } catch (error) {
            console.log("ERROR:", error.response?.data || error.message);
        }
    };

    return (
        <div className="min-h-screen flex flex-col justify-between bg-white px-6 py-6">

            <div>
                <img
                    className="w-16 mb-6"
                    src="/logo.png"
                    alt="logo"
                />

                <form onSubmit={submitHandler}>

                    <h3 className="text-lg font-semibold mb-2">
                        What's our Captain's name
                    </h3>

                    <div className="flex gap-3 mb-6">
                        <input
                            type="text"
                            placeholder="First name"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-1/2 bg-gray-100 px-4 py-3 rounded-lg text-sm outline-none"
                            required
                        />
                        <input
                            type="text"
                            placeholder="Last name"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="w-1/2 bg-gray-100 px-4 py-3 rounded-lg text-sm outline-none"
                            required
                        />
                    </div>

                    <h3 className="text-lg font-semibold mb-2">
                        What's our Captain's email
                    </h3>

                    <input
                        type="email"
                        placeholder="email@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-gray-100 px-4 py-3 rounded-lg text-sm mb-6 outline-none"
                        required
                    />

                    <h3 className="text-lg font-semibold mb-2">
                        Enter Password
                    </h3>

                    <input
                        type="password"
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-gray-100 px-4 py-3 rounded-lg text-sm mb-6 outline-none"
                        required
                    />

                    <h3 className="text-lg font-semibold mb-2">
                        Vehicle Information
                    </h3>

                    <div className="flex gap-3 mb-4">
                        <input
                            type="text"
                            placeholder="Vehicle Color"
                            value={vehicleColor}
                            onChange={(e) => setVehicleColor(e.target.value)}
                            className="w-1/2 bg-gray-100 px-4 py-3 rounded-lg text-sm outline-none"
                            required
                        />
                        <input
                            type="text"
                            placeholder="Vehicle Plate"
                            value={vehiclePlate}
                            onChange={(e) => setVehiclePlate(e.target.value)}
                            className="w-1/2 bg-gray-100 px-4 py-3 rounded-lg text-sm outline-none"
                            required
                        />
                    </div>

                    <div className="flex gap-3 mb-6">
                        <input
                            type="number"
                            placeholder="Capacity"
                            value={vehicleCapacity}
                            onChange={(e) => setVehicleCapacity(e.target.value)}
                            className="w-1/2 bg-gray-100 px-4 py-3 rounded-lg text-sm outline-none"
                            required
                        />
                        <select
                            value={vehicleType}
                            onChange={(e) => setVehicleType(e.target.value)}
                            className="w-1/2 bg-gray-100 px-4 py-3 rounded-lg text-sm outline-none"
                            required
                        >
                            <option value="" disabled>Select Type</option>
                            <option value="car">Car</option>
                            <option value="auto">Auto</option>
                            <option value="bike">Bike</option>
                        </select>
                    </div>

                    <button className="w-full bg-black text-white py-3 rounded-lg text-lg font-medium">
                        Create Captain Account
                    </button>
                </form>

                <p className="text-center mt-4 text-sm">
                    Already have a account?{" "}
                    <Link to="/captain-login" className="text-blue-600">
                        Login here
                    </Link>
                </p>
            </div>

            <p className="text-[10px] text-gray-500 text-center">
                This site is protected by reCAPTCHA and Google policies.
            </p>
        </div>
    );
};

export default CaptainSignup;