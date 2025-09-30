"use client";

import React, { useState } from "react";
import DealSidebar from "./DealSidebar";
import DealDetail from "./DealDetail";

const DealPipeline = () => {
  const [selectedDeal, setSelectedDeal] = useState({
    id: "192748",
    title: "Paint & Drywall Repairs",
    address: "2972 Washington Ave",
    amount: 2480.0,
    stage: "Proposal Sent",
    stageTime: "48 minutes",
    contact: {
      name: "Brian Robbin",
      email: "brianrobbin@gmail.com",
      phone: "(831) 522-5847",
      source: "LinkedIn",
    },
    salesperson: {
      name: "Ahmad Fawaid",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad",
    },
    createdAt: "Jan 16, 2024 9:34 AM",
  });
  const [activeView, setActiveView] = useState<"pipeline" | "list">("pipeline");

  return (
    <div className="flex h-screen bg-white">
      <DealSidebar
        activeView={activeView}
        onViewChange={setActiveView}
        onDealSelect={setSelectedDeal}
      />
      <div className="flex-1">
        <DealDetail deal={selectedDeal} />
      </div>
    </div>
  );
};

export default DealPipeline;