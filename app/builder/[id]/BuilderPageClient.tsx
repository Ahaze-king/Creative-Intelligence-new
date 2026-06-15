"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Sparkles, Save, Share2, PenLine } from "lucide-react";
import { creatives } from "@/lib/mockData";
import BuilderLeftPanel from "@/components/builder/BuilderLeftPanel";
import BuilderEditPanel from "@/components/builder/BuilderEditPanel";
import BuilderToolbar from "@/components/builder/BuilderToolbar";
import BrandSummaryModal from "@/components/builder/BrandSummaryModal";
import ImageCanvas from "@/components/builder/ImageCanvas";
import PromptBar from "@/components/builder/PromptBar";

const AI_SUGGESTIONS = [
  "Add Einstein's character in the bottom-right corner with the Salesforce dark teal background — this visual formula drives 41% higher CTR than text-only B2B ads on LinkedIn.",
  "Lead with a bold stat headline: '79% of sellers say sales are up with AI' — specific percentages outperform generic claims by 36% in B2B paid social. Keep the Astro mascot visible.",
  "Embed a product UI screenshot showing Agentforce agents in action — prospects who see the product in the ad convert 2.4× better than those who see only a branding message.",
];

export default function BuilderPageClient() {
  const params = useParams();
  const router = useRouter();
  const creative = creatives.find((c) => c.id === params.id) || creatives[0];

  const [segment, setSegment]           = useState("Sales Leaders & VPs");
  const [media, setMedia]               = useState("Meta Ads");
  const [iterations, setIterations]     = useState(4);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationCount, setGenerationCount] = useState(0);
  const [aiSuggestionIndex, setAiSuggestionIndex] = useState(0);

  const [selectedCard, setSelectedCard] = useState(0);
  const [isEditMode, setIsEditMode]     = useState(false);
  const [contentOverride, setContentOverride] = useState<Record<string, string>>({});

  const handleGenerate = (prompt?: string) => {
    setIsGenerating(true);
    if (prompt) {
      setContentOverride((prev) => ({ ...prev, headline: prompt, long: prompt }));
    }
    setTimeout(() => {
      setIsGenerating(false);
      setGenerationCount((c) => c + 1);
    }, 3000);
  };

  const handleAddToPrompt = () => {
    setAiSuggestionIndex((i) => (i + 1) % AI_SUGGESTIONS.length);
  };

  const handleCardSelect = (index: number) => {
    setSelectedCard(index);
    setContentOverride({});
  };

  const handleCardApply = (index: number) => {
    setSelectedCard(index);
    setContentOverride({});
    setIsEditMode(true);
  };

  const handleOverrideChange = (key: string, value: string) => {
    setContentOverride((prev) => ({ ...prev, [key]: value }));
  };

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showBrandSummary, setShowBrandSummary] = useState(false);

  const handleFocusField = (key: string) => {
    if (!isEditMode) {
      setIsEditMode(true);
      setContentOverride({});
    }
    setFocusedField(key);
    setTimeout(() => setFocusedField(null), 1200);
  };

  return (
    <motion.div
      className="flex flex-col bg-surface text-gray-800 h-screen"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Builder Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-gray-200 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => isEditMode ? setIsEditMode(false) : router.back()}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {isEditMode ? "Back to Generate" : "Back"}
          </button>
          <div className="w-px h-4 bg-gray-200" />
          <div className="flex items-center gap-1">
            <button
              onClick={() => router.push(`/creative/${creative.id}`)}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 px-3 py-1.5 rounded transition-colors"
            >
              {creative.title.slice(0, 20)}...
            </button>
            <div className="w-px h-3 bg-gray-200" />
            <div className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
              isEditMode
                ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                : "bg-ai-500/10 border border-ai-500/20 text-ai-600"
            }`}>
              {isEditMode ? <PenLine className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
              {isEditMode ? `Editing Variation ${selectedCard + 1}` : "Creative Studio"}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowBrandSummary(true)}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
          >
            <svg viewBox="0 0 61 42" className="w-3.5 h-3 fill-current text-[#00A1E0]"><path fillRule="evenodd" clipRule="evenodd" d="M25.524 4.654C27.514 2.676 30.207 1.396 33.251 1.396c3.981 0 7.494 2.21 9.367 5.468a16.71 16.71 0 0 1 5.269-1.163C55.146 5.7 61 11.518 61 18.731c0 7.213-5.854 13.031-13.113 13.031-.937 0-1.756-.117-2.576-.233-1.639 2.909-4.8 4.886-8.43 4.886-1.522 0-2.927-.349-4.215-.931C31.027 39.324 27.163 42 22.597 42c-4.683 0-8.781-2.908-10.303-7.097a11.03 11.03 0 0 1-2.107.233C4.566 35.136 0 30.598 0 25.014c0-3.723 1.99-6.981 5.035-8.726a14.73 14.73 0 0 1-.586-4.657C4.449 5.54 9.367.35 15.923.35c4.098.117 7.494 1.862 9.601 4.304" /></svg>
            Brand Summary
          </button>
          <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
          <button className="flex items-center gap-1.5 btn-ai text-xs py-1.5">
            <Save className="w-3.5 h-3.5" />
            Save Creative
          </button>
        </div>
      </div>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left panel — animate between Generate and Edit */}
        <AnimatePresence mode="wait">
          {isEditMode ? (
            <motion.div
              key="edit"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <BuilderEditPanel
                media={media}
                variationIndex={selectedCard}
                overrides={contentOverride}
                focusedField={focusedField}
                onOverrideChange={handleOverrideChange}
                onBack={() => setIsEditMode(false)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="generate"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <BuilderLeftPanel
                segment={segment}
                media={media}
                iterations={iterations}
                aiSuggestion={AI_SUGGESTIONS[aiSuggestionIndex]}
                onSegmentChange={setSegment}
                onMediaChange={setMedia}
                onIterationsChange={setIterations}
                onAddToPrompt={handleAddToPrompt}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Canvas */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <ImageCanvas
            creative={creative}
            isGenerating={isGenerating}
            generationCount={generationCount}
            iterations={iterations}
            media={media}
            selectedCard={selectedCard}
            isEditMode={isEditMode}
            onCardSelect={handleCardSelect}
            onCardApply={handleCardApply}
            onFocusField={handleFocusField}
            contentOverride={contentOverride}
            onCompareModeChange={() => {}}
          />

          {!isEditMode && (
            <PromptBar
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              segment={segment}
              media={media}
              iterations={iterations}
            />
          )}
        </div>

        {/* Narrow icon toolbar — far right */}
        <BuilderToolbar />
      </div>

      {/* Brand Summary modal */}
      {showBrandSummary && (
        <BrandSummaryModal onClose={() => setShowBrandSummary(false)} />
      )}
    </motion.div>
  );
}
