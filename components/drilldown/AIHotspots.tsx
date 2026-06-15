"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Hotspot } from "@/lib/mockData";
import { X } from "lucide-react";

interface Props {
  hotspots: Hotspot[];
}

function HotspotDot({ hotspot, index }: { hotspot: Hotspot; index: number }) {
  const [open, setOpen] = useState(false);

  const colorMap = {
    positive: { dot: "bg-score-high", ring: "ring-score-high/30", badge: "bg-score-high-bg text-score-high" },
    warning: { dot: "bg-score-low", ring: "ring-score-low/30", badge: "bg-score-low-bg text-score-low" },
    neutral: { dot: "bg-ai-500", ring: "ring-ai-500/30", badge: "bg-ai-500/10 text-ai-600" },
  };
  const colors = colorMap[hotspot.type];

  return (
    <div
      className="absolute"
      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, transform: "translate(-50%, -50%)" }}
    >
      {/* Pulsing ring */}
      <motion.div
        className={`absolute inset-0 rounded-full ring-4 ${colors.ring}`}
        animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.4 }}
      />
      {/* Dot button */}
      <motion.button
        className={`relative w-5 h-5 rounded-full ${colors.dot} shadow-lg border-2 border-white z-10`}
        whileHover={{ scale: 1.3 }}
        whileTap={{ scale: 0.9 }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
      />

      {/* Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute z-20 w-60 bg-white rounded-xl shadow-xl border border-gray-200 p-3"
            style={{
              left: hotspot.x > 60 ? "auto" : "120%",
              right: hotspot.x > 60 ? "120%" : "auto",
              top: hotspot.y > 60 ? "auto" : "0",
              bottom: hotspot.y > 60 ? "0" : "auto",
            }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.15 }}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className={`tag-chip ${colors.badge} text-[11px] font-medium`}>
                {hotspot.label}
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); setOpen(false); }}
                className="text-gray-300 hover:text-gray-500 shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">{hotspot.detail}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AIHotspots({ hotspots }: Props) {
  return (
    <>
      {hotspots.map((h, i) => (
        <HotspotDot key={i} hotspot={h} index={i} />
      ))}
    </>
  );
}
