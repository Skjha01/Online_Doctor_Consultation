"use client";
import React from "react";
import { useMessageStore } from "./MessageStore";

export default function Message() {
  const { messages } = useMessageStore();

  if (!messages.length) {
    return (
      <div className="text-center text-gray-500 mt-20">
        <h3 className="text-xl font-semibold">Start a conversation</h3>
        <p className="text-gray-600">Ask anything related to first-aid or emergencies.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {messages.map((msg, i) => (
        <div key={i} className="space-y-2">

          {/* USER MESSAGE */}
          <div className="
            max-w-lg ml-auto p-4 rounded-xl text-white
            bg-blue-600 shadow-lg
            shadow-blue-900/40
          ">
            <p className="font-semibold text-sm opacity-80">You</p>
            <p>{msg.Question}</p>
          </div>

          {/* AI MESSAGE */}
          <div className="
            max-w-lg p-4 rounded-xl
            bg-[#111] border border-gray-700
            text-gray-200 shadow-lg
            hover:border-purple-500 transition-all
          ">
            <p className="font-semibold text-purple-400 text-sm">AI Assistant</p>
            <p className="whitespace-pre-line leading-relaxed">{msg.Answer}</p>
          </div>

        </div>
      ))}
    </div>
  );
}
