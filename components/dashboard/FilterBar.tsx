"use client";

import { ChevronDown, SlidersHorizontal, Star } from "lucide-react";
import { useState } from "react";

const CHANNELS = ["All", "Meta", "Google", "TikTok", "LinkedIn", "Snapchat"];
const OBJECTIVES = ["All", "Awareness", "Consideration", "Conversion"];
const SCORE_FILTERS = ["All Creatives", "High Performers (7+)", "Mid Performers (4-7)", "Low Performers (<4)"];
const DATE_RANGES = ["Last 30 Days", "Last 60 Days", "Last 90 Days", "This Quarter"];

interface FilterBarProps {
  onChannelChange: (channel: string) => void;
  onScoreChange: (score: string) => void;
  selectedChannel: string;
  selectedScore: string;
  totalCount: number;
}

export default function FilterBar({
  onChannelChange,
  onScoreChange,
  selectedChannel,
  selectedScore,
  totalCount,
}: FilterBarProps) {
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const [objective, setObjective] = useState("All");

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <SlidersHorizontal className="w-4 h-4 text-gray-400" />

          {/* Score Filter */}
          <div className="relative">
            <select
              value={selectedScore}
              onChange={(e) => onScoreChange(e.target.value)}
              className="select-field pr-8 text-xs"
            >
              {SCORE_FILTERS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Channel Filter */}
          <div className="relative">
            <select
              value={selectedChannel}
              onChange={(e) => onChannelChange(e.target.value)}
              className="select-field pr-8 text-xs"
            >
              {CHANNELS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Objective */}
          <div className="relative">
            <select
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              className="select-field pr-8 text-xs"
            >
              {OBJECTIVES.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Date Range */}
          <div className="relative">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="select-field pr-8 text-xs"
            >
              {DATE_RANGES.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">
            <span className="font-medium text-gray-700">{totalCount}</span> creatives
          </span>
          <button className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-brand-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:border-brand-200 transition-colors">
            <Star className="w-3.5 h-3.5" />
            Sort by Performance
          </button>
        </div>
      </div>
    </div>
  );
}
