"use client";
import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Users,
  Settings,
  BarChart2,
  LogOut,
  Menu,
  Apple,
  Rat,
  Hospital,
} from "lucide-react";

export default function Sidebar({handleTab}) {
  const [open, setOpen] = useState(true);
  // const [tab, setTab] = useState("Dashboard");

  // const handleTab = (page) => {
  //   setTab(page);
  //   console.log("Selected Tab:", page);
  // };

  // Auto open on desktop, collapse on mobile
  useEffect(() => {
    const handleResize = () => {
      setOpen(window.innerWidth >= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <aside
      className={`h-screen sticky top-0 flex flex-col
      backdrop-blur-xl bg-black/30 border-r border-white/10 shadow-xl
      transition-all duration-300
      ${open ? "w-64" : "w-20"}
    `}
    >
      {/* Header / Collapse Toggle */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
        {open && <h1 className="text-lg font-semibold text-white">Admin Dashboard</h1>}
        <button
          onClick={() => setOpen(!open)}
          className="text-gray-300 hover:text-white transition"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Navigation List */}
      <nav className="mt-4 flex flex-col gap-1 px-2">
        <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" open={open} nav={handleTab} />
        <SidebarItem icon={<Hospital size={20} />} label="Doctor" open={open} nav={handleTab} />
        <SidebarItem icon={<Users size={20} />} label="Users" open={open} nav={handleTab} />
        <SidebarItem icon={<BarChart2 size={20} />} label="Analytics" open={open} nav={handleTab} />
        <SidebarItem icon={<Rat size={20} />} label="Disease" open={open} nav={handleTab} />
        <SidebarItem icon={<Apple size={20} />} label="Food" open={open} nav={handleTab} />
        <SidebarItem icon={<Settings size={20} />} label="Settings" open={open} nav={handleTab} />
      </nav>

      {/* Bottom Logout Section */}
      <div className="mt-auto p-4 border-t border-white/10">
        <SidebarItem
          icon={<LogOut size={20} />}
          label="Logout"
          open={open}
          isLogout
          nav={handleTab}
        />
      </div>
    </aside>
  );
}

/* Sidebar Item Component */
function SidebarItem({ icon, label, open, isLogout = false, nav }) {
  return (
    <div className="relative group">
      <button
        onClick={() => nav(label)}
        className={`flex items-center gap-3 w-full px-3 py-3 rounded-lg
        transition text-gray-300 hover:text-white
        ${
          isLogout
            ? "text-red-400 hover:text-red-300 hover:bg-red-900/30"
            : "hover:bg-white/10"
        }
      `}
      >
        <span className="text-lg">{icon}</span>

        <span
          className={`text-sm font-medium whitespace-nowrap transition-all 
          ${!open && "opacity-0 translate-x-5 pointer-events-none"}
        `}
        >
          {label}
        </span>
      </button>

      {/* Tooltip for collapsed mode */}
      {!open && (
        <div
          className="absolute left-20 top-1/2 -translate-y-1/2 px-2 py-1
          bg-gray-900 text-white text-xs rounded-md opacity-0
          group-hover:opacity-100 transition-all shadow-xl z-50"
        >
          {label}
        </div>
      )}
    </div>
  );
}
