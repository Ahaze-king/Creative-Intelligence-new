"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { creatives, timeSeriesData } from "@/lib/mockData";
import AIHotspots from "@/components/drilldown/AIHotspots";
import CreativeRadarChart from "@/components/drilldown/CreativeRadarChart";
import ElementsTable from "@/components/drilldown/ElementsTable";
import InsightsCard from "@/components/drilldown/InsightsCard";
import RelatedAds from "@/components/drilldown/RelatedAds";
import { ArrowLeft, Sparkles, Wand2 } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";

export default function CreativePageClient() {
  const params = useParams();
  const router = useRouter();
  const creative = creatives.find((c) => c.id === params.id);

  if (!creative) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400">
        Creative not found.
      </div>
    );
  }

  const related = creatives.filter((c) => c.id !== creative.id).slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page header */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="btn-ghost flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>
          <div className="w-px h-5 bg-gray-200" />
          <div>
            <h1 className="text-base font-semibold text-gray-800">{creative.title}</h1>
            <p className="text-xs text-gray-400">{creative.campaign} · {creative.status}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`tag-chip font-semibold text-xs px-3 py-1 ${
            creative.score >= 7 ? "score-high" : creative.score >= 4 ? "score-mid" : "score-low"
          }`}>
            ✦ Scoring {creative.score}/10
          </span>
          <button
            onClick={() => router.push(`/builder/${creative.id}`)}
            className="btn-ai flex items-center gap-1.5"
          >
            <Wand2 className="w-3.5 h-3.5" />
            Open in Creative Studio
          </button>
        </div>
      </div>

      <div className="px-6 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          {/* LEFT: Creative Card */}
          <div className="flex flex-col gap-4">
            <div className="card overflow-hidden">
              <div className="flex items-center justify-between px-4 pt-4 pb-3">
                <div className="flex items-center gap-2">
                  {creative.channel === "meta" && (
                    <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none">
                      <path d="M18 14.5C15.8 11.4 13.3 9.5 11 9.5C7.7 9.5 5 12.8 5 18C5 20.7 5.9 22.9 7.2 24.3C8.3 25.5 9.7 26 11 26C12.7 26 14.1 25.2 15.5 23.5C16.2 22.6 17.1 21.1 18 19.5C18.9 21.1 19.8 22.6 20.5 23.5C21.9 25.2 23.3 26 25 26C26.3 26 27.7 25.5 28.8 24.3C30.1 22.9 31 20.7 31 18C31 12.8 28.3 9.5 25 9.5C22.7 9.5 20.2 11.4 18 14.5Z" fill="#0082FB"/>
                    </svg>
                  )}
                  {creative.channel === "linkedin" && (
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#0A66C2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  )}
                  {creative.channel === "google" && (
                    <svg viewBox="0 0 24 24" className="w-5 h-5">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                  )}
                  <span className="text-sm font-semibold text-gray-800 capitalize">
                    {creative.channel === "meta" ? "Meta Ads" : creative.channel === "linkedin" ? "LinkedIn Ads" : creative.channel === "google" ? "Google Ads" : `${creative.channel} Ads`}
                  </span>
                </div>
                <span className={`flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full ${
                  creative.score >= 7
                    ? "bg-teal-50 text-teal-600 border border-teal-200"
                    : "bg-pink-50 text-pink-600 border border-pink-200"
                }`}>
                  <svg viewBox="0 0 12 12" className="w-3 h-3" fill="currentColor"><circle cx="6" cy="6" r="5" fillOpacity="0.3"/><circle cx="6" cy="6" r="2.5"/></svg>
                  Scoring {creative.score.toFixed(1)}
                </span>
              </div>

              <div className="relative h-64 overflow-hidden">
                <Image src={creative.imageUrl} alt={creative.title} fill className="object-cover" sizes="600px" />
                <div className="absolute inset-0">
                  <AIHotspots hotspots={creative.hotspots} />
                </div>
                <div className="absolute bottom-3 right-3 bg-black/60 rounded-lg px-3 py-1.5 flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span className="text-white text-[10px] font-medium">AI Hotspots Active</span>
                </div>
              </div>

              <div className="px-4 py-2.5 border-b border-gray-100">
                <p className="text-[10px] text-gray-500 flex items-center gap-2">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-score-high inline-block" /> Positive impact</span>
                  <span className="text-gray-200">|</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-score-low inline-block" /> Area for improvement</span>
                  <span className="text-gray-200">|</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-ai-500 inline-block" /> Neutral observation</span>
                </p>
              </div>

              <div className="px-4 pt-3 pb-4 space-y-3">
                <div>
                  <p className="text-[10px] text-gray-400 mb-0.5">Launch Date {creative.launchDate}</p>
                  <p className="text-sm font-semibold text-gray-800 leading-snug">{creative.title}</p>
                </div>
                <div>
                  <p className="text-[11px] text-gray-500 mb-1.5">Elements</p>
                  <div className="flex flex-wrap gap-1.5">
                    {creative.elements.map((el) => (
                      <span key={el.name} className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${el.color}`}>{el.name}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-[10px] text-gray-400">Roas</p>
                    <p className="text-sm font-bold text-gray-800">{creative.metrics.roas}X</p>
                  </div>
                  <div className="w-px h-6 bg-gray-200" />
                  <div>
                    <p className="text-[10px] text-gray-400">CTR</p>
                    <p className="text-sm font-bold text-red-500">{creative.metrics.ctr}%</p>
                  </div>
                  <div className="w-px h-6 bg-gray-200" />
                  <div>
                    <p className="text-[10px] text-gray-400">Avg. Spend</p>
                    <p className="text-sm font-bold text-gray-800">${creative.metrics.spend.toLocaleString()}/yr</p>
                  </div>
                </div>
                {creative.insights[0] && (
                  <div className="flex items-start gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-ai-500 mt-0.5 shrink-0" />
                    <p className="text-[12px] text-gray-600 leading-relaxed">{creative.insights[0]}</p>
                  </div>
                )}
                <button
                  onClick={() => router.push(`/builder/${creative.id}`)}
                  className="w-full flex items-center justify-center gap-2 text-[12px] font-semibold text-ai-600 border border-ai-200 rounded-full py-2.5 hover:bg-ai-50 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  How to optimize the creative?
                </button>
              </div>
            </div>

            <div className="card p-4 flex-1 flex flex-col">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">Performance Trend</h3>
              <div className="flex-1 min-h-[160px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={timeSeriesData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: "11px", borderRadius: "8px" }} />
                    <Legend wrapperStyle={{ fontSize: "11px" }} iconSize={8} />
                    <Line type="monotone" dataKey="spend" stroke="#0176D3" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="ctr" stroke="#8B5CF6" strokeWidth={2} dot={false} strokeDasharray="4 4" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* RIGHT: Analytics Panel */}
          <div className="space-y-4">
            <InsightsCard recommendation={creative.recommendation} insights={creative.insights} creativeId={creative.id} />
            <CreativeRadarChart scores={creative.radarScores} />
            <ElementsTable elements={creative.creativeElements} />
          </div>
        </div>

        <RelatedAds relatedCreatives={related} />
      </div>
    </motion.div>
  );
}
