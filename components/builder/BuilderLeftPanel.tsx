"use client";

import { useState } from "react";
import { ChevronDown, Plus, Sparkles, RefreshCw } from "lucide-react";

interface Props {
  segment: string;
  media: string;
  iterations: number;
  aiSuggestion: string;
  onSegmentChange: (v: string) => void;
  onMediaChange: (v: string) => void;
  onIterationsChange: (v: number) => void;
  onAddToPrompt: () => void;
}

const SEGMENTS = ["Sales Leaders & VPs", "Enterprise IT Buyers", "Revenue Operations", "CRM Decision-Makers", "Mid-Market AEs"];
const MEDIA = ["Meta Ads", "LinkedIn Feed", "LinkedIn Sponsored", "Instagram Feed", "Instagram Story", "Google Display", "YouTube Pre-roll", "Email", "SMS"];
const SUGGESTED_ELEMENTS = ["Einstein Character", "Stat Headline", "Product UI", "Astro Mascot", "Social Proof", "Dark Teal BG"];
const COLOR_TONES = ["None", "Warm", "Cool", "Vibrant", "Muted", "Monochrome"];
const LIGHTING = ["None", "Golden Hour", "Dramatic Side", "Soft Studio", "Blue Hour", "High Key"];
const CAMERA = ["None", "Wide Angle", "Close-up", "Bird's Eye", "Low Angle", "Eye Level"];

export default function BuilderLeftPanel({
  segment,
  media,
  iterations,
  aiSuggestion,
  onSegmentChange,
  onMediaChange,
  onIterationsChange,
  onAddToPrompt,
}: Props) {
  const [colorTone, setColorTone] = useState("None");
  const [lighting, setLighting] = useState("None");
  const [camera, setCamera] = useState("None");

  return (
    <div className="w-72 shrink-0 h-full min-h-0 bg-white border-r border-gray-200 overflow-y-auto scrollbar-thin flex flex-col">
      <div className="p-4 space-y-5 flex-1">
        {/* Audience & Media */}
        <section>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Audience & Media
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Segment</label>
              <div className="relative">
                <select
                  value={segment}
                  onChange={(e) => onSegmentChange(e.target.value)}
                  className="select-field w-full pr-8"
                >
                  {SEGMENTS.map((s) => <option key={s}>{s}</option>)}
                </select>
                <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Media</label>
              <div className="relative">
                <select
                  value={media}
                  onChange={(e) => onMediaChange(e.target.value)}
                  className="select-field w-full pr-8"
                >
                  {MEDIA.map((m) => <option key={m}>{m}</option>)}
                </select>
                <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </section>

        {/* AI Suggestion — Agentforce card */}
        <section>
          <div
            className="rounded-xl p-[1.5px]"
            style={{ background: "linear-gradient(62.77deg, #e7a0f8 0%, #b57fd8 45%, #7446e7 100%)" }}
          >
            <div className="bg-white rounded-[10px] p-3">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-ai-500" />
                  <span className="text-xs font-semibold text-gray-800">AI Summary</span>
                </div>
                <RefreshCw
                  onClick={onAddToPrompt}
                  className="w-3 h-3 text-gray-400 hover:text-ai-500 cursor-pointer transition-colors"
                />
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{aiSuggestion}</p>
              <button
                onClick={onAddToPrompt}
                className="mt-2.5 text-xs text-ai-600 hover:text-ai-700 font-semibold flex items-center gap-1 transition-colors"
              >
                + Add to Prompt
              </button>
            </div>
          </div>
        </section>

        {/* Suggested Elements */}
        <section>
          <label className="text-xs text-gray-500 mb-2 block">Suggested Elements</label>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_ELEMENTS.map((el) => (
              <button
                key={el}
                className="flex items-center gap-1 text-xs bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 hover:text-gray-800 px-2 py-1 rounded-full transition-colors"
              >
                {el} <Plus className="w-3 h-3" />
              </button>
            ))}
          </div>
        </section>

        {/* Iterations Slider */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs text-gray-500">Image Iterations</label>
            <span className="text-xs font-semibold text-ai-600">{iterations}</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-gray-400">
            <span>1-4</span>
            <input
              type="range"
              min={1}
              max={4}
              value={iterations}
              onChange={(e) => onIterationsChange(Number(e.target.value))}
              className="flex-1 accent-ai-500 h-1"
            />
          </div>
        </section>

        {/* Design & Branding */}
        <section>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Design & Branding
          </h3>
          <div className="space-y-3">
            {[
              { label: "Color & Tone", value: colorTone, options: COLOR_TONES, onChange: setColorTone },
              { label: "Lighting", value: lighting, options: LIGHTING, onChange: setLighting },
              { label: "Camera Angle", value: camera, options: CAMERA, onChange: setCamera },
            ].map(({ label, value, options, onChange }) => (
              <div key={label}>
                <label className="text-xs text-gray-500 mb-1 block">{label}</label>
                <div className="relative">
                  <select
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="select-field w-full pr-8"
                  >
                    {options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
