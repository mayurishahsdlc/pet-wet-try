import React from "react";
import { FaPaw, FaStethoscope, FaUserShield } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import FitPez from '../images/icon/FitPez_For_Vets.png';


const MainLandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-white font-poppins">

            {/* Right Side - Content */}
            <div className=" p-10 flex flex-col justify-center items-start text-left space-y-6">
                <div className="pt-3 pl-20 sm:hidden flex items-center justify-center gap-2">
                    <img src={FitPez} onClick={() => navigate("/")} className='cursor-pointer w-16' alt="Pet-Vet logo" />
                    <p className="font-semibold text-base"></p>
                </div>
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-800">
                    Welcome to <span className="text-[#30d5c8]">FitPez</span>
                </h1>
                <p className="text-gray-600 text-lg">
                    Manage your veterinary clinic efficiently and provide the best care for pets.
                </p>

                <ul className="space-y-4 text-sm text-gray-700">
                    <li className="flex items-center gap-3">
                        <FaPaw className="text-[#30d5c8]" /> Track Appointments and Treatments
                    </li>
                    <li className="flex items-center gap-3">
                        <FaStethoscope className="text-[#30d5c8]" /> Connect with Licensed Vets & Nurses
                    </li>
                    <li className="flex items-center gap-3">
                        <FaUserShield className="text-[#30d5c8]" /> Secure and Easy-to-Use Portal
                    </li>
                </ul>

                <button
                    onClick={() => navigate("/signup")}
                    className="mt-6 px-6 py-3 bg-[#30d5c8] text-white text-lg rounded-full shadow-md hover:bg-[#28b3a6] transition duration-300"
                >
                    Register Your Clinic
                </button>

                <p
                    onClick={() => navigate("/login")}
                    className="text-secondary underline hover:text-[#28b3a6] transition duration-200 cursor-pointer"
                >
                    Already Registered? Login
                </p>

            </div>
        </div>
    );
};

export default MainLandingPage;
