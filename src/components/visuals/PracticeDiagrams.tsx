import React from "react";
import type { PracticeShowcase } from "@/data/portfolio";

interface PracticeDiagramProps {
  variant: PracticeShowcase["diagramKey"];
  className?: string;
}

export function PracticeDiagram({
  variant,
  className = "",
}: PracticeDiagramProps) {
  if (variant === "key-account") {
    return (
      <svg
        viewBox="0 0 480 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`h-full w-full ${className}`}
      >
        <rect width="480" height="280" fill="#0B0F19" />
        {/* Subtle horizontal calibration rules */}
        <line x1="28" y1="68" x2="452" y2="68" stroke="#1E293B" strokeDasharray="3 5" />
        <line x1="28" y1="124" x2="452" y2="124" stroke="#1E293B" strokeDasharray="3 5" />
        <line x1="28" y1="180" x2="452" y2="180" stroke="#1E293B" strokeDasharray="3 5" />
        <line x1="28" y1="236" x2="452" y2="236" stroke="#1E293B" />

        {/* Soft cobalt atmospheric aura */}
        <circle cx="348" cy="96" r="108" fill="url(#ka-glow)" />

        {/* Ascending architectural account pillars */}
        <rect x="64" y="176" width="54" height="60" fill="#111827" stroke="#1E293B" />
        <rect x="148" y="142" width="54" height="94" fill="#111827" stroke="#1E293B" />
        <rect x="232" y="106" width="54" height="130" fill="#111827" stroke="#3B82F6" strokeOpacity="0.45" />
        <rect x="316" y="64" width="66" height="172" fill="url(#ka-bar)" stroke="#3B82F6" />

        {/* Growth trajectory vector */}
        <path
          d="M91 164 L175 130 L259 94 L349 52"
          stroke="#60A5FA"
          strokeWidth="2"
        />
        <circle cx="91" cy="164" r="3.5" fill="#0B0F19" stroke="#60A5FA" strokeWidth="2" />
        <circle cx="175" cy="130" r="3.5" fill="#0B0F19" stroke="#60A5FA" strokeWidth="2" />
        <circle cx="259" cy="94" r="4" fill="#0B0F19" stroke="#60A5FA" strokeWidth="2" />
        <circle cx="349" cy="52" r="5.5" fill="#3B82F6" stroke="#F8FAFC" strokeWidth="1.5" />

        {/* Micro architectural labels */}
        <text x="64" y="255" fill="#64748B" fontSize="9" fontFamily="monospace" letterSpacing="1.6">
          Q1 · ONBOARD
        </text>
        <text x="150" y="255" fill="#64748B" fontSize="9" fontFamily="monospace" letterSpacing="1.6">
          Q2 · ALIGN
        </text>
        <text x="232" y="255" fill="#94A3B8" fontSize="9" fontFamily="monospace" letterSpacing="1.6">
          Q3 · RETAIN
        </text>
        <text x="316" y="255" fill="#60A5FA" fontSize="9" fontFamily="monospace" letterSpacing="1.6">
          Q4 · EXPAND
        </text>

        <defs>
          <radialGradient id="ka-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(348 96) rotate(90) scale(108)">
            <stop stopColor="#3B82F6" stopOpacity="0.28" />
            <stop offset="1" stopColor="#0B0F19" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ka-bar" x1="349" y1="64" x2="349" y2="236" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" stopOpacity="0.34" />
            <stop offset="1" stopColor="#111827" stopOpacity="0.95" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (variant === "pipeline") {
    return (
      <svg
        viewBox="0 0 480 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`h-full w-full ${className}`}
      >
        <rect width="480" height="280" fill="#0B0F19" />
        <circle cx="322" cy="140" r="110" fill="url(#pl-glow)" />

        {/* Concentric orbital convergence rings */}
        <circle cx="322" cy="140" r="88" stroke="#1E293B" />
        <circle cx="322" cy="140" r="58" stroke="#3B82F6" strokeOpacity="0.38" strokeDasharray="4 4" />
        <circle cx="322" cy="140" r="28" fill="#111827" stroke="#3B82F6" strokeWidth="1.5" />
        <circle cx="322" cy="140" r="7" fill="#60A5FA" />

        {/* Incoming qualified lead streams */}
        <path d="M44 74 C135 74, 185 122, 294 136" stroke="#334155" strokeWidth="1.5" />
        <path d="M44 118 C140 118, 195 134, 294 140" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.5" />
        <path d="M44 162 C140 162, 195 146, 294 140" stroke="#60A5FA" strokeOpacity="0.8" strokeWidth="1.5" />
        <path d="M44 206 C135 206, 185 158, 294 144" stroke="#334155" strokeWidth="1.5" />

        {/* Stage intake nodes */}
        <rect x="40" y="64" width="66" height="20" fill="#111827" stroke="#1E293B" />
        <rect x="40" y="108" width="76" height="20" fill="#111827" stroke="#3B82F6" strokeOpacity="0.5" />
        <rect x="40" y="152" width="76" height="20" fill="#111827" stroke="#3B82F6" strokeOpacity="0.5" />
        <rect x="40" y="196" width="66" height="20" fill="#111827" stroke="#1E293B" />

        <text x="50" y="77" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">01 LEAD</text>
        <text x="50" y="121" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">02 QUALIFY</text>
        <text x="50" y="165" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">03 SCOPE</text>
        <text x="50" y="209" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">04 CLOSE</text>

        <text x="292" y="252" fill="#60A5FA" fontSize="9" fontFamily="monospace" letterSpacing="1.8">
          CRM CONVERSION CORE
        </text>

        <defs>
          <radialGradient id="pl-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(322 140) rotate(90) scale(110)">
            <stop stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="1" stopColor="#0B0F19" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    );
  }

  if (variant === "product-builds") {
    return (
      <svg
        viewBox="0 0 480 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`h-full w-full ${className}`}
      >
        <rect width="480" height="280" fill="#0B0F19" />
        <circle cx="240" cy="130" r="118" fill="url(#pb-glow)" />

        {/* Architectural browser wireframe shell */}
        <rect x="48" y="34" width="384" height="212" fill="#111827" stroke="#1E293B" />
        <line x1="48" y1="62" x2="432" y2="62" stroke="#1E293B" />
        <circle cx="66" cy="48" r="3.5" fill="#3B82F6" />
        <circle cx="80" cy="48" r="3.5" fill="#334155" />
        <circle cx="94" cy="48" r="3.5" fill="#334155" />
        <text x="348" y="51" fill="#64748B" fontSize="8.5" fontFamily="monospace" letterSpacing="1.2">
          BUILD · LIVE
        </text>

        {/* Modular Swiss editorial layout blocks */}
        <rect x="68" y="80" width="196" height="72" fill="#0B0F19" stroke="#3B82F6" strokeOpacity="0.55" />
        <line x1="84" y1="104" x2="196" y2="104" stroke="#F8FAFC" strokeWidth="3" />
        <line x1="84" y1="120" x2="236" y2="120" stroke="#60A5FA" strokeWidth="2" />
        <line x1="84" y1="134" x2="174" y2="134" stroke="#475569" strokeWidth="1.5" />

        <rect x="278" y="80" width="134" height="146" fill="#0B0F19" stroke="#1E293B" />
        <circle cx="345" cy="134" r="30" fill="#111827" stroke="#3B82F6" strokeOpacity="0.6" />
        <line x1="302" y1="186" x2="388" y2="186" stroke="#334155" strokeWidth="1.5" />
        <line x1="316" y1="202" x2="374" y2="202" stroke="#3B82F6" strokeWidth="2" />

        <rect x="68" y="166" width="92" height="60" fill="#0B0F19" stroke="#1E293B" />
        <rect x="172" y="166" width="92" height="60" fill="#0B0F19" stroke="#1E293B" />
        <text x="80" y="198" fill="#60A5FA" fontSize="9" fontFamily="monospace">01 SCOPE</text>
        <text x="184" y="198" fill="#94A3B8" fontSize="9" fontFamily="monospace">02 LAUNCH</text>

        <defs>
          <radialGradient id="pb-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(240 130) rotate(90) scale(118)">
            <stop stopColor="#3B82F6" stopOpacity="0.22" />
            <stop offset="1" stopColor="#0B0F19" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    );
  }

  // "records" — Institutional Records & Knowledge Systems
  return (
    <svg
      viewBox="0 0 480 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    >
      <rect width="480" height="280" fill="#0B0F19" />
      <circle cx="240" cy="140" r="115" fill="url(#rc-glow)" />

      {/* Layered architectural archive strata */}
      <rect x="64" y="48" width="352" height="40" fill="#111827" stroke="#3B82F6" strokeOpacity="0.7" />
      <rect x="80" y="102" width="320" height="40" fill="#111827" stroke="#3B82F6" strokeOpacity="0.4" />
      <rect x="96" y="156" width="288" height="40" fill="#111827" stroke="#1E293B" />
      <rect x="112" y="210" width="256" height="34" fill="#111827" stroke="#1E293B" />

      <circle cx="84" cy="68" r="3.5" fill="#60A5FA" />
      <circle cx="100" cy="122" r="3.5" fill="#3B82F6" />
      <circle cx="116" cy="176" r="3.5" fill="#475569" />

      <text x="102" y="72" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace" letterSpacing="1.6">
        MARC / OPAC METADATA LAYER
      </text>
      <text x="118" y="126" fill="#CBD5E1" fontSize="9.5" fontFamily="monospace" letterSpacing="1.6">
        DIGITAL ARCHIVE GOVERNANCE
      </text>
      <text x="134" y="180" fill="#94A3B8" fontSize="9.5" fontFamily="monospace" letterSpacing="1.6">
        AUDIT-READY CLIENT BRIEFS
      </text>
      <text x="134" y="231" fill="#64748B" fontSize="9" fontFamily="monospace" letterSpacing="1.6">
        BANSDOC · UNIVERSITY OF DHAKA
      </text>

      <defs>
        <radialGradient id="rc-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(240 140) rotate(90) scale(115)">
          <stop stopColor="#3B82F6" stopOpacity="0.24" />
          <stop offset="1" stopColor="#0B0F19" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
