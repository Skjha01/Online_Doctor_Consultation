"use client";
import React from "react";
import { Bell, BriefcaseMedical, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  return (
    <header
      className="w-full sticky top-0 z-50 
      bg-white/60 dark:bg-gray-900/60 
      backdrop-blur-md border-b 
      border-gray-200 dark:border-gray-700
      transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 flex-1  md:flex md:items-center md:gap-4  cursor-pointer select-none group">
            {/* Icon */}
            <div className=" p-2 rounded-xl bg-blue-600/10 border border-blue-500/20 group-hover:border-blue-400/40 transition-all duration-300 shadow-md group-hover:shadow-blue-500/20 ">
              <BriefcaseMedical className="text-blue-400 group-hover:text-blue-300 transition" />
            </div>
            {/* Text - hidden on mobile */}
            <span className="hidden md:block  text-xl font-bold  bg-gradient-to-r from-blue-400 to-cyan-300  text-transparent bg-clip-text tracking-wide ">
              {" "}
              FirstAi{" "}
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          {/* Notifications */}
          <div className="relative">
            <button
              className="p-2 rounded-xl 
              hover:bg-gray-100 dark:hover:bg-gray-800 
              transition"
            >
              <Bell className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </button>
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
          </div>

          {/* Profile */}
          <div
            className="flex items-center gap-3 px-3 py-2 
            rounded-xl cursor-pointer transition
            hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <div
              className="w-9 h-9 rounded-full overflow-hidden 
              bg-gray-200 dark:bg-gray-700 
              flex items-center justify-center"
            >
              <img
                src="/admin/satyam.jpg"
                alt="Admin Avatar"
                className="w-full h-full object-cover"
                onError={(e) => (e.target.src = "/admin/default.png")}
              />
            </div>

            <div className="hidden sm:block">
              <p
                className="text-sm font-medium 
                text-gray-900 dark:text-white leading-tight"
              >
                Admin
              </p>
              <p
                className="text-xs 
                text-gray-500 dark:text-gray-400 leading-tight"
              >
                admin@example.com
              </p>
            </div>
          </div>

          {/* Logout */}
          <button
            className="flex items-center gap-1 px-3 py-2 rounded-xl 
            hover:bg-red-50 dark:hover:bg-red-900/20 
            text-red-600 dark:text-red-400 
            transition"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
