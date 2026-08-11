"use client";
import React, { useState } from "react";
import AddDoctor from "./AddDoctor";
import AllDoctors from "./AllDoctors";

export default function DoctorComponent() {
  const [display, setDisplay] = useState("AddDoctor");

  const renderComponent = () => {
    switch (display) {
      case "AddDoctor":
        return <AddDoctor />;
      case "AllDoctors":
        return <AllDoctors />;
      default:
        return <AddDoctor />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6 text-white">
      
      {/* Tabs */}
      <div className="flex justify-center mb-8 gap-5">

        {/* Add Doctor Button */}
        <button
          onClick={() => setDisplay("AddDoctor")}
          className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-md ${
            display === "AddDoctor"
              ? "bg-white/10 border border-purple-500 text-purple-300 shadow-purple-500/50"
              : "bg-white/5 hover:bg-white/10 hover:text-purple-300"
          }`}
        >
          ➕ Add Doctor
        </button>

        {/* View All Doctors Button */}
        <button
          onClick={() => setDisplay("AllDoctors")}
          className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-md ${
            display === "AllDoctors"
              ? "bg-white/10 border border-blue-500 text-blue-300 shadow-blue-500/50"
              : "bg-white/5 hover:bg-white/10 hover:text-blue-300"
          }`}
        >
          📄 View All Doctors
        </button>
      </div>

      {/* Content Box */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 shadow-2xl max-w-5xl mx-auto">
        {renderComponent()}
      </div>
    </div>
  );
}
