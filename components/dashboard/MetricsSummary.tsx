"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, ChevronDown } from "lucide-react";
import { aggregateMetrics } from "@/lib/mockData";
import { useEffect, useState } from "react";

function CountUp({ target, prefix = "", suffix = "", decimals = 0 }: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const steps = 60;
    const stepValue = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += stepValue;
      if (current >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);

  const formatted =
    target >= 1000000
      ? `${(value / 1000000).toFixed(1)}M`
      : target >= 1000
      ? `${(value / 1000).toFixed(1)}K`
      : value.toFixed(decimals);

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

const metrics = [
  {
    label: "Spend",
    sublabel: "Time, Filters",
    value: aggregateMetrics.spend.value,
    delta: aggregateMetrics.spend.delta,
    prefix: "$",
    decimals: 0,
    deltaLabel: "vs. last month",
  },
  {
    label: "Impressions",
    sublabel: "Time, Filters",
    value: aggregateMetrics.impressions.value,
    delta: aggregateMetrics.impressions.delta,
    prefix: "",
    decimals: 0,
    deltaLabel: "partial reported",
  },
  {
    label: "CTR",
    sublabel: "Time, Filters",
    value: aggregateMetrics.ctr.value,
    delta: aggregateMetrics.ctr.delta,
    prefix: "",
    suffix: "%",
    decimals: 1,
    deltaLabel: "vs. benchmark",
  },
  {
    label: "Conversion Rate",
    sublabel: "Time, Filters",
    value: aggregateMetrics.convRate.value,
    delta: aggregateMetrics.convRate.delta,
    prefix: "",
    suffix: "%",
    decimals: 1,
    deltaLabel: "partial reported",
  },
];

export default function MetricsSummary() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          className="metric-tile"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
        >
          <div className="flex items-center justify-between mb-1">
            <div>
              <p className="text-xs font-medium text-gray-700">{m.label}</p>
              <p className="text-[10px] text-gray-400">{m.sublabel}</p>
            </div>
            <button className="text-gray-300 hover:text-gray-500 transition-colors">
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            <CountUp
              target={m.value}
              prefix={m.prefix}
              suffix={m.suffix}
              decimals={m.decimals}
            />
          </p>
          <div className="flex items-center gap-1 mt-1.5">
            {m.delta >= 0 ? (
              <TrendingUp className="w-3 h-3 text-score-high" />
            ) : (
              <TrendingDown className="w-3 h-3 text-score-low" />
            )}
            <span
              className={`text-[11px] font-medium ${
                m.delta >= 0 ? "text-score-high" : "text-score-low"
              }`}
            >
              {m.delta >= 0 ? "+" : ""}
              {m.delta}%
            </span>
            <span className="text-[11px] text-gray-400">{m.deltaLabel}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
