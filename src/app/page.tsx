"use client";

import React from "react";
import TabSections from "@/components/TabSections";
import TabsBar from "@/components/TabsBar";
import OverviewCards from "@/components/OverviewCards";
import AIChatBot from "@/components/AIChatBot";
import { TabKey } from "@/data/dummyData";

export default function Home() {
  const [activeTab, setActiveTab] = React.useState<TabKey>("high-value-audience");
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <main className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">KFCCC Overview</h1>
          <p className="text-gray-600 mt-2">Brand Insights Dashboard</p>
        </div>
        <OverviewCards />
        <div className="mt-6">
          <TabsBar activeTab={activeTab} onChange={setActiveTab} />
        </div>
        <div className="mt-6">
          <TabSections activeTab={activeTab} />
        </div>
      </main>
    </div>
  );
}
