"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  X, Search, Upload, Home, FolderOpen, Trash2,
  Sparkles, ImageIcon, CheckCircle2,
} from "lucide-react";

const AI_IMAGES = [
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

type Section = "ai" | "uploads" | "home" | "boards" | "trash";

interface Props {
  onClose: () => void;
  onSelect: (url: string) => void;
}

export default function MediaPickerModal({ onClose, onSelect }: Props) {
  const [section, setSection] = useState<Section>("ai");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const filteredImages = AI_IMAGES.filter((img) =>
    search === "" || img.toLowerCase().includes(search.toLowerCase())
  );

  const handleFileChange = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((file) => {
      const url = URL.createObjectURL(file);
      setUploadedFiles((prev) => [url, ...prev]);
      setSection("uploads");
      setSelected(url);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    handleFileChange(e.dataTransfer.files);
  };

  const handleConfirm = () => {
    if (selected) {
      onSelect(selected);
      onClose();
    }
  };

  const sidebarItems: { id: Section; icon: React.ReactNode; label: string; sub?: boolean }[] = [
    { id: "home",    icon: <Home className="w-4 h-4" />,        label: "Home" },
    { id: "uploads", icon: <FolderOpen className="w-4 h-4" />,  label: "My Uploads" },
    { id: "boards",  icon: <ImageIcon className="w-4 h-4" />,   label: "My Boards" },
    { id: "trash",   icon: <Trash2 className="w-4 h-4" />,      label: "Trash" },
    { id: "ai",      icon: <Sparkles className="w-4 h-4" />,    label: "AI Generated", sub: true },
  ];

  const currentImages = section === "uploads" ? uploadedFiles : section === "ai" ? filteredImages : [];
  const sectionTitle = section === "ai" ? "AI Generated Images" : section === "uploads" ? "My Uploads" : section === "home" ? "Home" : section === "boards" ? "My Boards" : "Trash";
  const sectionSub = section === "ai" ? "Images generated from your prompts and brand guidelines." : section === "uploads" ? "Files you've uploaded to this project." : "Select a section from the sidebar.";

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Modal */}
        <motion.div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden"
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="text-[15px] font-semibold text-gray-900">Choose Media File</h2>
            <div className="flex items-center gap-2">
              <button className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
                <span className="text-[13px] font-medium">?</span>
              </button>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex flex-1 min-h-0">
            {/* ── Sidebar ── */}
            <div className="w-40 shrink-0 border-r border-gray-100 flex flex-col bg-gray-50/50 py-3 px-2">
              {/* Upload button */}
              <button
                onClick={() => fileRef.current?.click()}
                className="flex items-center gap-1.5 w-full bg-[#116DFF] hover:bg-[#0052CC] text-white text-[12px] font-semibold px-3 py-2 rounded-lg mb-4 transition-colors"
              >
                <Upload className="w-3.5 h-3.5 shrink-0" />
                Upload Media
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleFileChange(e.target.files)}
              />

              {/* Nav items */}
              <nav className="flex-1 space-y-0.5">
                {sidebarItems.map(({ id, icon, label, sub }) => (
                  <div key={id}>
                    {sub && <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-2 pt-3 pb-1">Explore</p>}
                    <button
                      onClick={() => setSection(id)}
                      className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[12px] transition-colors ${
                        section === id
                          ? "bg-[#116DFF]/10 text-[#116DFF] font-semibold"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {icon}
                      {label}
                      {id === "ai" && (
                        <span className="ml-auto text-[9px] bg-purple-100 text-purple-500 px-1 rounded font-semibold">AI</span>
                      )}
                    </button>
                  </div>
                ))}
              </nav>

              {/* Storage indicator (decorative) */}
              <div className="px-2 pt-4 border-t border-gray-100 mt-2">
                <p className="text-[10px] text-gray-400">0 MB of 10.0 GB used</p>
                <div className="mt-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full w-[2%] bg-[#116DFF] rounded-full" />
                </div>
              </div>
            </div>

            {/* ── Main content ── */}
            <div className="flex-1 flex flex-col min-w-0 bg-white">
              {/* Search */}
              <div className="px-4 pt-4 pb-3">
                <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 focus-within:border-[#116DFF] transition-colors">
                  <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search for business, fashion, fitness & more..."
                    className="flex-1 text-[13px] text-gray-700 placeholder-gray-400 bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              {/* Section header + filters */}
              <div className="px-4 pb-3">
                <h3 className="text-[14px] font-semibold text-gray-900">{sectionTitle}</h3>
                <p className="text-[12px] text-gray-400 mt-0.5">{sectionSub}</p>
                {(section === "ai" || section === "uploads") && (
                  <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                    {["Images", "All Categories", "Orientation", "Color"].map((f) => (
                      <button
                        key={f}
                        className="text-[11px] border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full hover:border-gray-400 transition-colors flex items-center gap-1"
                      >
                        {f} <span className="text-gray-400">▾</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Image grid / Upload dropzone */}
              <div className="flex-1 overflow-y-auto px-4 pb-4">
                {(section === "ai" || section === "uploads") && currentImages.length > 0 ? (
                  <div className="grid grid-cols-4 gap-2">
                    {currentImages.map((src) => (
                      <button
                        key={src}
                        onClick={() => setSelected(src === selected ? null : src)}
                        className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                          selected === src
                            ? "border-[#116DFF] shadow-md"
                            : "border-transparent hover:border-gray-300"
                        }`}
                      >
                        <Image src={src} alt="" fill className="object-cover" sizes="200px" />
                        {selected === src && (
                          <div className="absolute inset-0 bg-[#116DFF]/20 flex items-center justify-center">
                            <CheckCircle2 className="w-6 h-6 text-[#116DFF] drop-shadow-md" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (section === "uploads" && uploadedFiles.length === 0) || section === "home" || section === "boards" || section === "trash" ? (
                  /* Drop zone */
                  <div
                    onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileRef.current?.click()}
                    className={`flex-1 h-full min-h-[280px] flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                      dragging ? "border-[#116DFF] bg-[#116DFF]/5" : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                      <Upload className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="text-center">
                      <p className="text-[13px] font-medium text-gray-700">Drop files here or click to upload</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">PNG, JPG, GIF, WEBP up to 50MB</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}
                      className="text-[12px] font-semibold text-[#116DFF] border border-[#116DFF] px-4 py-1.5 rounded-full hover:bg-[#116DFF]/5 transition-colors"
                    >
                      Browse Files
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2 px-5 py-3 border-t border-gray-100 bg-gray-50/50">
            <button
              onClick={onClose}
              className="text-[13px] text-gray-500 hover:text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={!selected}
              className={`text-[13px] font-semibold px-5 py-2 rounded-lg transition-all ${
                selected
                  ? "bg-[#116DFF] hover:bg-[#0052CC] text-white shadow-sm"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              Add to Creative
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
