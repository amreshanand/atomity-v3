import { CloudTopologySection } from "@/components/CloudTopologySection";

export default function Home() {
  return (
    <main>
      {/* ── HERO ── */}
      <section style={{
        minHeight: "100svh",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        textAlign: "center",
        padding: "clamp(48px,8vw,100px) clamp(20px,5vw,64px)",
        gap: "24px", position: "relative", zIndex: 1,
      }}>

        {/* Atomity logo mark */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
          <div style={{
            width: "40px", height: "40px", borderRadius: "12px",
            background: "linear-gradient(135deg, rgba(0,255,136,0.9), rgba(77,159,255,0.9))",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 24px rgba(0,255,136,0.35)",
          }}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="11" cy="11" r="3" fill="white"/>
              <ellipse cx="11" cy="11" rx="9.5" ry="4.5" stroke="white" strokeWidth="1.5" fill="none"/>
              <ellipse cx="11" cy="11" rx="9.5" ry="4.5" stroke="white" strokeWidth="1.5" fill="none" transform="rotate(60 11 11)"/>
              <ellipse cx="11" cy="11" rx="9.5" ry="4.5" stroke="white" strokeWidth="1.5" fill="none" transform="rotate(120 11 11)"/>
            </svg>
          </div>
          <span style={{
            fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: "1.4rem",
            letterSpacing: "-0.03em", color: "rgba(240,244,255,0.95)",
          }}>atomity</span>
        </div>

        {/* Pill badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          padding: "5px 18px", borderRadius: "999px",
          background: "rgba(0,255,136,0.07)", border: "1px solid rgba(0,255,136,0.2)",
          fontSize: "clamp(0.6rem,1vw,0.7rem)", fontWeight: 700,
          letterSpacing: "0.12em", textTransform: "uppercase", color: "#00ff88",
        }}>
          <span style={{ width:5,height:5,borderRadius:"50%",background:"#00ff88",boxShadow:"0 0 8px #00ff88",display:"inline-block" }}/>
          Cloud Intelligence · Sovereign AI Workloads
        </div>

        {/* Main headline */}
        <h1 style={{
          fontFamily: "'Sora',sans-serif",
          fontSize: "clamp(2.6rem,8.5vw,6.5rem)",
          fontWeight: 800, lineHeight: 1.05,
          letterSpacing: "-0.04em",
          color: "rgba(240,244,255,0.95)",
          maxWidth: "960px", margin: 0,
        }}>
          Stop bleeding money<br/>
          <span style={{
            background: "linear-gradient(90deg,#00ff88 0%,#4d9fff 45%,#a855f7 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          }}>on cloud waste.</span>
        </h1>

        <p style={{
          fontSize: "clamp(0.95rem,2vw,1.18rem)", color: "rgba(139,163,199,0.85)",
          lineHeight: 1.7, maxWidth: "520px", margin: 0,
        }}>
          Real-time cost intelligence across AWS, Azure, GCP and on-premise.
          Identify waste. Optimize spend. Ship faster.
        </p>

        {/* CTA buttons */}
        <div style={{ display:"flex", gap:"14px", flexWrap:"wrap", justifyContent:"center", marginTop:"6px" }}>
          <a href="#topology" style={{
            padding:"13px 36px", borderRadius:"999px",
            background:"linear-gradient(135deg,#00ff88,#00d970)",
            color:"#020408", fontWeight:800, fontSize:"0.95rem", letterSpacing:"0.01em",
            textDecoration:"none", boxShadow:"0 0 36px rgba(0,255,136,0.4), 0 4px 16px rgba(0,0,0,0.3)",
            fontFamily:"'Sora',sans-serif",
          }}>
            Explore the platform ↓
          </a>
          <a href="#topology" style={{
            padding:"13px 32px", borderRadius:"999px",
            background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.14)",
            color:"rgba(240,244,255,0.8)", fontWeight:600, fontSize:"0.95rem",
            textDecoration:"none",
          }}>
            View live demo
          </a>
        </div>

        {/* Scroll nudge */}
        <div style={{
          position:"absolute", bottom:"28px",
          display:"flex", flexDirection:"column", alignItems:"center", gap:"6px", opacity:0.35,
        }}>
          <span style={{fontSize:"0.6rem",letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(139,163,199,0.8)"}}>scroll</span>
          <div style={{width:"1px",height:"44px",background:"linear-gradient(to bottom,rgba(0,255,136,0.7),transparent)"}}/>
        </div>
      </section>

      {/* ── TOPOLOGY ── */}
      <div id="topology">
        <CloudTopologySection />
      </div>
    </main>
  );
}
