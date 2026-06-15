"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart2, Wand2, RefreshCw, LayoutGrid } from "lucide-react";
import FilterBar from "@/components/dashboard/FilterBar";
import MetricsSummary from "@/components/dashboard/MetricsSummary";
import PerformanceTrend from "@/components/dashboard/PerformanceTrend";
import CreativesGrid from "@/components/dashboard/CreativesGrid";
import CreativesOverview from "@/components/dashboard/CreativesOverview";
import { creatives } from "@/lib/mockData";

export default function DashboardPage() {
  const [selectedChannel, setSelectedChannel] = useState("All");
  const [selectedScore, setSelectedScore] = useState("All Creatives");

  const filteredCount = creatives.filter((c) => {
    const ch =
      selectedChannel === "All" ||
      c.channel.toLowerCase() === selectedChannel.toLowerCase();
    const sc =
      selectedScore === "All Creatives" ||
      (selectedScore === "High Performers (7+)" && c.score >= 7) ||
      (selectedScore === "Mid Performers (4-7)" && c.score >= 4 && c.score < 7) ||
      (selectedScore === "Low Performers (<4)" && c.score < 4);
    return ch && sc;
  }).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-50 border border-brand-100 flex items-center justify-center">
              <BarChart2 className="w-5 h-5 text-brand-500" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-900">Content Intelligence</h1>
                <span className="flex items-center gap-1 text-xs font-medium text-ai-600 bg-ai-500/10 px-2 py-0.5 rounded-full">
                  <Wand2 className="w-3 h-3" />
                  AI-Powered
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                {creatives.length} Items · Updated a few seconds ago
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-ghost flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh
            </button>
            <button className="btn-primary flex items-center gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5" />
              New Creative
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <FilterBar
        selectedChannel={selectedChannel}
        selectedScore={selectedScore}
        onChannelChange={setSelectedChannel}
        onScoreChange={setSelectedScore}
        totalCount={filteredCount}
      />

      <div className="px-6 py-5 space-y-6">
        {/* Creatives Overview: top/low + elements table */}
        <section>
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Creatives Overview</h2>
          <CreativesOverview />
        </section>

        {/* KPI Summary */}
        <section>
          <MetricsSummary />
        </section>

        {/* Performance Trend */}
        <section>
          <PerformanceTrend />
        </section>

        {/* All Creative Cards */}
        <section>
          <h2 className="text-sm font-semibold text-gray-700 mb-3">
            Ads that need your attention
          </h2>
          <CreativesGrid selectedChannel={selectedChannel} selectedScore={selectedScore} />
        </section>
      </div>
    </motion.div>
  );
}
