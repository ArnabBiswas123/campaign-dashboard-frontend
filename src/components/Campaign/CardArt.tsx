import type { FC } from "react";
const CardArt: FC = () => (
    <div style={{ height: 175, background: "linear-gradient(135deg,#0f766e 0%,#f97316 38%,#7c3aed 72%,#1e3a5f 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-55%)", width: 200, height: 200, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.13)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 10, left: 10, background: "rgba(0,0,0,0.52)", backdropFilter: "blur(6px)", borderRadius: 6, padding: "3px 9px" }}>
            <span style={{ color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: "0.05em" }}>Ko<span style={{ color: "#ef4444" }}>D</span>EUS</span>
        </div>
        <div style={{ position: "absolute", top: 11, right: 11, color: "rgba(255,255,255,0.65)" }}>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
        </div>
        <div style={{ position: "absolute", bottom: 26, left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "flex-end" }}>
            {([{ c: "#34d399", w: 48, h: 56, ml: 0, mb: 4 }, { c: "#a855f7", w: 64, h: 74, ml: -12, mb: 0 }, { c: "#f97316", w: 52, h: 60, ml: -12, mb: 3 }] as const).map((b, i) => (
                <div key={i} style={{ width: b.w, height: b.h, marginLeft: b.ml, marginBottom: b.mb, borderRadius: "50% 50% 35% 35%", background: `radial-gradient(ellipse at 38% 28%,${b.c}dd 0%,${b.c}55 60%,transparent 100%)`, boxShadow: "0 6px 18px rgba(0,0,0,0.35)", flexShrink: 0, position: "relative" }}>
                    <div style={{ position: "absolute", top: "8%", left: "50%", transform: "translateX(-50%)", width: "52%", height: "46%", borderRadius: "50%", background: `radial-gradient(circle at 38% 32%,${b.c}ff,${b.c}99)` }} />
                </div>
            ))}
        </div>
        <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", borderRadius: 5, padding: "3px 12px", whiteSpace: "nowrap" }}>
            <span style={{ color: "#e2e8f0", fontSize: 10, letterSpacing: "0.07em", fontStyle: "italic" }}>Autonomy Needs Boundaries</span>
        </div>
    </div>
);
export default CardArt
