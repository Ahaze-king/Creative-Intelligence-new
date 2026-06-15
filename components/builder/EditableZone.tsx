"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Wand2, Link, HelpCircle, MoreHorizontal, X, ChevronLeft } from "lucide-react";

// ── Zone types ────────────────────────────────────────────────────────────────
export type ZoneType = "text" | "headline" | "image" | "button" | "subject";

interface ActiveZone {
  fieldKey: string;
  label: string;
  type: ZoneType;
  rect: DOMRect;
}

// ── Context ───────────────────────────────────────────────────────────────────
interface ZoneContextValue {
  activeZone: ActiveZone | null;
  activate: (zone: ActiveZone) => void;
  deactivate: () => void;
  onFocusField?: (key: string) => void;
}

const ZoneContext = createContext<ZoneContextValue>({
  activeZone: null,
  activate: () => {},
  deactivate: () => {},
});

// ── Floating Toolbar (portal-rendered) ────────────────────────────────────────
function FloatingToolbar({ zone, onClose, onFocusField }: {
  zone: ActiveZone;
  onClose: () => void;
  onFocusField?: (key: string) => void;
}) {
  const [tab, setTab] = useState<"edit" | "ai">("edit");
  const [aiPrompt, setAiPrompt] = useState("");

  const rect = zone.rect;
  // Position: above the element if there's room, otherwise below
  const toolbarHeight = 96;
  const topAbove = rect.top - toolbarHeight - 6;
  const top = topAbove > 10 ? topAbove : rect.bottom + 6;
  const left = Math.max(8, Math.min(rect.left, window.innerWidth - 380));

  const isImage = zone.type === "image";

  return createPortal(
    <>
      {/* Click-away backdrop */}
      <div className="fixed inset-0 z-[998]" onClick={onClose} />

      <div
        className="fixed z-[999] bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.18)] border border-gray-100 w-[360px] overflow-hidden"
        style={{ top, left }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 px-3 pt-2.5 pb-1">
          <button onClick={onClose} className="flex items-center gap-0.5 text-[11px] text-[#116DFF] hover:text-[#0052CC] font-medium">
            <ChevronLeft className="w-3 h-3" />
            {isImage ? "Image" : "Text"}
          </button>
          <span className="text-[11px] text-gray-400">/</span>
          <span className="text-[11px] text-gray-500 font-medium">{zone.label}</span>
        </div>

        {/* Tab row */}
        <div className="flex items-center border-b border-gray-100 px-1">
          {!isImage ? (
            <>
              <button
                onClick={() => setTab("edit")}
                className={`text-[12px] font-medium px-3 py-2 border-b-2 transition-colors ${
                  tab === "edit" ? "border-[#116DFF] text-gray-900" : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Edit Text
              </button>
              <button
                onClick={() => setTab("ai")}
                className={`text-[12px] font-medium px-3 py-2 border-b-2 transition-colors flex items-center gap-1.5 ${
                  tab === "ai" ? "border-[#7446e7] text-gray-900" : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <Wand2 className="w-3.5 h-3.5" />
                Generate Text with AI
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setTab("edit")}
                className={`text-[12px] font-medium px-3 py-2 border-b-2 transition-colors ${
                  tab === "edit" ? "border-[#116DFF] text-gray-900" : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Replace Image
              </button>
              <button
                onClick={() => setTab("ai")}
                className={`text-[12px] font-medium px-3 py-2 border-b-2 transition-colors flex items-center gap-1.5 ${
                  tab === "ai" ? "border-[#7446e7] text-gray-900" : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <Wand2 className="w-3.5 h-3.5" />
                Generate with AI
              </button>
            </>
          )}

          {/* Spacer + icon buttons */}
          <div className="ml-auto flex items-center gap-0.5 pr-1">
            <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"><Link className="w-3.5 h-3.5" /></button>
            <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"><HelpCircle className="w-3.5 h-3.5" /></button>
            <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"><MoreHorizontal className="w-3.5 h-3.5" /></button>
            <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"><X className="w-3.5 h-3.5" /></button>
          </div>
        </div>

        {/* Tab content */}
        <div className="px-3 py-3">
          {tab === "edit" && !isImage && (
            <div>
              <p className="text-[11px] text-gray-500 mb-1.5">
                Edit <span className="font-medium text-gray-700">{zone.label}</span> in the panel on the left.
              </p>
              <button
                onClick={() => { onFocusField?.(zone.fieldKey); onClose(); }}
                className="w-full text-[12px] font-semibold text-white bg-[#116DFF] hover:bg-[#0052CC] py-2 rounded-lg transition-colors"
              >
                Go to Field →
              </button>
            </div>
          )}

          {tab === "edit" && isImage && (
            <div>
              <p className="text-[11px] text-gray-500 mb-1.5">Choose a new image from your library or upload a file.</p>
              <button
                onClick={onClose}
                className="w-full text-[12px] font-semibold text-white bg-[#116DFF] hover:bg-[#0052CC] py-2 rounded-lg transition-colors"
              >
                Open Media Library
              </button>
            </div>
          )}

          {tab === "ai" && (
            <div className="flex items-center gap-2">
              <input
                autoFocus
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder={isImage ? "Describe the image you want…" : "Describe what you want to say…"}
                className="flex-1 text-[12px] border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#7446e7] focus:ring-1 focus:ring-[#7446e7]/20 transition-colors"
              />
              <button
                className="shrink-0 text-[12px] font-semibold text-white px-3 py-1.5 rounded-lg transition-opacity hover:opacity-90 flex items-center gap-1"
                style={{ background: "linear-gradient(90deg,#7446e7,#b57fd8)" }}
              >
                <Wand2 className="w-3 h-3" /> Generate
              </button>
            </div>
          )}
        </div>
      </div>
    </>,
    document.body
  );
}

// ── Provider ──────────────────────────────────────────────────────────────────
export function EditableZoneProvider({ children, onFocusField }: {
  children: React.ReactNode;
  onFocusField?: (key: string) => void;
}) {
  const [activeZone, setActiveZone] = useState<ActiveZone | null>(null);

  const activate = useCallback((zone: ActiveZone) => setActiveZone(zone), []);
  const deactivate = useCallback(() => setActiveZone(null), []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") deactivate(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [deactivate]);

  return (
    <ZoneContext.Provider value={{ activeZone, activate, deactivate, onFocusField }}>
      {children}
      {activeZone && (
        <FloatingToolbar
          zone={activeZone}
          onClose={deactivate}
          onFocusField={onFocusField}
        />
      )}
    </ZoneContext.Provider>
  );
}

// ── EditableZone component ────────────────────────────────────────────────────
export function EditableZone({ fieldKey, label, type, children, enabled = true }: {
  fieldKey: string;
  label: string;
  type: ZoneType;
  children: React.ReactNode;
  enabled?: boolean;
}) {
  const { activeZone, activate, onFocusField } = useContext(ZoneContext);
  const ref = useRef<HTMLDivElement>(null);
  const isActive = activeZone?.fieldKey === fieldKey;

  const handleClick = (e: React.MouseEvent) => {
    if (!enabled) return;
    e.stopPropagation();
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      activate({ fieldKey, label, type, rect });
      if (type !== "image") onFocusField?.(fieldKey);
    }
  };

  if (!enabled) return <>{children}</>;

  return (
    <div
      ref={ref}
      onClick={handleClick}
      className="relative group/zone cursor-pointer"
    >
      {/* Selection border */}
      <div className={`absolute inset-0 pointer-events-none z-20 rounded transition-all ${
        isActive
          ? "ring-2 ring-[#116DFF] ring-offset-0"
          : "ring-1 ring-transparent group-hover/zone:ring-[#116DFF]/50"
      }`} />
      {/* Corner handles when active */}
      {isActive && (
        <>
          <div className="absolute -top-1 -left-1 w-2 h-2 bg-[#116DFF] rounded-full z-30 pointer-events-none" />
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#116DFF] rounded-full z-30 pointer-events-none" />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#116DFF] rounded-full z-30 pointer-events-none" />
          <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#116DFF] rounded-full z-30 pointer-events-none" />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#116DFF] rounded-full z-30 pointer-events-none" />
          <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#116DFF] rounded-full z-30 pointer-events-none" />
        </>
      )}
      {children}
    </div>
  );
}
