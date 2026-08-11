"use client";

import React, { useState } from "react";
import { AlertTriangle, ShieldCheck, CircleHelp } from "lucide-react";

export default function DiseaseModal({ data }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);

  return (
    <>
      {/* Read More Button */}
      <button
        onClick={openModal}
        className="
    mt-3 inline-flex items-center gap-2 px-4 py-2
    text-sm font-semibold text-blue-300
    bg-blue-600/10 border border-blue-500/20 
    rounded-lg w-full justify-center
    hover:bg-blue-600/20 hover:border-blue-400/40
    hover:text-blue-200
    shadow-md shadow-blue-900/20 
    hover:shadow-blue-500/30
    transition-all duration-300
  "
      >
        Read more
        <span className="group-hover:translate-x-1 transition-transform">
          →
        </span>
      </button>

      {isOpen && data && (
        <div
          className="
            fixed inset-0 z-[100] flex items-center justify-center 
            bg-black/70 backdrop-blur-xl p-4 animate-fadeIn
          "
        >
          {/* Modal Box */}
          <div
            className="
              w-full max-w-2xl max-h-[90vh] overflow-y-auto
              rounded-3xl bg-[#0d1426]/90
              border border-blue-500/30 shadow-2xl
              p-6 relative animate-slideUp
              backdrop-blur-xl
            "
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="
                absolute top-4 right-4 text-gray-400 
                hover:text-white text-2xl font-bold
                transition-all hover:scale-110
              "
            >
              ✕
            </button>

            {/* Heading */}
            <h2
              className="
              text-4xl font-extrabold text-center mb-5
              bg-gradient-to-r from-blue-400 to-indigo-500 
              text-transparent bg-clip-text drop-shadow-lg
            "
            >
              {data.diseaseName}
            </h2>

            {/* Image */}
            <div
              className="
              w-full h-64 rounded-xl overflow-hidden 
              shadow-lg border border-blue-500/20 mb-6
            "
            >
              <img
                src={data.image}
                alt={data.diseaseName}
                className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
              />
            </div>

            {/* Content Sections */}
            <div className="space-y-8 text-gray-300">
              {/* Definition Section */}
              <div
                className="
                bg-white/5 p-4 rounded-lg border border-blue-500/20
                hover:border-blue-400/40 transition
              "
              >
                <h3 className="text-xl font-semibold text-blue-400 flex items-center gap-2">
                  <CircleHelp size={20} /> Definition
                </h3>
                <p className="mt-1 leading-relaxed">{data.definition}</p>
              </div>

              {/* Cause */}
              <div
                className="
                bg-white/5 p-4 rounded-lg border border-purple-500/20
                hover:border-purple-400/40 transition
              "
              >
                <h3 className="text-xl font-semibold text-purple-400 flex items-center gap-2">
                  <AlertTriangle size={20} /> Cause
                </h3>
                <p className="mt-1 leading-relaxed">{data.cause}</p>
              </div>

              {/* Symptoms */}
              <div
                className="
                bg-white/5 p-4 rounded-lg border border-red-500/20
                hover:border-red-400/40 transition
              "
              >
                <h3 className="text-xl font-semibold text-red-400 flex items-center gap-2">
                  <AlertTriangle size={20} /> Symptoms
                </h3>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  {data.symptoms.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              {/* Food Restrictions */}
              <div
                className="
                bg-white/5 p-4 rounded-lg border border-yellow-500/20
                hover:border-yellow-400/40 transition
              "
              >
                <h3 className="text-xl font-semibold text-yellow-400 flex items-center gap-2">
                  <AlertTriangle size={20} /> Food Restrictions
                </h3>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  {data.foodRestrictions.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Preventive Measures */}
              <div
                className="
                bg-white/5 p-4 rounded-lg border border-green-500/20
                hover:border-green-400/40 transition
              "
              >
                <h3 className="text-xl font-semibold text-green-400 flex items-center gap-2">
                  <ShieldCheck size={20} /> Preventive Measures
                </h3>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  {data.preventiveMeasures.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="
                mt-8 w-full py-3 rounded-xl text-white font-semibold
                bg-gradient-to-r from-blue-600 to-indigo-600
                hover:opacity-90 shadow-lg shadow-blue-500/20
                transition-all hover:scale-[1.02]
              "
            >
              Close 
            </button>
          </div>
        </div>
      )}
    </>
  );
}
