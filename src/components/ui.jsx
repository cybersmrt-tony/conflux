import { getStatusColor, getSeverityColor, getStatusLabel } from '../utils/colors';

const mono = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace";

export const Badge = ({ status, large }) => (
  <span style={{
    display: "inline-block", padding: large ? "3px 10px" : "2px 8px", borderRadius: "2px",
    fontSize: large ? "11px" : "10px", fontFamily: mono, fontWeight: 600, letterSpacing: "0.05em",
    background: `${getStatusColor(status) || getSeverityColor(status)}18`,
    color: getStatusColor(status) || getSeverityColor(status),
    border: `1px solid ${(getStatusColor(status) || getSeverityColor(status))}40`,
  }}>
    {getStatusLabel(status)}
  </span>
);

export const ConnectionBadge = ({ status }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: "5px", padding: "2px 8px", borderRadius: "2px",
    fontSize: "10px", fontFamily: mono, fontWeight: 600,
    background: `${getSeverityColor(status)}15`, color: getSeverityColor(status),
    border: `1px solid ${getSeverityColor(status)}30`,
  }}>
    <span style={{
      width: "6px", height: "6px", borderRadius: "50%", background: getSeverityColor(status),
      boxShadow: status === "connected" ? `0 0 6px ${getSeverityColor(status)}80` : "none",
    }} />
    {status.toUpperCase()}
  </span>
);

export const ControlBar = ({ impl, partial, gap, total }) => (
  <div style={{ display: "flex", height: "6px", borderRadius: "3px", overflow: "hidden", background: "#0f172a", width: "100%" }}>
    <div style={{ width: `${(impl / total) * 100}%`, background: "#22c55e", transition: "width 0.6s" }} />
    <div style={{ width: `${(partial / total) * 100}%`, background: "#eab308", transition: "width 0.6s" }} />
    <div style={{ width: `${(gap / total) * 100}%`, background: "#ef4444", transition: "width 0.6s" }} />
  </div>
);

export const RiskGauge = ({ score, size = 120 }) => {
  const r = (size - 16) / 2;
  const c = Math.PI * r;
  const f = (score / 100) * c;
  const col = score >= 70 ? "#ef4444" : score >= 40 ? "#eab308" : "#22c55e";
  return (
    <svg width={size} height={size / 2 + 16} viewBox={`0 0 ${size} ${size / 2 + 16}`}>
      <path d={`M 8 ${size / 2 + 4} A ${r} ${r} 0 0 1 ${size - 8} ${size / 2 + 4}`} fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
      <path d={`M 8 ${size / 2 + 4} A ${r} ${r} 0 0 1 ${size - 8} ${size / 2 + 4}`} fill="none" stroke={col} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${f} ${c}`} style={{ transition: "stroke-dasharray 0.8s ease-out" }} />
      <text x={size / 2} y={size / 2} textAnchor="middle" fill={col} style={{ fontSize: "24px", fontFamily: mono, fontWeight: 700 }}>{score}</text>
      <text x={size / 2} y={size / 2 + 16} textAnchor="middle" fill="#64748b" style={{ fontSize: "9px", fontFamily: mono, letterSpacing: "0.1em" }}>RISK SCORE</text>
    </svg>
  );
};

export const TrendArrow = ({ value }) => {
  if (value === 0) return <span style={{ color: "#94a3b8" }}>—</span>;
  const good = value < 0;
  return (
    <span style={{ color: good ? "#22c55e" : "#ef4444", fontFamily: mono, fontSize: "13px" }}>
      {good ? "▼" : "▲"} {Math.abs(value)}%
    </span>
  );
};

export const SectionLabel = ({ children }) => (
  <div style={{ fontSize: "9px", fontFamily: mono, color: "#64748b", letterSpacing: "0.15em", marginBottom: "8px" }}>
    {children}
  </div>
);

export const Card = ({ children, style = {}, highlight }) => (
  <div style={{
    padding: "12px", background: "#0f172a", borderRadius: "4px",
    border: `1px solid ${highlight ? highlight + "30" : "#1e293b"}`, ...style,
  }}>
    {children}
  </div>
);

export const SidebarButton = ({ active, onClick, children, right }) => (
  <button onClick={onClick} style={{
    display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%",
    padding: "10px 12px", background: active ? "#1e293b" : "transparent",
    border: active ? "1px solid #334155" : "1px solid transparent",
    borderRadius: "4px", cursor: "pointer", transition: "all 0.15s",
    color: active ? "#f1f5f9" : "#94a3b8", fontFamily: mono, fontSize: "12px", textAlign: "left",
  }}>
    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{children}</span>
    {right}
  </button>
);

export const MetricBox = ({ label, value, color = "#f1f5f9", small }) => (
  <Card>
    <div style={{ fontSize: "8px", color: "#64748b", fontFamily: mono, letterSpacing: "0.15em", marginBottom: "4px" }}>{label}</div>
    <div style={{ fontSize: small ? "14px" : "18px", fontWeight: 700, color, fontFamily: mono }}>{value}</div>
  </Card>
);
