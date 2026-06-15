"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  Award,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";
import type { Creative } from "@/lib/mockData";
import Image from "next/image";

function ChannelBadge({ channel }: { channel: string }) {
  const colors: Record<string, string> = {
    meta: "bg-blue-600",
    google: "bg-red-500",
    tiktok: "bg-black",
    linkedin: "bg-blue-700",
    snapchat: "bg-yellow-400",
  };
  const labels: Record<string, string> = {
    meta: "M",
    google: "G",
    tiktok: "T",
    linkedin: "in",
    snapchat: "👻",
  };
  return (
    <span
      className={`w-6 h-6 rounded-full ${colors[channel] || "bg-gray-400"} flex items-center justify-center text-white text-[10px] font-bold`}
    >
      {labels[channel] || channel[0].toUpperCase()}
    </span>
  );
}

function ScorePill({ score }: { score: number }) {
  const level = score >= 7 ? "high" : score >= 4 ? "mid" : "low";
  const classes = {
    high: "score-high",
    mid: "score-mid",
    low: "score-low",
  };
  return (
    <span className={`tag-chip ${classes[level]} font-semibold text-xs px-2 py-0.5`}>
      ✦ Scoring {score}/10
    </span>
  );
}

interface Props {
  creative: Creative;
  index: number;
}

export default function CreativeCard({ creative, index }: Props) {
  const router = useRouter();
  const [showTooltip, setShowTooltip] = useState(false);

  const isDecaying = creative.delta.ctr < 0;

  return (
    <motion.div
      className="card overflow-hidden cursor-pointer group relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      whileHover={{ y: -2, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}
      onHoverStart={() => setShowTooltip(true)}
      onHoverEnd={() => setShowTooltip(false)}
    >
      {/* Top performer / low performer badge */}
      {creative.topPerformer && (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-score-high text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow">
          <Award className="w-3 h-3" /> Top Performer
        </div>
      )}
      {creative.lowPerformer && (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-score-low text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow">
          <AlertTriangle className="w-3 h-3" /> Low Performer
        </div>
      )}

      {/* Channel icon top right */}
      <div className="absolute top-3 right-3 z-10">
        <ChannelBadge channel={creative.channel} />
      </div>

      {/* Image */}
      <div className="relative h-44 bg-gray-100 overflow-hidden">
        <Image
          src={creative.imageUrl}
          alt={creative.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <p className="text-xs text-gray-400">
              Launch Date {creative.launchDate} |{" "}
              <span className="text-score-high font-medium">● {creative.status}</span>
            </p>
          </div>
        </div>

        {/* Score */}
        <div className="mb-2">
          <ScorePill score={creative.score} />
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-800 leading-tight mb-2 line-clamp-2">
          {creative.title}
        </h3>

        {/* Element tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {creative.elements.map((el) => (
            <span key={el.name} className={`tag-chip ${el.color} text-[11px]`}>
              {el.name}
            </span>
          ))}
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-2 mb-3 py-2 border-t border-gray-100">
          <div className="text-center">
            <p className="text-[10px] text-gray-400">Impressions</p>
            <p className="text-xs font-semibold text-gray-700">
              {(creative.metrics.impressions / 1000).toFixed(0)}K
            </p>
          </div>
          <div className="text-center border-x border-gray-100">
            <p className="text-[10px] text-gray-400">CTR</p>
            <p className="text-xs font-semibold text-gray-700">{creative.metrics.ctr}%</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-gray-400">Spend</p>
            <p className="text-xs font-semibold text-gray-700">
              ${(creative.metrics.spend / 1000).toFixed(1)}K
            </p>
          </div>
        </div>

        {/* AI Insight */}
        <div className="flex items-start gap-1.5 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-ai-500 mt-0.5 shrink-0" />
          <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2">
            {creative.insights[0]}
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => router.push(`/creative/${creative.id}`)}
          className="w-full flex items-center justify-center gap-1.5 text-xs font-medium text-brand-500 border border-brand-200 hover:bg-brand-50 py-2 rounded-lg transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          How to optimize the creative?
        </button>
      </div>

      {/* AI Quick Insight Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full z-30 w-64 pointer-events-none"
            initial={{ opacity: 0, y: 4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.15 }}
          >
            <div className="bg-white rounded-xl shadow-xl border-2 border-ai-500/40 p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <div className="w-2 h-2 rounded-full bg-ai-500 animate-pulse" />
                <span className="text-[11px] font-semibold text-ai-600">Quick AI Insight</span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">{creative.quickInsight}</p>
              <div className="mt-1.5 flex items-center gap-1">
                {isDecaying ? (
                  <>
                    <TrendingDown className="w-3 h-3 text-score-low" />
                    <span className="text-[10px] text-score-low font-medium">
                      CTR {creative.delta.ctr}% vs. period
                    </span>
                  </>
                ) : (
                  <>
                    <TrendingUp className="w-3 h-3 text-score-high" />
                    <span className="text-[10px] text-score-high font-medium">
                      CTR +{creative.delta.ctr}% vs. period
                    </span>
                  </>
                )}
              </div>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-white border-r border-b border-ai-500/40 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
