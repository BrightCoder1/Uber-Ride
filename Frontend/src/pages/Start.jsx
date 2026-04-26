import React from "react";
import { Link } from "react-router-dom";

const Start = () => {
    return (
        <div className="h-screen w-full relative">
            <img
                src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad"
                alt="traffic light"
                className="h-full w-full object-cover"
            />

            {/* Logo */}
            <div className="absolute top-6 left-6">
                <h1 className="text-2xl font-semibold text-black">Uber</h1>
            </div>

            {/* Bottom Card */}
            <div className="absolute bottom-0 w-full bg-white p-6 shadow-lg">
                <h2 className="text-xl font-semibold mb-4">
                    Get Started with Uber
                </h2>

                <Link 
                    to="/login" 
                    className="block w-full text-center bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition"
                >
                    Continue
                </Link>
            </div>
        </div>
    );
};

export default Start;