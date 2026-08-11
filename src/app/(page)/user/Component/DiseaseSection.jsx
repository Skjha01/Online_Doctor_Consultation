"use client";

import DiseaseCard from "@/components/Disease/DiseaseCard";
import DiseaseModal from "@/components/Disease/DiseaseModal";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function DiseaseSection() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchDisease = async () => {
      try {
        const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/disease/get");
        const diseaseData = await res.json();

        // Normalized response
        const arr = Array.isArray(diseaseData)
          ? diseaseData
          : diseaseData?.data || [];

        setData(arr.slice(-4)); // last 4
      } catch (error) {
        console.error("Error fetching diseases:", error);
      }
    };

    fetchDisease();
  }, []);

  return (
    <section className="px-6 py-10 bg-gray-950">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-blue-400">
          🩺 Diseases & Conditions
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          Explore the latest added diseases.
        </p>
      </header>

      <div className="flex gap-6 overflow-x-auto pb-4">
        {data.map((item) => (
          <div key={item._id}>
            <DiseaseCard data={item} />
            <DiseaseModal data={item} />
          </div>
        ))}

        <MoreDiseasesCard />
      </div>
    </section>
  );
}

/* ----------------------------------------------------
   ✔ BLUE TEXTURE CARD → Redirect to /disease/all
----------------------------------------------------- */
function MoreDiseasesCard() {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push("/user/disease")}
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
        Explore All Diseases
      </h2>

      <p className="text-gray-300 text-sm text-center">
        View the complete list of diseases & detailed information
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
