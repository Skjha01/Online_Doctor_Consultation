"use client";

import { BriefcaseMedical, Menu, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Doctors", path: "/login" },
    { name: "ChatBot", path: "/login" },
    { name: "Diseases", path: "/disease" },
    { name: "Foods", path: "/food" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="bg-gray-900">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link
            href={"/"}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="p-2 rounded-xl bg-blue-600/10 border border-blue-500/20 group-hover:border-blue-400/40 transition">
              <BriefcaseMedical className="text-blue-400 group-hover:text-blue-300" />
            </div>

            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 text-transparent bg-clip-text">
              FirstAid
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="text-white hover:text-gray-300 transition"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              className="rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-500 transition"
              href="/login"
            >
              Login
            </Link>

            <Link
              className="rounded-md bg-gray-100 px-5 py-2.5 text-sm font-medium text-teal-600 hover:bg-gray-200 transition"
              href="/register"
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700">
          <div className="px-4 py-4 space-y-4">

            {/* Links */}
            <nav className="flex flex-col space-y-3 text-sm">
              {navLinks.map((item) => (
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

            {/* Buttons */}
            <div className="flex flex-col gap-3 pt-4 border-t border-gray-700">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-500 transition"
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={() => setIsOpen(false)}
                className="w-full text-center rounded-md bg-gray-100 px-5 py-2.5 text-sm font-medium text-teal-600 hover:bg-gray-200 transition"
              >
                Register
              </Link>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}