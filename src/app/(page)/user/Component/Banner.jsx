import Link from "next/link";
import React from "react";

export default function Banner() {
  return (
    <section
      className="
        w-full bg-gradient-to-b from-gray-950 via-black to-gray-900 
        text-white py-14
      "
    >
      <div
        className="
          mx-auto max-w-screen-xl px-6 
          grid md:grid-cols-2 md:items-center gap-12
        "
      >
        {/* Left Content */}
        <div className="max-w-xl space-y-6">
          {/* Heading */}
          <h1
            className="
              text-4xl sm:text-5xl font-extrabold leading-tight
              bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-500 
              text-transparent bg-clip-text
              drop-shadow-[0_0_12px_rgba(80,150,255,0.4)]
            "
          >
            Turn panic into
            <br />
            <span className="text-white">
              calm, confident decisions.
            </span>
          </h1>

          {/* Paragraph */}
          <p className="text-gray-300 text-lg leading-relaxed">
            You don't need to be a doctor to save a life.  
            Get clear, step-by-step guidance for emergencies — accessible  
            anytime, anywhere.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/user/chatbot"
              className="
                px-6 py-3 rounded-xl font-semibold
                bg-gradient-to-r from-blue-500 to-purple-600
                hover:opacity-90 
                transition-all duration-300
                shadow-lg shadow-blue-700/30 
                hover:shadow-purple-500/40
              "
            >
              AI Chatbot
            </Link>

            <Link
              href="/user/about"
              className="
                px-6 py-3 rounded-xl font-semibold
                bg-white/10 border border-white/20 backdrop-blur-md
                hover:bg-white/20 hover:border-white/40
                transition-all duration-300
                text-gray-200
              "
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Right Illustration */}
        <div
          className="
            w-full flex justify-center md:justify-end
            animate-fadeIn
          "
        >
          <div
            className="
              w-[90%] sm:w-[80%] md:w-[90%] 
              rounded-2xl overflow-hidden
              border border-white/10 shadow-xl shadow-blue-900/20
              bg-gradient-to-br from-blue-900/20 via-purple-800/10 to-transparent
              p-3
            "
          >
            <img
              src="./OnlineDoctor-bro.svg"
              alt="Illustration"
              className="w-full h-full object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
