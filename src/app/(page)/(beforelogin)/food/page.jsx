"use client";

import Footer from "@/components/beforeLogin/Footer";
import Header from "@/components/beforeLogin/Header";
import FoodCard from "@/components/Food/Foodcard";
import FoodModal from "@/components/Food/FoodModal";
import React, { useEffect, useState } from "react";

export default function Page() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchDisease = async () => {
      try {
        const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/food/get");
        const foodData = await res.json();

        // Detect response format
        let items = Array.isArray(foodData)
          ? foodData
          : Array.isArray(foodData.data)
          ? foodData.data
          : [];

        // Reverse to get latest first
        setData(items.reverse());
        console.log(items);
      } catch (error) {
        console.error("Error fetching diseases:", error);
      }
    };

    fetchDisease();
  }, []);

  return (
    <div className="min-h-screen bg-[#0c0f1a] text-white">
      <Header />

      <section className="px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-blue-400 drop-shadow-md">
            🍽️ Featured Foods
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Explore the latest foods added to our database.
          </p>
        </div>

        {/* FLEX CONTAINER CENTERED */}
        <div className="flex justify-center">
          <div
            className="
            flex flex-wrap justify-center items-center 
            gap-10
            max-w-full
          "
          >
            {data.map((item) => (
              <div key={item._id}>
                <FoodCard data={item} />
                <FoodModal data={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
