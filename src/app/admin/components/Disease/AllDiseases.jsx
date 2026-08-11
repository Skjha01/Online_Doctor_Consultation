"use client";
import React, { useEffect, useState } from "react";
import { Pencil, AlertTriangle, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function AllDiseases() {
  const [diseases, setDiseases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(""); // 🔍 Search term

  const fetchDiseases = async () => {
    try {
      const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/disease/get");
      const data = await res.json();
      setDiseases(data.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching diseases:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDiseases();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center mt-20 text-gray-300 text-lg">
        Loading diseases...
      </div>
    );
  }

  // 🔍 Filter Function
  const filteredDiseases = diseases.filter((d) => {
    const term = search.toLowerCase();
    return (
      d.diseaseName.toLowerCase().includes(term) ||
      d.cause.toLowerCase().includes(term) ||
      d.symptoms.join(" ").toLowerCase().includes(term)
    );
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="max-w-6xl mx-auto mt-10 bg-gradient-to-br from-gray-900/70 to-black/70 
      border border-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-xl"
    >
      {/* Top: Title + Search Bar */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-white">
          Diseases List{" "}
          <span className="text-purple-400">({filteredDiseases.length})</span>
        </h2>

        {/* 🔍 Search Bar */}
        <div className="relative w-72">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search diseases..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-black/30 text-white border border-white/10 
            rounded-lg focus:outline-none focus:border-purple-500 focus:ring-1 
            focus:ring-purple-500 placeholder-gray-400"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-left">
          {/* Table Header */}
          <thead>
            <tr className="bg-white/10 text-gray-300 text-sm uppercase tracking-wide">
              <th className="p-4">Image</th>
              <th className="p-4">Name</th>
              <th className="p-4">Cause</th>
              <th className="p-4">Symptoms</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {filteredDiseases.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-400">
                  <AlertTriangle className="mx-auto mb-2 text-yellow-400" />
                  No diseases found.
                </td>
              </tr>
            ) : (
              filteredDiseases.map((item, index) => (
                <motion.tr
                  key={item._id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-white/10 hover:bg-white/5 transition"
                >
                  {/* Image */}
                  <td className="p-4">
                    <img
                      src={item.image}
                      alt={item.diseaseName}
                      className="w-16 h-16 object-cover rounded-lg shadow-md border border-white/10"
                    />
                  </td>

                  {/* Disease Name */}
                  <td className="p-4 text-white font-semibold">
                    {item.diseaseName}
                  </td>

                  {/* Cause */}
                  <td className="p-4 text-gray-300 text-sm">
                    {item.cause.slice(0, 60)}...
                  </td>

                  {/* Symptoms */}
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      {item.symptoms.slice(0, 3).map((sym, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 text-xs bg-purple-600/20 
                          text-purple-300 border border-purple-500/20 
                          rounded-md shadow-sm"
                        >
                          {sym}
                        </span>
                      ))}
                      {item.symptoms.length > 3 && (
                        <span className="text-gray-400 text-xs">+ more</span>
                      )}
                    </div>
                  </td>

                  {/* Action */}
                  <td className="p-4 text-center">
                    <button
                      className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 
                      hover:bg-purple-700 rounded-lg text-white text-sm shadow-md 
                      transition-all hover:shadow-purple-500/40"
                    >
                      <Pencil size={16} /> Edit
                    </button>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
