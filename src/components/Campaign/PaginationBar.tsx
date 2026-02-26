import type { FC, CSSProperties } from "react";
import { ChevLI, ChevRI } from "../ui/Icons"; 
import type { Pagination } from "../../types/campaign";

interface PaginationBarProps {
  dark: boolean;
  pagination: Pagination;
  onChange: (page: number) => void;
}

export const PaginationBar: FC<PaginationBarProps> = ({ dark: d, pagination, onChange }) => {
  const { page, totalPages, total, limit } = pagination;
  
  // Logic to calculate which page numbers to show
  const pages: (number | "...")[] = [];
  const add = (n: number) => { if (!pages.includes(n)) pages.push(n); };
  
  add(1);
  if (page > 3) pages.push("...");
  if (page > 2) add(page - 1);
  add(page);
  if (page < totalPages - 1) add(page + 1);
  if (page < totalPages - 2) pages.push("...");
  if (totalPages > 1) add(totalPages);

  const getBtnStyle = (disabled: boolean): CSSProperties => ({
    height: 34,
    minWidth: 34,
    borderRadius: 8,
    padding: "0 10px",
    background: d ? "#161616" : "#fff",
    border: `1px solid ${disabled ? (d ? "#222" : "#f3f4f6") : (d ? "#2b2b2b" : "#e5e7eb")}`,
    color: disabled ? (d ? "#3a3a3a" : "#d1d5db") : (d ? "#e5e7eb" : "#374151"),
    cursor: disabled ? "not-allowed" : "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Barlow',sans-serif",
    fontSize: 13,
    fontWeight: 500,
    transition: "all 0.2s"
  });

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div style={{ 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "space-between", 
      flexWrap: "wrap", 
      gap: 12, 
      marginTop: 32, 
      paddingTop: 20, 
      borderTop: `1px solid ${d ? "#1f1f1f" : "#e5e7eb"}` 
    }}>
      <span style={{ fontSize: 13, color: d ? "#6b7280" : "#9ca3af", fontWeight: 500 }}>
        Showing <b style={{ color: d ? "#e5e7eb" : "#374151" }}>{from}–{to}</b> of <b style={{ color: d ? "#e5e7eb" : "#374151" }}>{total}</b> campaigns
      </span>

      <div style={{ display: "flex", gap: 5, alignItems: "center" }}>

        <button 
          disabled={page <= 1} 
          onClick={() => onChange(page - 1)} 
          style={getBtnStyle(page <= 1)}
        >
          <ChevLI />
        </button>

     
        {pages.map((p, i) =>
          p === "..." ? (
            <span key={`ellip-${i}`} style={{ width: 34, textAlign: "center", fontSize: 13, color: d ? "#4b5563" : "#9ca3af" }}>…</span>
          ) : (
            <button 
              key={p} 
              onClick={() => onChange(p as number)} 
              style={{ 
                ...getBtnStyle(false), 
                width: 34, 
                padding: 0, 
                background: p === page ? "#dc2626" : (d ? "#161616" : "#fff"), 
                color: p === page ? "#fff" : (d ? "#e5e7eb" : "#374151"), 
                borderColor: p === page ? "#dc2626" : (d ? "#2b2b2b" : "#e5e7eb"), 
                fontWeight: p === page ? 700 : 500 
              }}
            >
              {p}
            </button>
          )
        )}

       
        <button 
          disabled={page >= totalPages} 
          onClick={() => onChange(page + 1)} 
          style={getBtnStyle(page >= totalPages)}
        >
          <ChevRI />
        </button>
      </div>
    </div>
  );
};