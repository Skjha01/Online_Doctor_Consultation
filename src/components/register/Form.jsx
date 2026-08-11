"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    dob: "",
    email: "",
    password: "",
    image: "",
    medicalHistory: [{ condition: "", notes: "", since: "" }],
    allergies: [""],
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // ---------------------------
  // IMAGE UPLOAD (BASE64)
  // ---------------------------
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // ---------------------------
  // INPUT CHANGE
  // ---------------------------
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // ---------------------------
  // MEDICAL HISTORY
  // ---------------------------
  const handleMedicalChange = (index, field, value) => {
    const updated = [...formData.medicalHistory];
    updated[index][field] = value;
    setFormData((prev) => ({ ...prev, medicalHistory: updated }));
  };

  const addMedicalHistory = () => {
    setFormData((prev) => ({
      ...prev,
      medicalHistory: [
        ...prev.medicalHistory,
        { condition: "", notes: "", since: "" },
      ],
    }));
  };

  const removeMedicalHistory = (index) => {
    const updated = formData.medicalHistory.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, medicalHistory: updated }));
  };

  // ---------------------------
  // ALLERGIES
  // ---------------------------
  const handleAllergyChange = (index, value) => {
    const updated = [...formData.allergies];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, allergies: updated }));
  };

  const addAllergy = () => {
    setFormData((prev) => ({ ...prev, allergies: [...prev.allergies, ""] }));
  };

  const removeAllergy = (index) => {
    const updated = formData.allergies.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, allergies: updated }));
  };

  // ---------------------------
  // VALIDATION
  // ---------------------------
  const validateForm = () => {
    if (!formData.name.trim()) return "Name is required.";
    if (!formData.gender) return "Gender is required.";
    if (!formData.dob) return "Date of birth is required.";
    if (!formData.email.includes("@")) return "Enter a valid email.";
    if (formData.password.length < 6) return "Password must be 6+ characters.";
    if (!formData.image) return "Profile image is required.";
    return null;
  };

  // ---------------------------
  // SUBMIT
  // ---------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) return setErrorMsg(error);

    setLoading(true);
    try {
      const response = await fetch("https://online-doctor-consultation-backend.onrender.com/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, role: "user" }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data._id);
      localStorage.setItem("name", data.name);

      router.push("/user");
    } catch (err) {
      setErrorMsg(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-start py-16 overflow-y-auto bg-gradient-to-br from-black via-gray-900 to-gray-800 px-6">
      <div className="w-full max-w-5xl mx-auto bg-white/5 backdrop-blur-3xl shadow-[0_0_40px_rgba(0,0,0,0.6)] border border-white/10 rounded-3xl p-10 sm:p-16 animate-fadeIn">

        {/* HEADER */}
        <h2 className="text-5xl font-extrabold text-center bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text mb-10">
          Create Your Account
        </h2>

        {/* ERROR */}
        {errorMsg && (
          <p className="text-red-400 text-center mb-6 text-sm bg-red-500/10 p-2 rounded-xl border border-red-500/20">
            {errorMsg}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-12 text-gray-200">

          {/* IMAGE UPLOAD */}
          <div className="flex flex-col items-center">
            <label className="text-sm mb-3">Profile Image</label>

            <div className="relative w-32 h-32 rounded-full bg-gray-800 border border-white/10 overflow-hidden shadow-xl mb-4">
              {formData.image ? (
                <img src={formData.image} className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                  No Image
                </div>
              )}
            </div>

            <label className="cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-xl text-sm text-white shadow-lg hover:scale-105 transition">
              Upload Image
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
          </div>

          {/* NAME */}
          <div>
            <label className="text-sm block mb-2">Full Name</label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
            />
          </div>

          {/* GENDER + DOB */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <label className="text-sm block mb-2">Gender</label>
              <select
                id="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="text-sm block mb-2">Date of Birth</label>
              <input
                id="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm block mb-2">Email</label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm block mb-2">Password</label>
            <input
              id="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-pink-500 placeholder-gray-500"
            />
          </div>

          {/* MEDICAL HISTORY */}
          <div className="space-y-5">
            <label className="text-sm font-semibold">Medical History</label>

            {formData.medicalHistory.map((item, i) => (
              <div key={i} className="bg-black/40 p-5 rounded-2xl border border-white/10 space-y-4 shadow-inner">
                <input
                  placeholder="Condition"
                  value={item.condition}
                  onChange={(e) => handleMedicalChange(i, "condition", e.target.value)}
                  className="w-full bg-black/50 p-3 rounded-lg border border-white/10 placeholder-gray-500"
                />

                <input
                  placeholder="Notes"
                  value={item.notes}
                  onChange={(e) => handleMedicalChange(i, "notes", e.target.value)}
                  className="w-full bg-black/50 p-3 rounded-lg border border-white/10 placeholder-gray-500"
                />

                <input
                  type="date"
                  value={item.since}
                  onChange={(e) => handleMedicalChange(i, "since", e.target.value)}
                  className="w-full bg-black/50 p-3 rounded-lg border border-white/10"
                />

                {i > 0 && (
                  <button
                    type="button"
                    onClick={() => removeMedicalHistory(i)}
                    className="text-red-400 hover:text-red-300 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addMedicalHistory}
              className="text-blue-400 hover:text-blue-300 text-sm"
            >
              + Add More
            </button>
          </div>

          {/* ALLERGIES */}
          <div className="space-y-5">
            <label className="text-sm font-semibold">Allergies</label>

            {formData.allergies.map((item, i) => (
              <div key={i} className="flex gap-4">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleAllergyChange(i, e.target.value)}
                  placeholder="e.g. Dust, Pollen"
                  className="flex-1 bg-black/40 border border-white/10 p-3 rounded-xl placeholder-gray-500"
                />

                {i > 0 && (
                  <button
                    type="button"
                    onClick={() => removeAllergy(i)}
                    className="text-red-400 hover:text-red-300"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addAllergy}
              className="text-blue-400 hover:text-blue-300 text-sm"
            >
              + Add Allergy
            </button>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 py-4 rounded-xl text-lg font-semibold text-white shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {/* LOGIN */}
        <p className="mt-10 text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <button
            onClick={() => router.push("/login")}
            className="text-blue-400 hover:text-blue-300 underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
