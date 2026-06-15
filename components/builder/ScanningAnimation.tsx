"use client";

import { motion } from "framer-motion";

interface Props {
  isScanning: boolean;
}

export default function ScanningAnimation({ isScanning }: Props) {
  if (!isScanning) return null;

  return (
    <div className="absolute inset-0 z-20 overflow-hidden rounded-lg pointer-events-none">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Laser line */}
      <motion.div
        className="absolute left-0 right-0 h-0.5"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #7446E7 20%, #E7A0F8 50%, #7446E7 80%, transparent 100%)",
          boxShadow: "0 0 12px 4px rgba(116, 70, 231, 0.6), 0 0 24px 8px rgba(116, 70, 231, 0.3)",
        }}
        initial={{ top: 0, opacity: 1 }}
        animate={{ top: "100%", opacity: [1, 1, 0] }}
        transition={{ duration: 2.2, ease: "linear" }}
      />

      {/* Scanning label */}
      <motion.div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="bg-black/70 backdrop-blur-sm rounded-xl px-4 py-2.5 flex items-center gap-2">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-ai-400"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
          <span className="text-white text-xs font-medium">AI Analyzing Creative...</span>
        </div>
      </motion.div>
    </div>
  );
}
