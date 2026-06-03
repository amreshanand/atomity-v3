"use client";
import { motion } from "framer-motion";

interface Props {
  activeId: string;
  providers: { id: string; color: string }[];
}

// These percentages match the 3-column 3-row CSS grid layout
// tl = top-left, tr = top-right, bl = bottom-left, br = bottom-right
// Center chart is at ~50%, 50%
const NODE_POSITIONS: Record<string, { x: string; y: string }> = {
  aws:    { x: "14%", y: "18%" },
  azure:  { x: "86%", y: "18%" },
  gcp:    { x: "14%", y: "82%" },
  onprem: { x: "86%", y: "82%" },
};
const CENTER = { x: "50%", y: "50%" };

export function DataFlowLines({ activeId, providers }: Props) {
  return (
    <svg
      aria-hidden="true"
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none", zIndex: 1, overflow: "visible",
      }}
    >
      <defs>
        {providers.map(p => (
          <filter key={p.id} id={`gf-${p.id}`} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        ))}
        {/* gradient for each line */}
        {providers.map(p => {
          const pos = NODE_POSITIONS[p.id];
          return (
            <linearGradient key={p.id} id={`lg-${p.id}`} gradientUnits="userSpaceOnUse"
              x1={pos.x} y1={pos.y} x2={CENTER.x} y2={CENTER.y}>
              <stop offset="0%" stopColor={p.color} stopOpacity="0.9" />
              <stop offset="100%" stopColor={p.color} stopOpacity="0.2" />
            </linearGradient>
          );
        })}
      </defs>

      {providers.map((p, i) => {
        const pos = NODE_POSITIONS[p.id];
        const isActive = p.id === activeId;
        const pathD = `M ${pos.x} ${pos.y} L ${CENTER.x} ${CENTER.y}`;

        return (
          <g key={p.id}>
            {/* Ghost line always present */}
            <motion.line
              x1={pos.x} y1={pos.y} x2={CENTER.x} y2={CENTER.y}
              stroke="rgba(255,255,255,0.06)" strokeWidth="1"
              strokeDasharray="4 8"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 1, ease: "easeOut" }}
            />

            {isActive && (
              <>
                {/* Glowing active line */}
                <motion.line
                  x1={pos.x} y1={pos.y} x2={CENTER.x} y2={CENTER.y}
                  stroke={`url(#lg-${p.id})`}
                  strokeWidth="2"
                  strokeDasharray="10 5"
                  filter={`url(#gf-${p.id})`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />

                {/* Outer glow line */}
                <motion.line
                  x1={pos.x} y1={pos.y} x2={CENTER.x} y2={CENTER.y}
                  stroke={p.color} strokeWidth="4" opacity="0.12"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />

                {/* Data packet — outer glow */}
                <circle r="6" fill={p.color} opacity="0.25" filter={`url(#gf-${p.id})`}>
                  <animateMotion dur="1.5s" repeatCount="indefinite" path={pathD} />
                </circle>
                {/* Data packet — solid core */}
                <circle r="3.5" fill={p.color} opacity="0.95">
                  <animateMotion dur="1.5s" repeatCount="indefinite" path={pathD} />
                </circle>
                {/* Data packet — white highlight */}
                <circle r="1.5" fill="white" opacity="0.9">
                  <animateMotion dur="1.5s" repeatCount="indefinite" begin="0.04s" path={pathD} />
                </circle>

                {/* Node endpoint glow */}
                <motion.circle
                  cx={pos.x} cy={pos.y} r="6"
                  fill={p.color} opacity="0.3"
                  animate={{ r: [5, 10, 5], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                {/* Center endpoint pulse */}
                <motion.circle
                  cx={CENTER.x} cy={CENTER.y} r="5"
                  fill={p.color} opacity="0.25"
                  animate={{ r: [4, 12, 4], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.75 }}
                />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
