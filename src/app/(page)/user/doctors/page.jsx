"use client";

import Footer from "@/components/afterLogin/Footer";
import Header from "@/components/afterLogin/Header";
import DoctorCard from "@/components/Doctor/DoctorCard";
import DocListModal from "@/components/Doctor/DocListModal";
import React, { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";

/* ---------- Helpers ---------- */
const getPrimarySpecialization = (spec) => {
  if (!spec) return "Other";
  if (Array.isArray(spec)) return spec[0];
  return spec;
};

export default function DoctorPage() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ---------- Fetch Doctors ---------- */
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/doctor/get");
        if (!res.ok) throw new Error("Failed to fetch doctors");
        const data = await res.json();
        setDoctors(data.doctors || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load doctors");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  /* ---------- Search Filter ---------- */
  const filteredDoctors = useMemo(() => {
    if (!search.trim()) return doctors;

    const q = search.toLowerCase();

    return doctors.filter((d) => {
      const specializationText = Array.isArray(d?.doctor?.specialization)
        ? d.doctor.specialization.join(" ")
        : d?.doctor?.specialization || "";

      return (
        `${d?.name} ${d?.gender} ${d?.doctor?.registrationNo} ${specializationText}`
          .toLowerCase()
          .includes(q)
      );
    });
  }, [search, doctors]);

  /* ---------- Latest Joined (Top 3) ---------- */
  const latestDoctors = useMemo(() => {
    return [...filteredDoctors]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);
  }, [filteredDoctors]);

  /* ---------- Category-wise (5 each, NO DUPLICATES) ---------- */
  const categorizedDoctors = useMemo(() => {
    const usedIds = new Set(latestDoctors.map((d) => d._id));
    const categories = {};

    filteredDoctors.forEach((doc) => {
      if (usedIds.has(doc._id)) return;

      const category = getPrimarySpecialization(
        doc?.doctor?.specialization
      );

      if (!categories[category]) {
        categories[category] = [];
      }

      if (categories[category].length < 5) {
        categories[category].push(doc);
        usedIds.add(doc._id);
      }
    });

    return categories;
  }, [filteredDoctors, latestDoctors]);

  /* ---------- UI ---------- */
  return (
    <div className="relative min-h-screen flex flex-col  bg-gradient-to-b from-gray-950 via-black to-gray-900 
        text-white">
      <Header />

      <main className="flex-1 px-6 py-14 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-white">
            Doctor Dashboard
          </h1>
          <p className="mt-3 text-slate-400">
            Browse doctors by specialization and latest joins
          </p>
        </div>

        {/* Search */}
        <div className="flex justify-center mb-14">
          <div className="flex items-center gap-3 w-full max-w-xl rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
            <Search className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search doctors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent outline-none text-white"
            />
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-3xl bg-white/5 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {/* Latest Joined */}
        {!loading && latestDoctors.length > 0 && (
          <section className="mb-20">
            <h2 className="text-2xl font-semibold text-white mb-6">
              🆕 Latest Joined
            </h2>

            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {latestDoctors.map((doc) => (
                <DoctorCard key={doc._id} data={doc} />
              ))}
            </div>
          </section>
        )}

        {/* Categories */}
        {!loading &&
          Object.entries(categorizedDoctors).map(([category, docs]) => (
            <section key={category} className="mb-20">
              <h2 className="text-xl font-semibold text-indigo-300 mb-6">
                {category}
              </h2>

              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {docs.map((doc) => (
                  <DoctorCard key={doc._id} data={doc} />
                ))}

                {/* View All Doctors Card */}
                <DocListModal data={doctors} cat={category} />
              </div>
            </section>
          ))}
      </main>

      <Footer />
    </div>
  );
}
