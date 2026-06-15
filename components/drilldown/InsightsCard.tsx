"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Info, RefreshCw, ChevronRight, ThumbsUp, ThumbsDown, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  recommendation: string;
  insights: string[];
  creativeId: string;
}

const AGENTFORCE_GRADIENT = "linear-gradient(62.77deg, #e7a0f8 0%, #b57fd8 45%, #7446e7 100%)";

export default function InsightsCard({ recommendation, insights, creativeId }: Props) {
  const router = useRouter();
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      {/* Gradient border wrapper */}
      <div
        className="rounded-xl p-[1.5px]"
        style={{ background: AGENTFORCE_GRADIENT }}
      >
        <div className="bg-white rounded-[10px] overflow-hidden">

          {/* Header row */}
          <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-ai-500 shrink-0" />
              <span className="text-sm font-semibold text-gray-900">AI Summary</span>
              <Info className="w-3.5 h-3.5 text-gray-400 cursor-help" />
            </div>

            {/* "Continue with Agentforce" — outlined gradient button */}
            <div className="rounded-full p-[1.5px] shrink-0" style={{ background: AGENTFORCE_GRADIENT }}>
              <button
                onClick={() => router.push(`/builder/${creativeId}`)}
                className="flex items-center gap-1.5 bg-white hover:bg-gray-50 rounded-full px-3 py-1 text-[11px] font-semibold text-gray-700 transition-colors whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 text-ai-500" />
                Continue with Agentforce
              </button>
            </div>
          </div>

          {/* Last refreshed */}
          <div className="flex items-center gap-1.5 px-4 pb-3">
            <span className="text-[11px] text-gray-400">Last refreshed: Today at 09:00 AM</span>
            <RefreshCw className="w-3 h-3 text-gray-400 cursor-pointer hover:text-gray-600 transition-colors" />
          </div>

          {/* Divider */}
          <div className="mx-4 border-t border-gray-100" />

          {/* Body */}
          <div className="px-4 py-3 space-y-2">
            <p className="text-[13px] font-semibold text-gray-900">Recommendation</p>
            <p className="text-[13px] text-gray-600 leading-relaxed">{recommendation}</p>

            {insights.length > 0 && (
              <div className="space-y-1.5 pt-1">
                {insights.map((insight, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-ai-500 mt-0.5 shrink-0" />
                    <p className="text-xs text-gray-500 leading-relaxed">{insight}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 pb-3.5">
            <div className="flex items-center justify-between">
              {/* Sources toggle */}
              <button
                onClick={() => setSourcesOpen(!sourcesOpen)}
                className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-700 transition-colors"
              >
                <ChevronRight
                  className={`w-3 h-3 transition-transform ${sourcesOpen ? "rotate-90" : ""}`}
                />
                Sources [{insights.length}]
              </button>

              {/* Thumbs feedback */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setFeedback(feedback === "up" ? null : "up")}
                  className={`p-1 rounded transition-colors ${
                    feedback === "up"
                      ? "text-ai-500 bg-ai-50"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setFeedback(feedback === "down" ? null : "down")}
                  className={`p-1 rounded transition-colors ${
                    feedback === "down"
                      ? "text-red-500 bg-red-50"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <AnimatePresence>
              {sourcesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 space-y-1">
                    {insights.map((insight, i) => (
                      <p key={i} className="text-[11px] text-gray-400 pl-3 border-l-2 border-ai-200 leading-relaxed">
                        {insight.slice(0, 80)}…
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Primary CTA */}
          <div className="px-4 pb-4">
            <button
              onClick={() => router.push(`/builder/${creativeId}`)}
              className="btn-ai w-full flex items-center justify-center gap-2 py-2.5"
            >
              <Sparkles className="w-4 h-4" />
              Optimize in Creative Studio →
            </button>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
