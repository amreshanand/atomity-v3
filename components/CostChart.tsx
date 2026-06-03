"use client";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedNumber } from "./AnimatedNumber";
import type { CloudProvider } from "@/hooks/useCloudData";

interface Props { provider: CloudProvider; allProviders: CloudProvider[]; }

const STATUS_CONFIG = {
  healthy:  { bg:"rgba(0,255,136,0.1)",  border:"rgba(0,255,136,0.4)",  text:"#00ff88" },
  warning:  { bg:"rgba(251,191,36,0.1)", border:"rgba(251,191,36,0.4)", text:"#fbbf24" },
  critical: { bg:"rgba(255,77,109,0.1)", border:"rgba(255,77,109,0.4)", text:"#ff4d6d" },
};

export function CostChart({ provider, allProviders }: Props) {
  const max = Math.max(...provider.metrics.map(m => m.value));
  const s = STATUS_CONFIG[provider.status];
  const c = provider.color;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={provider.id}
        className="chart-root"
        initial={{ opacity: 0, scale: 0.93, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -8 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top color bleed glow */}
        <div className="chart-top-glow" style={{
          background: `radial-gradient(ellipse 80% 60px at 50% 0%, ${c}22, transparent)`
        }} />

        {/* Glass border with provider color tint */}
        <div className="chart-border" style={{ borderColor: `${c}28` }} />

        {/* ── HEADER ── */}
        <div className="chart-header">
          <div className="chart-title-row">
            <span className="provider-beacon" style={{ background: c, boxShadow: `0 0 10px ${c}, 0 0 24px ${c}60` }} />
            <h3 className="chart-name">{provider.name}</h3>
            <span className="chart-live-tag" style={{ color: c }}>· Live Cost View</span>
            <span className="status-tag" style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.text }}>
              <span className="status-blink" style={{ background: s.text }} />
              {provider.status}
            </span>
          </div>

          {/* Stats row */}
          <div className="stats-row">
            <div className="stat">
              <span className="stat-num" style={{ color: c }}>
                $<AnimatedNumber value={provider.totalSpend} />
              </span>
              <span className="stat-lbl">monthly spend</span>
            </div>
            <div className="stat-sep" />
            <div className="stat">
              <span className="stat-num" style={{ color: "#00ff88" }}>
                $<AnimatedNumber value={provider.savings} />
              </span>
              <span className="stat-lbl">savings found</span>
            </div>
            <div className="stat-sep" />
            <div className="stat">
              <span className="stat-num"><AnimatedNumber value={provider.efficiency} suffix="%" /></span>
              <span className="stat-lbl">efficiency</span>
            </div>
            <div className="stat-sep" />
            <div className="stat">
              <span className="stat-num"><AnimatedNumber value={provider.pods} /></span>
              <span className="stat-lbl">pods</span>
            </div>
          </div>
        </div>

        {/* ── BAR CHART ── */}
        <div className="bars-wrap">
          {provider.metrics.map((m, i) => {
            const heightPct = max > 0 ? (m.value / max) * 100 : 4;

            return (
              <div key={`${provider.id}-${m.label}`} className="bar-col">
                {/* Value label above */}
                <motion.span
                  className="bar-val-label"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.07 }}
                >
                  ${m.value.toLocaleString()}
                </motion.span>

                {/* Track */}
                <div className="bar-track">
                  {/* Subtle grid lines */}
                  {[25, 50, 75].map(p => (
                    <div key={p} className="grid-line" style={{ bottom: `${p}%` }} />
                  ))}

                  {/* 3-D bar: back shadow */}
                  <motion.div
                    className="bar-shadow"
                    style={{ background: `${c}18` }}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: i * 0.08 + 0.15, duration: 0.6, ease: [0.34, 1.1, 0.64, 1] }}
                  />

                  {/* Main bar */}
                  <motion.div
                    className="bar-main"
                    style={{
                      height: `${Math.max(heightPct, 5)}%`,
                      background: `linear-gradient(to top, ${c}ee 0%, ${c}ff 60%, color-mix(in srgb, ${c} 80%, white) 100%)`,
                      boxShadow: `0 0 12px ${c}70, 0 0 28px ${c}30, inset 0 1px 0 rgba(255,255,255,0.3)`,
                    }}
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    transition={{ delay: i * 0.08 + 0.1, duration: 0.7, ease: [0.34, 1.2, 0.64, 1] }}
                  >
                    {/* Top cap glow */}
                    <div className="bar-cap" style={{ background: `color-mix(in srgb, ${c} 60%, white)`, boxShadow: `0 0 8px ${c}` }} />
                    {/* Left 3D face */}
                    <div className="bar-face-left" style={{ background: `linear-gradient(to bottom, ${c}cc, ${c}44)` }} />
                    {/* Top 3D face */}
                    <div className="bar-face-top" style={{ background: `color-mix(in srgb, ${c} 70%, white)` }} />
                  </motion.div>
                </div>

                {/* Label */}
                <span className="bar-lbl">{m.label}</span>
              </div>
            );
          })}
        </div>

        {/* ── PROVIDER SWITCHER ── */}
        <div className="prov-row">
          {allProviders.map(p => (
            <div key={p.id} className={`prov-chip ${p.id === provider.id ? "active" : ""}`}
              style={p.id === provider.id ? {
                borderColor: `${p.color}60`,
                background: `${p.color}12`,
              } : {}}>
              <span className="prov-dot" style={{
                background: p.color,
                boxShadow: p.id === provider.id ? `0 0 6px ${p.color}` : "none"
              }} />
              <span className="prov-nm">{p.shortName}</span>
            </div>
          ))}
        </div>

        <style jsx>{`
          .chart-root {
            position: relative;
            background: rgba(6, 12, 28, 0.88);
            backdrop-filter: blur(32px) saturate(160%);
            -webkit-backdrop-filter: blur(32px) saturate(160%);
            border-radius: 24px;
            padding: clamp(18px,2.8vw,32px);
            inline-size: clamp(310px, 42vw, 540px);
            overflow: hidden;
            container-type: inline-size;
          }
          .chart-top-glow {
            position: absolute; inset-block-start: 0; inset-inline: 0; block-size: 100px;
            pointer-events: none; z-index: 0;
          }
          .chart-border {
            position: absolute; inset: 0; border-radius: 24px;
            border: 1px solid; pointer-events: none; z-index: 2;
          }

          .chart-header { position: relative; z-index: 1; margin-block-end: 18px; }
          .chart-title-row { display: flex; align-items: center; gap: 10px; margin-block-end: 14px; flex-wrap: wrap; }
          .provider-beacon {
            inline-size: 9px; block-size: 9px; border-radius: 50%; flex-shrink: 0;
          }
          .chart-name {
            font-family: 'Sora', sans-serif;
            font-size: clamp(0.9rem, 2vw, 1.15rem); font-weight: 700;
            color: #f0f4ff; margin: 0;
          }
          .chart-live-tag {
            font-size: clamp(0.72rem, 1.5vw, 0.88rem); font-weight: 700;
            letter-spacing: 0.06em; text-transform: uppercase;
            opacity: 0.9;
          }
          .status-tag {
            display: inline-flex; align-items: center; gap: 5px;
            font-size: clamp(0.58rem, 1vw, 0.68rem); font-weight: 700;
            text-transform: uppercase; letter-spacing: 0.08em;
            padding: 3px 10px; border-radius: 999px;
          }
          .status-blink {
            inline-size: 5px; block-size: 5px; border-radius: 50%;
            animation: blink 1.6s ease-in-out infinite;
          }
          @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

          .stats-row {
            display: flex; align-items: center; gap: 0;
            background: rgba(255,255,255,0.04);
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 14px; padding: 10px 0; flex-wrap: wrap;
          }
          .stat { display: flex; flex-direction: column; align-items: center; gap: 2px; padding-inline: 14px; flex: 1; min-inline-size: 60px; }
          .stat-num {
            font-family: 'DM Mono', monospace;
            font-size: clamp(0.85rem, 2vw, 1.1rem); font-weight: 500;
            color: #f0f4ff; font-variant-numeric: tabular-nums;
            white-space: nowrap;
          }
          .stat-lbl { font-size: clamp(0.55rem, 0.9vw, 0.63rem); color: rgba(139,163,199,0.7); text-transform: uppercase; letter-spacing: 0.07em; white-space: nowrap; }
          .stat-sep { inline-size: 1px; block-size: 32px; background: rgba(255,255,255,0.08); flex-shrink: 0; }

          /* ── BAR CHART ── */
          .bars-wrap {
            display: flex; align-items: flex-end; gap: clamp(6px, 1.2vw, 14px);
            block-size: clamp(120px, 17vw, 185px);
            position: relative; z-index: 1;
            padding-block: 4px;
          }
          .bar-col { display: flex; flex-direction: column; align-items: center; gap: 5px; flex: 1; block-size: 100%; }
          .bar-val-label {
            font-size: clamp(0.5rem, 0.85vw, 0.6rem); color: rgba(139,163,199,0.7);
            font-variant-numeric: tabular-nums; white-space: nowrap;
            font-family: 'DM Mono', monospace;
          }

          .bar-track {
            flex: 1; inline-size: 100%; position: relative;
            background: rgba(255,255,255,0.04);
            border-radius: 6px 6px 0 0;
            overflow: hidden;
          }
          .grid-line {
            position: absolute; inset-inline: 0; block-size: 1px;
            background: rgba(255,255,255,0.05);
          }
          .bar-shadow {
            position: absolute; inset: 0;
            transform-origin: bottom;
          }
          .bar-main {
            position: absolute; inset-inline: 2px; inset-block-end: 0;
            border-radius: 5px 5px 0 0;
            transform-origin: bottom;
            overflow: visible;
          }
          .bar-cap {
            position: absolute; inset-block-start: -2px; inset-inline: 0;
            block-size: 4px; border-radius: 4px;
          }
          .bar-face-left {
            position: absolute; inset-block: 0; inset-inline-end: -4px;
            inline-size: 4px; border-radius: 0 3px 0 0;
            transform: skewY(-2deg);
          }
          .bar-face-top {
            position: absolute; inset-block-start: -5px; inset-inline-end: -4px;
            inline-size: calc(100% + 4px); block-size: 5px;
            border-radius: 2px 4px 0 0;
            transform: skewX(-45deg) scaleX(0.2);
            transform-origin: left;
            opacity: 0.5;
          }
          .bar-lbl {
            font-size: clamp(0.58rem, 1vw, 0.7rem); font-weight: 600;
            color: rgba(139,163,199,0.9); letter-spacing: 0.04em;
          }

          /* ── PROVIDER ROW ── */
          .prov-row {
            display: flex; gap: 8px; flex-wrap: wrap;
            margin-block-start: 16px; padding-block-start: 14px;
            border-block-start: 1px solid rgba(255,255,255,0.07);
            position: relative; z-index: 1;
          }
          .prov-chip {
            display: flex; align-items: center; gap: 5px;
            padding: 4px 12px; border-radius: 999px;
            background: rgba(255,255,255,0.04);
            border: 1px solid rgba(255,255,255,0.08);
            opacity: 0.45; transition: all 0.3s ease;
          }
          .prov-chip.active { opacity: 1; }
          .prov-dot { inline-size: 7px; block-size: 7px; border-radius: 50%; }
          .prov-nm { font-size: 0.65rem; font-weight: 600; color: rgba(139,163,199,0.9); }

          @container (max-width: 350px) {
            .stat-sep { display: none; }
            .stat { padding-inline: 8px; }
            .stats-row { gap: 4px; }
          }
        `}</style>
      </motion.div>
    </AnimatePresence>
  );
}
