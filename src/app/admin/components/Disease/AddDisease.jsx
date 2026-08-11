"use client";
import React, { useState } from "react";
import { Plus, Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function AddDisease() {
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    diseaseName: "",
    image: "",
    definition: "",
    cause: "",
    symptoms: [""],
    foodRestrictions: [""],
    preventiveMeasures: [""],
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImagePreview(URL.createObjectURL(file));

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleArrayChange = (index, field, value) => {
    const updated = [...formData[field]];
    updated[index] = value;
    setFormData({ ...formData, [field]: updated });
  };

  const addArrayField = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ""] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("https://online-doctor-consultation-backend.onrender.com/api/disease/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    alert(result.message || "Disease added!");
    setFormData({
      diseaseName: "",
      image: "",
      definition: "",
      cause: "",
      symptoms: [""],
      foodRestrictions: [""],
      preventiveMeasures: [""],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900/80 to-black/80 
      border border-white/10 backdrop-blur-2xl p-12 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.7)] mt-10"
    >
      <h2 className="text-4xl font-bold mb-12 text-white text-center tracking-wide">
        Add New Disease
      </h2>

      <form onSubmit={handleSubmit} className="space-y-12">
        {/* Disease Name */}
        <FloatingLabelInput
          label="Disease Name"
          name="diseaseName"
          value={formData.diseaseName}
          onChange={handleChange}
        />

        {/* Image Upload */}
        <div>
          <label className="text-gray-300 font-medium flex items-center gap-2 text-lg">
            <ImageIcon size={20} /> Upload Disease Image
          </label>

          <div className="mt-3 border border-white/10 bg-white/5 rounded-xl p-4 flex items-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="block text-gray-300 w-full cursor-pointer"
              required
            />
          </div>

          {imagePreview && (
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              src={imagePreview}
              alt="Preview"
              className="mt-5 w-48 h-48 object-cover rounded-xl border border-white/20 shadow-xl hover:scale-105 transition-all"
            />
          )}
        </div>

        {/* Definition */}
        <FloatingTextArea
          label="Definition"
          name="definition"
          value={formData.definition}
          onChange={handleChange}
        />

        {/* Cause */}
        <FloatingTextArea
          label="Cause"
          name="cause"
          value={formData.cause}
          onChange={handleChange}
        />

        {/* Dynamic Fields */}
        <DynamicField
          label="Symptoms"
          field="symptoms"
          data={formData}
          handleArrayChange={handleArrayChange}
          addArrayField={addArrayField}
        />

        <DynamicField
          label="Food Restrictions"
          field="foodRestrictions"
          data={formData}
          handleArrayChange={handleArrayChange}
          addArrayField={addArrayField}
        />

        <DynamicField
          label="Preventive Measures"
          field="preventiveMeasures"
          data={formData}
          handleArrayChange={handleArrayChange}
          addArrayField={addArrayField}
        />

        {/* Submit */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="w-full py-4 bg-purple-600 hover:bg-purple-700 
          text-white font-semibold rounded-xl text-lg tracking-wide 
          shadow-lg shadow-purple-500/40 hover:shadow-purple-500/80
          transition-all duration-300"
        >
          Submit
        </motion.button>
      </form>
    </motion.div>
  );
}

/* ---------------------------
   Floating Label Components
----------------------------- */

function FloatingLabelInput({ label, name, value, onChange }) {
  return (
    <div className="relative group">
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        className="w-full bg-white/5 text-gray-200 border border-white/10 
        rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-purple-500
        transition-all peer"
        required
      />
      <label
        className="absolute left-4 top-4 text-gray-400 transition-all 
        peer-focus:top-1 peer-focus:text-xs peer-focus:text-purple-400 
        peer-valid:top-1 peer-valid:text-xs peer-valid:text-purple-300"
      >
        {label}
      </label>
    </div>
  );
}

function FloatingTextArea({ label, name, value, onChange }) {
  return (
    <div className="relative group">
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        className="w-full bg-white/5 text-gray-200 border border-white/10 
        rounded-xl px-4 py-4 h-32 outline-none focus:ring-2 focus:ring-purple-500
        transition-all peer"
        required
      ></textarea>

      <label
        className="absolute left-4 top-4 text-gray-400 transition-all 
        peer-focus:top-1 peer-focus:text-xs peer-focus:text-purple-400 
        peer-valid:top-1 peer-valid:text-xs peer-valid:text-purple-300"
      >
        {label}
      </label>
    </div>
  );
}

/* ---------------------------
   Dynamic Fields
----------------------------- */

function DynamicField({
  label,
  field,
  data,
  handleArrayChange,
  addArrayField,
}) {
  return (
    <div>
      <h3 className="text-lg text-gray-300 font-medium mb-2">{label}</h3>

      {data[field].map((value, index) => (
        <FloatingLabelInput
          key={index}
          label={`${label} ${index + 1}`}
          name={`${field}-${index}`}
          value={value}
          onChange={(e) => handleArrayChange(index, field, e.target.value)}
        />
      ))}

      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => addArrayField(field)}
        type="button"
        className="flex items-center gap-1 text-purple-400 text-sm mt-3 hover:text-purple-300 
        hover:underline transition-all"
      >
        <Plus size={16} /> Add More
      </motion.button>
    </div>
  );
}
