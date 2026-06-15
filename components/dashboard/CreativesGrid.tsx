"use client";

import { creatives } from "@/lib/mockData";
import CreativeCard from "./CreativeCard";

interface Props {
  selectedChannel: string;
  selectedScore: string;
}

export default function CreativesGrid({ selectedChannel, selectedScore }: Props) {
  const filtered = creatives.filter((c) => {
    const channelMatch =
      selectedChannel === "All" ||
      c.channel.toLowerCase() === selectedChannel.toLowerCase();

    const scoreMatch =
      selectedScore === "All Creatives" ||
      (selectedScore === "High Performers (7+)" && c.score >= 7) ||
      (selectedScore === "Mid Performers (4-7)" && c.score >= 4 && c.score < 7) ||
      (selectedScore === "Low Performers (<4)" && c.score < 4);

    return channelMatch && scoreMatch;
  });

  return (
    <div>
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-sm">No creatives match the selected filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((creative, i) => (
            <CreativeCard key={creative.id} creative={creative} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
