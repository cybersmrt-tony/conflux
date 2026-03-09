import { Badge, Card, SectionLabel, RiskGauge, TrendArrow } from '../components/ui';
import { getSeverityColor } from '../utils/colors';

const mono = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace";

export default function LeadershipView({ areas }) {
  const totalInv = areas.reduce((s, a) => { const m = a.risk.investmentNeeded.match(/\$([0-9,]+)K/); return s + (m ? parseInt(m[1].replace(",", "")) : 0); }, 0);
  const avgRisk = Math.round(areas.reduce((s, a) => s + a.risk.riskScore, 0) / areas.length);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", height: "100%" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "16px" }}>
        <Card style={{ textAlign: "center" }}>
          <RiskGauge score={avgRisk} />
          <div style={{ fontSize: "9px", color: "#64748b", fontFamily: mono, letterSpacing: "0.15em", marginTop: "4px" }}>AGGREGATE</div>
        </Card>
        <Card style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }} highlight={areas.filter(a => a.risk.overallRisk === "high").length > 0 ? "#ef4444" : null}>
          <div style={{ fontSize: "32px", fontWeight: 700, color: "#ef4444", fontFamily: mono }}>{areas.filter(a => a.risk.overallRisk === "high").length}</div>
          <div style={{ fontSize: "9px", color: "#64748b", fontFamily: mono, letterSpacing: "0.15em" }}>HIGH RISK AREAS</div>
        </Card>
        <Card style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
          <div style={{ fontSize: "32px", fontWeight: 700, color: "#f1f5f9", fontFamily: mono }}>${totalInv}K</div>
          <div style={{ fontSize: "9px", color: "#64748b", fontFamily: mono, letterSpacing: "0.15em" }}>INVESTMENT NEEDED</div>
        </Card>
        <Card style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
          <div style={{ fontSize: "32px", fontWeight: 700, color: "#22c55e", fontFamily: mono }}>
            {Math.round((areas.reduce((s, a) => s + a.compliance.implemented, 0) / areas.reduce((s, a) => s + a.compliance.totalControls, 0)) * 100)}%
          </div>
          <div style={{ fontSize: "9px", color: "#64748b", fontFamily: mono, letterSpacing: "0.15em" }}>COMPLIANCE</div>
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "160px 80px 80px 60px 1fr 120px", gap: "0", padding: "8px 12px", fontSize: "9px", fontFamily: mono, color: "#475569", letterSpacing: "0.1em" }}>
        <span>AREA</span><span>RISK</span><span>TREND</span><span>SCORE</span><span>KEY METRIC</span><span style={{ textAlign: "right" }}>INVESTMENT</span>
      </div>
      {[...areas].sort((a, b) => b.risk.riskScore - a.risk.riskScore).map(a => (
        <Card key={a.id} highlight={a.risk.overallRisk === "high" ? "#ef4444" : null} style={{ padding: "14px 12px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "160px 80px 80px 60px 1fr 120px", alignItems: "center" }}>
            <span style={{ fontFamily: mono, fontSize: "13px", color: "#f1f5f9", fontWeight: 600 }}>{a.name}</span>
            <Badge status={a.risk.overallRisk} />
            <TrendArrow value={a.risk.quarterOverQuarter} />
            <span style={{ fontFamily: mono, fontSize: "16px", fontWeight: 700, color: getSeverityColor(a.risk.overallRisk) }}>{a.risk.riskScore}</span>
            <span style={{ fontFamily: mono, fontSize: "12px", color: "#94a3b8" }}>{a.risk.keyMetric}</span>
            <span style={{ fontFamily: mono, fontSize: "12px", color: "#e2e8f0", textAlign: "right" }}>{a.risk.investmentNeeded.split("—")[0].trim()}</span>
          </div>
        </Card>
      ))}

      <SectionLabel>BUSINESS IMPACT — HIGH & MODERATE RISK</SectionLabel>
      {areas.filter(a => a.risk.overallRisk !== "low").sort((a, b) => b.risk.riskScore - a.risk.riskScore).map(a => (
        <Card key={a.id} highlight={a.risk.overallRisk === "high" ? "#ef4444" : null}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
            <span style={{ fontFamily: mono, fontSize: "12px", color: "#f1f5f9", fontWeight: 600 }}>{a.name}</span>
            <Badge status={a.risk.overallRisk} />
          </div>
          <div style={{ fontSize: "12px", color: "#94a3b8", lineHeight: 1.6 }}>{a.risk.businessImpact}</div>
          <div style={{ marginTop: "8px", fontSize: "11px", fontFamily: mono, color: "#64748b" }}>
            RECOMMENDED: <span style={{ color: "#e2e8f0" }}>{a.risk.investmentNeeded}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}
