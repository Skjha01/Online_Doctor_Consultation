"use client";

import Header from "@/components/beforeLogin/Header";
import Footer from "@/components/beforeLogin/Footer";
import React, { useState } from "react";

export default function page() {
  const [data, setData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload
    setResponseMsg("");

    if (!data.name || !data.email || !data.message) {
      setResponseMsg("⚠ Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/contact/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      setLoading(false);

      if (result.success) {
        setResponseMsg("✅ Message sent successfully!");
        setData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setResponseMsg("❌ Failed to send message. Try again.");
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
      setResponseMsg("❌ Something went wrong. Try again later.");
    }
  };

  return (
    <div>
      <Header />

      <section className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white py-16 px-6">
        <div className="max-w-5xl mx-auto space-y-16">

          {/* Title Section */}
          <div className="text-center space-y-4">
            <h1
              className="
                text-4xl md:text-5xl font-extrabold
                bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-500
                text-transparent bg-clip-text 
                drop-shadow-[0_0_15px_rgba(80,150,255,0.4)]
              "
            >
              Contact Us
            </h1>

            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
              Have questions, feedback, or need assistance? We're here to help
              you stay prepared and confident in emergencies.
            </p>
          </div>

          {/* Contact Info + Form Container */}
          <div className="grid md:grid-cols-2 gap-10">

            {/* LEFT INFO SECTION */}
            <div className="bg-white/5 border border-blue-500/20 backdrop-blur-xl rounded-2xl shadow-xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-blue-400">Get in Touch</h2>
              <p className="text-gray-300 leading-relaxed">
                Our team is committed to providing fast and reliable support.
                Reach out anytime — your safety matters to us.
              </p>

              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-200">📧 Email</p>
                  <p className="text-gray-400">support@firstaid.com</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-200">📞 Support</p>
                  <p className="text-gray-400">+91 98765 43210</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-200">🚨 Emergency Line</p>
                  <p className="text-red-400">
                    If someone is in immediate danger, call your local emergency
                    number.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-200">🌐 Address</p>
                  <p className="text-gray-400">FirstAid HQ, New Delhi, India</p>
                </div>
              </div>
            </div>

            {/* RIGHT FORM SECTION */}
            <div className="bg-white/5 border border-purple-500/20 backdrop-blur-xl rounded-2xl shadow-xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-purple-400">Send Us a Message</h2>

              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Name */}
                <div>
                  <label className="text-gray-300 block mb-1 font-medium">Name</label>
                  <input
                    type="text"
                    value={data.name}
                    onChange={(e) => setData({ ...data, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-black/20 border border-gray-700 text-gray-200 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-gray-300 block mb-1 font-medium">Email</label>
                  <input
                    type="email"
                    value={data.email}
                    onChange={(e) => setData({ ...data, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-black/20 border border-gray-700 text-gray-200 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="text-gray-300 block mb-1 font-medium">Message</label>
                  <textarea
                    rows="4"
                    value={data.message}
                    onChange={(e) => setData({ ...data, message: e.target.value })}
                    placeholder="Write your message..."
                    className="w-full px-4 py-3 rounded-xl bg-black/20 border border-gray-700 text-gray-200 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  ></textarea>
                </div>

                {/* Response Message */}
                {responseMsg && (
                  <p className="text-center text-sm font-semibold">
                    {responseMsg}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="
                    w-full py-3 rounded-xl 
                    bg-gradient-to-r from-blue-600 to-purple-600
                    font-semibold text-white
                    shadow-lg shadow-blue-900/20
                    hover:opacity-90 transition-all
                    disabled:opacity-50 disabled:cursor-not-allowed
                  "
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>

          {/* Final Footer Message */}
          <div className="text-center pt-4">
            <p className="text-gray-400 max-w-2xl mx-auto">
              Whether you need help using FirstAid or want to collaborate,  
              don’t hesitate to get in touch. We respond quickly.
            </p>
            <p className="text-blue-400 mt-2 font-semibold">
              Stay safe. Stay informed. We’re here for you. ❤️‍🩹
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
