"use client";

import { creatives, Creative } from "@/lib/mockData";
import Image from "next/image";
import { useRouter } from "next/navigation";
import TopCreativeElements from "./TopCreativeElements";

// ─── SLDS Sparkles icon (two 4-pointed stars) ─────────────────────────────────

function SparklesIcon({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* Large 4-pointed star */}
      <path d="M5.5 1 L6.7 5.3 L11 6.5 L6.7 7.7 L5.5 12 L4.3 7.7 L0 6.5 L4.3 5.3 Z" />
      {/* Small 4-pointed star */}
      <path d="M13 7 L13.8 9.7 L16 10.5 L13.8 11.3 L13 14 L12.2 11.3 L10 10.5 L12.2 9.7 Z" />
    </svg>
  );
}

// ─── Channel icons ────────────────────────────────────────────────────────────

function ChannelBadge({ channel }: { channel: Creative["channel"] }) {
  if (channel === "linkedin")
    return (
      <svg viewBox="0 0 18 18" className="w-6 h-6" fill="none">
        <rect width="18" height="18" rx="3" fill="#0A66C2" />
        <path
          d="M5.1 7.2H3V14h2.1V7.2zM4.05 6.3a1.05 1.05 0 100-2.1 1.05 1.05 0 000 2.1zM15 14h-2.1v-3.3c0-.9-.4-1.4-1.1-1.4-.8 0-1.2.5-1.2 1.4V14H8.5V7.2h2v.9c.4-.6 1.1-1 2-1 1.5 0 2.5 1 2.5 2.9V14z"
          fill="white"
        />
      </svg>
    );
  if (channel === "google")
    return (
      <svg viewBox="0 0 18 18" className="w-6 h-6">
        <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
        <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
        <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
        <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
      </svg>
    );
  if (channel === "meta")
    return (
      <svg viewBox="0 0 16 16" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="co-meta-g1" x1="12.462" y1="8.25" x2="2.871" y2="8.25" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0081FB"/>
            <stop offset="0.995" stopColor="#0064E1"/>
          </linearGradient>
          <linearGradient id="co-meta-g2" x1="2.545" y1="11.12" x2="2.545" y2="4.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0081FB"/>
            <stop offset="0.995" stopColor="#0064E1"/>
          </linearGradient>
        </defs>
        <svg x="0.33" y="3.17" width="15.34" height="10.16" viewBox="0 0 15.3333 10.1667" overflow="visible">
          <path d="M15.3333 6.62L14.6023 7.17433L13.8733 6.66667C13.8733 6.61333 13.8733 6.55667 13.87 6.5C13.87 6.44667 13.87 6.39 13.8667 6.33333C13.82 5.02 13.4867 3.61333 12.82 2.58333C12.3067 1.79333 11.65 1.41667 10.9167 1.41667C10.1467 1.41667 9.52 1.87667 8.82667 2.87667C8.80667 2.90667 8.78333 2.93667 8.76333 2.97C8.75 2.98667 8.74 3.00333 8.72667 3.02333C8.69333 3.07333 8.66 3.12333 8.62667 3.17667C8.32667 3.64333 8.01333 4.18667 7.67333 4.78667C7.64333 4.84333 7.61 4.9 7.58 4.95667C7.57 4.97 7.56 4.98667 7.55333 5L7.48333 5.12333L7.07 5.85333C6.1 7.57 5.85333 7.96333 5.37 8.60667C4.52 9.73667 3.79333 10.1667 2.83667 10.1667C1.70333 10.1667 0.983333 9.67667 0.54 8.93667C0.176667 8.33667 0 7.54667 0 6.64667L1.65667 6.70333C1.65667 7.29 1.78333 7.73667 1.95333 8.01C2.17333 8.36333 2.49667 8.5 2.83333 8.5C3.26333 8.5 3.66333 8.41 4.42333 7.35667C5.03333 6.51333 5.75333 5.33333 6.23667 4.59L6.69333 3.89333L6.79 3.74L6.89 3.59L7.05667 3.33333C7.31 2.94667 7.58333 2.53667 7.87667 2.14333C7.91 2.09667 7.94333 2.05 7.98 2.00333C8.01333 1.95667 8.05 1.91 8.08333 1.86667C8.38333 1.48333 8.7 1.12667 9.04 0.833333C9.65667 0.296667 10.32 0 10.99 0C12.1133 0 13.1833 0.65 14.0033 1.87C14.84 3.11667 15.2767 4.67 15.3267 6.28667C15.33 6.34 15.33 6.39667 15.33 6.45333C15.3333 6.51 15.3333 6.56333 15.3333 6.62Z" fill="#0081FB"/>
        </svg>
        <svg x="1.64" y="3.17" width="14.03" height="10.17" viewBox="0 0 14.0273 10.1667" overflow="visible">
          <path d="M0 1.98533C0.759 0.817 1.855 0 3.11167 0C3.83967 0 4.563 0.215 5.31867 0.831C6.145 1.50433 7.026 2.613 8.125 4.44033L8.519 5.096C9.47033 6.678 10.0113 7.49167 10.3283 7.87567C10.7357 8.36867 10.99 8.5 11.3607 8.5C12.3007 8.5 12.5663 7.65333 12.5663 6.66633L14.0273 6.62067C14.0273 7.65233 13.8237 8.41033 13.477 9.009C13.1423 9.588 12.4897 10.1667 11.3917 10.1667C10.709 10.1667 10.1043 10.0187 9.43567 9.389C8.92167 8.90567 8.32067 8.047 7.85833 7.27533L6.483 4.98233C5.793 3.83167 5.16 2.97333 4.79367 2.585C4.39967 2.167 3.913 1.667 3.10467 1.667C2.45033 1.667 1.875 2.121 1.41 2.822L0 1.98533Z" fill="url(#co-meta-g1)"/>
        </svg>
        <svg x="0.33" y="3.17" width="4.43" height="8.94" viewBox="0 0 4.42333 8.93767" overflow="visible">
          <path d="M4.41667 1.66667C3.76367 1.66667 3.189 2.12067 2.725 2.82167C2.06867 3.81233 1.66667 5.28767 1.66667 6.70467C1.66667 7.289 1.66567 7.72867 1.83333 8L0.553333 8.93767C0.191333 8.33567 0 7.56667 0 6.66667C0 5.03 0.451667 3.303 1.306 1.98533C2.064 0.817 3.169 0 4.42333 0L4.41667 1.66667Z" fill="url(#co-meta-g2)"/>
        </svg>
      </svg>
    );
  if (channel === "tiktok")
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <circle cx="12" cy="12" r="12" fill="#010101" />
        <path d="M17 8.5a4 4 0 01-4-4v-.5h-2.5v10a2 2 0 11-2-2v-2.5a4.5 4.5 0 104.5 4.5V9.8a6.4 6.4 0 003.5 1V8.5H17z" fill="white"/>
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
      <circle cx="12" cy="12" r="12" fill="#FFFC00" />
      <circle cx="12" cy="12" r="4" fill="white" />
    </svg>
  );
}


// ─── Score badge ──────────────────────────────────────────────────────────────

function ScoreBadge({ score, isTop }: { score: number; isTop: boolean }) {
  const color = isTop ? "#2e844a" : "#b60554";
  const bg    = isTop ? "#d4edda"  : "#fddde3";

  return (
    <div
      className="inline-flex items-center gap-1 px-2 py-[4px] rounded-full text-[12px] font-semibold leading-[17px] whitespace-nowrap overflow-clip"
      style={{ backgroundColor: bg, color }}
    >
      {/* Exact Figma icon: info-circle + sparkle star, coloured to match badge */}
      <svg
        viewBox="0 0 12.8333 12.8333"
        className="w-3.5 h-3.5 flex-shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Info circle with i */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M6.24896 9.74896C6.13715 9.86076 5.99861 9.91667 5.83333 9.91667C5.66806 9.91667 5.52951 9.86076 5.41771 9.74896C5.3059 9.63715 5.25 9.49861 5.25 9.33333V7C5.25 6.83472 5.3059 6.69618 5.41771 6.58437C5.52951 6.47257 5.66806 6.41667 5.83333 6.41667C5.99861 6.41667 6.13715 6.47257 6.24896 6.58437C6.36076 6.69618 6.41667 6.83472 6.41667 7V9.33333C6.41667 9.49861 6.36076 9.63715 6.24896 9.74896ZM6.24896 5.08229C6.13715 5.1941 5.99861 5.25 5.83333 5.25C5.66806 5.25 5.52951 5.1941 5.41771 5.08229C5.3059 4.97049 5.25 4.83194 5.25 4.66667C5.25 4.50139 5.3059 4.36285 5.41771 4.25104C5.52951 4.13924 5.66806 4.08333 5.83333 4.08333C5.99861 4.08333 6.13715 4.13924 6.24896 4.25104C6.36076 4.36285 6.41667 4.50139 6.41667 4.66667C6.41667 4.83194 6.36076 4.97049 6.24896 5.08229ZM3.55833 12.374C4.26806 12.6802 5.02639 12.8333 5.83333 12.8333C6.64028 12.8333 7.39861 12.6802 8.10833 12.374C8.81806 12.0677 9.43542 11.6521 9.96042 11.1271C10.4854 10.6021 10.901 9.98472 11.2073 9.275C11.5135 8.56528 11.6667 7.80694 11.6667 7C11.6667 6.70169 11.6457 6.41002 11.6039 6.125H10.4269C10.4756 6.40593 10.5 6.69759 10.5 7C10.5 8.30278 10.0479 9.40625 9.14375 10.3104C8.23958 11.2146 7.13611 11.6667 5.83333 11.6667C4.53056 11.6667 3.42708 11.2146 2.52292 10.3104C1.61875 9.40625 1.16667 8.30278 1.16667 7C1.16667 5.69722 1.61875 4.59375 2.52292 3.68958C3.42708 2.78542 4.53056 2.33333 5.83333 2.33333C6.08583 2.33333 6.33084 2.35032 6.56836 2.38428L6.78677 1.24152C6.47688 1.19162 6.15907 1.16667 5.83333 1.16667C5.02639 1.16667 4.26806 1.31979 3.55833 1.62604C2.84861 1.93229 2.23125 2.34792 1.70625 2.87292C1.18125 3.39792 0.765625 4.01528 0.459375 4.725C0.153125 5.43472 0 6.19306 0 7C0 7.80694 0.153125 8.56528 0.459375 9.275C0.765625 9.98472 1.18125 10.6021 1.70625 11.1271C2.23125 11.6521 2.84861 12.0677 3.55833 12.374Z"
          fill={color}
        />
        {/* Small sparkle star top-right */}
        <path
          d="M10.372 5.14478C10.308 5.28507 10.1087 5.28507 10.0447 5.14478L9.30644 3.52692L7.68855 2.78867C7.54826 2.72465 7.54826 2.52535 7.68855 2.46133L9.30644 1.72308L10.0447 0.105222C10.1087 -0.0350739 10.308 -0.035074 10.372 0.105222L11.1102 1.72308L12.7281 2.46133C12.8684 2.52535 12.8684 2.72465 12.7281 2.78867L11.1102 3.52692L10.372 5.14478Z"
          fill={color}
        />
      </svg>
      Scoring {score}
    </div>
  );
}

// ─── Performer Card ───────────────────────────────────────────────────────────

function PerformerCard({ c }: { c: Creative }) {
  const router = useRouter();
  const isTop = !!c.topPerformer;

  const metrics = [
    { label: "Roas",  value: `${c.metrics.roas}x` },
    { label: "CTR",   value: `${c.metrics.ctr}%` },
    { label: "Spend", value: `$${Math.round(c.metrics.spend / 4)}/wk` },
  ];

  return (
    <div
      onClick={() => router.push(`/creative/${c.id}`)}
      className="bg-white border border-[#e5e5e5] rounded-[16px] cursor-pointer hover:shadow-md transition-shadow flex flex-col overflow-hidden h-full"
    >
      {/* ── Row 1: badge left, channel icon right ── */}
      <div className="flex items-center justify-between px-3 pt-3 pb-1">
        <ScoreBadge score={c.score} isTop={isTop} />
        <ChannelBadge channel={c.channel} />
      </div>

      {/* ── Row 2: title + launch date ── */}
      <div className="px-3 pb-2">
        <h4
          className="text-[15px] font-bold text-[#03234D] leading-[20px] line-clamp-2"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          {c.campaign}
        </h4>
        <p className="text-[11px] text-[#5c5c5c] leading-[17px] mt-0.5">
          Launch Date {c.launchDate}
        </p>
      </div>

      {/* ── Row 3: image ── */}
      <div className="px-3 pb-2">
        <div className="relative h-[130px] rounded-[8px] overflow-hidden border border-[#f3f3f3]">
          <Image
            src={c.imageUrl}
            alt={c.title}
            fill
            className="object-cover"
            sizes="300px"
          />
        </div>
      </div>

      {/* ── Row 4: elements ── */}
      <div className="px-3 pb-2">
        <p className="text-[11px] text-[#5c5c5c] mb-1.5">Elements:</p>
        <div className="flex flex-wrap gap-1.5">
          {c.elements.slice(0, 3).map((el) => (
            <span
              key={el.name}
              className="px-2 py-0.5 rounded-full border border-[#c9c9c9] text-[11px] text-[#444] bg-white leading-[17px]"
            >
              {el.name}
            </span>
          ))}
        </div>
      </div>

      {/* ── Row 5: KPI row ── */}
      <div className="flex px-3 pb-2 gap-2">
        {metrics.map(({ label, value }) => (
          <div key={label} className="flex-1">
            <p className="text-[11px] text-[#444] leading-[17px]">{label}</p>
            <p className="text-[14px] font-semibold text-[#444] leading-snug">{value}</p>
          </div>
        ))}
      </div>

      {/* ── Row 6: AI insight ── */}
      <div className="flex items-start gap-1 px-3 pb-3">
        <span className="text-[#357FFF] shrink-0 mt-0.5"><SparklesIcon className="w-3 h-3" /></span>
        <p className="text-[11px] text-[#27354A] leading-[16px] line-clamp-2">
          {c.quickInsight}
        </p>
      </div>

      {/* ── Row 7: CTA ── */}
      <div className="px-3 pb-4 mt-auto">
        <button
          onClick={(e) => { e.stopPropagation(); router.push(`/creative/${c.id}`); }}
          className="w-full flex items-center justify-center gap-1.5 border border-[#c9c9c9] rounded-full py-2 text-[12px] font-semibold text-[#0250D9] hover:border-[#0250D9] hover:bg-blue-50 transition-colors"
        >
          <SparklesIcon className="w-3 h-3 shrink-0" />
          How to optimize the creative?
        </button>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function CreativesOverview() {
  const low = creatives.find((c) => c.lowPerformer);

  return (
    <div className="flex gap-5 items-stretch">
      {/* Low performer card — fixed narrow width */}
      <div className="w-[280px] shrink-0">
        {low && <PerformerCard c={low} />}
      </div>

      {/* Top Creative Elements table — takes all remaining space */}
      <div className="flex-1 min-w-0">
        <TopCreativeElements />
      </div>
    </div>
  );
}
