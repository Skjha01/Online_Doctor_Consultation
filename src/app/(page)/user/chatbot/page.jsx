"use client";
import Header from "@/components/afterLogin/Header";
import ChatBox from "@/components/chatBot/rightBlock/ChatBox";
import Message from "@/components/chatBot/rightBlock/message";
import { MessageProvider } from "@/components/chatBot/rightBlock/MessageStore";
import React, { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) window.location.href = "/register";
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-white">
      <Header />

      <div className="flex flex-1">

        {/* LEFT SIDEBAR */}
        <div className="hidden md:block w-72 bg-[#0f0f0f] border-r border-gray-800 p-6">
          <h2 className="text-xl font-semibold text-gray-200 mb-6">
            Conversations
          </h2>

          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-[#151515] border border-gray-800 hover:border-blue-600 transition-all cursor-pointer text-gray-300">
              New Chat
            </div>
          </div>
        </div>

        {/* CHAT PANEL */}
        <div className="flex-1 flex flex-col bg-[#0c0c0c]">
          <MessageProvider>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6">
              <Message />
            </div>

            {/* ChatBox */}
            <div className="p-4 bg-[#0c0c0c] border-t border-gray-800">
              <ChatBox />
            </div>
          </MessageProvider>
        </div>
      </div>
    </div>
  );
}
