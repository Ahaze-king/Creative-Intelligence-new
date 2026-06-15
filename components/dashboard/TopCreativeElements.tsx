"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { topCreativeElements } from "@/lib/mockData";

// ─── Types ────────────────────────────────────────────────────────────────────

type Metric = "CTR %" | "ROAS" | "Conv. Rate" | "Impressions";

// ─── Constants ───────────────────────────────────────────────────────────────

const METRICS: Metric[] = ["CTR %", "ROAS", "Conv. Rate", "Impressions"];

const ELEMENT_STYLES: Record<string, { bg: string; color: string }> = {
  "Brand Character": { bg: "#5867e8",  color: "#fff" },
  "Stat Headline":   { bg: "#d6e6ff",  color: "#0250d9" },
  "Product UI":      { bg: "#01c3b3",  color: "#fff" },
  "Social Proof":    { bg: "#ff906e",  color: "#fff" },
  "Color System":    { bg: "#fe7298",  color: "#fff" },
  "Human Face":      { bg: "#107cad",  color: "#fff" },
  "Native Format":   { bg: "#8b5cf6",  color: "#fff" },
};

const CHANNELS = [
  { key: "linkedin" as const, label: "LinkedIn",  icon: <LinkedInIcon /> },
  { key: "facebook" as const, label: "Meta Ads",  icon: <MetaIcon /> },
  { key: "snapchat" as const, label: "Google",    icon: <GoogleIcon /> },
];

// ─── Metric formatter ─────────────────────────────────────────────────────────
// score is 0-10; map to realistic display values per metric

function formatValue(score: number, metric: Metric): string {
  switch (metric) {
    case "CTR %":       return (score * 0.28).toFixed(1) + "%";
    case "ROAS":        return (score * 0.52).toFixed(1) + "x";
    case "Conv. Rate":  return (score * 0.18).toFixed(1) + "%";
    case "Impressions": return (score * 11200).toLocaleString();
  }
}

function getDeltaColor(score: number): string {
  if (score >= 8) return "#2e844a";   // green — strong
  if (score >= 6) return "#181818";   // neutral
  return "#ba0517";                   // red — weak
}

// ─── Channel icons ────────────────────────────────────────────────────────────

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 18 18" className="w-[18px] h-[18px] flex-shrink-0" fill="#0a66c2">
      <path d="M15.3 0H2.7C1.2 0 0 1.2 0 2.7v12.6C0 16.8 1.2 18 2.7 18h12.6c1.5 0 2.7-1.2 2.7-2.7V2.7C18 1.2 16.8 0 15.3 0zM5.4 15.3H2.7V6.75h2.7v8.55zM4.05 5.6c-.87 0-1.57-.7-1.57-1.57s.7-1.57 1.57-1.57 1.57.7 1.57 1.57-.7 1.57-1.57 1.57zm11.25 9.7h-2.7V10.8c0-1.35-.54-1.8-1.26-1.8-.72 0-1.44.54-1.44 1.89v4.41H7.2V6.75h2.6v1.17h.04c.27-.54 1.08-1.44 2.43-1.44 1.53 0 3.03.9 3.03 3.6v5.22z" />
    </svg>
  );
}

function MetaIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tce-meta-g1" x1="12.462" y1="8.25" x2="2.871" y2="8.25" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0081FB"/>
          <stop offset="0.995" stopColor="#0064E1"/>
        </linearGradient>
        <linearGradient id="tce-meta-g2" x1="2.545" y1="11.12" x2="2.545" y2="4.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0081FB"/>
          <stop offset="0.995" stopColor="#0064E1"/>
        </linearGradient>
      </defs>
      {/* Vector main – the full infinity loop in solid #0081FB */}
      <svg x="0.33" y="3.17" width="15.34" height="10.16" viewBox="0 0 15.3333 10.1667" overflow="visible">
        <path d="M15.3333 6.62L14.6023 7.17433L13.8733 6.66667C13.8733 6.61333 13.8733 6.55667 13.87 6.5C13.87 6.44667 13.87 6.39 13.8667 6.33333C13.82 5.02 13.4867 3.61333 12.82 2.58333C12.3067 1.79333 11.65 1.41667 10.9167 1.41667C10.1467 1.41667 9.52 1.87667 8.82667 2.87667C8.80667 2.90667 8.78333 2.93667 8.76333 2.97C8.75 2.98667 8.74 3.00333 8.72667 3.02333C8.69333 3.07333 8.66 3.12333 8.62667 3.17667C8.32667 3.64333 8.01333 4.18667 7.67333 4.78667C7.64333 4.84333 7.61 4.9 7.58 4.95667C7.57 4.97 7.56 4.98667 7.55333 5L7.48333 5.12333L7.07 5.85333C6.1 7.57 5.85333 7.96333 5.37 8.60667C4.52 9.73667 3.79333 10.1667 2.83667 10.1667C1.70333 10.1667 0.983333 9.67667 0.54 8.93667C0.176667 8.33667 0 7.54667 0 6.64667L1.65667 6.70333C1.65667 7.29 1.78333 7.73667 1.95333 8.01C2.17333 8.36333 2.49667 8.5 2.83333 8.5C3.26333 8.5 3.66333 8.41 4.42333 7.35667C5.03333 6.51333 5.75333 5.33333 6.23667 4.59L6.69333 3.89333L6.79 3.74L6.89 3.59L7.05667 3.33333C7.31 2.94667 7.58333 2.53667 7.87667 2.14333C7.91 2.09667 7.94333 2.05 7.98 2.00333C8.01333 1.95667 8.05 1.91 8.08333 1.86667C8.38333 1.48333 8.7 1.12667 9.04 0.833333C9.65667 0.296667 10.32 0 10.99 0C12.1133 0 13.1833 0.65 14.0033 1.87C14.84 3.11667 15.2767 4.67 15.3267 6.28667C15.33 6.34 15.33 6.39667 15.33 6.45333C15.3333 6.51 15.3333 6.56333 15.3333 6.62Z" fill="#0081FB"/>
      </svg>
      {/* Vector1 – gradient overlay on left loop */}
      <svg x="1.64" y="3.17" width="14.03" height="10.17" viewBox="0 0 14.0273 10.1667" overflow="visible">
        <path d="M0 1.98533C0.759 0.817 1.855 0 3.11167 0C3.83967 0 4.563 0.215 5.31867 0.831C6.145 1.50433 7.026 2.613 8.125 4.44033L8.519 5.096C9.47033 6.678 10.0113 7.49167 10.3283 7.87567C10.7357 8.36867 10.99 8.5 11.3607 8.5C12.3007 8.5 12.5663 7.65333 12.5663 6.66633L14.0273 6.62067C14.0273 7.65233 13.8237 8.41033 13.477 9.009C13.1423 9.588 12.4897 10.1667 11.3917 10.1667C10.709 10.1667 10.1043 10.0187 9.43567 9.389C8.92167 8.90567 8.32067 8.047 7.85833 7.27533L6.483 4.98233C5.793 3.83167 5.16 2.97333 4.79367 2.585C4.39967 2.167 3.913 1.667 3.10467 1.667C2.45033 1.667 1.875 2.121 1.41 2.822L0 1.98533Z" fill="url(#tce-meta-g1)"/>
      </svg>
      {/* Vector2 – small left-side gradient curve */}
      <svg x="0.33" y="3.17" width="4.43" height="8.94" viewBox="0 0 4.42333 8.93767" overflow="visible">
        <path d="M4.41667 1.66667C3.76367 1.66667 3.189 2.12067 2.725 2.82167C2.06867 3.81233 1.66667 5.28767 1.66667 6.70467C1.66667 7.289 1.66567 7.72867 1.83333 8L0.553333 8.93767C0.191333 8.33567 0 7.56667 0 6.66667C0 5.03 0.451667 3.303 1.306 1.98533C2.064 0.817 3.169 0 4.42333 0L4.41667 1.66667Z" fill="url(#tce-meta-g2)"/>
      </svg>
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 18 18" className="w-[18px] h-[18px] flex-shrink-0">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
      <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function TopCreativeElements() {
  const [metric, setMetric] = useState<Metric>("CTR %");
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white border border-[#c9c9c9] rounded-[20px] overflow-hidden flex flex-col w-full">

      {/* ── Card Header ── */}
      <div className="flex items-start gap-4 px-5 py-5">
        <div className="flex-1 min-w-0">
          <h3
            className="text-[20px] font-semibold leading-7 text-[#03234D] truncate"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            Top Creative Elements
          </h3>
          <p className="text-[13px] leading-[18px] text-[#5c5c5c] mt-0.5">
            Your best performing creative elements by...
          </p>
        </div>

        {/* Metric dropdown */}
        <div className="relative shrink-0">
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 border border-[#c9c9c9] rounded px-3 h-[33px] text-[13px] text-[#5c5c5c] bg-white hover:bg-gray-50 min-w-[140px] justify-between"
          >
            <span>{metric}</span>
            <ChevronDown className="w-4 h-4 text-[#5c5c5c]" />
          </button>
          {open && (
            <div className="absolute right-0 top-[37px] bg-white border border-[#c9c9c9] rounded shadow-md z-20 min-w-[140px]">
              {METRICS.map((m) => (
                <button
                  key={m}
                  onClick={() => { setMetric(m); setOpen(false); }}
                  className={`block w-full text-left px-3 py-2 text-[13px] hover:bg-gray-50 ${
                    m === metric ? "text-[#0250d9] font-semibold" : "text-[#181818]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Data Table ── */}
      <div className="px-4 flex-1 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[#c9c9c9]">
              {/* Elements header */}
              <th className="text-left px-2 py-2 h-[36px] text-[13px] font-[590] text-[#181818] w-[35%]">
                Elements
              </th>
              {CHANNELS.map((ch) => (
                <th key={ch.key} className="text-left px-2 py-2 h-[36px]">
                  <div className="flex items-center gap-1.5">
                    {ch.icon}
                    <span className="text-[13px] font-[590] text-[#181818] leading-[18px]">
                      {ch.label}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {topCreativeElements.map((el) => {
              const style = ELEMENT_STYLES[el.name] ?? { bg: "#5867e8", color: "#fff" };
              const scores = [el.linkedin, el.facebook, el.snapchat];
              return (
                <tr key={el.name} className="border-b border-[#c9c9c9] h-[44px]">
                  {/* Element badge */}
                  <td className="px-2 py-2">
                    <span
                      className="inline-flex items-center px-3 py-[4px] rounded text-[13px] leading-5 tracking-[-0.047px] whitespace-nowrap"
                      style={{ backgroundColor: style.bg, color: style.color }}
                    >
                      {el.name}
                    </span>
                  </td>
                  {/* Metric values */}
                  {scores.map((score, i) => (
                    <td key={i} className="px-2 py-2 text-[13px] text-[#181818] leading-5">
                      <span style={{ color: getDeltaColor(score) }}>▲</span>
                      {" "}
                      {formatValue(score, metric)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ── Footer ── */}
      <div className="border-t border-[#c9c9c9] py-3 text-center">
        <button className="text-[13px] text-[#0250d9] font-medium hover:underline">
          View All
        </button>
      </div>
    </div>
  );
}
