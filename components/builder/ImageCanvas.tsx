"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import ScanningAnimation from "./ScanningAnimation";
import {
  TrendingUp, ChevronRight, MoreHorizontal,
  ThumbsUp, MessageCircle, Share2,
  Heart, Bookmark, Send, Play, ChevronUp,
} from "lucide-react";
import type { Creative } from "@/lib/mockData";
import { EditableZone, EditableZoneProvider } from "./EditableZone";
import EmailEditor from "./EmailEditor";

const GENERATED_IMAGES = [
  "/sf-gen-ai-trends.png",
  "/sf-state-of-sales.png",
  "/sf-forecast-confidence.png",
  "/sf-state-of-sales-2.png",
  "/sf-gen-ai-vertical.png",
  "/sf-hls-leaders.png",
  "/sf-crm-guide.png",
  "/sf-marketing-roi.png",
  "/sf-shoppers-report.png",
  "/sf-marketers-ai.png",
  "/sf-email-guide.png",
  "/sf-state-marketing-1.png",
  "/sf-state-marketing-2.png",
  "/sf-service-cloud-roi.png",
  "/sf-contact-center.png",
  "/sf-service-efficiency.png",
  "/sf-service-ai.png",
];

// ── Per-variation content ─────────────────────────────────────────────────────
const VARIATIONS = [
  {
    tag:      "Stat-Based",
    tagBg:    "bg-blue-50 text-blue-600",
    headline: "Trends in Generative AI for Sales — Download Free",
    copy:     "79% of top sellers use AI. Are you one of them? See how Agentforce drives pipeline, closes gaps, and keeps your team one step ahead.",
    long:     "Hot off the press: the freshest trends in generative AI. Discover how Agentforce is transforming the way sales teams work — autonomous AI agents that close pipeline gaps, surface insights, and keep your CRM one step ahead.",
    cta:      "Download the Report",
    likes:    "12,847",
    imageUrl: "/sf-gen-ai-trends.png",
  },
  {
    tag:      "Problem / Solution",
    tagBg:    "bg-orange-50 text-orange-600",
    headline: "Is Your Sales Team Flying Blind? Agentforce Knows.",
    copy:     "Outdated CRM data kills deals. Agentforce autonomously surfaces hot leads, updates records in real time, and keeps your reps focused on what matters — closing.",
    long:     "CRM data goes stale fast. Agentforce acts as an always-on AI agent that refreshes pipeline data, flags at-risk deals, and routes the right leads to the right reps — without any manual work.",
    cta:      "See It in Action",
    likes:    "8,234",
    imageUrl: "/sf-marketers-ai.png",
  },
  {
    tag:      "ROI-Focused",
    tagBg:    "bg-emerald-50 text-emerald-600",
    headline: "35% Faster Deal Cycles. Zero Extra Headcount.",
    copy:     "Companies running Agentforce report shorter sales cycles and higher quota attainment. Read the State of Sales report to see the AI advantage.",
    long:     "The numbers don't lie — teams using autonomous AI agents close more, faster, with the same headcount. Get the full State of Sales report and benchmark your team against top performers.",
    cta:      "Read the Report",
    likes:    "21,563",
    imageUrl: "/sf-service-cloud-roi.png",
  },
];

const SF_HEADLINE = VARIATIONS[0].headline;

// ── Salesforce Cloud SVG (exact from SLDS Figma) ─────────────────────────────
function SFCloud({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 61 42" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M25.524 4.65374C27.5144 2.6759 30.2073 1.39612 33.2514 1.39612C37.2322 1.39612 40.7447 3.60665 42.618 6.86427C44.2572 6.16621 46.0134 5.70083 47.8868 5.70083C55.1459 5.70083 61 11.518 61 18.7313C61 25.9446 55.1459 31.7618 47.8868 31.7618C46.9501 31.7618 46.1305 31.6454 45.3109 31.5291C43.6718 34.4377 40.5106 36.4155 36.881 36.4155C35.3589 36.4155 33.9539 36.0665 32.666 35.4848C31.0269 39.3241 27.1631 42 22.5969 42C17.9136 42 13.8157 39.0914 12.2937 34.903C11.5912 35.0194 10.8887 35.1357 10.1862 35.1357C4.56622 35.1357 0 30.5983 0 25.0139C0 21.2909 1.9904 18.0332 5.03455 16.2881C4.44914 14.892 4.09789 13.2632 4.09789 11.6343C4.09789 5.23546 9.3666 0 15.9232 0C20.0211 0.116343 23.4165 1.8615 25.524 4.65374" fill="#00A1E0"/>
    </svg>
  );
}

// ── Shared card wrapper ───────────────────────────────────────────────────────
interface WrapperProps {
  isSelected: boolean;
  onSelect: () => void;
  onDismiss: () => void;
  onApply: () => void;
  children: React.ReactNode;
  className?: string;
}
function CardWrapper({ isSelected, onSelect, onDismiss, onApply, children, className = "" }: WrapperProps) {
  return (
    <motion.div
      className={`relative shrink-0 bg-white overflow-hidden cursor-pointer transition-all ${
        isSelected
          ? "ring-2 ring-[#7446e7] shadow-[0_8px_32px_rgba(116,70,231,0.22)]"
          : "shadow-[0_2px_16px_rgba(0,0,0,0.10)] hover:shadow-[0_6px_28px_rgba(0,0,0,0.14)]"
      } ${className}`}
      whileHover={!isSelected ? { y: -2 } : {}}
      transition={{ duration: 0.15 }}
      onClick={onSelect}
    >
      {children}

      {/* Dismiss button (always visible) */}
      <button
        onClick={(e) => { e.stopPropagation(); onDismiss(); }}
        className="absolute top-2.5 right-2.5 z-30 w-6 h-6 rounded-full bg-white/95 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 shadow-sm transition-colors"
      >
        <MoreHorizontal className="w-3.5 h-3.5" />
      </button>

      {/* Selected badge */}
      {isSelected && (
        <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1 bg-[#7446e7] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow">
          ✓ Selected
        </div>
      )}

      {/* Floating action bar — appears on selection */}
      <AnimatePresence>
        {isSelected && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 z-40"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Frosted backdrop */}
            <div className="bg-white/80 backdrop-blur-md border-t border-[#7446e7]/20 px-3 py-2.5 flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); onDismiss(); }}
                className="flex-1 text-[11px] font-medium text-gray-500 border border-gray-200 rounded-lg py-1.5 hover:bg-gray-50 transition-colors"
              >
                Dismiss
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); onApply(); }}
                className="flex-[2] text-[12px] font-semibold text-white rounded-lg py-1.5 flex items-center justify-center gap-1.5 transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(90deg, #7446e7 0%, #b57fd8 100%)" }}
              >
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="currentColor">
                  <path d="M9.714 2.887C9.532 2.496 8.97 2.496 8.787 2.887L7.52 5.607L4.8 6.874C4.409 7.057 4.409 7.619 4.8 7.801L7.52 9.068L8.787 11.788C8.97 12.179 9.532 12.179 9.714 11.788L10.981 9.068L13.701 7.801C14.092 7.619 14.092 7.057 13.701 6.874L10.981 5.607L9.714 2.887Z"/>
                  <path d="M4.5 1.25C4.39 1.012 4.047 1.012 3.937 1.25L3.218 2.843L1.625 3.562C1.387 3.672 1.387 4.015 1.625 4.125L3.218 4.844L3.937 6.437C4.047 6.675 4.39 6.675 4.5 6.437L5.219 4.844L6.812 4.125C7.05 4.015 7.05 3.672 6.812 3.562L5.219 2.843L4.5 1.25Z"/>
                </svg>
                Apply & Continue
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Shared image block ────────────────────────────────────────────────────────
function AdImage({ src, aspect, isScanning }: { src: string; aspect: string; isScanning: boolean }) {
  return (
    <div className={`relative w-full ${aspect} overflow-hidden bg-gray-100`}>
      <motion.div key={src} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Image src={src} alt="Creative" fill className="object-cover" sizes="400px" />
      </motion.div>
      <ScanningAnimation isScanning={isScanning} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FORMAT CARDS
// ─────────────────────────────────────────────────────────────────────────────

interface CardProps { imageUrl: string; isScanning: boolean; isSelected: boolean; isEditMode?: boolean; onSelect: () => void; onDismiss: () => void; onApply: () => void; sponsored?: boolean; variation?: number; overrides?: Record<string, string>; }

// ── LinkedIn Feed / LinkedIn Sponsored ───────────────────────────────────────
function LinkedInCard({ imageUrl, isScanning, isSelected, isEditMode, onSelect, onDismiss, onApply, sponsored, variation = 0, overrides = {} }: CardProps) {
  const v = VARIATIONS[variation % VARIATIONS.length];
  const o = (key: string) => overrides[key] ?? (v as Record<string, string>)[key] ?? "";
  const ez = isSelected && isEditMode;
  return (
    <CardWrapper isSelected={isSelected} onSelect={onSelect} onDismiss={onDismiss} onApply={onApply} className="w-80 rounded-2xl">
      <div className="px-4 pt-3 pb-0 flex items-center gap-1.5">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${v.tagBg}`}>{v.tag}</span>
      </div>
      <div className="px-4 pt-2 pb-3 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-white border border-gray-100 shadow-sm flex items-center justify-center shrink-0 overflow-hidden p-1.5">
          <SFCloud />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-[13px] font-semibold text-gray-900 leading-tight">Salesforce</p>
            {sponsored && <span className="text-[10px] bg-blue-50 text-blue-600 border border-blue-100 px-1.5 py-0.5 rounded font-medium">Sponsored</span>}
          </div>
          <p className="text-[11px] text-gray-400 leading-tight">Promoted · 1,234,567 followers</p>
        </div>
      </div>
      <EditableZone fieldKey="long" label="Post Text" type="text" enabled={ez}>
        <div className="px-4 pb-3">
          <p className="text-[13px] text-gray-800 leading-[1.5]">{o("long")}</p>
        </div>
      </EditableZone>
      <EditableZone fieldKey="image" label="Image" type="image" enabled={ez}>
        <AdImage src={imageUrl} aspect="aspect-[4/3]" isScanning={isScanning} />
      </EditableZone>
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-100">
        <EditableZone fieldKey="headline" label="Headline" type="headline" enabled={ez}>
          <div className="min-w-0 flex-1 mr-3">
            <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">salesforce.com</p>
            <p className="text-[13px] font-bold text-gray-900 leading-snug line-clamp-1">{o("headline")}</p>
          </div>
        </EditableZone>
        <EditableZone fieldKey="cta" label="CTA Button" type="button" enabled={ez}>
          <button onClick={(e) => e.stopPropagation()} className="shrink-0 text-[12px] font-semibold text-[#0176D3] border border-[#0176D3] hover:bg-blue-50 px-4 py-1.5 rounded-full transition-colors whitespace-nowrap">
            {o("cta")}
          </button>
        </EditableZone>
      </div>
      <div className="flex items-center px-4 py-2 border-t border-gray-100 gap-1">
        {[{ icon: <ThumbsUp className="w-4 h-4" />, label: "Like" }, { icon: <MessageCircle className="w-4 h-4" />, label: "Comment" }, { icon: <Share2 className="w-4 h-4" />, label: "Repost" }, { icon: <Send className="w-4 h-4" />, label: "Send" }].map(({ icon, label }) => (
          <button key={label} onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#0176D3] px-2 py-1 rounded hover:bg-blue-50 transition-colors flex-1 justify-center">
            {icon} {label}
          </button>
        ))}
      </div>
    </CardWrapper>
  );
}

// ── Facebook Feed ─────────────────────────────────────────────────────────────
function FacebookCard({ imageUrl, isScanning, isSelected, isEditMode, onSelect, onDismiss, onApply, variation = 0, overrides = {} }: CardProps) {
  const v = VARIATIONS[variation % VARIATIONS.length];
  const o = (key: string) => overrides[key] ?? (v as Record<string, string>)[key] ?? "";
  const ez = isSelected && isEditMode;
  return (
    <CardWrapper isSelected={isSelected} onSelect={onSelect} onDismiss={onDismiss} onApply={onApply} className="w-80 rounded-2xl">
      <div className="px-4 pt-3 pb-0">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${v.tagBg}`}>{v.tag}</span>
      </div>
      <div className="px-4 pt-2 pb-3 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#00A1E0] flex items-center justify-center shrink-0 p-2">
          <SFCloud className="w-full h-full brightness-0 invert" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-semibold text-gray-900 leading-tight">Salesforce</p>
          <p className="text-[11px] text-gray-400 leading-tight">Sponsored · <span className="text-[#1877F2]">🌐</span></p>
        </div>
      </div>
      <EditableZone fieldKey="long" label="Post Text" type="text" enabled={ez}>
        <div className="px-4 pb-3">
          <p className="text-[13px] text-gray-800 leading-[1.5]">{o("long")}</p>
        </div>
      </EditableZone>
      <EditableZone fieldKey="image" label="Image" type="image" enabled={ez}>
        <AdImage src={imageUrl} aspect="aspect-[4/3]" isScanning={isScanning} />
      </EditableZone>
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-100">
        <EditableZone fieldKey="headline" label="Headline" type="headline" enabled={ez}>
          <div className="min-w-0 flex-1 mr-3">
            <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">salesforce.com</p>
            <p className="text-[13px] font-bold text-gray-900 line-clamp-1">{o("headline")}</p>
          </div>
        </EditableZone>
        <EditableZone fieldKey="cta" label="CTA Button" type="button" enabled={ez}>
          <button onClick={(e) => e.stopPropagation()} className="shrink-0 text-[13px] font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 px-4 py-1.5 rounded-lg transition-colors whitespace-nowrap">
            {o("cta")}
          </button>
        </EditableZone>
      </div>
      <div className="flex items-center gap-1 px-4 py-2.5 border-t border-gray-100">
        {[{ icon: <ThumbsUp className="w-4 h-4" />, label: "Like" }, { icon: <MessageCircle className="w-4 h-4" />, label: "Comment" }, { icon: <Share2 className="w-4 h-4" />, label: "Share" }].map(({ icon, label }) => (
          <button key={label} onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-[#1877F2] px-2 py-1 rounded hover:bg-blue-50 transition-colors flex-1 justify-center">
            {icon} {label}
          </button>
        ))}
      </div>
    </CardWrapper>
  );
}

// ── Instagram Feed ────────────────────────────────────────────────────────────
function InstagramFeedCard({ imageUrl, isScanning, isSelected, isEditMode, onSelect, onDismiss, onApply, variation = 0, overrides = {} }: CardProps) {
  const v = VARIATIONS[variation % VARIATIONS.length];
  const o = (key: string) => overrides[key] ?? (v as Record<string, string>)[key] ?? "";
  const ez = isSelected && isEditMode;
  return (
    <CardWrapper isSelected={isSelected} onSelect={onSelect} onDismiss={onDismiss} onApply={onApply} className="w-72 rounded-2xl">
      <div className="px-3 pt-2.5 pb-0">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${v.tagBg}`}>{v.tag}</span>
      </div>
      <div className="px-3 py-2 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full p-[2px] shrink-0" style={{ background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }}>
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center p-1">
            <SFCloud />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-semibold text-gray-900 leading-tight">salesforce</p>
          <p className="text-[10px] text-gray-400 leading-tight">Sponsored</p>
        </div>
        <MoreHorizontal className="w-4 h-4 text-gray-400" />
      </div>
      <EditableZone fieldKey="image" label="Image" type="image" enabled={ez}>
        <AdImage src={imageUrl} aspect="aspect-square" isScanning={isScanning} />
      </EditableZone>
      <div className="px-3 py-2.5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-gray-800" />
            <MessageCircle className="w-6 h-6 text-gray-800" />
            <Send className="w-6 h-6 text-gray-800" />
          </div>
          <Bookmark className="w-6 h-6 text-gray-800" />
        </div>
        <p className="text-[12px] font-semibold text-gray-900 mb-0.5">{v.likes} likes</p>
        <EditableZone fieldKey="copy" label="Caption" type="text" enabled={ez}>
          <p className="text-[12px] text-gray-800 leading-relaxed">
            <span className="font-semibold">salesforce</span> {o("copy")}
          </p>
        </EditableZone>
        <EditableZone fieldKey="cta" label="Action Button" type="button" enabled={ez}>
          <button onClick={(e) => e.stopPropagation()} className="mt-1.5 text-[11px] font-semibold text-white bg-[#0176D3] hover:bg-[#0165B5] px-3 py-1 rounded-full transition-colors">
            {o("cta")}
          </button>
        </EditableZone>
        <p className="text-[11px] text-[#0176D3] mt-1 font-medium">salesforce.com/agentforce</p>
      </div>
    </CardWrapper>
  );
}

// ── Instagram Story ───────────────────────────────────────────────────────────
function InstagramStoryCard({ imageUrl, isScanning, isSelected, onSelect, onDismiss, onApply }: CardProps) {
  return (
    <CardWrapper isSelected={isSelected} onSelect={onSelect} onDismiss={onDismiss} onApply={onApply} className="w-60 rounded-2xl overflow-hidden">
      <div className="relative aspect-[9/16] bg-gray-900">
        <motion.div key={imageUrl} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Image src={imageUrl} alt="Story" fill className="object-cover" sizes="210px" />
        </motion.div>
        <ScanningAnimation isScanning={isScanning} />
        {/* Progress bar */}
        <div className="absolute top-3 left-3 right-3 flex gap-1">
          <div className="h-0.5 bg-white/30 rounded-full flex-1"><div className="h-full bg-white rounded-full w-full" /></div>
          <div className="h-0.5 bg-white/30 rounded-full flex-1" />
          <div className="h-0.5 bg-white/30 rounded-full flex-1" />
        </div>
        {/* Header */}
        <div className="absolute top-6 left-3 right-3 flex items-center gap-2">
          <div className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center bg-[#00A1E0] p-1 shrink-0">
            <SFCloud className="w-full h-full brightness-0 invert" />
          </div>
          <div>
            <p className="text-white text-[11px] font-semibold leading-none">salesforce</p>
            <p className="text-white/70 text-[10px] leading-none mt-0.5">Sponsored</p>
          </div>
        </div>
        {/* Bottom CTA */}
        <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center gap-1">
          <ChevronUp className="w-5 h-5 text-white animate-bounce" />
          <div className="bg-white/95 backdrop-blur-sm rounded-full px-5 py-2">
            <p className="text-[12px] font-bold text-gray-900">Learn More</p>
          </div>
          <p className="text-white/60 text-[9px]">salesforce.com</p>
        </div>
      </div>
    </CardWrapper>
  );
}

// ── Google Display ────────────────────────────────────────────────────────────
function GoogleDisplayCard({ imageUrl, isScanning, isSelected, onSelect, onDismiss, onApply }: CardProps) {
  return (
    <CardWrapper isSelected={isSelected} onSelect={onSelect} onDismiss={onDismiss} onApply={onApply} className="w-80 rounded-2xl">
      <div className="relative overflow-hidden rounded-t-2xl">
        <AdImage src={imageUrl} aspect="aspect-[16/7]" isScanning={isScanning} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#032D60]/80 to-transparent flex items-center px-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-white rounded p-0.5"><SFCloud /></div>
              <p className="text-white/90 text-[11px] font-semibold">Salesforce</p>
            </div>
            <p className="text-white text-[15px] font-bold leading-tight max-w-[140px]">AI that closes more deals</p>
          </div>
        </div>
      </div>
      <div className="px-4 py-3 flex items-center justify-between gap-3 bg-[#032D60] rounded-b-2xl">
        <div className="min-w-0 flex-1">
          <p className="text-white/60 text-[10px] mb-0.5">salesforce.com</p>
          <p className="text-white text-[12px] font-medium leading-snug line-clamp-1">{SF_HEADLINE}</p>
        </div>
        <button onClick={(e) => e.stopPropagation()} className="shrink-0 text-[12px] font-bold text-[#032D60] bg-white hover:bg-gray-100 px-4 py-1.5 rounded-lg transition-colors whitespace-nowrap">
          Get Started
        </button>
      </div>
      <div className="px-4 py-1.5 bg-gray-50 border-t border-gray-100 flex items-center gap-1">
        <span className="text-[9px] text-gray-400 border border-gray-300 rounded px-1">Ad</span>
        <span className="text-[9px] text-gray-400">· google.com</span>
      </div>
    </CardWrapper>
  );
}

// ── YouTube Pre-roll ──────────────────────────────────────────────────────────
function YouTubeCard({ imageUrl, isScanning, isSelected, onSelect, onDismiss, onApply }: CardProps) {
  return (
    <CardWrapper isSelected={isSelected} onSelect={onSelect} onDismiss={onDismiss} onApply={onApply} className="w-[420px] rounded-2xl">
      <div className="relative overflow-hidden rounded-t-2xl">
        <AdImage src={imageUrl} aspect="aspect-video" isScanning={isScanning} />
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-14 h-14 bg-black/60 rounded-full flex items-center justify-center">
            <Play className="w-7 h-7 text-white fill-white ml-1" />
          </div>
        </div>
        {/* Skip button */}
        <div className="absolute bottom-3 right-3 bg-black/70 text-white text-[11px] font-semibold px-3 py-1.5 rounded flex items-center gap-1.5">
          Skip Ad <ChevronRight className="w-3.5 h-3.5" />
        </div>
        {/* Ad label */}
        <div className="absolute top-3 left-3 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded font-medium">
          Ad · 0:15
        </div>
      </div>
      <div className="px-4 py-3 flex items-center gap-3 bg-[#212121] rounded-b-2xl">
        <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 p-1.5">
          <SFCloud />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white text-[13px] font-semibold line-clamp-1">{SF_HEADLINE}</p>
          <p className="text-white/50 text-[11px]">Salesforce · salesforce.com</p>
        </div>
        <button onClick={(e) => e.stopPropagation()} className="shrink-0 text-[12px] font-bold text-white bg-[#00A1E0] hover:bg-[#0090CC] px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap">
          Visit Site
        </button>
      </div>
    </CardWrapper>
  );
}

// ── Email ─────────────────────────────────────────────────────────────────────
function EmailCard({ imageUrl, isScanning, isSelected, isEditMode, onSelect, onDismiss, onApply, variation = 0, overrides = {} }: CardProps) {
  const v = VARIATIONS[variation % VARIATIONS.length];
  const o = (key: string) => overrides[key] ?? (v as Record<string, string>)[key] ?? "";
  const ez = isSelected && isEditMode;
  // Show full-width email template in edit mode
  const cardWidth = ez ? "w-[520px]" : "w-80";

  return (
    <CardWrapper isSelected={isSelected} onSelect={onSelect} onDismiss={onDismiss} onApply={onApply} className={`${cardWidth} rounded-2xl border border-gray-200 transition-all duration-300`}>

      {/* ── Email client chrome ── */}
      <div className="bg-gray-100 border-b border-gray-200 px-4 py-2.5 rounded-t-2xl">
        <div className="flex items-center gap-1.5 mb-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <span className={`ml-2 text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${v.tagBg}`}>{v.tag}</span>
        </div>

        {/* Subject — editable zone */}
        <EditableZone fieldKey="subject" label="Subject Line" type="subject" enabled={ez}>
          <div className="space-y-0.5 py-1 px-1 -mx-1 rounded">
            <p className="text-[10px] text-gray-500">
              <span className="text-gray-400">From:</span>{" "}
              <span className="font-medium">{o("senderName") || "Salesforce"}</span>
              {" "}&lt;noreply@salesforce.com&gt;
            </p>
            <p className="text-[11px] text-gray-800 font-semibold">
              <span className="text-gray-400 font-normal">Subject: </span>
              {o("subject") || o("headline")}
            </p>
            {ez && (
              <p className="text-[10px] text-gray-400 italic">{o("previewText")}</p>
            )}
          </div>
        </EditableZone>
      </div>

      {/* ── Email body ── */}
      <div className="bg-white">

        {/* Brand header — editable */}
        <EditableZone fieldKey="senderName" label="Brand Header" type="text" enabled={ez}>
          <div className="bg-[#032D60] px-6 py-4 flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center shrink-0">
              <SFCloud className="w-full h-full brightness-0 invert" />
            </div>
            <p className="text-white font-bold text-[15px] tracking-wide">{o("senderName") || "salesforce"}</p>
          </div>
        </EditableZone>

        {/* Hero image — editable */}
        <EditableZone fieldKey="image" label="Hero Image" type="image" enabled={ez}>
          <div className="relative w-full aspect-[2/1] overflow-hidden bg-gray-100">
            <motion.div key={imageUrl} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
              <Image src={imageUrl} alt="Email" fill className="object-cover" sizes="520px" />
            </motion.div>
            <ScanningAnimation isScanning={isScanning} />
          </div>
        </EditableZone>

        {/* Content section */}
        <div className={`px-6 ${ez ? "py-6 space-y-4" : "py-4"}`}>

          {/* Headline — editable */}
          <EditableZone fieldKey="headline" label="Headline" type="headline" enabled={ez}>
            <div className={ez ? "p-1 -mx-1 rounded" : ""}>
              <p className={`font-bold text-[#032D60] leading-snug ${ez ? "text-[18px]" : "text-[15px] mb-2"}`}>
                {o("headline")}
              </p>
            </div>
          </EditableZone>

          {/* Body copy — editable */}
          <EditableZone fieldKey="copy" label="Body Copy" type="text" enabled={ez}>
            <div className={ez ? "p-1 -mx-1 rounded" : ""}>
              <p className={`text-gray-600 leading-relaxed ${ez ? "text-[13px]" : "text-[12px] mb-4"}`}>
                {o("copy")}
              </p>
            </div>
          </EditableZone>

          {/* CTA button — editable */}
          <EditableZone fieldKey="cta" label="CTA Button" type="button" enabled={ez}>
            <div className={ez ? "pt-1" : ""}>
              <button
                onClick={(e) => e.stopPropagation()}
                className={`w-full bg-[#0176D3] hover:bg-[#0165B5] text-white font-bold rounded-lg transition-colors ${ez ? "text-[14px] py-3" : "text-[13px] py-2.5"}`}
              >
                {o("cta")} →
              </button>
            </div>
          </EditableZone>

          {/* Secondary link (edit mode only) */}
          {ez && (
            <EditableZone fieldKey="url" label="Footer Link" type="text" enabled={ez}>
              <p className="text-[11px] text-center text-[#0176D3] py-1">
                Or visit: {o("url") || "salesforce.com/agentforce"}
              </p>
            </EditableZone>
          )}
        </div>

        {/* Footer — editable */}
        <EditableZone fieldKey="footer" label="Footer" type="text" enabled={ez}>
          <div className="bg-gray-50 border-t border-gray-100 px-6 py-3 text-center">
            <p className="text-[9px] text-gray-400 leading-relaxed">© 2024 Salesforce, Inc. · 415 Mission St, San Francisco, CA</p>
            <p className="text-[9px] text-[#0176D3] mt-0.5">Unsubscribe · Privacy Policy · Manage Preferences</p>
          </div>
        </EditableZone>
      </div>
    </CardWrapper>
  );
}

// ── SMS ───────────────────────────────────────────────────────────────────────
function SMSCard({ imageUrl, isScanning, isSelected, onSelect, onDismiss, onApply, variation = 0, overrides = {} }: CardProps) {
  const v = VARIATIONS[variation % VARIATIONS.length];
  const o = (key: string) => overrides[key] ?? (v as Record<string, string>)[key] ?? "";
  const replyKeyword = o("replyKeyword") || ["LEARN", "INFO", "DEMO"][variation % 3];
  return (
    <CardWrapper isSelected={isSelected} onSelect={onSelect} onDismiss={onDismiss} onApply={onApply} className="w-72 rounded-[28px] border border-gray-200 bg-gray-50">
      <div className="bg-gray-50 pt-3 pb-2 px-4 flex flex-col items-center border-b border-gray-200 rounded-t-[28px]">
        <div className="w-16 h-1 bg-gray-300 rounded-full mb-2" />
        <div className="flex items-center gap-1.5">
          <p className="text-[12px] font-semibold text-gray-700">Salesforce SMS</p>
          <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${v.tagBg}`}>{v.tag}</span>
        </div>
        <p className="text-[10px] text-gray-400">+1 (800) 555-SFDC</p>
      </div>
      <div className="px-4 py-4 space-y-3">
        <div className="flex justify-start">
          <div className="max-w-[85%]">
            <div className="bg-white border border-gray-200 rounded-[18px] rounded-tl-sm px-3.5 py-2.5 shadow-sm">
              <p className="text-[12px] text-gray-800 leading-relaxed">{v.copy}</p>
            </div>
            <p className="text-[9px] text-gray-400 mt-1 ml-1">Salesforce · Now</p>
          </div>
        </div>
        <div className="flex justify-start">
          <div className="max-w-[90%] bg-white border border-gray-200 rounded-[14px] overflow-hidden shadow-sm">
            <div className="relative w-full aspect-[16/7] overflow-hidden">
              <motion.div key={imageUrl} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                <Image src={imageUrl} alt="Link preview" fill className="object-cover" sizes="260px" />
              </motion.div>
              <ScanningAnimation isScanning={isScanning} />
            </div>
            <div className="px-3 py-2">
              <p className="text-[9px] text-gray-400 mb-0.5">salesforce.com</p>
              <p className="text-[11px] font-semibold text-gray-900 leading-snug line-clamp-2">{o("linkTitle") || o("headline")}</p>
            </div>
          </div>
        </div>
        <div className="flex justify-start">
          <div className="bg-white border border-gray-200 rounded-[18px] rounded-tl-sm px-3.5 py-2">
            <p className="text-[12px] text-[#0176D3] font-semibold">Reply {replyKeyword} to {o("cta").toLowerCase()} →</p>
          </div>
        </div>
      </div>
      <div className="bg-white border-t border-gray-200 px-3 py-2.5 flex items-center gap-2 rounded-b-[28px]">
        <div className="flex-1 bg-gray-100 rounded-full px-4 py-1.5">
          <p className="text-[12px] text-gray-400">Reply...</p>
        </div>
        <button onClick={(e) => e.stopPropagation()} className="w-8 h-8 bg-[#0176D3] rounded-full flex items-center justify-center shrink-0">
          <ChevronUp className="w-4 h-4 text-white" />
        </button>
      </div>
    </CardWrapper>
  );
}

// ── Format metadata ───────────────────────────────────────────────────────────
const FORMAT_META: Record<string, { dims: string; orientation: "portrait" | "landscape" | "square" }> = {
  "LinkedIn Feed":       { dims: "1200 × 628",   orientation: "landscape" },
  "LinkedIn Sponsored":  { dims: "1200 × 628",   orientation: "landscape" },
  "Facebook Feed":       { dims: "1080 × 1080",  orientation: "square" },
  "Instagram Feed":      { dims: "1080 × 1080",  orientation: "square" },
  "Instagram Story":     { dims: "1080 × 1920",  orientation: "portrait" },
  "Google Display":      { dims: "300 × 250",    orientation: "landscape" },
  "YouTube Pre-roll":    { dims: "1920 × 1080",  orientation: "landscape" },
  "Email":               { dims: "600 × auto",   orientation: "portrait" },
  "SMS":                 { dims: "MMS Rich Card", orientation: "portrait" },
};

// ── Format router ─────────────────────────────────────────────────────────────
function AdCard(props: CardProps & { media: string }) {
  const { media, variation, overrides, onApply, isEditMode, ...rest } = props;
  switch (media) {
    case "LinkedIn Feed":      return <LinkedInCard {...rest} onApply={onApply} isEditMode={isEditMode} variation={variation} overrides={overrides} />;
    case "LinkedIn Sponsored": return <LinkedInCard {...rest} onApply={onApply} isEditMode={isEditMode} sponsored variation={variation} overrides={overrides} />;
    case "Facebook Feed":      return <FacebookCard {...rest} onApply={onApply} isEditMode={isEditMode} variation={variation} overrides={overrides} />;
    case "Instagram Feed":     return <InstagramFeedCard {...rest} onApply={onApply} isEditMode={isEditMode} variation={variation} overrides={overrides} />;
    case "Instagram Story":    return <InstagramStoryCard {...rest} onApply={onApply} />;
    case "Google Display":     return <GoogleDisplayCard {...rest} onApply={onApply} />;
    case "YouTube Pre-roll":   return <YouTubeCard {...rest} onApply={onApply} />;
    case "Email":              return <EmailCard {...rest} onApply={onApply} isEditMode={isEditMode} variation={variation} overrides={overrides} />;
    case "SMS":                return <SMSCard {...rest} onApply={onApply} isEditMode={isEditMode} variation={variation} overrides={overrides} />;
    default:                   return <LinkedInCard {...rest} onApply={onApply} isEditMode={isEditMode} variation={variation} overrides={overrides} />;
  }
}

// ── Main component ────────────────────────────────────────────────────────────
interface Props {
  creative: Creative;
  isGenerating: boolean;
  generationCount: number;
  iterations: number;
  media: string;
  selectedCard: number;
  isEditMode?: boolean;
  onCardSelect: (index: number) => void;
  onCardApply: (index: number) => void;
  onFocusField?: (key: string) => void;
  contentOverride: Record<string, string>;
  onCompareModeChange: (active: boolean) => void;
}

// ── Device bar ────────────────────────────────────────────────────────────────
type Device = "desktop" | "tablet" | "mobile";
const DEVICES: { id: Device; label: string; width: string; icon: React.ReactNode }[] = [
  {
    id: "desktop", label: "Desktop", width: "1280px",
    icon: (
      <svg viewBox="0 0 22 16" className="w-5 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="1" width="20" height="12" rx="1.5" />
        <path d="M7 15h8M11 13v2" />
      </svg>
    ),
  },
  {
    id: "tablet", label: "Tablet", width: "768px",
    icon: (
      <svg viewBox="0 0 14 18" className="w-3.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="1" width="12" height="16" rx="1.5" />
        <circle cx="7" cy="15" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "mobile", label: "Mobile", width: "375px",
    icon: (
      <svg viewBox="0 0 10 18" className="w-2.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="1" width="8" height="16" rx="1.5" />
        <circle cx="5" cy="15" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];


export default function ImageCanvas({ isGenerating, generationCount, iterations, media, selectedCard, isEditMode, onCardSelect, onCardApply, onFocusField, contentOverride, onCompareModeChange }: Props) {
  const [dismissed, setDismissed] = useState<Set<number>>(new Set());
  const [compareMode, setCompareMode] = useState(false);
  const [device, setDevice] = useState<Device>("desktop");
  const [zoom, setZoom] = useState(100);
  const currentDevice = DEVICES.find((d) => d.id === device)!;
  const selected = selectedCard;

  const dismissAllExcept = (keepIndex: number) => {
    const allCards = Array.from({ length: Math.min(iterations, 3) }, (_, i) => i);
    setDismissed(new Set(allCards.filter((i) => i !== keepIndex).map((i) => i + generationCount * 10)));
  };

  const visibleCount = Math.min(iterations, 3);
  const cards = Array.from({ length: visibleCount }, (_, i) => i);
  const activeCards = cards.filter((i) => !dismissed.has(i + generationCount * 10));

  const currentImages = generationCount > 0
    ? GENERATED_IMAGES.slice(generationCount - 1, generationCount - 1 + 3)
    : ["/sf-gen-ai-trends.png", "/sf-state-of-sales.png", "/sf-forecast-confidence.png"];

  const toggleCompare = () => {
    const next = !compareMode;
    setCompareMode(next);
    onCompareModeChange(next);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-surface">
      {/* Toolbar */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center px-5 py-2.5 bg-white border-b border-gray-200 shrink-0">

        {/* Left — minimal format info */}
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-[12px] font-semibold text-ai-600 truncate">{media}</span>
          {FORMAT_META[media] && (
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ${
              FORMAT_META[media].orientation === "portrait"  ? "bg-purple-50 text-purple-500" :
              FORMAT_META[media].orientation === "square"    ? "bg-blue-50 text-blue-500" :
                                                              "bg-emerald-50 text-emerald-600"
            }`}>
              {FORMAT_META[media].dims}
            </span>
          )}
          {generationCount > 0 && (
            <span className="flex items-center gap-1 text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
              <TrendingUp className="w-2.5 h-2.5" /> New
            </span>
          )}
        </div>

        {/* Center — device switcher */}
        <div className="flex items-center gap-1">
          {/* Device icons */}
          <div className="flex items-center bg-gray-100 rounded-xl p-0.5 gap-0.5">
            {DEVICES.map((d) => (
              <button
                key={d.id}
                onClick={() => setDevice(d.id)}
                title={d.label}
                className={`w-8 h-7 flex items-center justify-center rounded-lg transition-all ${
                  device === d.id ? "bg-white shadow-sm text-[#116DFF]" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {d.icon}
              </button>
            ))}
          </div>

          <div className="w-px h-4 bg-gray-200 mx-2" />

          {/* Width */}
          <span className="text-[12px] text-gray-500 font-medium">{currentDevice.width}</span>

          <div className="w-px h-4 bg-gray-200 mx-2" />

          {/* Zoom */}
          <div className="flex items-center gap-1">
            <button onClick={() => setZoom((z) => Math.max(25, z - 25))} className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-700 font-bold transition-colors text-base leading-none">−</button>
            <span className="text-[12px] text-gray-600 font-medium w-9 text-center">{zoom}%</span>
            <button onClick={() => setZoom((z) => Math.min(200, z + 25))} className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-700 font-bold transition-colors text-base leading-none">+</button>
          </div>
        </div>

        {/* Right — compare */}
        <div className="flex justify-end">
          <button
            onClick={toggleCompare}
            className={`text-[12px] px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              compareMode ? "bg-ai-500/10 border-ai-500/30 text-ai-600" : "border-gray-200 text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Compare
          </button>
        </div>
      </div>

      {compareMode ? (
        <CompareView original="/sf-gen-ai-trends.png" generated={currentImages[0]} />
      ) : media === "Email" && isEditMode && selected >= 0 ? (
        /* ── Full email block editor ───────────────────────────────────── */
        <EmailEditor
          imageUrl={currentImages[selected] || VARIATIONS[selected % VARIATIONS.length].imageUrl}
          overrides={contentOverride}
          variation={selected}
          device={device}
        />
      ) : (
        <EditableZoneProvider onFocusField={onFocusField}>
          <div className={`flex-1 flex gap-5 px-6 py-6 scrollbar-thin ${
            FORMAT_META[media]?.orientation === "portrait"
              ? "items-start overflow-x-auto overflow-y-auto"
              : "items-center justify-center overflow-x-auto"
          }`}>
            {activeCards.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
                All variations dismissed. Generate new ones below.
              </div>
            ) : (
              activeCards.map((cardIndex) => {
                const v = VARIATIONS[cardIndex % VARIATIONS.length];
                const img = generationCount > 0
                  ? (currentImages[cardIndex] || v.imageUrl)
                  : v.imageUrl;
                const isSelected = selected === cardIndex;
                return (
                  <AdCard
                    key={`${media}-${generationCount}-${cardIndex}`}
                    media={media}
                    variation={cardIndex}
                    imageUrl={img}
                    isScanning={isGenerating && cardIndex < visibleCount}
                    isSelected={isSelected}
                    isEditMode={isEditMode}
                    overrides={contentOverride}
                    onSelect={() => onCardSelect(cardIndex)}
                    onDismiss={() => setDismissed((prev) => { const next = new Set(prev); next.add(cardIndex + generationCount * 10); return next; })}
                    onApply={() => { dismissAllExcept(cardIndex); onCardApply(cardIndex); }}
                  />
                );
              })
            )}
          </div>
        </EditableZoneProvider>
      )}

    </div>
  );
}

// ── Compare View ──────────────────────────────────────────────────────────────
function CompareView({ original, generated }: { original: string; generated: string }) {
  const [liftVisible, setLiftVisible] = useState(false);
  return (
    <motion.div className="flex-1 flex flex-col items-center justify-center p-8 gap-6 bg-surface" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onAnimationComplete={() => setLiftVisible(true)}>
      <AnimatePresence>
        {liftVisible && (
          <motion.div className="flex items-center gap-2 bg-score-high-bg border border-score-high/30 rounded-full px-5 py-2.5" initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <TrendingUp className="w-4 h-4 text-score-high" />
            <span className="text-sm font-semibold text-score-high">+12% Predicted CTR Lift</span>
            <span className="text-xs text-score-high/70">vs. original</span>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex gap-8 w-full max-w-2xl items-start">
        <div className="flex-1">
          <p className="text-[11px] font-semibold text-gray-400 text-center mb-3 uppercase tracking-widest">Before</p>
          <div className="relative rounded-2xl overflow-hidden border-2 border-score-low/40 shadow-card">
            <div className="relative aspect-[4/3]">
              <Image src={original} alt="Before" fill className="object-cover" sizes="400px" />
            </div>
            <div className="px-4 py-3 bg-white border-t border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-wide">salesforce.com</p>
                <p className="text-xs font-bold text-gray-800">Trends in Generative AI for Sales</p>
              </div>
              <div className="text-right shrink-0 ml-3">
                <p className="text-xs text-gray-500">CTR <span className="font-semibold text-gray-700">1.4%</span></p>
                <p className="text-xs text-gray-500">Score <span className="font-semibold text-score-low">3.4/10</span></p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center self-stretch gap-2 pt-8">
          <div className="w-px flex-1 bg-gray-200" />
          <ChevronRight className="w-5 h-5 text-ai-500" />
          <div className="w-px flex-1 bg-gray-200" />
        </div>
        <div className="flex-1">
          <p className="text-[11px] font-semibold text-ai-600 text-center mb-3 uppercase tracking-widest">After · AI Optimized</p>
          <div className="relative rounded-2xl overflow-hidden border-2 border-ai-500/50 shadow-ai">
            <div className="relative aspect-[4/3]">
              <Image src={generated} alt="After" fill className="object-cover" sizes="400px" />
            </div>
            <div className="px-4 py-3 bg-white border-t border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-wide">salesforce.com</p>
                <p className="text-xs font-bold text-gray-800">Trends in Generative AI for Sales</p>
              </div>
              <div className="text-right shrink-0 ml-3">
                <p className="text-xs text-gray-500">CTR <span className="font-semibold text-score-high">~2.6%</span></p>
                <p className="text-xs text-gray-500">Score <span className="font-semibold text-score-high">~9.1/10</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
