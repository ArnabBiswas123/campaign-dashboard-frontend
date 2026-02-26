import type { FC } from "react";
const Skeleton: FC<{ d: boolean }> = ({ d }) => {
  const sh = d ? "#252525" : "#e5e7eb";
  return (
    <div style={{ borderRadius: 12, overflow: "hidden", border: `1px solid ${d ? "#222" : "#e5e7eb"}`, background: d ? "#161616" : "#fff" }}>
      <div style={{ height: 175, background: sh, animation: "shimmer 1.6s ease-in-out infinite" }} />
      <div style={{ padding: 13 }}>
        {[140, 90, 60, 100].map((w, i) => <div key={i} style={{ height: i === 0 ? 16 : 11, width: w, background: sh, borderRadius: 6, marginBottom: 9, animation: "shimmer 1.6s ease-in-out infinite", animationDelay: `${i * 0.08}s` }} />)}
        <div style={{ height: 36, background: sh, borderRadius: 8, marginTop: 12, animation: "shimmer 1.6s ease-in-out infinite" }} />
      </div>
    </div>
  );
};
export default Skeleton;