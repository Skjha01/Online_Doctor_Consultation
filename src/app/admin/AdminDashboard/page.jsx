"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import DiseaseComponent from "../components/Disease/DiseaseComponent";
import FoodComponent from "../components/Food/FoodContent";
import DoctorComponent from "../components/Doctor/DoctorComponent";
import DashboardComponent from "../components/Dashboard/DashboardComponent";
import UserComponents from "../components/Users/UserComponents";
import AnalyticsComponents from "../components/Analytics/AnalyticsComponents";
import SettingsComponent from "../components/Settings/SettingsComponent";

export default function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [display, SetDisplay] = useState(<DashboardComponent />);

  const renderComponent = (tab) => {
    switch (tab) {
      case "Dashboard":
        return <DashboardComponent />;

      case "Doctor":
        return <DoctorComponent />;

      case "Users":
        return <UserComponents />;

      case "Analytics":
        return <AnalyticsComponents />;

      case "Disease":
        return <DiseaseComponent />;

      case "Food":
        return <FoodComponent />;

      case "Settings":
        return <SettingsComponent />;

      default:
        return <DashboardComponent />;
    }
  };

  const handleDisplay = (tab) => {
    localStorage.setItem("activeTab", tab); // ⭐ SAVE the selected tab
    SetDisplay(renderComponent(tab));
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/");

    try {
      const decoded = jwtDecode(token);
      if (decoded.role !== "admin") return router.push("/");
    } catch (err) {
      console.error("Invalid token:", err);
      return router.push("/");
    }

    // ⭐ Load saved tab on refresh
    const savedTab = localStorage.getItem("activeTab") || "Dashboard";
    SetDisplay(renderComponent(savedTab));

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-black text-white text-xl">
        Verifying access...
      </div>
    );
  }

  return (
    <div className="bg-gray-900 w-full min-h-screen text-white">
      <Header />

      <div className="flex max-w-full">
        <Sidebar handleTab={handleDisplay} />
        <div className="w-full">{display}</div>
      </div>
    </div>
  );
}
