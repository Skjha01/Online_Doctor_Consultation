"use client";
import React, { useEffect, useState } from "react";
import { Pencil, Trash2, AlertTriangle, X } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function AllFoods() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const fetchFoods = async () => {
    try {
      const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/food/get");
      const data = await res.json();
      setFoods(data.data || []);
      setLoading(false);
    } catch (err) {
      console.log("Error fetching foods", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleDelete = async (item) => {
    if (!confirm(`Delete ${item.foodName}?`)) return;

    try {
      const res = await fetch(
        `http://localhost:8000/api/food/delete/${item._id}`,
        { method: "DELETE" }
      );

      const data = await res.json();
      alert(data.message);

      // Remove deleted item from UI instantly
      setFoods((prev) => prev.filter((f) => f._id !== item._id));
    } catch (error) {
      console.log("Delete Error:", error);
      alert("Failed to delete. See console for details.");
    }
  };

  // Filtered foods based on search (name or category)
  const filteredFoods = foods.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const name = (item.foodName || "").toLowerCase();
    const category = (item.category || "").toLowerCase();
    return name.includes(q) || category.includes(q);
  });

  if (loading)
    return (
      <div className="flex justify-center items-center mt-20 text-gray-300 text-lg">
        Loading...
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto mt-12 p-10 rounded-3xl 
      bg-gradient-to-br from-gray-900/70 to-black/70 backdrop-blur-xl 
      border border-white/10 shadow-xl"
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-white">
          Foods List{" "}
          <span className="text-purple-400">({filteredFoods.length}/{foods.length})</span>
        </h1>

        {/* optional: button to add new food or navigate */}
        {/* <button onClick={() => router.push('/admin/food/add')} className="btn">Add</button> */}
      </div>

      {/* SEARCH BAR */}
      <div className="mb-6 flex gap-3 items-center">
        <input
          type="text"
          placeholder="Search by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-white/5 border border-white/10 text-gray-200 
            px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-purple-500
            placeholder-gray-400 transition-all"
        />
        {search ? (
          <button
            onClick={() => setSearch("")}
            className="p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/6 transition"
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        ) : null}
      </div>

      <div className="overflow-x-auto border border-white/10 rounded-xl">
        <table className="w-full text-left">
          {/* HEADER */}
          <thead>
            <tr className="bg-white/10 text-gray-300 text-sm uppercase tracking-wide">
              <th className="p-4">Image</th>
              <th className="p-4">Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Calories</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredFoods.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-gray-400 text-center">
                  <AlertTriangle
                    size={22}
                    className="mx-auto mb-2 text-yellow-400"
                  />
                  No foods found
                </td>
              </tr>
            ) : (
              filteredFoods.map((item, index) => (
                <motion.tr
                  key={item._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="border-b border-white/10 hover:bg-white/5 transition"
                >
                  {/* IMAGE */}
                  <td className="p-4">
                    {item.image ? (
                      <img
                        src={item.image}
                        className="w-16 h-16 object-cover rounded-xl border border-white/20 shadow-md hover:scale-105 transition"
                        alt={item.foodName || "food"}
                      />
                    ) : (
                      <span className="text-gray-500">No Image</span>
                    )}
                  </td>

                  {/* NAME */}
                  <td className="p-4 text-white font-semibold">
                    {item.foodName}
                  </td>

                  {/* CATEGORY */}
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-lg bg-purple-600/20 text-purple-300 border border-purple-500/20 text-sm">
                      {item.category}
                    </span>
                  </td>

                  {/* CALORIES */}
                  <td className="p-4 text-gray-300">
                    {item.nutrients?.calories || "—"}
                  </td>

                  {/* ACTIONS */}
                  <td className="p-4 flex items-center gap-3 justify-center">
                    {/* EDIT BUTTON */}
                    <button
                      onClick={() => {
                        router.push(`/admin/AdminDashboard/food/${item._id}`);
                      }}
                      className="flex items-center gap-1 px-4 py-2 rounded-lg 
                      bg-yellow-500 hover:bg-yellow-600 text-white text-sm shadow-md
                      hover:shadow-yellow-500/40 transition"
                    >
                      <Pencil size={16} /> Edit
                    </button>

                    {/* DELETE BUTTON */}
                    <button
                      onClick={() => handleDelete(item)}
                      className="flex items-center gap-1 px-4 py-2 rounded-lg 
                      bg-red-600 hover:bg-red-700 text-white text-sm shadow-md
                      hover:shadow-red-500/40 transition"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
