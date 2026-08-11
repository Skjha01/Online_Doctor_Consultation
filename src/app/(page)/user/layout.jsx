"use client";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

export default function layout({ children }) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    }

    try {
      const decoded = jwtDecode(token);
      if (decoded.role !== "user") return router.push("/");
    } catch (err) {
      console.error("Invalid token:", err);
      return router.push("/");
    }
  }, []);
  return <div>{children}</div>;
}
