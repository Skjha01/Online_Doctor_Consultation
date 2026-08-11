"use client";
import Header from "@/components/afterLogin/Header";
import Footer from "@/components/afterLogin/Footer";
import { useRouter } from "next/navigation";
import React from "react";
import DiseaseSection from "./Component/DiseaseSection";
import Banner from "./Component/Banner";
import FoodSection from "./Component/FoodSection";

export default function Page() {
  return (
    <div>
      <Header />
      <Banner />
      <DiseaseSection />
      <FoodSection />
      <Footer />
    </div>
  );
}
