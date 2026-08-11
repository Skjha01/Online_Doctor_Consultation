"use client"
import React, { useState } from "react";

const AppointmentForm = ({ status, isLoading, doctorId, patientId }) => {
  const [formData, setFormData] = useState({
    datePicked: "",
    slot: "",
    concern: "",
    duration: "",
    severity: 5,
    previousTreatment: "",
    medicalHistory: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSliderChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      severity: Number(e.target.value),
    }));
  };

  const bookAppointment = async (payload) => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        "https://online-doctor-consultation-backend.onrender.com/api/appointment/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );


      if (!res.ok) {
        status("false");
        throw new Error(data.message || "Failed to book appointment");
      } else {
        status("true");
      }

    } catch (error) {
      console.error("Book Appointment Error:", error);
      throw error;
    }
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      doctorId,
      patientId,
      ...formData,
      status: "pending",
    };

    bookAppointment(payload);
  };


  return (
    <form
      onSubmit={handleSubmit}
      className="
bg-gradient-to-br from-[#0b0f1a] via-[#0b0f1a] to-[#11182a]
        shadow-[0_40px_120px_rgba(99,102,241,0.25)]    p-8 rounded-3xl border border-white/10
    shadow-2xl backdrop-blur-xl
  "
    >
      <h2 className="text-3xl font-bold text-white mb-8">
        Book Your Appointment
      </h2>

      {/* Date & Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Preferred Date
          </label>
          <input
            required
            type="date"
            name="datePicked"
            value={formData.datePicked}
            onChange={handleChange}
            className="
          w-full p-3 rounded-xl
          bg-slate-800 border border-white/10
          text-white placeholder-slate-400
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          outline-none
        "
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Preferred Time
          </label>
          <select
            required
            name="slot"
            value={formData.slot}
            onChange={handleChange}
            className="
          w-full p-3 rounded-xl
          bg-slate-800 border border-white/10
          text-white
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          outline-none
        "
          >
            <option value="">Select a slot</option>
            <option value="09:00 AM">09:00 AM</option>
            <option value="10:30 AM">10:30 AM</option>
            <option value="01:00 PM">01:00 PM</option>
            <option value="03:30 PM">03:30 PM</option>
          </select>
        </div>
      </div>

      {/* Pre Consultation */}
      <div className="space-y-8">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Primary Concern *
          </label>
          <textarea
            required
            name="concern"
            rows={3}
            value={formData.concern}
            onChange={handleChange}
            className="
          w-full p-3 rounded-xl
          bg-slate-800 border border-white/10
          text-white placeholder-slate-400
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          outline-none
        "
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Duration of symptoms
            </label>
            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              className="
            w-full p-3 rounded-xl
            bg-slate-800 border border-white/10
            text-white placeholder-slate-400
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            outline-none
          "
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex justify-between">
              Severity <span className="text-blue-400">{formData.severity}</span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={formData.severity}
              onChange={handleSliderChange}
              className="w-full accent-blue-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Previous Treatments
          </label>
          <textarea
            name="previousTreatment"
            rows={2}
            value={formData.previousTreatment}
            onChange={handleChange}
            className="
          w-full p-3 rounded-xl
          bg-slate-800 border border-white/10
          text-white placeholder-slate-400
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          outline-none
        "
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Medical History
          </label>
          <textarea
            name="medicalHistory"
            rows={2}
            value={formData.medicalHistory}
            onChange={handleChange}
            className="
          w-full p-3 rounded-xl
          bg-slate-800 border border-white/10
          text-white placeholder-slate-400
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          outline-none
        "
          />
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="
      w-full mt-10 py-4 rounded-2xl font-semibold text-white
      bg-gradient-to-r from-blue-600 to-indigo-600
      hover:from-blue-700 hover:to-indigo-700
      active:scale-[0.97] transition-all
      disabled:opacity-50 disabled:cursor-not-allowed
      shadow-lg shadow-blue-500/20
    "
      >
        {isLoading ? "Processing..." : "Confirm Appointment"}
      </button>
    </form>

  );
};

export default AppointmentForm;
