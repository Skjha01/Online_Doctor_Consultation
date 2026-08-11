"use client";
import { useRouter } from "next/navigation";
import React from "react";

export default function DoctorCard({ data }) {
  if (!data) return null;
  const router = useRouter();

  const { name, gender, dob, image, doctor, createdAt, _id } = data;

  const specializations = Array.isArray(doctor?.specialization)
    ? doctor.specialization
    : doctor?.specialization
    ? [doctor.specialization]
    : [];

  return (
    <div
      className="relative flex flex-col h-full rounded-3xl
      border border-white/10 bg-gradient-to-br
      from-slate-900 via-slate-900 to-indigo-900/30
      backdrop-blur-xl p-6 shadow-2xl
      transition-all duration-300 hover:-translate-y-1
      hover:shadow-indigo-500/30"
    >
      {/* Glow */}
      <div className="absolute inset-0 rounded-3xl bg-indigo-500/10 blur-2xl -z-10" />

      {/* ---------- TOP CONTENT ---------- */}
      <div>
        {/* Profile */}
        <div className="flex items-center gap-4 min-h-[96px]">
          <img
            src={image || "/doctor.png"}
            alt={name}
            className="w-20 h-20 rounded-full object-cover
            border-2 border-indigo-500 shadow-md"
          />

          <div className="min-h-[72px]">
            <h2 className="text-xl font-semibold text-white leading-tight">
              {name}
            </h2>
            <p className="text-sm text-indigo-300 capitalize">{gender}</p>
            <p className="text-xs text-slate-400">
              🎂 {new Date(dob).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="my-5 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />

        {/* Info */}
        <div className="space-y-4 text-sm">
          <Info label="Registration No" value={doctor?.registrationNo} />

          {/* Specializations (fixed visual height) */}
          <div className="min-h-[56px]">
            <p className="text-slate-400 text-xs mb-2">
              Specializations
            </p>
            <div className="flex flex-wrap gap-2 max-h-[36px] overflow-hidden">
              {specializations.map((spec, i) => (
                <span
                  key={i}
                  className="rounded-full px-3 py-1 text-xs font-medium
                  bg-gradient-to-r from-indigo-500/20 to-purple-500/20
                  text-indigo-300 border border-indigo-500/30"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          <Info
            label="Experience"
            value={`${doctor?.experienceYears ?? 0} years`}
          />

          <Info
            label="Consultation Fee"
            value={`₹${doctor?.consultationFee}`}
            highlight
          />
        </div>
      </div>

      {/* ---------- FOOTER (ALWAYS BOTTOM) ---------- */}
      <div className="mt-auto pt-6">
        <div className="mb-4 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />

        <div className="text-xs text-slate-500 mb-4">
          Joined on {new Date(createdAt).toLocaleDateString()}
        </div>

        <button
          onClick={()=>router.push(`/user/doctors/${_id}`)}
          className="w-full rounded-xl bg-gradient-to-r
          from-indigo-500 to-purple-500 py-3
          text-sm font-semibold text-white
          shadow-lg transition-all duration-300
          hover:from-indigo-600 hover:to-purple-600
          hover:shadow-indigo-500/40 active:scale-[0.98]"
        >
          View Profile / Book Appointment
        </button>
      </div>
    </div>
  );
}

/* Info Row */
function Info({ label, value, highlight }) {
  if (!value) return null;

  return (
    <div className="flex justify-between items-center">
      <span className="text-slate-400">{label}</span>
      <span
        className={`font-medium ${
          highlight ? "text-indigo-400" : "text-slate-200"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
