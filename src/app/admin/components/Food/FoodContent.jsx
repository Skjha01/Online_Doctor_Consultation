"use client";
import React, { useState } from "react";
import AddFood from "./AddFood";
import AllFoods from "./AllFood";

export default function FoodComponent() {
  const [display, updateDisplay] = useState("AddFood");

  const renderComponent = () => {
    switch (display) {
      case "AddFood":
        return <AddFood />;
      case "AllFoods":
        return <AllFoods />;
      default:
        return <AddFood />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6 text-white">
      
      {/* Tabs */}
      <div className="flex justify-center mb-8 gap-5">
        
        {/* Add Food Button */}
        <button
          onClick={() => updateDisplay("AddFood")}
          className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-md ${
            display === "AddFood"
              ? "bg-white/10 border border-purple-500 text-purple-300 shadow-purple-500/50"
              : "bg-white/5 hover:bg-white/10 hover:text-purple-300"
          }`}
        >
          🍎 Add Food
        </button>

        {/* All Foods Button */}
        <button
          onClick={() => updateDisplay("AllFoods")}
          className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-md ${
            display === "AllFoods"
              ? "bg-white/10 border border-blue-500 text-blue-300 shadow-blue-500/50"
              : "bg-white/5 hover:bg-white/10 hover:text-blue-300"
          }`}
        >
          📄 View All Foods
        </button>
      </div>

      {/* Content Box */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 shadow-2xl max-w-5xl mx-auto">
        {renderComponent()}
      </div>
    </div>
  );
}
