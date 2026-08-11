import { BriefcaseMedical } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-screen-xl mx-auto px-6 py-14">
        {/* TOP SECTION */}
        <div className="grid gap-10 md:grid-cols-4">
          {/* BRAND */}
          <div>
            <Link
              href={"/"}
              className="flex items-center gap-3 flex-1  md:flex md:items-center md:gap-4  cursor-pointer select-none group"
            >
              {/* Icon */}
              <div className=" p-2 rounded-xl bg-blue-600/10 border border-blue-500/20 group-hover:border-blue-400/40 transition-all duration-300 shadow-md group-hover:shadow-blue-500/20 ">
                <BriefcaseMedical className="text-blue-400 group-hover:text-blue-300 transition" />
              </div>

              {/* Text - hidden on mobile */}
              <span className="hidden md:block  text-xl font-bold  bg-gradient-to-r from-blue-400 to-cyan-300  text-transparent bg-clip-text tracking-wide ">
                FirstAid
              </span>
            </Link>
            <p className="mt-4 text-gray-400 leading-relaxed">
              Your trusted emergency companion. Quick, reliable, life-saving
              guidance whenever you need it.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="ri-facebook-fill text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="ri-instagram-fill text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="ri-twitter-x-fill text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="ri-github-fill text-xl"></i>
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <p className="text-white font-semibold">Quick Links</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="/user/about" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/user/contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="/user/chatbot" className="hover:text-white transition">
                  AI Chatbot
                </a>
              </li>
              <li>
                <a href="/user/firstaid" className="hover:text-white transition">
                  First Aid Guide
                </a>
              </li>
            </ul>
          </div>

          {/* HELP SECTION */}
          <div>
            <p className="text-white font-semibold">Help & Support</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="/faq" className="hover:text-white transition">
                  FAQs
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-white transition">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/emergency" className="hover:text-white transition">
                  Emergency Steps
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <p className="text-white font-semibold">Contact Info</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="block text-gray-400">📧 Email</span>
                <p className="text-gray-200">support@firstaid.com</p>
              </li>

              <li>
                <span className="block text-gray-400">📞 Support</span>
                <p className="text-gray-200">+91 98765 43210</p>
              </li>

              <li>
                <span className="block text-gray-400">🏢 Address</span>
                <p className="text-gray-200">New Delhi, India</p>
              </li>
            </ul>
          </div>
        </div>

        {/* LINE */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} FirstAid. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
