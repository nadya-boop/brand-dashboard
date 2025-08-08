import React from "react";

export interface ProgressBarProps {
  label: string;
  value: number; // 0-100
  explanation?: string;
}

export default function ProgressBar({ label, value, explanation }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-800">{label}</span>
        <span className="text-sm text-gray-600">{clamped}%</span>
      </div>
      <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gray-800"
          style={{ width: `${clamped}%` }}
        />
      </div>
      {explanation ? (
        <p className="text-xs text-gray-600 leading-relaxed">{explanation}</p>
      ) : null}
    </div>
  );
}


