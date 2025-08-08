"use client";

import React from "react";
import { TABS, TabDef, TabKey } from "@/data/dummyData";

export interface TabsBarProps {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
}

export default function TabsBar({ activeTab, onChange }: TabsBarProps) {
  return (
    <div className="border-b border-gray-200">
      <nav className="-mb-px flex flex-wrap gap-2">
        {TABS.map((tab: TabDef) => {
          const isActive = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              onClick={() => onChange(tab.key)}
              className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                isActive
                  ? "border-gray-800 text-gray-900"
                  : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}


