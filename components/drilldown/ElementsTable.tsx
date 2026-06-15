"use client";

import type { CreativeElement } from "@/lib/mockData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { ChevronDown } from "lucide-react";

interface Props {
  elements: CreativeElement[];
}

const effectivenessConfig = {
  High: "text-score-high bg-score-high-bg",
  Medium: "text-score-mid bg-score-mid-bg",
  Low: "text-score-low bg-score-low-bg",
};

const segmentData = [
  { age: "20-30", Female: 10, Male: 15 },
  { age: "30-40", Female: 20, Male: 25 },
  { age: "40-50", Female: 14, Male: 10 },
  { age: "50-60", Female: 30, Male: 24 },
];

export default function ElementsTable({ elements }: Props) {
  return (
    <div className="card p-4 space-y-4">
      {/* Elements Performance Table */}
      <div>
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Elements Performance</h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-2 text-gray-500 font-medium">Element Name</th>
              <th className="text-left py-2 text-gray-500 font-medium">
                <span className="flex items-center gap-1">
                  Value <ChevronDown className="w-3 h-3" />
                </span>
              </th>
              <th className="text-left py-2 text-gray-500 font-medium">
                <span className="flex items-center gap-1">
                  Effectiveness <ChevronDown className="w-3 h-3" />
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {elements.map((el) => (
              <tr key={el.name} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-2">
                  <span className="tag-chip bg-gray-100 text-gray-600">{el.name}</span>
                </td>
                <td className="py-2 text-gray-500 text-[11px]">{el.value}</td>
                <td className="py-2">
                  <span
                    className={`tag-chip text-[11px] font-medium ${effectivenessConfig[el.effectiveness]}`}
                  >
                    {el.effectiveness}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Segment Attributes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-800">Segment Attributes</h3>
          <div className="relative">
            <select className="select-field text-xs pr-8">
              <option>Sales Leaders & VPs</option>
              <option>Enterprise IT Buyers</option>
              <option>Revenue Operations</option>
              <option>CRM Decision-Makers</option>
              <option>Mid-Market AEs</option>
            </select>
            <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={segmentData} barCategoryGap="35%" barGap={2}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
            <XAxis dataKey="age" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ fontSize: "11px", borderRadius: "8px", border: "1px solid #E5E7EB" }}
            />
            <Legend wrapperStyle={{ fontSize: "11px" }} iconSize={8} />
            <Bar dataKey="Female" fill="#8B5CF6" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Male" fill="#A78BFA" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
