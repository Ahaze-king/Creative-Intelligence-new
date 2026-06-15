"use client";

import { useState, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Bold, Italic, Underline, Link2, AlignLeft,
  List, Copy, Trash2, MoreHorizontal, Move, Plus,
  Type, Image as ImageIcon, Minus, Share2, LayoutGrid,
  ChevronDown, ArrowUp, ArrowDown, Wand2, HelpCircle,
} from "lucide-react";
import MediaPickerModal from "./MediaPickerModal";

// ── Types ─────────────────────────────────────────────────────────────────────
type BlockType = "image" | "text" | "button" | "divider" | "social" | "section";

interface Block {
  id: string;
  type: BlockType;
  content: Record<string, string>;
}

type Device = "desktop" | "tablet" | "mobile";

interface Props {
  imageUrl: string;
  overrides: Record<string, string>;
  variation: number;
  device?: Device;
}

const VARIATIONS = [
  {
    headline: "Trends in Generative AI for Sales — Download Free",
    copy: "79% of top sellers use AI. Are you one of them? See how Agentforce drives pipeline, closes gaps, and keeps your team one step ahead.",
    cta: "Download the Report",
    subject: "Hot take: 79% of top sellers now use AI agents",
  },
  {
    headline: "Is Your Sales Team Flying Blind? Agentforce Knows.",
    copy: "Outdated CRM data kills deals. Agentforce autonomously surfaces hot leads, updates records in real time, and keeps your reps focused on what matters — closing.",
    cta: "See It in Action",
    subject: "Your CRM data is lying to you — Agentforce fixes that",
  },
  {
    headline: "35% Faster Deal Cycles. Zero Extra Headcount.",
    copy: "Companies running Agentforce report shorter sales cycles and higher quota attainment. Read the State of Sales report to see the AI advantage.",
    cta: "Read the Report",
    subject: "35% faster deal cycles — here's the proof",
  },
];

// ── AI Text Creator Modal (portal) ───────────────────────────────────────────
const TOPICS = ["Service intro", "Product highlight", "Event promo", "Newsletter", "Follow-up", "Announcement", "Case study"];
const MOCK_OPTIONS = [
  "Discover the latest in generative AI with Salesforce, where we bring you the freshest trends that are transforming sales teams. Our innovative Agentforce technology employs autonomous AI agents to seamlessly close pipeline gaps and provide crucial insights, empowering your CRM to remain at the forefront of efficiency and effectiveness.",
  "At Salesforce, we're excited to unveil the newest trends in generative AI! Experience how our groundbreaking Agentforce is revolutionizing sales operations by utilizing autonomous AI agents that not only keep your CRM ahead of the curve but also enhance productivity by closing gaps and surfacing vital insights.",
  "The future of sales is here. Agentforce by Salesforce delivers real-time intelligence that transforms how your team works — surfacing the right leads, at the right time, with the right message. Don't just keep up. Lead.",
];

function AITextCreatorModal({ onClose, onApply }: { onClose: () => void; onApply: (text: string) => void }) {
  const [businessType, setBusinessType] = useState("CRM");
  const [businessName, setBusinessName] = useState("Salesforce");
  const [textType, setTextType] = useState<"title" | "paragraph">("paragraph");
  const [topic, setTopic] = useState("Service intro");
  const [important, setImportant] = useState(
    "Hot off the press: the freshest trends in generative AI. Discover how Agentforce is transforming the way sales teams work —"
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => { setIsGenerating(false); setGenerated(true); }, 1400);
  };

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-[16px] font-bold text-gray-900">AI Text Creator</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <MoreHorizontal className="w-5 h-5 rotate-90" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left — inputs */}
          <div className="w-[340px] shrink-0 border-r border-gray-100 overflow-y-auto p-6 space-y-5">
            {/* Business type */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-700">What&apos;s your business type?<span className="text-red-400">*</span></label>
              <input
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] text-gray-800 outline-none focus:ring-2 focus:ring-[#0176D3]/30 focus:border-[#0176D3]"
              />
            </div>

            {/* Business name */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-700">What&apos;s your business name?</label>
              <input
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] text-gray-800 outline-none focus:ring-2 focus:ring-[#0176D3]/30 focus:border-[#0176D3]"
              />
            </div>

            {/* Text type */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-700">Text type</label>
              <div className="grid grid-cols-2 border border-gray-200 rounded-xl overflow-hidden">
                {(["title", "paragraph"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTextType(t)}
                    className={`py-2.5 text-[13px] font-medium capitalize transition-colors ${
                      textType === t
                        ? "bg-[#E8F4FD] text-[#0176D3]"
                        : "bg-white text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    {t === "title" ? "Title" : "Paragraph"}
                  </button>
                ))}
              </div>
            </div>

            {/* Topic */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-700">What&apos;s the topic of this text?</label>
              <div className="relative">
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full appearance-none border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] text-gray-800 outline-none focus:ring-2 focus:ring-[#0176D3]/30 focus:border-[#0176D3] bg-white pr-8"
                >
                  {TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Important */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-700">What&apos;s important to mention?</label>
              <textarea
                rows={4}
                value={important}
                onChange={(e) => setImportant(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] text-gray-800 outline-none focus:ring-2 focus:ring-[#0176D3]/30 focus:border-[#0176D3] resize-none leading-relaxed"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2 bg-[#0176D3] hover:bg-[#0165B5] disabled:opacity-60 text-white text-[13px] font-semibold py-3 rounded-xl transition-colors"
            >
              {isGenerating ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating…</>
              ) : (
                <><Wand2 className="w-4 h-4" /> Generate Text</>
              )}
            </button>
          </div>

          {/* Right — results */}
          <div className="flex-1 overflow-y-auto p-6">
            {!generated && !isGenerating && (
              <div className="h-full flex flex-col items-center justify-center text-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#E8F4FD] flex items-center justify-center">
                  <Wand2 className="w-6 h-6 text-[#0176D3]" />
                </div>
                <p className="text-[13px] text-gray-400 max-w-[200px] leading-relaxed">Fill in the details on the left and click Generate Text</p>
              </div>
            )}

            {isGenerating && (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="space-y-2 animate-pulse">
                    <div className="h-3 bg-gray-100 rounded w-16" />
                    <div className="h-3 bg-gray-100 rounded w-full" />
                    <div className="h-3 bg-gray-100 rounded w-full" />
                    <div className="h-3 bg-gray-100 rounded w-4/5" />
                  </div>
                ))}
              </div>
            )}

            {generated && !isGenerating && (
              <div className="space-y-5">
                {MOCK_OPTIONS.map((text, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group border border-gray-100 rounded-xl p-4 hover:border-[#0176D3]/40 hover:bg-[#F8FBFF] transition-colors cursor-pointer"
                  >
                    <p className="text-[12px] text-gray-400 font-medium mb-2">Option {i + 1}</p>
                    <p className="text-[13px] text-gray-700 leading-relaxed">{text}</p>
                    <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => { onApply(text); onClose(); }}
                        className="flex items-center gap-1.5 bg-[#0176D3] hover:bg-[#0165B5] text-white text-[12px] font-semibold px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Apply
                      </button>
                      <button className="text-[12px] font-medium text-gray-400 hover:text-gray-600 px-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                        Use this text →
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-6 py-3 text-center">
          <p className="text-[11px] text-gray-400">AI can make mistakes, double-check the results are accurate before using them.</p>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

// ── Rich text toolbar (portal) ────────────────────────────────────────────────
function RichToolbar({ rect, onClose, onApplyText }: { rect: DOMRect; onClose: () => void; onApplyText: (text: string) => void }) {
  const [activeTab, setActiveTab] = useState<"edit" | "ai">("edit");
  const [showAICreator, setShowAICreator] = useState(false);

  // Position above the block; if too close to top, place below instead
  const toolbarHeight = 44;
  const rawTop = rect.top - toolbarHeight - 8;
  const top = rawTop < 8 ? rect.bottom + 8 : rawTop;
  const left = Math.max(8, rect.left);
  const maxWidth = Math.min(rect.width + 80, window.innerWidth - left - 8);

  return (
    <>
      {createPortal(
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.15 }}
          className="fixed z-[9999] bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden"
          style={{ top, left, minWidth: 560, maxWidth }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Tab row */}
          <div className="flex items-center border-b border-gray-100">
            <div className="flex">
              <button
                onClick={() => setActiveTab("edit")}
                className={`px-4 py-2.5 text-[13px] font-medium transition-colors border-b-2 ${
                  activeTab === "edit"
                    ? "text-gray-900 border-gray-900"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                Edit Text
              </button>
              <button
                onClick={() => setActiveTab("ai")}
                className={`px-4 py-2.5 text-[13px] font-medium transition-colors border-b-2 flex items-center gap-1.5 ${
                  activeTab === "ai"
                    ? "text-[#0176D3] border-[#0176D3]"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                <Wand2 className="w-3.5 h-3.5" />
                Generate Text with AI
              </button>
            </div>

            <div className="w-px h-5 bg-gray-200 mx-1" />

            <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors" title="Move up">
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors" title="Move down">
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <div className="w-px h-5 bg-gray-200 mx-1" />
            <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors" title="Move"><Move className="w-3.5 h-3.5" /></button>
            <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors" title="Link"><Link2 className="w-3.5 h-3.5" /></button>
            <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors" title="Help"><HelpCircle className="w-3.5 h-3.5" /></button>
            <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors" title="More"><MoreHorizontal className="w-3.5 h-3.5" /></button>
          </div>

          {/* Tab content */}
          {activeTab === "edit" ? (
            <div className="flex items-center px-2 py-1.5 gap-0.5">
              <button className="flex items-center gap-1 text-[12px] text-gray-700 px-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
                Normal Text <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>
              <button className="flex items-center gap-1 text-[12px] text-gray-700 px-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                SF Pro <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>
              <button className="flex items-center gap-1 text-[12px] text-gray-700 px-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                12 <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>
              <div className="w-px h-5 bg-gray-200 mx-0.5" />
              {[
                { icon: <Bold className="w-3.5 h-3.5" />, title: "Bold" },
                { icon: <Italic className="w-3.5 h-3.5" />, title: "Italic" },
                { icon: <Underline className="w-3.5 h-3.5" />, title: "Underline" },
                { icon: <span className="text-[13px] font-bold text-[#0176D3]">A</span>, title: "Color" },
              ].map(({ icon, title }) => (
                <button key={title} title={title} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors">{icon}</button>
              ))}
              <div className="w-px h-5 bg-gray-200 mx-0.5" />
              <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 flex items-center gap-0.5 transition-colors">
                <AlignLeft className="w-3.5 h-3.5" /><ChevronDown className="w-2.5 h-2.5 text-gray-400" />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"><List className="w-3.5 h-3.5" /></button>
              <div className="w-px h-5 bg-gray-200 mx-0.5" />
              <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors" title="Copy"><Copy className="w-3.5 h-3.5" /></button>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors" title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          ) : (
            /* ── AI tab: quick prompt + open full creator ── */
            <div className="px-3 py-2.5 flex items-center gap-2">
              <button
                onClick={() => setShowAICreator(true)}
                className="flex items-center gap-2 flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-left hover:border-[#0176D3]/40 transition-colors"
              >
                <Wand2 className="w-3.5 h-3.5 text-[#0176D3] shrink-0" />
                <span className="text-[12px] text-gray-400">Describe what you want to generate…</span>
              </button>
              <button
                onClick={() => setShowAICreator(true)}
                className="flex items-center gap-1.5 bg-[#0176D3] hover:bg-[#0165B5] text-white text-[12px] font-semibold px-3 py-2 rounded-xl transition-colors whitespace-nowrap"
              >
                <Wand2 className="w-3.5 h-3.5" /> Generate
              </button>
            </div>
          )}
        </motion.div>,
        document.body
      )}

      {/* AI Text Creator modal */}
      <AnimatePresence>
        {showAICreator && (
          <AITextCreatorModal
            onClose={() => setShowAICreator(false)}
            onApply={(text) => { onApplyText(text); setShowAICreator(false); }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ── Add block menu ────────────────────────────────────────────────────────────
const ADD_TYPES = [
  { type: "text" as BlockType,    icon: <Type className="w-5 h-5" />,        label: "Text Box",     color: "text-[#116DFF] bg-[#116DFF]/10" },
  { type: "button" as BlockType,  icon: <span className="text-[11px] font-bold">BTN</span>, label: "Button", color: "text-white bg-[#116DFF]" },
  { type: "image" as BlockType,   icon: <ImageIcon className="w-5 h-5" />,   label: "Image",        color: "text-white bg-[#116DFF]" },
  { type: "section" as BlockType, icon: <LayoutGrid className="w-5 h-5" />,  label: "Section",      color: "text-[#116DFF] bg-[#116DFF]/10" },
  { type: "social" as BlockType,  icon: <Share2 className="w-5 h-5" />,      label: "Social Links", color: "text-[#116DFF] bg-[#116DFF]/10" },
  { type: "divider" as BlockType, icon: <Minus className="w-5 h-5" />,       label: "Divider",      color: "text-[#116DFF] bg-[#116DFF]/10" },
];

function AddMenu({ onAdd, onClose }: { onAdd: (type: BlockType) => void; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -4 }}
      transition={{ duration: 0.15 }}
      className="absolute left-1/2 -translate-x-1/2 top-8 z-50 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 w-[240px]"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="grid grid-cols-3 gap-3">
        {ADD_TYPES.map(({ type, icon, label, color }) => (
          <button
            key={type}
            onClick={() => { onAdd(type); onClose(); }}
            className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
              {icon}
            </div>
            <span className="text-[10px] text-gray-600 font-medium text-center leading-tight">{label}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

// ── Individual block ──────────────────────────────────────────────────────────
function EmailBlock({
  block, imageUrl, isSelected, onSelect, onDelete, onAddAfter, onReplaceImage, onApplyText,
}: {
  block: Block; imageUrl: string; isSelected: boolean;
  onSelect: () => void; onDelete: () => void;
  onAddAfter: (type: BlockType) => void;
  onReplaceImage: () => void;
  onApplyText: (text: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [toolbarRect, setToolbarRect] = useState<DOMRect | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect();
    if (ref.current && (block.type === "text" || block.type === "button")) {
      setToolbarRect(ref.current.getBoundingClientRect());
    } else {
      setToolbarRect(null);
    }
  };

  const renderContent = () => {
    switch (block.type) {
      case "image":
        return (
          <div className="w-full overflow-hidden bg-gray-100 relative">
            <Image src={imageUrl} alt="Hero" width={0} height={0} sizes="600px" className="w-full h-auto block" />
            {isSelected && (
              <div className="absolute inset-0 bg-[#116DFF]/10 flex items-center justify-center">
                <button
                  onClick={(e) => { e.stopPropagation(); onReplaceImage(); }}
                  className="bg-white/90 hover:bg-white rounded-xl px-4 py-2 text-[12px] font-semibold text-[#116DFF] flex items-center gap-2 shadow-md transition-colors"
                >
                  <ImageIcon className="w-4 h-4" /> Click to replace image
                </button>
              </div>
            )}
          </div>
        );
      case "text":
        return (
          <div className="px-8 py-5 text-center">
            <p className="text-[22px] font-bold text-gray-900 leading-snug mb-3">
              {block.content.headline}
            </p>
            <p className="text-[14px] text-gray-600 leading-relaxed">
              {block.content.copy}
            </p>
          </div>
        );
      case "button":
        return (
          <div className="px-8 py-4 flex justify-center">
            <button className="bg-[#0176D3] hover:bg-[#0165B5] text-white text-[14px] font-bold px-8 py-3 rounded-lg transition-colors">
              {block.content.cta} →
            </button>
          </div>
        );
      case "divider":
        return <div className="px-8 py-3"><div className="h-px bg-gray-200" /></div>;
      case "social":
        return (
          <div className="px-8 py-4 flex justify-center gap-4">
            {["LinkedIn", "Twitter", "Facebook", "Instagram"].map((s) => (
              <button key={s} className="text-[11px] text-gray-500 hover:text-[#0176D3] transition-colors">{s}</button>
            ))}
          </div>
        );
      case "section":
        return (
          <div className="px-8 py-5 grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg h-20 flex items-center justify-center text-[12px] text-gray-400">Column 1</div>
            <div className="bg-gray-50 rounded-lg h-20 flex items-center justify-center text-[12px] text-gray-400">Column 2</div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative group/block">
      {/* Block container — image blocks use outline (no layout shift), others use border */}
      <div
        ref={ref}
        onClick={handleSelect}
        className={`relative cursor-pointer transition-all ${
          block.type === "image"
            ? isSelected
              ? "outline outline-2 outline-[#116DFF]"
              : "outline outline-2 outline-transparent hover:outline-gray-300"
            : isSelected
              ? "border-2 border-[#116DFF]"
              : "border-2 border-dashed border-transparent hover:border-gray-300"
        }`}
      >
        {renderContent()}

        {/* Resize handles (selected only) */}
        {isSelected && (
          <>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#116DFF] z-30" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#116DFF] z-30" />
          </>
        )}
      </div>

      {/* Rich toolbar for text/button blocks */}
      <AnimatePresence>
        {isSelected && toolbarRect && (
          <RichToolbar rect={toolbarRect} onClose={onDelete} onApplyText={onApplyText} />
        )}
      </AnimatePresence>

      {/* Add block "+" row (shows on hover or selected) */}
      <div className={`relative flex items-center justify-center py-1 transition-opacity ${
        isSelected ? "opacity-100" : "opacity-0 group-hover/block:opacity-100"
      }`}>
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gray-200" />
        <button
          onClick={(e) => { e.stopPropagation(); setShowAdd(!showAdd); }}
          className="relative z-10 w-6 h-6 rounded-full bg-[#116DFF] text-white flex items-center justify-center shadow-md hover:bg-[#0052CC] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>

        <AnimatePresence>
          {showAdd && (
            <AddMenu onAdd={onAddAfter} onClose={() => setShowAdd(false)} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ── Main EmailEditor ──────────────────────────────────────────────────────────
export default function EmailEditor({ imageUrl, overrides, variation, device = "desktop" }: Props) {
  const v = VARIATIONS[variation % VARIATIONS.length];
  const o = (key: string) => overrides[key] ?? (v as Record<string, string>)[key] ?? "";

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [heroImage, setHeroImage] = useState(imageUrl);
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [blocks, setBlocks] = useState<Block[]>([
    { id: "hero", type: "image", content: {} },
    { id: "content", type: "text", content: { headline: o("headline"), copy: o("copy") } },
    { id: "cta", type: "button", content: { cta: o("cta") } },
    { id: "divider1", type: "divider", content: {} },
    { id: "social", type: "social", content: {} },
  ]);

  const addBlockAfter = (afterId: string, type: BlockType) => {
    const newBlock: Block = {
      id: `block-${Date.now()}`,
      type,
      content: type === "text" ? { headline: "New Headline", copy: "Add your text here..." }
              : type === "button" ? { cta: "Click Here" }
              : {},
    };
    setBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === afterId);
      const next = [...prev];
      next.splice(idx + 1, 0, newBlock);
      return next;
    });
  };

  const deleteBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
    setSelectedId(null);
  };

  const applyTextToBlock = (id: string, text: string) => {
    setBlocks((prev) => prev.map((b) => {
      if (b.id !== id) return b;
      // For button blocks update cta, for text blocks update copy
      const key = b.type === "button" ? "cta" : "copy";
      return { ...b, content: { ...b.content, [key]: text } };
    }));
  };

  // ── Device config ────────────────────────────────────────────────────────────
  const emailWidth = device === "mobile" ? 320 : device === "tablet" ? 460 : 600;

  // The actual email paper (shared across all devices)
  const emailPaper = (
    <motion.div
      key={device}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className="bg-white shadow-[0_4px_24px_rgba(0,0,0,0.12)] overflow-hidden"
      style={{ width: emailWidth }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Email chrome header */}
      <div className="bg-gray-50 border-b border-gray-200 px-5 py-3">
        <div className="flex items-center gap-1.5 mb-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" /><div className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="space-y-1">
          <p className="text-[11px] text-gray-500"><span className="text-gray-400">From:</span> Salesforce &lt;noreply@salesforce.com&gt;</p>
          <p className="text-[12px] text-gray-800 font-semibold"><span className="text-gray-400 font-normal">Subject: </span>{o("subject") || o("headline")}</p>
        </div>
      </div>

      {/* Brand header */}
      <div className="bg-[#032D60] px-8 py-4 flex items-center gap-3">
        <div className="w-7 h-7 flex items-center justify-center">
          <svg viewBox="0 0 61 42" className="w-full h-full" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M25.524 4.654C27.514 2.676 30.207 1.396 33.251 1.396c3.981 0 7.494 2.21 9.367 5.468a16.71 16.71 0 0 1 5.269-1.163C55.146 5.7 61 11.518 61 18.731c0 7.213-5.854 13.031-13.113 13.031-.937 0-1.756-.117-2.576-.233-1.639 2.909-4.8 4.886-8.43 4.886-1.522 0-2.927-.349-4.215-.931C31.027 39.324 27.163 42 22.597 42c-4.683 0-8.781-2.908-10.303-7.097a11.03 11.03 0 0 1-2.107.233C4.566 35.136 0 30.598 0 25.014c0-3.723 1.99-6.981 5.035-8.726a14.73 14.73 0 0 1-.586-4.657C4.449 5.54 9.367.35 15.923.35c4.098.117 7.494 1.862 9.601 4.304" fill="#00A1E0"/></svg>
        </div>
        <p className="text-white font-bold text-[16px] tracking-wide">salesforce</p>
      </div>

      {/* Editable blocks */}
      {blocks.map((block) => (
        <EmailBlock
          key={block.id}
          block={{ ...block, content: { headline: o("headline"), copy: o("copy"), cta: o("cta"), ...block.content } }}
          imageUrl={heroImage}
          isSelected={selectedId === block.id}
          onSelect={() => setSelectedId(block.id)}
          onDelete={() => deleteBlock(block.id)}
          onAddAfter={(type) => addBlockAfter(block.id, type)}
          onReplaceImage={() => setShowMediaPicker(true)}
          onApplyText={(text) => applyTextToBlock(block.id, text)}
        />
      ))}

      {/* Footer */}
      <div className="bg-gray-50 border-t border-gray-100 px-8 py-4 text-center">
        <p className="text-[10px] text-gray-400">© 2024 Salesforce, Inc. · 415 Mission St, San Francisco, CA 94105</p>
        <p className="text-[10px] text-[#0176D3] mt-1">Unsubscribe · Privacy Policy · Manage Preferences</p>
      </div>
    </motion.div>
  );

  return (
    <div
      className="flex-1 overflow-auto bg-[#F4F5F8] flex items-start justify-center py-8 px-4"
      onClick={() => setSelectedId(null)}
    >
      <AnimatePresence mode="wait">
        {device === "desktop" && (
          <motion.div key="desktop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-0">
            {/* Browser chrome */}
            <div className="bg-[#EAECF0] rounded-t-2xl shadow-xl overflow-hidden" style={{ width: 760 }}>
              {/* Browser top bar */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#F5F5F5] border-b border-gray-200">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 mx-3 bg-white border border-gray-200 rounded-full px-3 py-1 text-[11px] text-gray-400 text-center">
                  mail.google.com
                </div>
              </div>
              {/* Gmail-like inbox chrome */}
              <div className="bg-white flex" style={{ minHeight: 80 }}>
                <div className="w-48 bg-[#F6F8FC] border-r border-gray-200 p-3 space-y-1 shrink-0">
                  {["Inbox", "Starred", "Sent", "Drafts", "More"].map((item, i) => (
                    <div key={item} className={`text-[11px] px-3 py-1.5 rounded-full ${i === 0 ? "bg-[#D3E3FD] font-semibold text-blue-800" : "text-gray-500"}`}>{item}</div>
                  ))}
                </div>
                <div className="flex-1 p-4 flex flex-col items-center overflow-auto">
                  {emailPaper}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {device === "tablet" && (
          <motion.div key="tablet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
            {/* Tablet frame */}
            <div className="relative bg-[#1A1A1A] rounded-[28px] p-3 shadow-2xl" style={{ width: 540 }}>
              {/* Camera */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#333]" />
              {/* Screen */}
              <div className="bg-white rounded-[18px] overflow-hidden" style={{ height: 680 }}>
                {/* Status bar */}
                <div className="flex items-center justify-between px-4 py-1.5 bg-white border-b border-gray-100">
                  <span className="text-[10px] text-gray-500">9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2 border border-gray-400 rounded-sm"><div className="w-3/4 h-full bg-gray-400 rounded-sm" /></div>
                  </div>
                </div>
                {/* Mail app chrome */}
                <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-100 bg-gray-50">
                  <div className="text-[11px] font-semibold text-blue-500">← Mail</div>
                  <div className="flex-1 text-center text-[12px] font-semibold text-gray-800 truncate">
                    {o("subject") || o("headline")}
                  </div>
                </div>
                <div className="overflow-auto h-full flex flex-col items-center py-4 bg-[#F4F5F8]">
                  {emailPaper}
                </div>
              </div>
              {/* Home bar */}
              <div className="flex justify-center mt-2">
                <div className="w-20 h-1 bg-white/30 rounded-full" />
              </div>
            </div>
          </motion.div>
        )}

        {device === "mobile" && (
          <motion.div key="mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
            {/* Phone frame */}
            <div className="relative bg-[#1A1A1A] rounded-[44px] p-3 shadow-2xl" style={{ width: 360 }}>
              {/* Notch */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#1A1A1A] rounded-b-2xl z-10 flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#333]" />
              </div>
              {/* Screen */}
              <div className="bg-white rounded-[34px] overflow-hidden" style={{ height: 720 }}>
                {/* Status bar */}
                <div className="flex items-center justify-between px-5 pt-8 pb-1">
                  <span className="text-[11px] font-semibold">9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="text-[10px] text-gray-500">●●●●</div>
                    <div className="w-5 h-2.5 border border-gray-400 rounded-sm"><div className="w-3/4 h-full bg-gray-400 rounded-sm" /></div>
                  </div>
                </div>
                {/* Mail header */}
                <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-100">
                  <div className="text-[12px] font-semibold text-blue-500">← Back</div>
                  <div className="flex-1 text-[12px] font-semibold text-gray-800 text-center truncate">Inbox</div>
                  <div className="text-[12px] text-blue-500">⋯</div>
                </div>
                {/* Sender row */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-[#032D60] flex items-center justify-center text-white text-[10px] font-bold shrink-0">SF</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-gray-900">Salesforce</p>
                    <p className="text-[10px] text-gray-500 truncate">{o("subject") || o("headline")}</p>
                  </div>
                  <span className="text-[10px] text-gray-400 shrink-0">Now</span>
                </div>
                {/* Email content */}
                <div className="overflow-auto flex flex-col items-center py-3 bg-[#F4F5F8]" style={{ height: 580 }}>
                  {emailPaper}
                </div>
              </div>
              {/* Home bar */}
              <div className="flex justify-center mt-2">
                <div className="w-24 h-1 bg-white/30 rounded-full" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Media picker modal */}
      <AnimatePresence>
        {showMediaPicker && (
          <MediaPickerModal
            onClose={() => setShowMediaPicker(false)}
            onSelect={(url) => { setHeroImage(url); setShowMediaPicker(false); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
