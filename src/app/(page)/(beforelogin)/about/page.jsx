import Header from "@/components/beforeLogin/Header";
import Footer from "@/components/beforeLogin/Footer";
import React from "react";

export default function page() {
  return (
    <div>
      <Header />

      {/* MAIN SECTION */}
      <section className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white py-16 px-6">
        <div className="max-w-5xl mx-auto space-y-16">

          {/* Title */}
          <div className="text-center space-y-4">
            <h1
              className="
                text-4xl md:text-5xl font-extrabold 
                bg-gradient-to-r from-blue-400 to-purple-500 
                bg-clip-text text-transparent drop-shadow-lg
              "
            >
              About FirstAid
            </h1>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
              Empowering everyday people with the clarity and confidence to respond  
              during emergencies — because every second matters.
            </p>
          </div>

          {/* Who We Are */}
          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-xl space-y-4">
            <h2 className="text-2xl font-bold text-blue-400">Who We Are</h2>
            <p className="text-gray-300 leading-relaxed">
              <strong className="text-blue-300">FirstAid</strong> is a practical, 
              easy-to-understand emergency guidance platform designed for real people—
              not medical professionals. Our mission is simple:  
              <span className="text-blue-300 font-medium">to save lives by making lifesaving information accessible, reliable, and fast.</span>
            </p>
            <p className="text-gray-300 leading-relaxed">
              When an emergency happens, panic is natural. Our goal is to remove the 
              confusion with step-by-step, visual instructions that help you make  
              calm, confident decisions instantly.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-white/5 border border-blue-500/20 backdrop-blur-xl rounded-2xl p-8 shadow-xl space-y-4">
            <h2 className="text-2xl font-bold text-blue-400">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              To empower individuals across all backgrounds with accurate, easy-to-apply first aid knowledge  
              that can prevent complications, minimize damage, and even save lives.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white/5 border border-purple-500/20 backdrop-blur-xl rounded-2xl p-8 shadow-xl space-y-4">
            <h2 className="text-2xl font-bold text-purple-400">Our Vision</h2>
            <p className="text-gray-300 leading-relaxed">
              A world where everyone — from students to parents to travelers —  
              feels prepared and confident during emergencies.  
              Our long-term vision is to bring first aid awareness to every home, school, workplace,  
              and public space with technology, AI assistance, and interactive education.
            </p>
          </div>

          {/* What We Offer */}
          <div className="bg-white/5 border border-cyan-500/20 backdrop-blur-xl rounded-2xl p-8 shadow-xl space-y-6">
            <h2 className="text-2xl font-bold text-cyan-400">What We Offer</h2>

            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 text-xl">✔</span>
                <p>Step-by-step first aid instructions for common and critical emergencies.</p>
              </li>

              <li className="flex items-start gap-2">
                <span className="text-cyan-400 text-xl">✔</span>
                <p>Medical-informed guides written in simple, non-technical language.</p>
              </li>

              <li className="flex items-start gap-2">
                <span className="text-cyan-400 text-xl">✔</span>
                <p>AI-powered chatbot for instant queries and emergency guidance.</p>
              </li>

              <li className="flex items-start gap-2">
                <span className="text-cyan-400 text-xl">✔</span>
                <p>Visual diagrams and clear illustrations for quick understanding.</p>
              </li>

              <li className="flex items-start gap-2">
                <span className="text-cyan-400 text-xl">✔</span>
                <p>Verified content based on general first aid principles & global health guidelines.</p>
              </li>
            </ul>
          </div>

          {/* Why FirstAid Exists */}
          <div className="bg-white/5 border border-red-500/20 backdrop-blur-xl rounded-2xl p-8 shadow-xl space-y-4">
            <h2 className="text-2xl font-bold text-red-400">Why FirstAid Exists</h2>
            <p className="text-gray-300 leading-relaxed">
              Because emergencies don’t wait for ambulances.  
              Many injuries worsen simply because people don’t know what to do in the first few minutes.  
            </p>

            <p className="text-gray-300 leading-relaxed">
              FirstAid bridges that gap. We believe that knowledge is power —  
              and in emergencies, knowledge is survival.
            </p>
          </div>

          {/* Closing Note */}
          <div className="text-center pt-4">
            <p className="text-gray-400 max-w-2xl mx-auto">
              Whether it's a minor burn, a deep cut, or a serious emergency —  
              our goal is to ensure you always know the right steps.
            </p>
            <p className="text-blue-400 mt-2 font-semibold">
              Stay aware. Stay prepared. Save lives. ❤️‍🩹
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
