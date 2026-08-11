"use client";
import React, { useState } from "react";
import AddDisease from "./AddDisease";
import AllDiseases from "./AllDiseases";

export default function DiseaseComponent() {
  const [display, updateDisplay] = useState("AddDisease");

  const renderComponent = () => {
    switch (display) {
      case "AddDisease":
        return <AddDisease />;
      case "AllDiseases":
        return <AllDiseases />;
      default:
        return <AddDisease />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6 text-white">
      
      {/* Tabs */}
      <div className="flex justify-center mb-8 gap-5">
        <button
          onClick={() => updateDisplay("AddDisease")}
          className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-md ${
            display === "AddDisease"
              ? "bg-white/10 border border-purple-500 text-purple-300 shadow-purple-500/50"
              : "bg-white/5 hover:bg-white/10 hover:text-purple-300"
          }`}
        >
          ➕ Add Disease
        </button>

        <button
          onClick={() => updateDisplay("AllDiseases")}
          className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-md ${
            display === "AllDiseases"
              ? "bg-white/10 border border-blue-500 text-blue-300 shadow-blue-500/50"
              : "bg-white/5 hover:bg-white/10 hover:text-blue-300"
          }`}
        >
          📄 View All Diseases
        </button>
      </div>

      {/* Content Area */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 shadow-2xl max-w-5xl mx-auto">
        {renderComponent()}
      </div>
    </div>
  );
}
