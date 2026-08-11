// components/layout/Sidebar.jsx
import { LayoutDashboard, Calendar, Users, FileText, LogOut } from "lucide-react";

export default function Sidebar({ active, change }) {

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.href = "/";
    };

    return (
        <aside className="w-72 bg-gradient-to-b from-gray-950 to-gray-900 text-gray-200 flex flex-col justify-between border-r border-gray-800 shadow-xl">

            {/* Brand */}
            <div>
                <div className="p-6 text-2xl font-bold tracking-wide text-white">
                    <span className="text-indigo-400">CliniX</span>Sphere
                </div>

                {/* Navigation */}
                <nav className="space-y-1 px-4 mt-2">
                    <MenuItem icon={<LayoutDashboard size={20} />} text="dashboard" active={active === "dashboard"} onActive={change} />
                    <MenuItem icon={<Calendar size={20} />} text="appointment" active={active === "appointment"} onActive={change} />
                    <MenuItem icon={<Users size={20} />} text="patients" active={active === "patients"} onActive={change} />
                    <MenuItem icon={<FileText size={20} />} text="prescriptions" active={active === "prescriptions"} onActive={change} />
                </nav>
            </div>

            {/* Profile */}
            <div className="p-5 border-t border-gray-800 bg-gray-900/50 backdrop-blur-lg">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white">
                        SM
                    </div>

                    <div>
                        <p className="font-semibold text-white">Dr. Sarah Mitchell</p>
                        <p className="text-xs text-gray-400">Cardiologist</p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="mt-4 flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition"
                >
                    <LogOut size={16} /> Log Out
                </button>
            </div>

        </aside>
    );
}


function MenuItem({ icon, text, active, onActive }) {
    return (
        <div
            onClick={() => onActive(text)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all group
            ${active 
                ? "bg-indigo-600/20 text-indigo-400 shadow-md" 
                : "hover:bg-gray-800 hover:text-white"
            }`}
        >
            <span className={`${active ? "text-indigo-400" : "text-gray-400 group-hover:text-white"}`}>
                {icon}
            </span>
            <span className="capitalize font-medium">{text}</span>
        </div>
    );
}
