import { Badge, Card, SidebarButton, SectionLabel, MetricBox, ControlBar } from '../components/ui';

const mono = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace";

export default function ComplianceView({ areas, selectedArea, setSelectedArea, connectors }) {
  const area = areas.find(a => a.id === selectedArea) || areas[0];
  const c = area.compliance;
  const pct = Math.round((c.implemented / c.totalControls) * 100);
  const getSourceName = (id) => connectors.find(cn => cn.id === id)?.name || id;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: "16px", height: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <SectionLabel>CONTROL FAMILIES</SectionLabel>
        {areas.map(a => {
          const ap = Math.round((a.compliance.implemented / a.compliance.totalControls) * 100);
          return (
            <SidebarButton key={a.id} active={selectedArea === a.id} onClick={() => setSelectedArea(a.id)}
              right={<span style={{ fontSize: "11px", color: ap >= 90 ? "#22c55e" : ap >= 70 ? "#eab308" : "#ef4444" }}>{ap}%</span>}>
              {a.name}
            </SidebarButton>
          );
        })}
        <Card style={{ marginTop: "auto" }}>
          <SectionLabel>AGGREGATE POSTURE</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
            {[
              { l: "IMPL", v: areas.reduce((s, a) => s + a.compliance.implemented, 0), c: "#22c55e" },
              { l: "PARTIAL", v: areas.reduce((s, a) => s + a.compliance.partiallyImplemented, 0), c: "#eab308" },
              { l: "GAPS", v: areas.reduce((s, a) => s + a.compliance.notImplemented, 0), c: "#ef4444" },
            ].map(m => (
              <div key={m.l}>
                <div style={{ fontSize: "18px", fontWeight: 700, color: m.c, fontFamily: mono }}>{m.v}</div>
                <div style={{ fontSize: "8px", color: "#64748b", fontFamily: mono }}>{m.l}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "8px" }}>
            <ControlBar impl={areas.reduce((s, a) => s + a.compliance.implemented, 0)} partial={areas.reduce((s, a) => s + a.compliance.partiallyImplemented, 0)} gap={areas.reduce((s, a) => s + a.compliance.notImplemented, 0)} total={areas.reduce((s, a) => s + a.compliance.totalControls, 0)} />
          </div>
        </Card>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h2 style={{ margin: 0, color: "#f1f5f9", fontSize: "18px", fontWeight: 600 }}>{area.name}</h2>
            <span style={{ fontSize: "11px", color: "#64748b", fontFamily: mono }}>{c.controlFamily}</span>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "28px", fontWeight: 700, color: pct >= 90 ? "#22c55e" : pct >= 70 ? "#eab308" : "#ef4444", fontFamily: mono }}>{pct}%</div>
            <div style={{ fontSize: "8px", color: "#64748b", fontFamily: mono, letterSpacing: "0.15em" }}>IMPLEMENTED</div>
          </div>
        </div>
        <ControlBar impl={c.implemented} partial={c.partiallyImplemented} gap={c.notImplemented} total={c.totalControls} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "12px" }}>
          {[{ l: "FRAMEWORK", v: c.framework }, { l: "LAST ASSESSMENT", v: c.lastAssessment }, { l: "NEXT ASSESSMENT", v: c.nextAssessment }, { l: "POA&Ms", v: c.poamItems }].map(m => (
            <MetricBox key={m.l} label={m.l} value={m.v} small />
          ))}
        </div>
        <Card style={{ flex: 1, overflow: "auto", padding: 0 }}>
          <div style={{ padding: "12px 12px 4px" }}><SectionLabel>CONTROL STATUS</SectionLabel></div>
          {c.findings.map((f, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "70px 1fr auto auto", alignItems: "center", gap: "12px", padding: "10px 12px", borderBottom: "1px solid #1e293b" }}>
              <div style={{ fontFamily: mono, fontSize: "12px", color: "#3b82f6", fontWeight: 700 }}>{f.control}</div>
              <div>
                <div style={{ fontSize: "12px", color: "#e2e8f0", fontWeight: 500 }}>{f.title}</div>
                <div style={{ fontSize: "11px", color: "#64748b", fontFamily: mono, marginTop: "2px" }}>{f.note}</div>
              </div>
              {f.source && <span style={{ fontSize: "9px", color: "#475569", fontFamily: mono }}>via {getSourceName(f.source)}</span>}
              <Badge status={f.status} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
