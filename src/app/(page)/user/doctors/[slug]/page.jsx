"use client";

import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import DoctorProfileCard from "@/components/Doctor/DoctorProfileCard";
import PatientReviews from "@/components/Doctor/PatientReviews";
import AppointmentForm from "@/components/Doctor/Appointmentform";
import Footer from "@/components/afterLogin/Footer";
import Header from "@/components/afterLogin/Header";

export default function Page() {
  const params = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [patientId, setPatientId] = useState("");

  const fetchDoctor = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/doctor/oneDoc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: params.slug }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch doctor");
      }

      setDoctor(data.doctor);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = localStorage.getItem("userId");
    setPatientId(id);

    if (params?.slug) fetchDoctor();
  }, [params?.slug]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading doctor details...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error}
      </div>
    );

  if (!doctor)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Doctor not found
      </div>
    );

  const appointmentBooked = (status) => {
    if (status === "true") {
      alert("Appointment Booked Sucessfully...");
    } else {
      alert("Appointment Not Booked Sucessfully...");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-black to-gray-900">
      {/* ================= NAVBAR ================= */}
      <Header />

      {/* ================= MAIN ================= */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-4 ">
            <DoctorProfileCard doctor={doctor} />
            <PatientReviews />
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6 ">
              <AppointmentForm doctorId={params.slug} patientId={patientId} status={appointmentBooked} />

              Availability Card
              <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>
                  </span>

                  <div>
                    <p className="text-emerald-300 text-sm font-medium">
                      Available Today
                    </p>
                    <p className="text-emerald-400/80 text-xs">
                      Accepting new patients
                    </p>
                  </div>
                </div>

                <span className="text-xs px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
                  Live
                </span>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* ================= FOOTER ================= */}
      <Footer />
    </div>
  );
}
