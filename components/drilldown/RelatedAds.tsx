"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import type { Creative } from "@/lib/mockData";
import { Sparkles } from "lucide-react";
import { useRef } from "react";

interface Props {
  relatedCreatives: Creative[];
}

const CHANNEL_META: Record<string, { label: string; logo: React.ReactNode }> = {
  meta: {
    label: "Meta Ads",
    logo: (
      <svg viewBox="0 0 36 36" className="w-4 h-4" fill="none">
        <path d="M18 14.5C15.8 11.4 13.3 9.5 11 9.5C7.7 9.5 5 12.8 5 18C5 20.7 5.9 22.9 7.2 24.3C8.3 25.5 9.7 26 11 26C12.7 26 14.1 25.2 15.5 23.5C16.2 22.6 17.1 21.1 18 19.5C18.9 21.1 19.8 22.6 20.5 23.5C21.9 25.2 23.3 26 25 26C26.3 26 27.7 25.5 28.8 24.3C30.1 22.9 31 20.7 31 18C31 12.8 28.3 9.5 25 9.5C22.7 9.5 20.2 11.4 18 14.5Z" fill="#0082FB"/>
        <path d="M18 19.5C17.1 21.1 16.2 22.6 15.5 23.5C14.1 25.2 12.7 26 11 26C9.7 26 8.3 25.5 7.2 24.3C5.9 22.9 5 20.7 5 18C5 12.8 7.7 9.5 11 9.5C13.3 9.5 15.8 11.4 18 14.5" fill="#0082FB"/>
      </svg>
    ),
  },
  linkedin: {
    label: "LinkedIn Ads",
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#0A66C2">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  google: {
    label: "Google Ads",
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
    ),
  },
  tiktok: {
    label: "TikTok Ads",
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z"/>
      </svg>
    ),
  },
  snapchat: {
    label: "Snapchat Ads",
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#FFFC00">
        <path d="M12.166 2C9.168 2 6.939 4.07 6.939 7.02v.66c-.36-.1-.79-.2-1.2-.2-.8 0-1.29.4-1.29.99 0 .79.8 1.09 1.69 1.29l.2.05c-.4.79-1.09 1.59-2.19 2.19-.5.3-.7.7-.5 1.1.2.5.79.7 1.49.5.6-.2 1.09-.4 1.59-.5-.1.3-.1.6-.1.9 0 1.4.99 2.49 2.39 2.99-.4.5-.99.79-1.89.99-.5.1-.8.5-.7.99.2.9 1.59 1.09 2.59 1.09.5 0 .99-.1 1.29-.1.4.5.79 1 1.39 1.4.5.3 1 .5 1.59.5s1.09-.2 1.59-.5c.6-.4.99-.9 1.39-1.4.3 0 .79.1 1.29.1 1 0 2.39-.2 2.59-1.09.1-.5-.2-.9-.7-.99-.9-.2-1.49-.5-1.89-.99 1.4-.5 2.39-1.59 2.39-2.99 0-.3 0-.6-.1-.9.5.1.99.3 1.59.5.7.2 1.29 0 1.49-.5.2-.4 0-.8-.5-1.1-1.09-.6-1.79-1.4-2.19-2.19l.2-.05c.9-.2 1.69-.5 1.69-1.29 0-.6-.5-.99-1.29-.99-.4 0-.8.1-1.2.2v-.66C17.227 4.07 15 2 12.166 2z"/>
      </svg>
    ),
  },
};

export default function RelatedAds({ relatedCreatives }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  return (
    <div className="card p-5">
      <h3 className="text-base font-semibold text-gray-800 mb-4">
        Creative Content Performance Insights
      </h3>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-thin pb-1"
      >
        {relatedCreatives.map((c) => {
          const channel = CHANNEL_META[c.channel] ?? { label: c.channel, logo: null };
          const isHigh = c.score >= 7;

          return (
            <div
              key={c.id}
              onClick={() => router.push(`/creative/${c.id}`)}
              className="shrink-0 w-64 border border-gray-200 rounded-2xl overflow-hidden bg-white hover:shadow-md transition-shadow cursor-pointer flex flex-col"
            >
              {/* Image */}
              <div className="relative h-40 w-full bg-gray-100">
                <Image src={c.imageUrl} alt={c.title} fill className="object-cover" sizes="256px" />
                {/* Channel logo overlay */}
                <div className="absolute top-2.5 left-2.5 bg-white rounded-full p-1 shadow-sm">
                  {channel.logo}
                </div>
              </div>

              {/* Body */}
              <div className="px-4 pt-3 pb-4 flex flex-col gap-3 flex-1">
                {/* Launch date */}
                <p className="text-[10px] text-gray-400">Launch Date {c.launchDate}</p>

                {/* Title + Scoring inline */}
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[13px] font-bold text-gray-900 leading-snug line-clamp-2 flex-1">{c.title}</p>
                  <span className={`shrink-0 flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full ${
                    isHigh
                      ? "bg-teal-50 text-teal-600 border border-teal-200"
                      : "bg-pink-50 text-pink-600 border border-pink-200"
                  }`}>
                    <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="currentColor">
                      <circle cx="6" cy="6" r="5" fillOpacity="0.3"/>
                      <circle cx="6" cy="6" r="2.5"/>
                    </svg>
                    Scoring {c.score.toFixed(1)}
                  </span>
                </div>

                {/* Elements */}
                <div>
                  <p className="text-[11px] text-gray-500 mb-1.5">Elements:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {c.elements.map((el) => (
                      <span key={el.name} className="text-[11px] text-gray-600 bg-gray-100 border border-gray-200 px-2.5 py-0.5 rounded-lg">
                        {el.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                <div className="flex items-start gap-5">
                  <div>
                    <p className="text-[11px] text-gray-500">Roas</p>
                    <p className="text-[14px] font-bold text-gray-900">{(c.metrics.roas * 100).toFixed(0)}K</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-500">CTR</p>
                    <p className="text-[14px] font-bold text-gray-900">{c.metrics.ctr}%</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-500">Spend</p>
                    <p className="text-[14px] font-bold text-gray-900">${(c.metrics.spend / 1000).toFixed(0)}K/wk</p>
                  </div>
                </div>

                {/* AI Insight */}
                {c.insights[0] && (
                  <div className="flex items-start gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-ai-500 mt-0.5 shrink-0" />
                    <p className="text-[11px] text-gray-600 leading-relaxed line-clamp-3">{c.insights[0]}</p>
                  </div>
                )}

                {/* CTA */}
                <button
                  onClick={(e) => { e.stopPropagation(); router.push(`/creative/${c.id}`); }}
                  className="mt-auto flex items-center justify-center gap-1.5 text-[12px] font-semibold text-ai-600 border border-gray-300 rounded-full py-2.5 hover:bg-gray-50 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  How to optimize the creative?
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
