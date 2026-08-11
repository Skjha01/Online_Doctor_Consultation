import Banner from "@/components/beforeLogin/Banner";
import BlogSection from "@/components/beforeLogin/DiseaseSection";
import FoodSection from "@/components/beforeLogin/FoodSection";
import Footer from "@/components/beforeLogin/Footer";
import Header from "@/components/beforeLogin/Header";
import Image from "next/image";

export default function Home() {
  return (
    <div >
      <Header />
      <Banner />
      <BlogSection />
      <FoodSection />
      <Footer />
    </div>
  );
}
