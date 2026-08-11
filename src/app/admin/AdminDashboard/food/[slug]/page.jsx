"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Plus, Image as ImageIcon, FlaskConical } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/app/admin/components/Header";

export default function EditFoodPage() {
  const router = useRouter();
  const params = useParams();

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    foodName: "",
    scientificName: "",
    category: "Other",
    description: "",
    healthBenefits: [""],
    sideEffects: [""],
    precautions: [""],
    nutrients: {
      calories: "",
      protein: "",
      carbs: "",
      fats: "",
      fiber: "",
      vitamins: "",
      minerals: "",
    },
    image: "",
  });

  const [imagePreview, setImagePreview] = useState("");

  // --------------------------
  // FETCH FOOD BY ID
  // --------------------------
  useEffect(() => {
    if (params?.slug) fetchFood();
  }, [params]);

  const fetchFood = async () => {
    try {
      const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/food/get");
      const detail = await res.json();

      const single = detail.data.find((f) => f._id === params.slug);
      if (!single) return;

      setFormData(single);
      setImagePreview(single.image);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching food:", error);
    }
  };

  // --------------------------
  // IMAGE UPLOAD
  // --------------------------
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setFormData({ ...formData, image: reader.result });
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // --------------------------
  // ARRAY FIELD UPDATE
  // --------------------------
  const handleArrayChange = (index, field, value) => {
    const updated = [...formData[field]];
    updated[index] = value;
    setFormData({ ...formData, [field]: updated });
  };

  const addArrayField = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ""] });
  };

  // --------------------------
  // NUTRITION UPDATE
  // --------------------------
  const handleNutrientChange = (nutrient, value) => {
    setFormData({
      ...formData,
      nutrients: { ...formData.nutrients, [nutrient]: value },
    });
  };

  // --------------------------
  // SUBMIT PATCH UPDATE
  // --------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(
      `https://online-doctor-consultation-backend.onrender.com/api/food/update/${params.slug}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
    );

    const data = await res.json();
    alert(data.message);

    router.push("/admin/AdminDashboard"); // redirect after updating
  };

  if (loading)
    return <p className="text-white text-center mt-20 text-xl">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br pb-20 from-gray-900 via-black to-gray-800  text-white">
      <Header />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900/80 to-black/80 
      border border-white/10 backdrop-blur-xl p-10  rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.6)] mt-10"
      >
        <h1 className="text-4xl font-bold text-white text-center mb-10 tracking-wide">
          Edit Food Item
        </h1>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Food Name */}
          <FloatingInput
            label="Food Name"
            value={formData.foodName}
            onChange={(e) =>
              setFormData({ ...formData, foodName: e.target.value })
            }
          />

          {/* Scientific Name */}
          <FloatingInput
            label="Scientific Name"
            value={formData.scientificName}
            onChange={(e) =>
              setFormData({ ...formData, scientificName: e.target.value })
            }
          />

          {/* Category */}
          <div>
            <label className="text-gray-300 mb-2 block font-medium text-lg">
              Category
            </label>
            <select
              className="w-full bg-white/5 text-gray-200 border border-white/10 rounded-xl p-4"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            >
              {[
                "Fruit",
                "Vegetable",
                "Herb",
                "Spice",
                "Grain",
                "Protein",
                "Dairy",
                "Beverage",
                "Other",
              ].map((cat) => (
                <option key={cat} value={cat} className="bg-gray-900">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <FloatingTextArea
            label="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />

          {/* Array Fields */}
          <ArrayField
            title="Health Benefits"
            field="healthBenefits"
            formData={formData}
            handleArrayChange={handleArrayChange}
            addArrayField={addArrayField}
          />

          <ArrayField
            title="Side Effects"
            field="sideEffects"
            formData={formData}
            handleArrayChange={handleArrayChange}
            addArrayField={addArrayField}
          />

          <ArrayField
            title="Precautions"
            field="precautions"
            formData={formData}
            handleArrayChange={handleArrayChange}
            addArrayField={addArrayField}
          />

          {/* Nutrients */}
          <div>
            <h2 className="text-xl font-semibold text-purple-300 flex items-center gap-2 mb-4">
              <FlaskConical size={22} /> Nutrients
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {Object.keys(formData.nutrients).map((nutrient) => (
                <FloatingInput
                  key={nutrient}
                  label={nutrient}
                  value={formData.nutrients[nutrient]}
                  onChange={(e) =>
                    handleNutrientChange(nutrient, e.target.value)
                  }
                />
              ))}
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="text-gray-300 font-medium flex items-center gap-2 text-lg">
              <ImageIcon size={20} /> Upload Image
            </label>

            <div className="mt-3 bg-white/5 border border-white/10 rounded-xl p-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="text-gray-300 cursor-pointer"
              />
            </div>

            {imagePreview && (
              <motion.img
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                src={imagePreview}
                className="mt-6 w-40 h-40 rounded-xl object-cover border border-white/20 shadow-lg"
              />
            )}
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 bg-purple-600 hover:bg-purple-700
          text-white font-semibold rounded-xl shadow-lg shadow-purple-500/40"
          >
            Update Food
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

/* ----------------------
   Floating Input Component
---------------------- */
function FloatingInput({ label, value, onChange }) {
  return (
    <div className="relative">
      <input
        required
        value={value}
        onChange={onChange}
        className="w-full bg-white/5 text-gray-200 border border-white/10 
        rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-purple-500 peer"
      />
      <label
        className="absolute left-4 top-4 text-gray-400 
        transition-all peer-focus:top-1 peer-focus:text-xs peer-focus:text-purple-300 peer-valid:top-1 peer-valid:text-xs peer-valid:text-purple-300"
      >
        {label}
      </label>
    </div>
  );
}

/* ----------------------
   Floating Text Area
---------------------- */
function FloatingTextArea({ label, value, onChange }) {
  return (
    <div className="relative">
      <textarea
        required
        value={value}
        onChange={onChange}
        className="w-full bg-white/5 text-gray-200 border border-white/10 
        rounded-xl px-4 py-4 h-32 outline-none focus:ring-2 focus:ring-purple-500 peer"
      />
      <label
        className="absolute left-4 top-4 text-gray-400 
        transition-all peer-focus:top-1 peer-focus:text-xs peer-focus:text-purple-300 peer-valid:top-1 peer-valid:text-xs peer-valid:text-purple-300"
      >
        {label}
      </label>
    </div>
  );
}

/* ----------------------
   Array Fields
---------------------- */
function ArrayField({
  title,
  field,
  formData,
  handleArrayChange,
  addArrayField,
}) {
  return (
    <div>
      <h2 className="text-xl text-gray-300 font-medium mb-2">{title}</h2>

      {formData[field].map((text, index) => (
        <FloatingInput
          key={index}
          label={`${title} ${index + 1}`}
          value={text}
          onChange={(e) => handleArrayChange(index, field, e.target.value)}
        />
      ))}

      <button
        type="button"
        onClick={() => addArrayField(field)}
        className="flex items-center gap-2 mt-2 text-purple-400 hover:text-purple-300"
      >
        <Plus size={16} /> Add More
      </button>
    </div>
  );
}
