"use client";

import React from "react";
import { TABS, TabDef, TabKey } from "@/data/dummyData";

export interface SidebarProps {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
}

export default function Sidebar({ activeTab, onChange }: SidebarProps) {
  return (
    <aside className="w-64 shrink-0 border-r border-gray-200 bg-white">
      <nav className="flex flex-col p-2">
        {TABS.map((tab: TabDef) => {
          const isActive = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              onClick={() => onChange(tab.key)}
              className={`text-left px-4 py-3 rounded-md transition-colors font-medium ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}


