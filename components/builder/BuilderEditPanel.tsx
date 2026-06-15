"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Wand2, Sparkles, RefreshCw,
  Mail, MessageSquare, Monitor, Smartphone, PlayCircle,
  Zap, Type, MousePointerClick, LayoutTemplate, Check, ChevronDown,
} from "lucide-react";

// ── Format icon ───────────────────────────────────────────────────────────────
function FormatIcon({ media }: { media: string }) {
  const cls = "w-4 h-4";
  if (media.includes("LinkedIn"))  return <svg viewBox="0 0 24 24" className={cls} fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
  if (media.includes("Facebook"))  return <svg viewBox="0 0 24 24" className={cls} fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
  if (media.includes("Instagram")) return <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
  if (media.includes("YouTube"))   return <PlayCircle className={cls} />;
  if (media === "Email")           return <Mail className={cls} />;
  if (media === "SMS")             return <MessageSquare className={cls} />;
  if (media === "Google Display")  return <Monitor className={cls} />;
  return <Smartphone className={cls} />;
}

// ── Suggestion data ───────────────────────────────────────────────────────────
const SUGGESTIONS = {
  structure: [
    "Hero image → bold stat → CTA button",
    "Short hook → social proof → CTA",
    "Pain point → solution → benefit → CTA",
  ],
  headlines: [
    "79% of top sellers use AI agents. Are you?",
    "Your CRM data is lying to you — Agentforce fixes that",
    "35% faster deal cycles. Zero extra headcount.",
    "The AI agent that never sleeps. Agentforce.",
  ],
  ctas: [
    "Download the Free Report",
    "See It in Action →",
    "Get Your AI Advantage",
    "Book a Demo",
  ],
  copy: [
    "Discover how Agentforce transforms sales — autonomous AI agents that close gaps and surface insights.",
    "Outdated CRM data kills deals. Agentforce keeps your reps focused on what matters — closing.",
    "The numbers don't lie: AI-powered teams close more, faster, with the same headcount.",
  ],
};

const TONES = [
  { id: "professional", label: "Professional" },
  { id: "bold",         label: "Bold"         },
  { id: "urgent",       label: "Urgent"       },
  { id: "friendly",     label: "Friendly"     },
  { id: "data-driven",  label: "Data-Driven"  },
  { id: "inspiring",    label: "Inspiring"    },
];

// ── Single suggestion group ───────────────────────────────────────────────────
function SuggestionGroup({
  icon, label, accentColor, items, onApply,
}: {
  icon: React.ReactNode;
  label: string;
  accentColor: string;
  items: string[];
  onApply: (text: string) => void;
}) {
  const [open, setOpen] = useState(true);
  const [applied, setApplied] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);

  const handleApply = (text: string) => {
    onApply(text);
    setApplied(text);
    setTimeout(() => setApplied(null), 1800);
  };

  const handleRefresh = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSpinning(true);
    setTimeout(() => setSpinning(false), 800);
  };

  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3.5 py-2.5 bg-white hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className={`w-7 h-7 rounded-xl flex items-center justify-center ${accentColor}`}>
            {icon}
          </div>
          <span className="text-[13px] font-semibold text-gray-800">{label}</span>
        </div>
        <div className="flex items-center gap-1">
          <span
            onClick={handleRefresh}
            className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${spinning ? "animate-spin" : ""}`} />
          </span>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${open ? "" : "-rotate-90"}`} />
        </div>
      </button>

      {/* Items */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden bg-gray-50 border-t border-gray-100"
          >
            <div className="divide-y divide-gray-100">
              {items.map((text, i) => (
                <div key={i} className="flex items-start gap-3 px-3.5 py-3 hover:bg-white transition-colors group">
                  <p className="flex-1 text-[12px] text-gray-600 leading-relaxed">{text}</p>
                  <button
                    onClick={() => handleApply(text)}
                    className={`shrink-0 flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border transition-all ${
                      applied === text
                        ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                        : "bg-white border-gray-200 text-gray-500 hover:border-[#0176D3]/40 hover:text-[#0176D3] hover:bg-[#0176D3]/5"
                    }`}
                  >
                    {applied === text
                      ? <><Check className="w-3 h-3" /> Applied</>
                      : "Apply"
                    }
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Props ─────────────────────────────────────────────────────────────────────
interface Props {
  media: string;
  variationIndex: number;
  overrides: Record<string, string>;
  focusedField?: string | null;
  onOverrideChange: (key: string, value: string) => void;
  onBack: () => void;
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function BuilderEditPanel({ media, variationIndex, onOverrideChange, onBack }: Props) {
  const [concept, setConcept] = useState(
    "Generate a high-impact Agentforce ad targeting sales VPs. Highlight the stat: 79% of top sellers use AI, and push them to download the Generative AI Trends report."
  );
  const [activeTones, setActiveTones] = useState<string[]>(["bold", "data-driven"]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(true);

  const toggleTone = (id: string) =>
    setActiveTones((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenerated(false);
    setTimeout(() => { setIsGenerating(false); setGenerated(true); }, 1600);
  };

  return (
    <div className="w-[280px] shrink-0 h-full bg-white border-r border-gray-200 flex flex-col overflow-hidden">

      {/* ── Header ── */}
      <div className="px-4 pt-4 pb-3 border-b border-gray-100 shrink-0">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-[11px] text-gray-400 hover:text-gray-700 mb-3 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Generate
        </button>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#E8F4FD] flex items-center justify-center text-[#0176D3] shrink-0">
            <FormatIcon media={media} />
          </div>
          <div>
            <p className="text-[14px] font-bold text-gray-900 leading-tight">AI Creative Settings</p>
            <p className="text-[11px] text-gray-400 mt-0.5">{media} · Variation {variationIndex + 1}</p>
          </div>
        </div>
      </div>

      {/* ── Scrollable body ── */}
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">

        {/* CONCEPT */}
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-center gap-2 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#7446e7]" />
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Concept</span>
          </div>
          <textarea
            rows={4}
            value={concept}
            onChange={(e) => setConcept(e.target.value)}
            placeholder="Describe the goal, audience, and key message…"
            className="w-full text-[12px] text-gray-700 placeholder-gray-400 border border-gray-200 rounded-xl px-3 py-2.5 resize-none focus:outline-none focus:border-[#7446e7] focus:ring-2 focus:ring-[#7446e7]/10 transition-all leading-relaxed"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="mt-2.5 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#7446e7] to-[#b57fd8] hover:opacity-90 disabled:opacity-60 text-white text-[12px] font-bold py-2.5 rounded-xl transition-opacity shadow-sm"
          >
            {isGenerating
              ? <><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating…</>
              : <><Wand2 className="w-3.5 h-3.5" /> Generate AI Suggestions</>
            }
          </button>
        </div>

        <div className="mx-4 h-px bg-gray-100" />

        {/* TONE */}
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-2.5">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Tone</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TONES.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => toggleTone(id)}
                className={`text-[11px] px-3 py-1.5 rounded-full border font-medium transition-all ${
                  activeTones.includes(id)
                    ? "bg-[#7446e7]/10 border-[#7446e7]/30 text-[#7446e7]"
                    : "border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-4 h-px bg-gray-100" />

        {/* AI SUGGESTIONS */}
        <AnimatePresence>
          {generated && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="px-4 py-3 space-y-2.5"
            >
              <div className="flex items-center gap-2 mb-1">
                <Wand2 className="w-3.5 h-3.5 text-[#0176D3]" />
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">AI Suggestions</span>
              </div>

              <SuggestionGroup
                icon={<LayoutTemplate className="w-3.5 h-3.5" />}
                label="Structure"
                accentColor="bg-violet-100 text-violet-600"
                items={SUGGESTIONS.structure}
                onApply={(t) => onOverrideChange("structure", t)}
              />
              <SuggestionGroup
                icon={<Type className="w-3.5 h-3.5" />}
                label="Headlines"
                accentColor="bg-blue-100 text-blue-600"
                items={SUGGESTIONS.headlines}
                onApply={(t) => onOverrideChange("headline", t)}
              />
              <SuggestionGroup
                icon={<MousePointerClick className="w-3.5 h-3.5" />}
                label="CTA"
                accentColor="bg-emerald-100 text-emerald-600"
                items={SUGGESTIONS.ctas}
                onApply={(t) => onOverrideChange("cta", t)}
              />
              <SuggestionGroup
                icon={<MessageSquare className="w-3.5 h-3.5" />}
                label="Body Copy"
                accentColor="bg-orange-100 text-orange-600"
                items={SUGGESTIONS.copy}
                onApply={(t) => onOverrideChange("copy", t)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Footer ── */}
      <div className="px-4 py-3 border-t border-gray-100 shrink-0">
        <p className="text-[11px] text-gray-400 text-center leading-relaxed">
          Click any element on the canvas to edit it directly
        </p>
      </div>
    </div>
  );
}
