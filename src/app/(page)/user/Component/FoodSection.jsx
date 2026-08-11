"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import FoodCard from "@/components/Food/Foodcard";
import FoodModal from "@/components/Food/FoodModal";

export default function FoodSection() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const getFoods = async () => {
      try {
        const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/food/get");
        if (!res.ok) throw new Error(`API error: ${res.status}`);

        const detail = await res.json();
        const arr = Array.isArray(detail) ? detail : detail?.data || [];
        setData(arr.slice(-4)); // latest 4 foods
      } catch (err) {
        console.error("Failed to fetch foods:", err);
      }
    };

    getFoods();
  }, []);

  return (
    <section className="px-6 py-12 bg-gradient-to-b from-gray-950 to-black text-white">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-blue-400">🍽️ Featured Foods</h1>
        <p className="mt-1 text-sm text-gray-400">
          Explore the latest foods added to our database.
        </p>
      </header>

      {/* Horizontal Scroll Section */}
      <div
        className="
          flex gap-6 overflow-x-auto pb-4 
          scrollbar-hide snap-x snap-mandatory
        "
      >
        {data.map((d) => (
          <div key={d._id} className="snap-center flex flex-col items-center">
            {/* Food Card */}
            <FoodCard data={d} />

            {/* Modal (fixed) */}
            <FoodModal data={d} />
          </div>
        ))}

        {/* More Foods Card */}
        <MoreFoodCard />
      </div>
    </section>
  );
}

function MoreFoodCard() {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push("/user/food")}
      className="
        group cursor-pointer w-xs flex-shrink-0 snap-center
        rounded-2xl p-6 bg-gradient-to-br from-blue-900/50 to-purple-700/40 
        border border-blue-500/30 backdrop-blur-xl
        flex items-center justify-center flex-col gap-3
        shadow-lg shadow-blue-900/20 hover:shadow-purple-500/30
        hover:scale-[1.04] transition-all duration-300
      "
    >
      <div className="text-4xl group-hover:scale-110 transition">🔍</div>

      <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent text-center">
        Explore All Foods
      </h2>

      <p className="text-gray-300 text-sm text-center">
        Discover more foods with complete nutrition & benefits.
      </p>

      <button
        className="
          mt-3 px-5 py-2 rounded-lg
          bg-white/90 text-blue-800 font-semibold text-sm
          shadow-md hover:bg-white transition-all
        "
      >
        View All
      </button>
    </div>
  );
}
