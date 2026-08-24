import React from "react";
import "../globals.css";
import Header from "../components/Header";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="bg-[#F7F7FF] min-h-screen">
      <Header />

      <div className="pt-20">
        {children}
      </div>
    </main>
  );
}