"use client";

import React, { useMemo, useState } from "react";
import { X } from "lucide-react";

export default function DocListModal({ data = [], cat }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  /* ---------- Filter doctors by category ---------- */
  const doctorsInCategory = useMemo(() => {
    return data.filter((d) => {
      const spec = d?.doctor?.specialization;
      if (!spec) return false;
      if (Array.isArray(spec)) return spec.includes(cat);
      return spec === cat;
    });
  }, [data, cat]);

  return (
    <>
      {/* Trigger Card */}
      <button onClick={openModal}>
        <DocModal />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-xl p-4">
          <div
            className="relative w-full max-w-5xl max-h-[90vh]
            overflow-hidden rounded-3xl bg-[#0d1426]/95
            border border-indigo-500/30 shadow-2xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <h2 className="text-2xl font-bold text-white">
                Doctors for{" "}
                <span className="text-indigo-400">{cat}</span>
              </h2>

              <button
                onClick={closeModal}
                className="text-slate-400 hover:text-white transition"
              >
                <X size={22} />
              </button>
            </div>

            {/* Table Wrapper */}
            <div className="overflow-auto max-h-[70vh] p-6">
              {doctorsInCategory.length === 0 ? (
                <p className="text-center text-slate-400">
                  No doctors available for this category.
                </p>
              ) : (
                <table className="w-full border-collapse">
                  <thead className="sticky top-0 bg-[#0d1426] z-10">
                    <tr className="text-left text-slate-400 text-sm">
                      <th className="py-3 px-3">Doctor</th>
                      <th className="py-3 px-3">Reg. No</th>
                      <th className="py-3 px-3">Experience</th>
                      <th className="py-3 px-3">Fee</th>
                      <th className="py-3 px-3 text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {doctorsInCategory.map((doc) => (
                      <tr
                        key={doc._id}
                        className="border-t border-white/10
                        hover:bg-white/5 transition"
                      >
                        {/* Doctor */}
                        <td className="py-4 px-3 flex items-center gap-3">
                          <img
                            src={doc.image || "/doctor.png"}
                            alt={doc.name}
                            className="w-10 h-10 rounded-full object-cover
                            border border-indigo-500/40"
                          />
                          <div>
                            <p className="text-white font-medium">
                              {doc.name}
                            </p>
                            <p className="text-xs text-slate-400 capitalize">
                              {doc.gender}
                            </p>
                          </div>
                        </td>

                        {/* Reg No */}
                        <td className="py-4 px-3 text-slate-200">
                          {doc.doctor?.registrationNo || "—"}
                        </td>

                        {/* Experience */}
                        <td className="py-4 px-3 text-slate-200">
                          {doc.doctor?.experienceYears ?? 0} yrs
                        </td>

                        {/* Fee */}
                        <td className="py-4 px-3 text-indigo-400 font-medium">
                          ₹{doc.doctor?.consultationFee}
                        </td>

                        {/* Action */}
                        <td className="py-4 px-3 text-right">
                          <button
                            className="px-4 py-2 rounded-lg text-sm font-semibold
                            bg-gradient-to-r from-indigo-500 to-purple-500
                            text-white hover:opacity-90 transition"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/10 text-right">
              <button
                onClick={closeModal}
                className="px-6 py-2 rounded-xl font-semibold text-white
                bg-gradient-to-r from-indigo-600 to-purple-600
                hover:opacity-90 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- Trigger Card ---------- */
function DocModal() {
  return (
    <div
      className="relative flex flex-col h-full
      rounded-3xl border border-white/10
      bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-900/30
      backdrop-blur-xl p-6 shadow-2xl
      transition-all duration-300
      hover:-translate-y-1 hover:shadow-indigo-500/30"
    >
      {/* Glow */}
      <div className="absolute inset-0 rounded-3xl bg-indigo-500/10 blur-2xl -z-10" />

      {/* Center Content */}
      <div className="flex flex-col items-center justify-center flex-1 text-center gap-4">
        <div className="text-5xl">🔍</div>

        <h2 className="text-xl font-semibold text-white">
          Explore All Doctors
        </h2>

        <p className="text-sm text-slate-400 px-4">
          View all doctors available in this category
        </p>
      </div>

      {/* Footer (same as DoctorCard) */}
      <div className="mt-auto pt-6">
        <div className="mb-4 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />

        <p
          className="w-full rounded-xl bg-gradient-to-r
          from-indigo-500 to-purple-500 py-3
          text-sm font-semibold text-white
          shadow-lg transition-all duration-300
          hover:from-indigo-600 hover:to-purple-600
          hover:shadow-indigo-500/40 active:scale-[0.98]"
        >
          View All Doctors
        </p>
      </div>
    </div>
  );
}

