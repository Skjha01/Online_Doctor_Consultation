"use client";
import React, { useEffect, useState } from "react";
import { Pencil, Trash2, AlertTriangle, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function AllDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchDoctors = async () => {
    try {
      const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/doctor/get");
      const data = await res.json();

      setDoctors(data.doctors || []);
      setFiltered(data.doctors || []);
      setLoading(false);
    } catch (err) {
      console.log("Error fetching doctors", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // 🔍 FILTER DOCTORS
  useEffect(() => {
    const query = search.toLowerCase();

    const results = doctors.filter((d) => {
      const name = d.name?.toLowerCase() || "";
      const email = d.email?.toLowerCase() || "";
      const spec = d.doctor?.specialization?.join(", ").toLowerCase() || "";

      return (
        name.includes(query) ||
        email.includes(query) ||
        spec.includes(query)
      );
    });

    setFiltered(results);
  }, [search, doctors]);

  if (loading)
    return (
      <div className="flex justify-center items-center mt-20 text-gray-300 text-lg">
        Loading...
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto mt-12 p-10 rounded-3xl 
      bg-gradient-to-br from-gray-900/70 to-black/70 backdrop-blur-xl 
      border border-white/10 shadow-xl"
    >
      {/* 🔍 SEARCH BAR */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">
          Doctors List <span className="text-purple-400">({filtered.length})</span>
        </h1>

        <div
          className="flex items-center gap-3 px-4 py-2 rounded-xl 
          bg-white/10 border border-white/20 shadow-lg 
          backdrop-blur-md w-72"
        >
          <Search className="text-gray-300" size={18} />
          <input
            type="text"
            placeholder="Search doctors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none text-gray-200 w-full placeholder-gray-400"
          />
        </div>
      </div>

      <div className="overflow-x-auto border border-white/10 rounded-xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/10 text-gray-300 text-sm uppercase tracking-wide">
              <th className="p-4">Image</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Specialization</th>
              <th className="p-4">Experience</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-6 text-gray-400 text-center">
                  <AlertTriangle size={22} className="mx-auto mb-2 text-yellow-400" />
                  No doctors found
                </td>
              </tr>
            ) : (
              filtered.map((doctor, index) => (
                <motion.tr
                  key={doctor._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="border-b border-white/10 hover:bg-white/5 transition"
                >
                  <td className="p-4">
                    {doctor.image ? (
                      <img
                        src={doctor.image}
                        className="w-16 h-16 object-cover rounded-xl border border-white/20 shadow-md hover:scale-105 transition"
                        alt="doctor"
                      />
                    ) : (
                      <span className="text-gray-500">No Image</span>
                    )}
                  </td>

                  <td className="p-4 text-white font-semibold">{doctor.name}</td>
                  <td className="p-4 text-gray-300">{doctor.email}</td>

                  <td className="p-4">
                    {doctor.doctor?.specialization?.length > 0 ? (
                      <span className="px-3 py-1 rounded-lg bg-purple-600/20 text-purple-300 border border-purple-500/20 text-sm">
                        {doctor.doctor.specialization.join(", ")}
                      </span>
                    ) : (
                      <span className="text-gray-500">—</span>
                    )}
                  </td>

                  <td className="p-4 text-gray-300">
                    {doctor.doctor?.experienceYears
                      ? `${doctor.doctor.experienceYears} yrs`
                      : "—"}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-lg text-sm border ${
                        doctor.doctor?.verificationStatus === "verified"
                          ? "bg-green-600/20 text-green-400 border-green-600/30"
                          : doctor.doctor?.verificationStatus === "rejected"
                          ? "bg-red-600/20 text-red-400 border-red-600/30"
                          : "bg-yellow-600/20 text-yellow-400 border-yellow-600/30"
                      }`}
                    >
                      {doctor.doctor?.verificationStatus || "pending"}
                    </span>
                  </td>

                  <td className="p-4 flex items-center gap-3 justify-center">
                    <button
                      className="flex items-center gap-1 px-4 py-2 rounded-lg 
                      bg-yellow-500 hover:bg-yellow-600 text-white text-sm shadow-md
                      hover:shadow-yellow-500/40 transition"
                    >
                      <Pencil size={16} /> Edit
                    </button>

                    <button
                      className="flex items-center gap-1 px-4 py-2 rounded-lg 
                      bg-red-600 hover:bg-red-700 text-white text-sm shadow-md
                      hover:shadow-red-500/40 transition"
                    >
                      <Trash2 size={16} /> Delete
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
