"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Pencil, Maximize2 } from "lucide-react";

interface Props {
  onClose: () => void;
}

const SF_COLORS = [
  { hex: "#00A1E0", label: "Brand Blue" },
  { hex: "#032D60", label: "Dark Navy" },
  { hex: "#1B96FF", label: "Cloud Blue" },
  { hex: "#0176D3", label: "Action Blue" },
  { hex: "#FFFFFF", label: "White" },
  { hex: "#181818", label: "Ink" },
  { hex: "#444444", label: "Slate" },
  { hex: "#C9C0B5", label: "Sand" },
];

export default function BrandSummaryModal({ onClose }: Props) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9990] bg-black/30 backdrop-blur-sm flex items-center justify-center p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-7 py-4 border-b border-gray-100">
            <h2 className="text-[18px] font-bold text-gray-900">Preview</h2>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors">
                <Maximize2 className="w-4 h-4" />
              </button>
              <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable body */}
          <div className="flex-1 overflow-y-auto px-7 py-5 space-y-0">

            {/* ── Brand Summary ── */}
            <div className="pb-5">
              <h3 className="text-[15px] font-bold text-[#0176D3] mb-1">Brand summary for Salesforce</h3>
              <p className="text-[13px] text-gray-500 leading-relaxed max-w-2xl">
                The sources outline what kind of rules to follow when talking to customers — mostly designed to establish brand consistency and governance across all touchpoints.
              </p>
            </div>

            <div className="h-px bg-gray-100" />

            {/* ── Style Guide ── */}
            <div className="py-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-[15px] font-bold text-gray-900">Style Guide</h3>
                  <p className="text-[12px] text-gray-400 mt-0.5">Your colors, logos and other brand elements</p>
                </div>
                <button className="flex items-center gap-1.5 text-[13px] font-semibold text-[#0176D3] hover:text-[#0165B5] transition-colors">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
              </div>

              <div className="grid grid-cols-3 gap-8">
                {/* Colors */}
                <div>
                  <p className="text-[12px] font-semibold text-gray-500 mb-3">Colors</p>
                  <div className="rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                    {/* Main palette swatch */}
                    <div className="h-28 relative">
                      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #00A1E0 0%, #00A1E0 60%, #032D60 60%, #032D60 80%, #1B96FF 80%)" }} />
                    </div>
                    <div className="flex h-8">
                      {SF_COLORS.slice(4).map((c) => (
                        <div key={c.hex} className="flex-1 border-r border-white/20 last:border-0" style={{ background: c.hex }} />
                      ))}
                    </div>
                    <div className="flex items-center justify-between bg-white px-3 py-2 border-t border-gray-100">
                      <span className="text-[11px] text-gray-500">Default Scheme</span>
                      <Pencil className="w-3 h-3 text-gray-400" />
                    </div>
                  </div>

                  {/* Color chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {SF_COLORS.slice(0, 4).map((c) => (
                      <div key={c.hex} className="flex items-center gap-1.5">
                        <div className="w-4 h-4 rounded-full border border-gray-200 shadow-sm" style={{ background: c.hex }} />
                        <span className="text-[10px] text-gray-500">{c.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Headings */}
                <div>
                  <p className="text-[12px] font-semibold text-gray-500 mb-3">Headings</p>
                  <div className="space-y-1">
                    {[
                      { label: "Heading 1", size: "text-[26px]", weight: "font-bold" },
                      { label: "Heading 2", size: "text-[22px]", weight: "font-bold" },
                      { label: "Heading 3", size: "text-[18px]", weight: "font-semibold" },
                      { label: "Heading 4", size: "text-[15px]", weight: "font-semibold" },
                    ].map(({ label, size, weight }) => (
                      <p key={label} className={`${size} ${weight} text-gray-900 leading-tight`}>{label}</p>
                    ))}
                  </div>
                </div>

                {/* Logos + Buttons */}
                <div className="space-y-5">
                  <div>
                    <p className="text-[12px] font-semibold text-gray-500 mb-3">Logos</p>
                    <div className="flex items-center gap-4">
                      {/* Salesforce cloud logo */}
                      <svg viewBox="0 0 61 42" className="h-12 w-auto" fill="none">
                        <path fillRule="evenodd" clipRule="evenodd" d="M25.524 4.654C27.514 2.676 30.207 1.396 33.251 1.396c3.981 0 7.494 2.21 9.367 5.468a16.71 16.71 0 0 1 5.269-1.163C55.146 5.7 61 11.518 61 18.731c0 7.213-5.854 13.031-13.113 13.031-.937 0-1.756-.117-2.576-.233-1.639 2.909-4.8 4.886-8.43 4.886-1.522 0-2.927-.349-4.215-.931C31.027 39.324 27.163 42 22.597 42c-4.683 0-8.781-2.908-10.303-7.097a11.03 11.03 0 0 1-2.107.233C4.566 35.136 0 30.598 0 25.014c0-3.723 1.99-6.981 5.035-8.726a14.73 14.73 0 0 1-.586-4.657C4.449 5.54 9.367.35 15.923.35c4.098.117 7.494 1.862 9.601 4.304" fill="#00A1E0"/>
                      </svg>
                      <div className="text-[18px] font-bold text-gray-800">salesforce</div>
                    </div>
                  </div>

                  <div>
                    <p className="text-[12px] font-semibold text-gray-500 mb-3">Buttons</p>
                    <div className="flex items-center gap-3">
                      <button className="bg-gray-900 text-white text-[13px] font-semibold px-5 py-2 rounded-full">Label</button>
                      <button className="border border-gray-900 text-gray-900 text-[13px] font-semibold px-5 py-2 rounded-full">Label</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px bg-gray-100" />

            {/* ── Tone ── */}
            <div className="py-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-[15px] font-bold text-gray-900">Tone</h3>
                  <p className="text-[12px] text-gray-400 mt-0.5 max-w-xl leading-relaxed">
                    A professional style that gets straight to the point. When you use this style, your content uses intensifiers and adjectives sparingly, and only asks questions.
                  </p>
                </div>
                <button className="flex items-center gap-1.5 text-[13px] font-semibold text-[#0176D3] hover:text-[#0165B5] transition-colors shrink-0 ml-4">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-4">
                <div>
                  <p className="text-[11px] text-gray-400 mb-0.5">Personality:</p>
                  <p className="text-[13px] font-semibold text-gray-800">Concise</p>
                </div>
                <div>
                  <p className="text-[11px] text-gray-400 mb-0.5">Exclusion:</p>
                  <p className="text-[13px] font-semibold text-gray-800">Sarcasm</p>
                </div>
              </div>

              <div>
                <p className="text-[12px] font-semibold text-gray-700 mb-2">Best Used For:</p>
                <div className="flex flex-wrap gap-2">
                  {["Social", "Email", "Notifications", "PR", "Advertisements", "Websites", "Internal Comms"].map((tag) => (
                    <span key={tag} className="text-[12px] text-gray-600 border border-gray-200 rounded-full px-3 py-1 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
