"use client";

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { RadarScores } from "@/lib/mockData";

interface Props {
  scores: RadarScores;
}

interface RadarTooltipProps {
  active?: boolean;
  payload?: { payload: { attribute: string }; value: number }[];
}

const CustomTooltip = ({ active, payload }: RadarTooltipProps) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow p-2 text-xs">
        <p className="font-medium">{payload[0].payload.attribute}: <span className="text-ai-600">{payload[0].value}/10</span></p>
      </div>
    );
  }
  return null;
};

export default function CreativeRadarChart({ scores }: Props) {
  const data = [
    { attribute: "Emotion", value: scores.emotion },
    { attribute: "Composition", value: scores.composition },
    { attribute: "Branding", value: scores.branding },
    { attribute: "Clarity", value: scores.clarity },
    { attribute: "Innovation", value: scores.innovation },
    { attribute: "Visual Impact", value: scores.visualImpact },
  ];

  return (
    <div className="card p-4">
      <h3 className="text-sm font-semibold text-gray-800 mb-1">Creative Attribute Scores</h3>
      <p className="text-xs text-gray-400 mb-3">AI-evaluated across 6 dimensions</p>
      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
          <PolarGrid stroke="#E5E7EB" />
          <PolarAngleAxis
            dataKey="attribute"
            tick={{ fontSize: 11, fill: "#6B7280" }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 10]}
            tick={{ fontSize: 10, fill: "#9CA3AF" }}
            tickCount={3}
          />
          <Tooltip content={<CustomTooltip />} />
          <Radar
            name="Creative"
            dataKey="value"
            stroke="#8B5CF6"
            fill="#8B5CF6"
            fillOpacity={0.15}
            strokeWidth={2}
            dot={{ r: 3, fill: "#8B5CF6" }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
