"use client";

import { useRef, useState } from "react";
import { Sparkles, ImagePlus, X, Loader2 } from "lucide-react";

interface Props {
  onGenerate: (prompt: string, image?: File) => void;
  isGenerating: boolean;
  segment: string;
  media: string;
  iterations: number;
}

export default function PromptBar({ onGenerate, isGenerating, segment, media, iterations }: Props) {
  const [prompt, setPrompt] = useState("");
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [chips, setChips] = useState(() => [
    { id: "segment", label: segment },
    { id: "media", label: media },
    { id: "iterations", label: `${iterations} Iterations` },
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedImage(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setUploadedImage(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeChip = (id: string) => {
    setChips((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSubmit = () => {
    if (isGenerating || !prompt.trim()) return;
    setChips((prev) => [...prev, { id: `prompt-${Date.now()}`, label: prompt.trim() }]);
    onGenerate(prompt.trim(), uploadedImage ?? undefined);
    setPrompt("");
  };

  return (
    <div className="shrink-0 bg-white border-t border-gray-200 px-4 py-3">
      <div className="rounded-xl border border-ai-300/60 bg-gray-50/60 px-3 py-2.5 flex items-center gap-3">

        {/* Add Image button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="shrink-0 flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 bg-white hover:bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-lg font-medium transition-colors"
        >
          <ImagePlus className="w-3.5 h-3.5" />
          Add Image
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
        />

        {/* Image preview thumbnail */}
        {previewUrl && (
          <div className="relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="upload preview"
              className="w-8 h-8 rounded-md object-cover border border-gray-200"
            />
            <button
              onClick={handleRemoveImage}
              className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-gray-500 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <X className="w-2 h-2 text-white" />
            </button>
          </div>
        )}

        {/* Input + chips */}
        <div className="flex-1 flex flex-col gap-1.5 min-w-0">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Describe the image you want to generate"
            className="text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none w-full"
          />
          {chips.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {chips.map((chip) => {
                const isPrompt = chip.id.startsWith("prompt-");
                return (
                  <span
                    key={chip.id}
                    className={`inline-flex items-center gap-1 text-xs rounded-full px-2.5 py-0.5 ${
                      isPrompt
                        ? "text-ai-700 bg-ai-50 border border-ai-200 font-medium"
                        : "text-gray-600 bg-white border border-gray-200"
                    }`}
                  >
                    {isPrompt && <Sparkles className="w-2.5 h-2.5 text-ai-500" />}
                    {chip.label}
                    <button
                      onClick={() => removeChip(chip.id)}
                      className="text-gray-400 hover:text-gray-600 transition-colors ml-0.5"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {/* Generate button */}
        <button
          onClick={handleSubmit}
          disabled={isGenerating}
          className="shrink-0 btn-ai flex items-center gap-1.5 px-4 py-2 text-sm disabled:opacity-60"
        >
          {isGenerating ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sparkles className="w-3.5 h-3.5" />
          )}
          {isGenerating ? "Generating…" : "Generate"}
        </button>
      </div>
    </div>
  );
}
