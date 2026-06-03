"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useCloudData } from "@/hooks/useCloudData";
import { CloudNode } from "./CloudNode";
import { CostChart } from "./CostChart";
import { DataFlowLines } from "./DataFlowLines";
import { AnimatedNumber } from "./AnimatedNumber";

export function CloudTopologySection() {
  const { data: providers, isLoading, isError, refetch } = useCloudData();
  const [selectedId, setSelectedId] = useState("aws");
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-8% 0px" });

  const selected = providers?.find(p => p.id === selectedId) ?? providers?.[0] ?? null;
  const total   = providers?.reduce((s, p) => s + p.totalSpend, 0) ?? 0;
  const savings = providers?.reduce((s, p) => s + p.savings, 0) ?? 0;

  // Which node is selected changes which bar glows — handled in CostChart via provider.id key

  return (
    <section ref={sectionRef} className="sec" aria-labelledby="topo-h2">

      {/* Eyebrow */}
      <motion.div className="eyebrow"
        initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55 }}>
        <span className="eyebrow-pip" />
        <span>Multi-Cloud Intelligence Platform</span>
        <span className="eyebrow-tag">Live</span>
      </motion.div>

      {/* Headline */}
      <motion.div className="hd-block"
        initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
        <h2 id="topo-h2" className="headline">
          Total clarity across<br />
          <span className="headline-g">every cloud provider</span>
        </h2>
        <p className="subline">
          Click any provider to see its live cost breakdown — CPU, GPU, RAM, storage
          and network spend analyzed in real time.
        </p>
      </motion.div>

      {/* KPIs */}
      {!isLoading && !isError && (
        <motion.div className="kpi-band"
          initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.22, duration: 0.55 }}>
          {[
            { val: savings, prefix: "$", label: "savings identified", cls: "kpi-g" },
            { val: total,   prefix: "$", label: "total monthly spend", cls: "" },
            { val: 4,       prefix: "",  label: "providers connected",  cls: "kpi-b" },
            { val: total > 0 ? Math.round(savings / total * 100) : 0, prefix: "", suffix: "%", label: "avg cost reduction", cls: "kpi-a" },
          ].map((k, i) => (
            <div key={i} className="kpi-cell">
              <span className={`kpi-num ${k.cls}`}>
                {k.prefix}<AnimatedNumber value={k.val} />{k.suffix ?? ""}
              </span>
              <span className="kpi-lbl">{k.label}</span>
            </div>
          ))}
        </motion.div>
      )}

      {/* ── TOPOLOGY STAGE ── */}
      <motion.div className="stage-wrap"
        initial={{ opacity: 0, scale: 0.96 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.18, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>

        {isLoading && (
          <div className="loading-stage" aria-busy="true" aria-label="Loading cloud data">
            <div className="loading-inner">
              {[0,1,2,3].map(i => (
                <motion.div key={i} className="skel-node"
                  animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.97, 1.02, 0.97] }}
                  transition={{ duration: 1.8, delay: i * 0.2, repeat: Infinity }} />
              ))}
              <div className="skel-chart">
                {[72,42,58,28,48,32].map((h, i) => (
                  <motion.div key={i} className="skel-bar" style={{ height: `${h}%` }}
                    animate={{ opacity: [0.15, 0.4, 0.15] }}
                    transition={{ duration: 1.4, delay: i * 0.1, repeat: Infinity }} />
                ))}
              </div>
            </div>
          </div>
        )}

        {isError && (
          <div className="err-stage" role="alert">
            <span style={{ fontSize: "2rem" }}>⚡</span>
            <p style={{ color: "rgba(139,163,199,0.8)", fontSize: "0.9rem" }}>Failed to load cloud data</p>
            <button onClick={() => refetch()} className="retry-btn">Retry connection</button>
          </div>
        )}

        {!isLoading && !isError && providers && selected && (
          <div className="topo-grid">
            {/* SVG lines layer */}
            <DataFlowLines activeId={selectedId} providers={providers} />

            {/* Nodes */}
            <div className="cell cell-tl">
              <CloudNode provider={providers[0]} isSelected={selectedId === providers[0].id}
                onClick={() => setSelectedId(providers[0].id)} index={0} />
            </div>
            <div className="cell cell-tc" />
            <div className="cell cell-tr">
              <CloudNode provider={providers[1]} isSelected={selectedId === providers[1].id}
                onClick={() => setSelectedId(providers[1].id)} index={1} />
            </div>
            <div className="cell cell-ml" />
            <div className="cell cell-mc">
              <CostChart provider={selected} allProviders={providers} />
            </div>
            <div className="cell cell-mr" />
            <div className="cell cell-bl">
              <CloudNode provider={providers[2]} isSelected={selectedId === providers[2].id}
                onClick={() => setSelectedId(providers[2].id)} index={2} />
            </div>
            <div className="cell cell-bc" />
            <div className="cell cell-br">
              <CloudNode provider={providers[3]} isSelected={selectedId === providers[3].id}
                onClick={() => setSelectedId(providers[3].id)} index={3} />
            </div>

            <div className="bottom-label">
              <span className="bottom-label-text">Real-time · Multi-cloud · Unified view</span>
            </div>
          </div>
        )}
      </motion.div>

      {/* Instruction hint */}
      {!isLoading && !isError && (
        <motion.p className="hint"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 0.6 }}>
          ← Click any provider node to see its cost breakdown →
        </motion.p>
      )}

      <style jsx>{`
        .sec {
          min-block-size: 100svh;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: clamp(56px, 7vw, 96px) clamp(16px, 5vw, 72px);
          gap: clamp(20px, 2.8vw, 32px);
          position: relative; z-index: 1;
        }

        .eyebrow {
          display: flex; align-items: center; gap: 10px;
          font-size: clamp(0.62rem, 1.1vw, 0.72rem); font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--color-accent-primary);
        }
        .eyebrow-pip {
          inline-size: 6px; block-size: 6px; border-radius: 50%;
          background: var(--color-accent-primary);
          box-shadow: 0 0 10px var(--color-accent-primary);
          animation: pip 2s ease-in-out infinite;
        }
        @keyframes pip { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.65)} }
        .eyebrow-tag {
          padding: 1px 8px; border-radius: 999px;
          background: rgba(0,255,136,0.12); border: 1px solid rgba(0,255,136,0.3);
          font-size: 0.6rem; letter-spacing: 0.1em;
        }

        .hd-block { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; max-inline-size: 700px; }
        .headline {
          font-family: 'Sora', sans-serif;
          font-size: clamp(1.9rem, 4.8vw, 3.6rem); font-weight: 800;
          line-height: 1.1; letter-spacing: -0.03em; color: #f0f4ff; margin: 0;
        }
        .headline-g {
          background: linear-gradient(90deg, #00ff88 0%, #4d9fff 55%, #a855f7 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .subline {
          font-size: clamp(0.875rem, 1.7vw, 1rem); color: rgba(139,163,199,0.85);
          line-height: 1.65; margin: 0; max-inline-size: 520px;
        }

        .kpi-band {
          display: flex; align-items: center; gap: 0; flex-wrap: wrap; justify-content: center;
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 18px; padding: 14px 8px;
          backdrop-filter: blur(16px);
        }
        .kpi-cell {
          display: flex; flex-direction: column; align-items: center; gap: 3px;
          padding-inline: clamp(14px, 2.5vw, 28px);
          border-inline-end: 1px solid rgba(255,255,255,0.08);
        }
        .kpi-cell:last-child { border-inline-end: none; }
        .kpi-num {
          font-family: 'DM Mono', monospace;
          font-size: clamp(1rem, 2.5vw, 1.4rem); font-weight: 500;
          color: #f0f4ff; font-variant-numeric: tabular-nums;
        }
        .kpi-g { color: #00ff88; }
        .kpi-b { color: #4d9fff; }
        .kpi-a { color: #fbbf24; }
        .kpi-lbl {
          font-size: clamp(0.55rem, 0.9vw, 0.64rem); color: rgba(139,163,199,0.6);
          text-transform: uppercase; letter-spacing: 0.08em; white-space: nowrap;
        }

        .stage-wrap { inline-size: 100%; max-inline-size: 1000px; }

        .topo-grid {
          position: relative;
          display: grid;
          grid-template-columns: auto 1fr auto;
          grid-template-rows: auto 1fr auto;
          gap: clamp(12px, 2.2vw, 32px);
          align-items: center; justify-items: center;
          min-block-size: clamp(380px, 54vw, 640px);
        }
        .cell { display: flex; align-items: center; justify-content: center; }
        .cell-tl { grid-column:1; grid-row:1; }
        .cell-tc { grid-column:2; grid-row:1; }
        .cell-tr { grid-column:3; grid-row:1; }
        .cell-ml { grid-column:1; grid-row:2; }
        .cell-mc { grid-column:2; grid-row:2; }
        .cell-mr { grid-column:3; grid-row:2; }
        .cell-bl { grid-column:1; grid-row:3; }
        .cell-bc { grid-column:2; grid-row:3; }
        .cell-br { grid-column:3; grid-row:3; }

        .bottom-label {
          position: absolute;
          inset-block-start: calc(50% + 95px);
          inset-inline-start: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
        }
        .bottom-label-text {
          font-size: 0.62rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
          color: rgba(139,163,199,0.55);
        }

        .loading-stage {
          display: flex; align-items: center; justify-content: center;
          min-block-size: 420px;
        }
        .loading-inner {
          display: grid; grid-template-columns: 1fr auto 1fr;
          align-items: center; gap: 32px; inline-size: 100%;
        }
        .skel-node {
          inline-size: clamp(90px,10vw,120px); block-size: clamp(90px,10vw,120px);
          background: rgba(255,255,255,0.05); border-radius: 16px;
          clip-path: polygon(29.3% 0%,70.7% 0%,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0% 70.7%,0% 29.3%);
          justify-self: center;
        }
        .skel-chart {
          background: rgba(255,255,255,0.04); border-radius: 20px;
          inline-size: clamp(280px,38vw,460px); block-size: 200px;
          display: flex; align-items: flex-end; gap: 10px; padding: 20px;
          grid-column: 2;
        }
        .skel-bar { flex: 1; border-radius: 4px; background: rgba(0,255,136,0.12); }

        .err-stage {
          display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 60px;
        }
        .retry-btn {
          padding: 10px 28px; background: #00ff88; color: #000;
          border: none; border-radius: 999px; cursor: pointer;
          font-weight: 700; font-size: 0.9rem; font-family: inherit;
        }

        .hint {
          font-size: clamp(0.65rem, 1.1vw, 0.75rem); color: rgba(139,163,199,0.4);
          letter-spacing: 0.06em; text-align: center;
        }

        @media (max-width: 640px) {
          .kpi-cell { padding-inline: 10px; }
          .kpi-cell { border-inline-end: none; border-block-end: 1px solid rgba(255,255,255,0.06); }
          .kpi-cell:last-child { border-block-end: none; }
        }
      `}</style>
    </section>
  );
}
