"use client";

import { BriefcaseMedical, Menu, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gray-900">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link
            href={"/user"}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="p-2 rounded-xl bg-blue-600/10 border border-blue-500/20 group-hover:border-blue-400/40 transition">
              <BriefcaseMedical className="text-blue-400 group-hover:text-blue-300" />
            </div>

            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 text-transparent bg-clip-text">
              FirstAi
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {[
              { name: "About", path: "/user/about" },
              { name: "Doctors", path: "/user/doctors" },
              { name: "ChatBot", path: "/user/chatbot" },
              { name: "Disease", path: "/user/disease" },
              { name: "Food", path: "/user/food" },
              { name: "Contact", path: "/user/contact" },
              { name: "Settings", path: "/user/settings" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="text-white hover:text-gray-300 transition"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700">
          <nav className="flex flex-col px-4 py-4 space-y-3 text-sm">
            {[
              { name: "About", path: "/user/about" },
              { name: "Doctors", path: "/user/doctors" },
              { name: "ChatBot", path: "/user/chatbot" },
              { name: "Disease", path: "/user/disease" },
              { name: "Food", path: "/user/food" },
              { name: "Contact", path: "/user/contact" },
              { name: "Settings", path: "/user/settings" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-blue-400 transition"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}