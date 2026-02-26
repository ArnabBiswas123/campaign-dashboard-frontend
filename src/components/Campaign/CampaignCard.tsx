import { useState, type FC, type CSSProperties, type ReactNode } from "react";
import type { Campaign } from "../../types/campaign";
import { XI, IgI, YtI, TkI, CopyI, ShareI } from "../ui/Icons";
import CardArt from "./CardArt"

interface CampaignCardProps {
  c: Campaign;
  d: boolean; 
}

export const CampaignCard: FC<CampaignCardProps> = ({ c, d }) => {
  const [hov, setHov] = useState(false);

  const platIcon: Record<string, ReactNode> = { 
    X: <XI />, 
    Instagram: <IgI />, 
    YouTube: <YtI />, 
    TikTok: <TkI /> 
  };

  const iconBtn: CSSProperties = { 
    width: 34, 
    height: 34, 
    borderRadius: 8, 
    background: d ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)", 
    border: `1px solid ${d ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.09)"}`, 
    color: d ? "#9ca3af" : "#6b7280", 
    cursor: "pointer", 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "center", 
    flexShrink: 0 
  };

  return (
    <div 
      onMouseEnter={() => setHov(true)} 
      onMouseLeave={() => setHov(false)} 
      style={{ 
        background: d ? "#180c0c" : "#ffffff", 
        borderRadius: 12, 
        overflow: "hidden", 
        border: `1px solid ${d ? "#2a1010" : "#e5e7eb"}`, 
        transform: hov ? "translateY(-4px)" : "none", 
        boxShadow: hov ? (d ? "0 16px 48px rgba(220,38,38,0.18)" : "0 16px 40px rgba(0,0,0,0.12)") : "none", 
        transition: "transform 0.22s, box-shadow 0.22s", 
        display: "flex", 
        flexDirection: "column" 
      }}
    >
      <CardArt />
      
      <div style={{ padding: "13px 13px 0", flex: 1 }}>
        <h3 style={{ margin: "0 0 3px", fontSize: 14, fontWeight: 700, color: d ? "#f9fafb" : "#111827", letterSpacing: "-0.01em", lineHeight: 1.3 }}>
          {c.title}
        </h3>
        <p style={{ margin: "0 0 9px", fontSize: 12, color: "#dc2626", fontWeight: 600 }}>
          ${c.budget} / {c.views.toLocaleString()} Views
        </p>
        
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 9 }}>
          {c.tags.map((t) => (
            <span key={t} style={{ padding: "3px 9px", background: d ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.05)", color: d ? "#d1d5db" : "#374151", border: `1px solid ${d ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"}`, borderRadius: 20, fontSize: 11, fontWeight: 500, whiteSpace: "nowrap" }}>
              {t}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 6, marginBottom: 11 }}>
          {(c.platforms ?? ["X", "Instagram", "YouTube", "TikTok"]).map((p) => (
            <div key={p} style={{ width: 26, height: 26, borderRadius: 6, background: d ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)", border: `1px solid ${d ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`, color: d ? "#9ca3af" : "#6b7280", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {platIcon[p]}
            </div>
          ))}
        </div>
      </div>

      <div style={{ margin: "0 13px 11px", background: d ? "rgba(255,255,255,0.04)" : "#f9fafb", border: `1px solid ${d ? "#2a1010" : "#e5e7eb"}`, borderRadius: 8, padding: "9px 11px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
          <span style={{ fontSize: 12, color: d ? "#c9c9c9" : "#6b7280", fontWeight: 500 }}>Budget used</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#dc2626" }}>{c.budgetUsed.toFixed(2)}%</span>
        </div>
        <div style={{ height: 4, background: d ? "#2d2d2d" : "#e5e7eb", borderRadius: 99, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${c.budgetUsed}%`, background: "linear-gradient(90deg,#dc2626,#f87171)", borderRadius: 99 }} />
        </div>
      </div>

      <div style={{ padding: "0 13px 13px", display: "flex", gap: 7, alignItems: "center" }}>
        <button style={iconBtn}><CopyI /></button>
        <button style={iconBtn}><ShareI /></button>
        <button style={{ flex: 1, height: 34, background: d ? "#dc2626" : "#111827", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Barlow',sans-serif" }}>
          View Details
        </button>
      </div>
    </div>
  );
};