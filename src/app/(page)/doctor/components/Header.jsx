// components/layout/Header.jsx
import { Bell, Search } from "lucide-react";

export default function Header({ active }) {

    const formattedDate = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    return (
        <header className="h-16 px-6 flex items-center justify-between bg-gray-950/80 border-b border-gray-800 backdrop-blur-lg shadow-sm">

            {/* Page Title */}
            <h1 className="text-xl font-semibold capitalize text-white tracking-wide">
                {active}
            </h1>

            {/* Right Section */}
            <div className="flex items-center gap-5">

                {/* Optional Search */}
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-400">
                    <Search size={16} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent outline-none text-sm w-32 placeholder-gray-500"
                    />
                </div>

                {/* Notifications */}
                <button className="relative p-2 rounded-lg hover:bg-gray-800 transition">
                    <Bell size={18} className="text-gray-400 hover:text-white" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* Date */}
                <span className="text-sm text-gray-500 hidden sm:block">
                    {formattedDate}
                </span>

            </div>

        </header>
    );
}
