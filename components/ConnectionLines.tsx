"use client";

import { motion } from "framer-motion";

interface ConnectionLinesProps {
  activeProviderId: string;
}

// Hard-coded relative positions for 4 corner nodes → center
// These are approximate % positions that match the grid layout
const CONNECTIONS = [
  { id: "aws",    x1: "13%",  y1: "22%",  x2: "50%", y2: "50%" },
  { id: "azure",  x1: "87%",  y1: "22%",  x2: "50%", y2: "50%" },
  { id: "gcp",    x1: "13%",  y1: "78%",  x2: "50%", y2: "50%" },
  { id: "onprem", x1: "87%",  y1: "78%",  x2: "50%", y2: "50%" },
];

export function ConnectionLines({ activeProviderId }: ConnectionLinesProps) {
  return (
    <svg
      className="connection-svg"
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        inline_size: "100%",
        block_size: "100%",
        pointerEvents: "none",
        zIndex: 0,
      } as React.CSSProperties}
      width="100%"
      height="100%"
      overflow="visible"
    >
      {CONNECTIONS.map((conn, i) => {
        const isActive = conn.id === activeProviderId;
        return (
          <motion.line
            key={conn.id}
            x1={conn.x1}
            y1={conn.y1}
            x2={conn.x2}
            y2={conn.y2}
            stroke={isActive ? "var(--color-accent-success)" : "var(--color-border-subtle)"}
            strokeWidth={isActive ? "2" : "1.5"}
            strokeDasharray={isActive ? "6 4" : "4 6"}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: 1,
              opacity: isActive ? 0.9 : 0.4,
              stroke: isActive ? "var(--color-accent-success)" : "var(--color-border-subtle)",
            }}
            transition={{
              pathLength: { delay: 0.5 + i * 0.12, duration: 0.8, ease: "easeOut" },
              opacity: { delay: 0.5 + i * 0.12, duration: 0.4 },
              stroke: { duration: 0.4 },
            }}
          />
        );
      })}

      {/* Traveling dot on active connection */}
      {CONNECTIONS.filter((c) => c.id === activeProviderId).map((conn) => (
        <circle key={`dot-${conn.id}`} r="4" fill="var(--color-accent-success)">
          <animateMotion
            dur="1.5s"
            repeatCount="indefinite"
            path={`M ${conn.x1} ${conn.y1} L ${conn.x2} ${conn.y2}`}
          />
        </circle>
      ))}
    </svg>
  );
}
