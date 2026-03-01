import { useState, type FC, type CSSProperties, type ReactNode } from "react";
import type { Campaign } from "../../types/campaign";
import { XI, IgI, YtI, TkI, CopyI, ShareI } from "../ui/Icons";
import CardArt from "./CardArt";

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
    TikTok: <TkI />,
  };


  const iconBtn: CSSProperties = {
    width: 34,
    height: 34,
    borderRadius: 8,
    background: d ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)",
    border: `1px solid ${d ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.09)"}`,
    color: "#A6A6A6",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    padding: 0,
    outline: "none",
  };

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: d
          ? "linear-gradient(180deg, #1a0a0a 0%, rgba(255,0,0,0.10) 100%)"
          : "#ffffff",
        borderRadius: 6,
        overflow: "hidden",
        border: `1px solid ${d ? "#2a1010" : "#e5e7eb"}`,
        transform: hov ? "translateY(-4px)" : "none",
        boxShadow: hov
          ? d
            ? "0 16px 48px rgba(220,38,38,0.18)"
            : "0 16px 40px rgba(0,0,0,0.12)"
          : "none",
        transition: "transform 0.22s, box-shadow 0.22s",
        display: "flex",
        flexDirection: "column",
      }}
    >

      <CardArt />

      <div style={{ padding: "13px 13px 0", flex: 1 }}>

        <h3
          style={{
            margin: "0 0 4px",
            fontSize: 15,
            fontWeight: 700,
            color: d ? "#f9fafb" : "#111827",
            letterSpacing: "-0.01em",
            lineHeight: 1.25,
            fontFamily: "Ebrima, sans-serif",
          }}
        >
          {c.title}
        </h3>

        <p
          style={{
            margin: "0 0 10px",
            fontSize: 12,
            color: "#dc2626",
            fontWeight: 600,
            fontFamily: "Ebrima, sans-serif",
          }}
        >
          ${c.budget} / {c.views.toLocaleString()} Views
        </p>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
          {c.tags.map((t) => (
            <span
              key={t}
              style={{
                padding: "3px 10px",
                background: d ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.05)",
                color: d ? "#ffffff" : "#374151",
                border: `1px solid ${d ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)"}`,
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 400,
                whiteSpace: "nowrap",
                fontFamily: "Ebrima, sans-serif",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
          {(c.platforms ?? ["X", "Instagram", "YouTube", "TikTok"]).map((p) => (
            <div
              key={p}
              style={{
                width: 28,
                height: 28,
                borderRadius: 7,
                background: d ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
                border: `1px solid ${d ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)"}`,
                color: "#A6A6A6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {platIcon[p]}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          margin: "0 13px 12px",
          background: d ? "rgba(255,255,255,0.04)" : "#f9fafb",
          border: `1px solid ${d ? "#2a1010" : "#e5e7eb"}`,
          borderRadius: 8,
          padding: "10px 12px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <span style={{ fontSize: 12, color: d ? "#c9c9c9" : "#6b7280", fontWeight: 500, fontFamily: "Ebrima, sans-serif" }}>
            Budget used
          </span>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#dc2626", fontFamily: "Ebrima, sans-serif" }}>
            {c.budgetUsed.toFixed(2)}%
          </span>
        </div>
        <div style={{ height: 4, background: d ? "#2d2d2d" : "#e5e7eb", borderRadius: 99, overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${c.budgetUsed}%`,
              background: "linear-gradient(90deg, #dc2626, #f87171)",
              borderRadius: 99,
            }}
          />
        </div>
      </div>

      <div style={{ padding: "0 13px 14px", display: "flex", gap: 8, alignItems: "center" }}>
        <button style={iconBtn} aria-label="Copy"><CopyI /></button>
        <button style={iconBtn} aria-label="Share"><ShareI /></button>
        <button
          style={{
            flex: 1,
            height: 34,
            background: d ? "#dc2626" : "#111827",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "Ebrima, sans-serif",
            letterSpacing: "0.01em",
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.background = d ? "#b91c1c" : "#1f2937")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.background = d ? "#dc2626" : "#111827")
          }
        >
          View Details
        </button>
      </div>
    </div>
  );
};