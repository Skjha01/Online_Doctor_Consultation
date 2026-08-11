"use client";
import React, { useState } from "react";
import { Plus, SendHorizontal } from "lucide-react";
import { useMessageStore } from "./MessageStore";

export default function ChatBox() {
  const [message, setMessage] = useState("");
  const { setMessages } = useMessageStore();

  const send = async () => {
    if (!message.trim()) return;
    const userMessage = message;
    setMessage("");

    setMessages(prev => [
      ...prev,
      { Question: userMessage, Answer: "Typing..." }
    ]);

    try {
      const res = await fetch("https://online-doctor-consultation-backend.onrender.com/api/gemini/gemini-response", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await res.json();

      setMessages(prev =>
        prev.map((msg, i) =>
          i === prev.length - 1 ? { ...msg, Answer: data.responseText } : msg
        )
      );
    } catch {
      setMessages(prev =>
        prev.map((msg, i) =>
          i === prev.length - 1 ? { ...msg, Answer: "⚠️ Network Error" } : msg
        )
      );
    }
  };

  return (
    <div className="
      flex items-center gap-3
      bg-[#111] border border-gray-800
      rounded-2xl px-4 py-3 shadow-lg
      backdrop-blur-xl
      transition-all duration-300
      hover:shadow-[0_0_20px_4px_rgba(0,122,255,0.15)]
    ">
      {/* Attachment */}
      <label
        htmlFor="fileInput"
        className="p-2 rounded-full bg-[#1a1a1a] border border-gray-700 hover:border-blue-500 cursor-pointer"
      >
        <Plus className="h-6 w-6 text-gray-400" />
      </label>
      <input id="fileInput" type="file" className="hidden" />

      {/* Input */}
      <input
        type="text"
        value={message}
        placeholder="Type a message..."
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && send()}
        className="flex-1 bg-transparent outline-none text-gray-200 placeholder-gray-500"
      />

      {/* Send */}
      <button
        onClick={send}
        disabled={!message.trim()}
        className={`p-2 rounded-full transition-all border ${
          message.trim()
            ? "bg-blue-600 border-blue-500 hover:bg-blue-700 shadow-[0_0_10px_3px_rgba(0,122,255,0.5)]"
            : "bg-[#1a1a1a] border-gray-700 cursor-not-allowed"
        }`}
      >
        <SendHorizontal className="h-6 w-6 text-white" />
      </button>
    </div>
  );
}
