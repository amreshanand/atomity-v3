"use client";
import { motion } from "framer-motion";
import type { CloudProvider } from "@/hooks/useCloudData";

interface Props {
  provider: CloudProvider;
  isSelected: boolean;
  onClick: () => void;
  index: number;
}

// Inline SVG icons that render visibly on dark backgrounds
function AwsLogo({ active }: { active: boolean }) {
  return (
    <svg width="54" height="30" viewBox="0 0 54 30" fill="none" aria-hidden="true">
      <text x="1" y="22" fontFamily="'Arial Black',Arial,sans-serif" fontWeight="900" fontSize="20" fill={active ? "#ff9900" : "rgba(255,255,255,0.5)"}>aws</text>
      <path d="M10 27 Q27 31 44 27" stroke={active ? "#ff9900" : "rgba(255,255,255,0.3)"} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M41 25.5 L45.5 27 L41 28.5" fill={active ? "#ff9900" : "rgba(255,255,255,0.3)"}/>
    </svg>
  );
}
function AzureLogo({ active }: { active: boolean }) {
  const c = active ? "#4d9fff" : "rgba(255,255,255,0.5)";
  return (
    <svg width="52" height="40" viewBox="0 0 52 40" fill="none" aria-hidden="true">
      <polygon points="4,36 17,4 23,20 14,20 22,36" fill={c}/>
      <polygon points="20,8 32,36 44,36 34,8" fill={c} opacity="0.7"/>
      <text x="4" y="40" fontFamily="'Segoe UI',Arial,sans-serif" fontWeight="700" fontSize="11" fill={c}>Azure</text>
    </svg>
  );
}
function GcpLogo({ active }: { active: boolean }) {
  const c = active ? "#34a853" : "rgba(255,255,255,0.5)";
  return (
    <svg width="52" height="42" viewBox="0 0 52 42" fill="none" aria-hidden="true">
      <circle cx="26" cy="17" r="9" fill="none" stroke={active?"#4285f4":"rgba(255,255,255,0.4)"} strokeWidth="2.5"/>
      <circle cx="26" cy="17" r="4.5" fill={active?"#4285f4":"rgba(255,255,255,0.4)"}/>
      <line x1="19" y1="25" x2="11" y2="36" stroke={active?"#ea4335":"rgba(255,255,255,0.3)"} strokeWidth="2" strokeLinecap="round"/>
      <line x1="33" y1="25" x2="41" y2="36" stroke={active?"#fbbc05":"rgba(255,255,255,0.3)"} strokeWidth="2" strokeLinecap="round"/>
      <line x1="20" y1="9" x2="26" y2="2" stroke={active?"#34a853":"rgba(255,255,255,0.3)"} strokeWidth="2" strokeLinecap="round"/>
      <line x1="32" y1="9" x2="26" y2="2" stroke={active?"#34a853":"rgba(255,255,255,0.3)"} strokeWidth="2" strokeLinecap="round"/>
      <text x="2" y="42" fontFamily="'Arial',sans-serif" fontWeight="600" fontSize="9" fill={c}>Google Cloud</text>
    </svg>
  );
}
function OnPremLogo({ active }: { active: boolean }) {
  const c = active ? "#a855f7" : "rgba(255,255,255,0.5)";
  return (
    <svg width="44" height="40" viewBox="0 0 44 40" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="38" height="12" rx="3" stroke={c} strokeWidth="2" fill="none"/>
      <rect x="3" y="22" width="38" height="12" rx="3" stroke={c} strokeWidth="2" fill="none"/>
      <circle cx="36" cy="11" r="2.5" fill={c}/>
      <circle cx="36" cy="28" r="2.5" fill={c}/>
      <rect x="7" y="9.5" width="18" height="3" rx="1.5" fill={c} opacity="0.5"/>
      <rect x="7" y="26.5" width="12" height="3" rx="1.5" fill={c} opacity="0.5"/>
      <text x="3" y="40" fontFamily="'Arial',sans-serif" fontWeight="700" fontSize="9" fill={c}>ON-PREMISE</text>
    </svg>
  );
}

const LOGOS: Record<string, React.FC<{active:boolean}>> = {
  aws: AwsLogo, azure: AzureLogo, gcp: GcpLogo, onprem: OnPremLogo,
};

export function CloudNode({ provider, isSelected, onClick, index }: Props) {
  const Logo = LOGOS[provider.id];
  const c = provider.color;

  return (
    <motion.button
      onClick={onClick}
      className={`node-btn ${isSelected ? "node--on" : ""}`}
      initial={{ opacity: 0, scale: 0.4, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay: 0.35 + index * 0.13, duration: 0.65, type: "spring", stiffness: 180, damping: 18 }}
      whileHover={{ scale: 1.08, y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.95 }}
      aria-pressed={isSelected}
      aria-label={`Select ${provider.name}`}
    >
      {/* ── OCTAGON SHELL ── */}
      <div
        className="oct-shell"
        style={{
          borderColor: isSelected ? c : "rgba(255,255,255,0.12)",
          background: isSelected
            ? `radial-gradient(ellipse at 50% 20%, ${c}20 0%, rgba(4,10,24,0.95) 65%)`
            : "rgba(4,10,24,0.85)",
          boxShadow: isSelected
            ? `0 0 0 1px ${c}40, 0 0 30px ${c}30, 0 0 70px ${c}12, inset 0 1px 0 rgba(255,255,255,0.08)`
            : "inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {/* Corner accent lines when active */}
        {isSelected && (
          <>
            <div className="corner-tl" style={{ borderColor: c }} />
            <div className="corner-br" style={{ borderColor: c }} />
          </>
        )}

        {/* Dual pulse rings */}
        {isSelected && (
          <>
            <motion.div className="pulse" style={{ borderColor: `${c}70` }}
              animate={{ scale: [1, 1.22], opacity: [0.6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
            <motion.div className="pulse" style={{ borderColor: `${c}40` }}
              animate={{ scale: [1, 1.4], opacity: [0.4, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 0.5 }} />
          </>
        )}

        {/* Pod hexagons */}
        <div className="pod-grid">
          {Array.from({ length: Math.min(provider.pods, 5) }).map((_, i) => (
            <motion.div key={i} className="hex-pod"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7 + index * 0.1 + i * 0.055, type: "spring", stiffness: 260, damping: 22 }}
              style={{
                background: isSelected ? `${c}28` : "rgba(255,255,255,0.07)",
                borderColor: isSelected ? `${c}55` : "rgba(255,255,255,0.18)",
              }}
            />
          ))}
        </div>

        {/* Logo */}
        <div className="logo-wrap">
          <Logo active={isSelected} />
        </div>
      </div>

      {/* Provider name */}
      <motion.span className="node-name" style={{ color: isSelected ? c : "rgba(255,255,255,0.4)" }}>
        {provider.shortName}
      </motion.span>

      {/* Spend badge */}
      <div
        className="spend-badge"
        style={{
          background: isSelected ? `${c}14` : "rgba(255,255,255,0.04)",
          borderColor: isSelected ? `${c}50` : "rgba(255,255,255,0.1)",
          color: isSelected ? c : "rgba(255,255,255,0.35)",
          boxShadow: isSelected ? `0 0 12px ${c}20` : "none",
        }}
      >
        ${Math.round(provider.totalSpend / 1000)}k/mo
      </div>

      <style jsx>{`
        .node-btn {
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          background: none; border: none; cursor: pointer; padding: 4px; outline: none;
          -webkit-tap-highlight-color: transparent;
        }
        .node-btn:focus-visible .oct-shell { outline: 2px solid #00ff88; outline-offset: 4px; }

        .oct-shell {
          position: relative;
          inline-size: clamp(96px, 11.5vw, 134px);
          block-size: clamp(96px, 11.5vw, 134px);
          clip-path: polygon(29.3% 0%, 70.7% 0%, 100% 29.3%, 100% 70.7%, 70.7% 100%, 29.3% 100%, 0% 70.7%, 0% 29.3%);
          border: 1.5px solid;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
          transition: background 0.4s ease, border-color 0.35s ease, box-shadow 0.4s ease;
        }
        .corner-tl, .corner-br {
          position: absolute; inline-size: 14px; block-size: 14px; border: 2px solid;
        }
        .corner-tl { inset-block-start: 6px; inset-inline-start: 6px; border-inline-end: none; border-block-end: none; border-radius: 2px 0 0 0; }
        .corner-br { inset-block-end: 6px; inset-inline-end: 6px; border-inline-start: none; border-block-start: none; border-radius: 0 0 2px 0; }

        .pulse {
          position: absolute; inset: -10px;
          clip-path: polygon(29.3% 0%, 70.7% 0%, 100% 29.3%, 100% 70.7%, 70.7% 100%, 29.3% 100%, 0% 70.7%, 0% 29.3%);
          border: 1px solid; pointer-events: none;
        }

        .pod-grid {
          display: flex; gap: 3px; flex-wrap: wrap; justify-content: center; max-inline-size: 50px;
        }
        .hex-pod {
          inline-size: 11px; block-size: 11px;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          border: 1px solid;
          transition: background 0.3s ease, border-color 0.3s ease;
        }
        .logo-wrap { display: flex; align-items: center; justify-content: center; }

        .node-name {
          font-family: 'Sora', sans-serif;
          font-size: clamp(0.62rem, 1.1vw, 0.75rem); font-weight: 800;
          letter-spacing: 0.1em; text-transform: uppercase;
          transition: color 0.3s ease;
        }
        .spend-badge {
          font-family: 'DM Mono', monospace;
          font-size: clamp(0.58rem, 0.9vw, 0.68rem); font-weight: 500;
          padding: 3px 12px; border-radius: 999px; border: 1px solid;
          transition: all 0.35s ease; white-space: nowrap;
        }
      `}</style>
    </motion.button>
  );
}
