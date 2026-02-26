import type { FC } from "react";
import { SearchI } from "../ui/Icons";

interface StateProps {
  dark: boolean;
}


export const Skeleton: FC<StateProps> = ({ dark }) => {
  const sh = dark ? "#252525" : "#e5e7eb";
  return (
    <div style={{ 
      borderRadius: 12, 
      overflow: "hidden", 
      border: `1px solid ${dark ? "#222" : "#e5e7eb"}`, 
      background: dark ? "#161616" : "#fff" 
    }}>
      <div style={{ height: 175, background: sh, animation: "shimmer 1.6s ease-in-out infinite" }} />
      <div style={{ padding: 13 }}>
        {[140, 90, 60, 100].map((w, i) => (
          <div key={i} style={{ 
            height: i === 0 ? 16 : 11, 
            width: w, 
            background: sh, 
            borderRadius: 6, 
            marginBottom: 9, 
            animation: "shimmer 1.6s ease-in-out infinite", 
            animationDelay: `${i * 0.08}s` 
          }} />
        ))}
        <div style={{ height: 36, background: sh, borderRadius: 8, marginTop: 12, animation: "shimmer 1.6s ease-in-out infinite" }} />
      </div>
    </div>
  );
};

export const EmptyState: FC<StateProps> = ({ dark }) => (
  <div style={{ gridColumn: "1/-1", display: "flex", flexDirection: "column", alignItems: "center", padding: "80px 20px", gap: 14 }}>
    <div style={{ 
      width: 64, height: 64, borderRadius: "50%", 
      background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.2)", 
      display: "flex", alignItems: "center", justifyContent: "center", color: "#dc2626" 
    }}>
      <SearchI s={24} />
    </div>
    <h3 style={{ fontSize: 16, fontWeight: 700, color: dark ? "#f9fafb" : "#111827", margin: 0 }}>No campaigns found</h3>
    <p style={{ fontSize: 13, color: dark ? "#6b7280" : "#9ca3af", textAlign: "center", margin: 0 }}>Try adjusting your search or filters.</p>
  </div>
);


interface ErrorProps extends StateProps {
  message: string;
  onRetry: () => void;
}

export const ErrorState: FC<ErrorProps> = ({ dark, message, onRetry }) => (
  <div style={{ gridColumn: "1/-1", display: "flex", flexDirection: "column", alignItems: "center", padding: "80px 20px", gap: 14 }}>
    <div style={{ 
      width: 64, height: 64, borderRadius: "50%", 
      background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.3)", 
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 
    }}>
      ⚠️
    </div>
    <h3 style={{ fontSize: 16, fontWeight: 700, color: dark ? "#f9fafb" : "#111827", margin: 0 }}>Failed to load campaigns</h3>
    <p style={{ fontSize: 13, color: dark ? "#6b7280" : "#9ca3af", textAlign: "center", maxWidth: 340, margin: 0 }}>{message}</p>
    <button 
      onClick={onRetry} 
      style={{ 
        marginTop: 4, height: 38, padding: "0 22px", background: "#dc2626", 
        color: "#fff", border: "none", borderRadius: 8, fontSize: 13, 
        fontWeight: 600, cursor: "pointer", fontFamily: "'Barlow',sans-serif" 
      }}
    >
      Try again
    </button>
  </div>
);