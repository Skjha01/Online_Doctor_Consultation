"use client";

import React, { useState } from "react";

export default function AddDoctor() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    email: "",
    phone: "",
    password: "",
    gender: "",
    dob: "",

    // Arrays based on schema
    medicalHistory: [
      { condition: "", notes: "", since: "" }
    ],
    allergies: [""],

    // doctor: {...}
    doctor: {
      registrationNo: "",
      specialist: "",
      about: "",
      education: [""],
      patientTreated: "",
      specialization: [""],
      experienceYears: "",
      consultationFee: 499,
      slots: [
        { day: "", start: "", end: ""}
      ],
      verificationStatus: "pending"
    }
  });

  const [imagePreview, setImagePreview] = useState("");

  /* ----------------------------------------------------
      IMAGE UPLOAD (Base64)
  ---------------------------------------------------- */
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  /* ----------------------------------------------------
      BASIC INPUTS
  ---------------------------------------------------- */
  const handleChange = (e) => {
    const { id, value } = e.target;

    // doctor.* fields
    if (id.startsWith("doctor.")) {
      const field = id.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        doctor: { ...prev.doctor, [field]: value }
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  /* ----------------------------------------------------
      MEDICAL HISTORY (dynamic)
  ---------------------------------------------------- */
  const updateMedicalHistory = (index, field, value) => {
    const updated = [...formData.medicalHistory];
    updated[index][field] = value;
    setFormData((prev) => ({ ...prev, medicalHistory: updated }));
  };

  const addMedicalHistory = () => {
    setFormData((prev) => ({
      ...prev,
      medicalHistory: [...prev.medicalHistory, { condition: "", notes: "", since: "" }]
    }));
  };

  const removeMedicalHistory = (index) => {
    const updated = formData.medicalHistory.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, medicalHistory: updated }));
  };

  /* ----------------------------------------------------
      ALLERGIES (dynamic)
  ---------------------------------------------------- */
  const updateAllergy = (index, value) => {
    const updated = [...formData.allergies];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, allergies: updated }));
  };

  const addAllergy = () => {
    setFormData((prev) => ({
      ...prev,
      allergies: [...prev.allergies, ""]
    }));
  };

  const removeAllergy = (index) => {
    const updated = formData.allergies.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, allergies: updated }));
  };

  /* ----------------------------------------------------
      SPECIALIZATION (inside doctor)
  ---------------------------------------------------- */
  const updateSpecialization = (index, value) => {
    const updated = [...formData.doctor.specialization];
    updated[index] = value;

    setFormData((prev) => ({
      ...prev,
      doctor: { ...prev.doctor, specialization: updated }
    }));
  };

  const addSpecialization = () => {
    setFormData((prev) => ({
      ...prev,
      doctor: {
        ...prev.doctor,
        specialization: [...prev.doctor.specialization, ""]
      }
    }));
  };

  const removeSpecialization = (index) => {
    const updated = formData.doctor.specialization.filter((_, i) => i !== index);

    setFormData((prev) => ({
      ...prev,
      doctor: { ...prev.doctor, specialization: updated }
    }));
  };

  /* ----------------------------------------------------
      SLOTS (inside doctor)
  ---------------------------------------------------- */
  const updateSlot = (index, field, value) => {
    const updated = [...formData.doctor.slots];
    updated[index][field] = value;

    setFormData((prev) => ({
      ...prev,
      doctor: { ...prev.doctor, slots: updated }
    }));
  };

  const addSlot = () => {
    setFormData((prev) => ({
      ...prev,
      doctor: {
        ...prev.doctor,
        slots: [...prev.doctor.slots, { day: "", start: "", end: "", durationMins: 15 }]
      }
    }));
  };

  const removeSlot = (index) => {
    const updated = formData.doctor.slots.filter((_, i) => i !== index);

    setFormData((prev) => ({
      ...prev,
      doctor: { ...prev.doctor, slots: updated }
    }));
  };

  /* ----------------------------------------------------
   EDUCATION (inside doctor)
---------------------------------------------------- */
  const updateEducation = (index, value) => {
    const updated = [...formData.doctor.education];
    updated[index] = value;
    setFormData((prev) => ({
      ...prev,
      doctor: { ...prev.doctor, education: updated }
    }));
  };

  const addEducation = () => {
    setFormData((prev) => ({
      ...prev,
      doctor: {
        ...prev.doctor,
        education: [...prev.doctor.education, ""]
      }
    }));
  };

  const removeEducation = (index) => {
    const updated = formData.doctor.education.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      doctor: { ...prev.doctor, education: updated }
    }));
  };


  /* ----------------------------------------------------
      SUBMIT FORM
  ---------------------------------------------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
        role: "doctor",
        doctor: {
          ...formData.doctor,
          patientTreated: Number(formData.doctor.patientTreated),
          experienceYears: Number(formData.doctor.experienceYears),
          consultationFee: Number(formData.doctor.consultationFee),
          slots: formData.doctor.slots.map(({ day, start, end }) => ({
            day, start, end
          }))
        }
      };


      const response = await fetch("https://online-doctor-consultation-backend.onrender.com/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      alert("Doctor Created Successfully!");

    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex justify-center items-center p-5">
      <div className="w-full max-w-4xl bg-gray-900 border border-gray-700 rounded-2xl shadow-xl p-8">

        <h2 className="text-3xl font-bold text-white text-center mb-6">Create Doctor Profile</h2>

        <form onSubmit={handleSubmit} className="space-y-6 text-gray-200">

          {/* IMAGE */}
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 rounded-full overflow-hidden border border-gray-600 mb-3">
              {imagePreview ? (
                <img src={imagePreview} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-500 text-xs">
                  No Image
                </div>
              )}
            </div>

            <input type="file" accept="image/*" onChange={handleImageUpload} required />
          </div>

          {/* BASIC FIELDS */}
          <FormField id="name" label="Full Name" value={formData.name} onChange={handleChange} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField id="email" type="email" label="Email" value={formData.email} onChange={handleChange} />
            <FormField id="phone" type="tel" label="Phone Number" value={formData.phone} onChange={handleChange} />
          </div>

          <FormField id="password" type="password" label="Password" value={formData.password} onChange={handleChange} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField id="gender" label="Gender" value={formData.gender} onChange={handleChange} placeholder="male / female / other" />
            <FormField id="dob" type="date" label="Date of Birth" value={formData.dob} onChange={handleChange} />
          </div>

          {/* MEDICAL HISTORY */}
          <div className="space-y-3">
            <label className="text-sm font-semibold">Medical History</label>

            {formData.medicalHistory.map((entry, index) => (
              <div key={index} className="bg-gray-800 p-4 rounded-xl border border-gray-700 space-y-3">

                <FormFieldCustom
                  label="Condition"
                  value={entry.condition}
                  onChange={(v) => updateMedicalHistory(index, "condition", v)}
                />

                <FormFieldCustom
                  label="Notes"
                  value={entry.notes}
                  onChange={(v) => updateMedicalHistory(index, "notes", v)}
                />

                <FormFieldCustom
                  label="Since"
                  type="date"
                  value={entry.since}
                  onChange={(v) => updateMedicalHistory(index, "since", v)}
                />

                {index > 0 && (
                  <button onClick={() => removeMedicalHistory(index)} type="button" className="text-red-400 text-sm">
                    Remove
                  </button>
                )}
              </div>
            ))}

            <button type="button" onClick={addMedicalHistory} className="text-blue-400 text-sm">
              + Add Medical History
            </button>
          </div>

          {/* ALLERGIES */}
          <div className="space-y-3">
            <label className="text-sm font-semibold">Allergies</label>

            {formData.allergies.map((item, index) => (
              <div key={index} className="flex gap-3">

                <input
                  type="text"
                  value={item}
                  onChange={(e) => updateAllergy(index, e.target.value)}
                  className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded-lg"
                  placeholder="e.g., Dust, Pollen"
                />

                {index > 0 && (
                  <button type="button" onClick={() => removeAllergy(index)} className="text-red-400 font-bold">
                    ✕
                  </button>
                )}
              </div>
            ))}

            <button type="button" onClick={addAllergy} className="text-blue-400 text-sm">
              + Add Allergy
            </button>
          </div>

          {/* DOCTOR FIELDS */}
          <hr className="border-gray-700" />

          <h3 className="text-xl font-semibold">Doctor Details</h3>

          <FormField
            id="doctor.registrationNo"
            label="Registration Number"
            value={formData.doctor.registrationNo}
            onChange={handleChange}
          />
          <FormField
            id="doctor.specialist"
            label="Primary Specialist"
            value={formData.doctor.specialist}
            onChange={handleChange}
            placeholder="e.g., Cardiologist"
          />


          {/* ABOUT DOCTOR */}
          <div>
            <label className="text-sm font-semibold">About Doctor</label>
            <textarea
              value={formData.doctor.about}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  doctor: { ...prev.doctor, about: e.target.value }
                }))
              }
              rows={4}
              className="w-full mt-1 p-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200"
              placeholder="Brief description about the doctor"
            />
          </div>


          {/* SPECIALIZATION */}
          <div className="space-y-2">
            <label className="text-sm font-semibold">Specializations</label>

            {formData.doctor.specialization.map((item, index) => (
              <div key={index} className="flex gap-3">

                <input
                  type="text"
                  value={item}
                  onChange={(e) => updateSpecialization(index, e.target.value)}
                  className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded-lg"
                  placeholder="e.g., Cardiologist"
                />

                {index > 0 && (
                  <button type="button" onClick={() => removeSpecialization(index)} className="text-red-400 font-bold">
                    ✕
                  </button>
                )}
              </div>
            ))}

            <button type="button" onClick={addSpecialization} className="text-blue-400 text-sm">
              + Add Specialization
            </button>
          </div>

          {/* EDUCATION */}
          <div className="space-y-2">
            <label className="text-sm font-semibold">Education</label>

            {formData.doctor.education.map((item, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => updateEducation(index, e.target.value)}
                  className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded-lg"
                  placeholder="e.g., MBBS, MD (Cardiology)"
                />

                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeEducation(index)}
                    className="text-red-400 font-bold"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}

            <button type="button" onClick={addEducation} className="text-blue-400 text-sm">
              + Add Education
            </button>
          </div>
          <FormField
            id="doctor.patientTreated"
            type="number"
            label="Patients Treated"
            value={formData.doctor.patientTreated}
            onChange={handleChange}
          />


          {/* EXPERIENCE + FEE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              id="doctor.experienceYears"
              type="number"
              label="Experience (Years)"
              value={formData.doctor.experienceYears}
              onChange={handleChange}
            />

            <FormField
              id="doctor.consultationFee"
              type="number"
              label="Consultation Fee"
              value={formData.doctor.consultationFee}
              onChange={handleChange}
            />
          </div>

          {/* SLOTS */}
          <div className="space-y-3">
            <label className="text-sm font-semibold">Doctor Slots</label>

            {formData.doctor.slots.map((slot, index) => (
              <div key={index} className="bg-gray-800 p-4 rounded-lg border border-gray-700 space-y-3">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <select
                    value={slot.day}
                    onChange={(e) => updateSlot(index, "day", e.target.value)}
                    className="p-2 bg-gray-900 border border-gray-700 rounded-lg"
                  >
                    <option value="">Day</option>
                    <option value="0">Sunday</option>
                    <option value="1">Monday</option>
                    <option value="2">Tuesday</option>
                    <option value="3">Wednesday</option>
                    <option value="4">Thursday</option>
                    <option value="5">Friday</option>
                    <option value="6">Saturday</option>
                  </select>

                  <input
                    type="time"
                    value={slot.start}
                    onChange={(e) => updateSlot(index, "start", e.target.value)}
                    className="p-2 bg-gray-900 border border-gray-700 rounded-lg"
                  />

                  <input
                    type="time"
                    value={slot.end}
                    onChange={(e) => updateSlot(index, "end", e.target.value)}
                    className="p-2 bg-gray-900 border border-gray-700 rounded-lg"
                  />
                </div>

                {index > 0 && (
                  <button type="button" onClick={() => removeSlot(index)} className="text-red-400 text-sm">
                    Remove Slot
                  </button>
                )}
              </div>
            ))}

            <button type="button" onClick={addSlot} className="text-blue-400 text-sm">
              + Add Slot
            </button>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg"
          >
            Create Doctor
          </button>
        </form>
      </div>
    </div>
  );
}

/* ----------------------------------------------
   Reusable components
---------------------------------------------- */

function FormField({ id, label, type = "text", value, onChange, placeholder }) {
  return (
    <div>
      <label className="text-sm font-semibold">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full mt-1 p-3 bg-gray-800 border border-gray-700 text-gray-200 rounded-lg"
      />
    </div>
  );
}

function FormFieldCustom({ label, type = "text", value, onChange }) {
  return (
    <div>
      <label className="text-sm font-semibold">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full mt-1 p-3 bg-gray-800 border border-gray-700 rounded-lg"
      />
    </div>
  );
}
