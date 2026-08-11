"use client";

import React, { useEffect, useState } from "react";

export default function FoodModal({ data }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);

  return (
    <>
      {/* ------------ Read More Button ------------ */}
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

      {/* ------------ Modal ------------ */}
      {isOpen && data && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-lg p-4 animate-fadeIn">
          {/* Modal Box */}
          <div
            className="
              w-full max-w-2xl max-h-[90vh] overflow-y-auto
              rounded-2xl bg-[#0b1220]/90 shadow-2xl
              border border-blue-500/20 p-6 relative
              animate-slideUp
            "
          >
            {/* ------------ Close Button ------------ */}
            <button
              onClick={onClose}
              className="
                absolute top-4 right-4 text-gray-400 
                hover:text-white text-2xl font-bold
                transition-all
              "
            >
              ✕
            </button>

            {/* ------------ Title ------------ */}
            <h1 className="text-3xl text-center font-bold text-white mb-2">
              {data.foodName}
            </h1>
            <p className="text-blue-300 text-center text-sm italic mb-4">
              {data.scientificName}
            </p>

            {/* ------------ Image ------------ */}
            <div className="w-full h-56 rounded-xl overflow-hidden border border-white/10 shadow-lg mb-5">
              <img
                src={data.image}
                alt={data.foodName}
                className="w-full h-full object-cover"
              />
            </div>

            {/* ------------ Description ------------ */}
            <section className="mb-6">
              <h2 className="text-xl font-semibold text-blue-400 mb-2">
                Description
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {data.description}
              </p>
            </section>

            {/* ------------ Health Benefits ------------ */}
            <section className="mb-6">
              <h2 className="text-xl font-semibold text-green-400 mb-2">
                Health Benefits
              </h2>
              <ul className="space-y-2">
                {data.healthBenefits?.map((item, index) => (
                  <li
                    key={index}
                    className="
                      text-gray-300 bg-green-500/10 border border-green-500/20
                      px-3 py-2 rounded-lg text-sm
                    "
                  >
                    ✔ {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* ------------ Side Effects ------------ */}
            <section className="mb-6">
              <h2 className="text-xl font-semibold text-red-400 mb-2">
                Side Effects
              </h2>
              <ul className="space-y-2">
                {data.sideEffects?.map((item, index) => (
                  <li
                    key={index}
                    className="
                      text-gray-300 bg-red-500/10 border border-red-500/20
                      px-3 py-2 rounded-lg text-sm
                    "
                  >
                    ⚠ {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* ------------ Precautions ------------ */}
            <section className="mb-6">
              <h2 className="text-xl font-semibold text-yellow-400 mb-2">
                Precautions
              </h2>
              <ul className="space-y-2">
                {data.precautions?.map((item, index) => (
                  <li
                    key={index}
                    className="
                      text-gray-300 bg-yellow-500/10 border border-yellow-500/20
                      px-3 py-2 rounded-lg text-sm
                    "
                  >
                    ⚠ {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* ------------ Nutrients ------------ */}
            <section className="mb-4">
              <h2 className="text-xl font-semibold text-purple-400 mb-2">
                Nutritional Values (per 100g)
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {Object.entries(data.nutrients).map(([key, value]) => (
                  <div
                    key={key}
                    className="
                      bg-purple-500/10 border border-purple-500/20 
                      p-3 rounded-lg text-gray-200
                    "
                  >
                    <p className="text-sm capitalize text-purple-300">{key}</p>
                    <p className="text-lg font-semibold">{value}</p>
                  </div>
                ))}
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
            </section>

            {/* End */}
          </div>
        </div>
      )}
    </>
  );
}
