"use client";

import { motion } from "framer-motion";
import { AnimatedNumber } from "./AnimatedNumber";

interface ResourceBarProps {
  label: string;
  value: number;
  maxValue: number;
  index: number;
  isActive: boolean;
  accentColor: string;
}

export function ResourceBar({ label, value, maxValue, index, isActive, accentColor }: ResourceBarProps) {
  const heightPct = maxValue > 0 ? (value / maxValue) * 100 : 0;

  return (
    <div className="bar-wrapper">
      <div className="bar-value">
        <AnimatedNumber value={value} prefix="$" />
      </div>
      <div className="bar-track">
        <motion.div
          className="bar-fill"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: isActive ? 1 : 0.08 }}
          transition={{
            delay: index * 0.08,
            duration: 0.7,
            ease: [0.34, 1.56, 0.64, 1], // spring-like
          }}
          style={{
            height: `${Math.max(heightPct, 5)}%`,
            background: isActive
              ? accentColor
              : `color-mix(in srgb, ${accentColor} 30%, var(--color-bg-secondary))`,
            transformOrigin: "bottom",
          }}
        />
      </div>
      <span className="bar-label">{label}</span>

      <style jsx>{`
        .bar-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          flex: 1;
        }
        .bar-value {
          font-size: clamp(0.6rem, 1.1vw, 0.7rem);
          color: var(--color-text-muted);
          font-variant-numeric: tabular-nums;
          opacity: ${isActive ? 1 : 0.4};
          transition: opacity 0.3s ease;
        }
        .bar-track {
          inline-size: 100%;
          block-size: clamp(80px, 12vw, 140px);
          background: color-mix(in srgb, var(--color-border-subtle) 50%, transparent);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: flex-end;
          overflow: hidden;
          padding: 2px;
        }
        .bar-fill {
          inline-size: 100%;
          border-radius: var(--radius-sm);
          transition: background 0.4s ease;
        }
        .bar-label {
          font-size: clamp(0.6rem, 1.2vw, 0.72rem);
          font-weight: 600;
          color: var(--color-text-secondary);
          letter-spacing: 0.03em;
        }
      `}</style>
    </div>
  );
}
