"use client";

import { useState } from "react";
import {
  Plus, Layers2, FileText, GitBranch,
  ImageIcon, Share2, LayoutGrid, Shuffle, Table2, Code2,
} from "lucide-react";

// Custom Aa icon (Typography)
function AaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20L9 4l5 16" />
      <path d="M6 14h6" />
      <path d="M16 10c0-1.1.9-2 2-2s2 .9 2 2v6c0 .55-.45 1-1 1s-1-.45-1-1v-.5" />
      <path d="M16 16a2 2 0 0 0 4 0" />
    </svg>
  );
}

interface Tool {
  id: string;
  icon: React.ReactNode;
  label: string;
}

const TOOLS: Tool[] = [
  { id: "add",        icon: <Plus className="w-5 h-5" />,        label: "Add Element" },
  { id: "layers",     icon: <Layers2 className="w-5 h-5" />,     label: "Layers" },
  { id: "pages",      icon: <FileText className="w-5 h-5" />,    label: "Pages" },
  { id: "structure",  icon: <GitBranch className="w-5 h-5 rotate-180" />, label: "Structure" },
  { id: "text",       icon: <AaIcon className="w-5 h-5" />,      label: "Typography" },
  { id: "media",      icon: <ImageIcon className="w-5 h-5" />,   label: "Media" },
  { id: "social",     icon: <Share2 className="w-5 h-5" />,      label: "Social" },
  { id: "apps",       icon: <LayoutGrid className="w-5 h-5" />,  label: "Apps" },
  { id: "widgets",    icon: <Shuffle className="w-5 h-5" />,     label: "Widgets" },
  { id: "table",      icon: <Table2 className="w-5 h-5" />,      label: "Table" },
  { id: "code",       icon: <Code2 className="w-5 h-5" />,       label: "Custom Code" },
];

interface Props {
  onToolSelect?: (id: string) => void;
}

export default function BuilderToolbar({ onToolSelect }: Props) {
  const [active, setActive] = useState<string | null>(null);

  const handleClick = (id: string) => {
    setActive((prev) => (prev === id ? null : id));
    onToolSelect?.(id);
  };

  return (
    <div className="w-12 shrink-0 bg-white border-r border-gray-200 flex flex-col items-center py-3 gap-1 z-10">
      {TOOLS.map(({ id, icon, label }, idx) => (
        <div key={id}>
          {/* Divider before Media group */}
          {idx === 1 && <div className="w-6 h-px bg-gray-100 my-1.5" />}
          {idx === 5 && <div className="w-6 h-px bg-gray-100 my-1.5" />}
          {idx === 9 && <div className="w-6 h-px bg-gray-100 my-1.5" />}

          <div className="relative group">
            <button
              onClick={() => handleClick(id)}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                active === id
                  ? "bg-[#116DFF]/10 text-[#116DFF]"
                  : "text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              }`}
            >
              {icon}
            </button>

            {/* Tooltip — appears to the left */}
            <div className="pointer-events-none absolute right-full mr-2 top-1/2 -translate-y-1/2 z-50 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-gray-900 text-white text-[11px] font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
                {label}
                <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
