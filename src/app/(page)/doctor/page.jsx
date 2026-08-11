"use client"
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Appointment from "./components/Appointment";
import Prescriptions from "./components/Prescriptions";
import Patients from "./components/Patients";
import { useRouter } from "next/navigation";

export default function DocDashboard() {
  const [id, setId] = useState();
  const [active, setActive] = useState("dashboard");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const id = localStorage.getItem("userId");
    setId(id);

    if (!token) {
      router.replace("/");
    }
  }, []);

  const renderComponent = () => {
    switch (active) {
      case "appointment":
        return <Appointment id={id} />;
      case "prescriptions":
        return <Prescriptions />;
      case "patients":
        return <Patients />;
      case "dashboard":
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-200 overflow-hidden">

      {/* Sidebar */}
      <Sidebar active={active} change={setActive} />

      {/* Right Section */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <Header active={active} />

        {/* Main Content */}
        <main className="flex-1  overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900">

          {/* Glass Content Wrapper */}
          <div className="min-h-full p-5 transition-all">
            {renderComponent()}
          </div>

        </main>

      </div>
    </div>
  );
}
