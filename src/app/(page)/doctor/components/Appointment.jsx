"use client";
import React, { useEffect, useState, useMemo } from "react";

export default function Appointment({ id }) {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  /* ================= FETCH APPOINTMENTS ================= */
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await fetch(
          `https://online-doctor-consultation-backend.onrender.com/api/appointment/doctor/${id}`,
          { credentials: "include" }
        );

        const data = await res.json();
        setAppointments(data.appointments || []);
      } catch (error) {
        console.error("Failed to fetch appointments", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [id]);

  /* ================= UPDATE STATUS ================= */
  const updateStatus = async (appointmentId, status) => {
    try {
      const res = await fetch(
        `http://localhost:8000/api/appointment/${appointmentId}`,
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to update status");
        return;
      }

      setAppointments((prev) =>
        prev.map((appt) =>
          appt._id === appointmentId ? { ...appt, status } : appt
        )
      );
    } catch (error) {
      console.error("Update status error:", error);
    }
  };

  /* ================= FILTER + REVERSE ================= */
  const filteredAppointments = useMemo(() => {
    const reversed = [...appointments];

    if (filter === "all") return reversed;

    return reversed.filter((appt) => appt.status === filter);
  }, [appointments, filter]);

  if (loading) {
    return (
      <p className="text-center mt-12 text-gray-400 animate-pulse">
        Loading appointments...
      </p>
    );
  }

  return (
<div className="p-6 h-full bg-gradient-to-br from-gray-950/90 via-gray-900/80 to-black border border-gray-800 rounded-2xl shadow-2xl backdrop-blur-xl">

      {/* FILTER BAR */}
      <div className="flex gap-3 mb-5">
        {["all", "pending", "confirmed", "cancelled"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition
              ${filter === item
                ? "bg-indigo-600/30 text-indigo-400 border border-indigo-500/40"
                : "bg-gray-900 text-gray-400 hover:bg-gray-800"
              }`}
          >
            {item === "all" ? "All" : item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {filteredAppointments.length === 0 ? (
        <p className="text-gray-500">No appointments found.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-800">

          <table className="w-full text-sm text-gray-300">

            {/* TABLE HEADER */}
            <thead className="bg-gray-900 text-gray-400 uppercase text-xs tracking-wide">
              <tr>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Concern</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Slot</th>
                <th className="px-4 py-3">Severity</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {filteredAppointments.map((appt) => (
                <tr
                  key={appt._id}
                  className="border-t border-gray-800 hover:bg-gray-900/70 transition"
                >

                  {/* PATIENT */}
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">
                      {appt.patientId?.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {appt.patientId?.email}
                    </div>
                  </td>

                  {/* CONCERN */}
                  <td className="px-4 py-3 text-gray-400">
                    {appt.concern}
                  </td>

                  {/* DATE */}
                  <td className="px-4 py-3">
                    {new Date(appt.datePicked).toLocaleDateString()}
                  </td>

                  {/* SLOT */}
                  <td className="px-4 py-3">
                    {appt.slot}
                  </td>

                  {/* SEVERITY */}
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold 
                      ${appt.severity > 7 ? "bg-red-600/20 text-red-400" :
                        appt.severity > 4 ? "bg-yellow-600/20 text-yellow-400" :
                          "bg-green-600/20 text-green-400"}`}>
                      {appt.severity}/10
                    </span>
                  </td>

                  {/* STATUS */}
                  <td className="px-4 py-3 capitalize font-semibold">
                    <span className={`px-2 py-1 rounded text-xs 
                      ${appt.status === "pending" && "bg-yellow-600/20 text-yellow-400"}
                      ${appt.status === "confirmed" && "bg-indigo-600/20 text-indigo-400"}
                      ${appt.status === "completed" && "bg-green-600/20 text-green-400"}
                      ${appt.status === "cancelled" && "bg-red-600/20 text-red-400"}
                    `}>
                      {appt.status}
                    </span>
                  </td>

                  {/* ACTION */}
                  <td className="px-4 py-3 text-right">

                    {appt.status === "pending" && (
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => updateStatus(appt._id, "confirmed")}
                          className="px-3 py-1 rounded-lg bg-green-600/80 hover:bg-green-600 text-white text-xs transition"
                        >
                          Accept
                        </button>

                        <button
                          onClick={() => updateStatus(appt._id, "cancelled")}
                          className="px-3 py-1 rounded-lg bg-red-600/80 hover:bg-red-600 text-white text-xs transition"
                        >
                          Decline
                        </button>
                      </div>
                    )}

                    {appt.status === "confirmed" && (
                      <button
                        onClick={() => updateStatus(appt._id, "completed")}
                        className="px-3 py-1 rounded-lg bg-indigo-600/80 hover:bg-indigo-600 text-white text-xs transition"
                      >
                        Mark Complete
                      </button>
                    )}

                    {(appt.status === "completed" || appt.status === "cancelled") && (
                      <span className="text-gray-500 text-xs">
                        No action
                      </span>
                    )}

                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}
    </div>
  );
}
