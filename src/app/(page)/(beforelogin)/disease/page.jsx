"use client";

import Footer from "@/components/beforeLogin/Footer";
import Header from "@/components/beforeLogin/Header";
import DiseaseCard from "@/components/Disease/DiseaseCard";
import DiseaseModal from "@/components/Disease/DiseaseModal";
import React, { useEffect, useState } from "react";

export default function Page() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchDisease = async () => {
      try {
        const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/disease/get");
        const diseaseData = await res.json();

        // Detect response format
        let items = Array.isArray(diseaseData)
          ? diseaseData
          : Array.isArray(diseaseData.data)
          ? diseaseData.data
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
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent drop-shadow-md">
            🩺 Latest Diseases Added
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Explore the most recently added health conditions.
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
                <DiseaseCard  data={item} />
                <DiseaseModal  data={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
