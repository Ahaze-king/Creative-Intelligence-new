"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChevronDown } from "lucide-react";
import { timeSeriesData } from "@/lib/mockData";

interface TooltipPayload {
  dataKey: string;
  color: string;
  value: number;
}
interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-xs">
        <p className="font-medium text-gray-700 mb-1.5">{label}</p>
        {payload.map((p: TooltipPayload) => (
          <div key={p.dataKey} className="flex items-center gap-2 mb-0.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: p.color }}
            />
            <span className="text-gray-600 capitalize">{p.dataKey}:</span>
            <span className="font-medium text-gray-800">
              {p.dataKey === "spend" ? `$${p.value}` : `${p.value}%`}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function PerformanceTrend() {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">Creative Performance Trend</h3>
          <p className="text-xs text-gray-500 mt-0.5">For the selected Time Period (Last 30 Days)</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Metrics Selections</span>
          <div className="relative">
            <select className="select-field text-xs pr-8 text-gray-500 text-xs">
              <option>Placeholder text...</option>
            </select>
            <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <div className="flex gap-1">
            <span className="tag-chip bg-brand-50 text-brand-600 text-xs">Spend ×</span>
            <span className="tag-chip bg-ai-500/10 text-ai-600 text-xs">CTR ×</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={timeSeriesData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="spend"
            tick={{ fontSize: 11, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v}`}
          />
          <YAxis
            yAxisId="ctr"
            orientation="right"
            tick={{ fontSize: 11, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
            iconType="circle"
            iconSize={8}
          />
          <Line
            yAxisId="spend"
            type="monotone"
            dataKey="spend"
            stroke="#0176D3"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            yAxisId="ctr"
            type="monotone"
            dataKey="ctr"
            stroke="#8B5CF6"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
            strokeDasharray="5 5"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
