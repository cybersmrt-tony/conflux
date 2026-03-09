import { Badge, Card, SidebarButton, SectionLabel, MetricBox } from '../components/ui';
import { getSeverityColor } from '../utils/colors';

const mono = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace";

export default function OperatorView({ areas, selectedArea, setSelectedArea, connectors }) {
  const area = areas.find(a => a.id === selectedArea) || areas[0];
  const t = area.threat;
  const getSourceName = (id) => connectors.find(c => c.id === id)?.name || id;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: "16px", height: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <SectionLabel>PROGRAM AREAS</SectionLabel>
        {areas.map(a => (
          <SidebarButton key={a.id} active={selectedArea === a.id} onClick={() => setSelectedArea(a.id)}
            right={<span style={{ width: "8px", height: "8px", borderRadius: "50%", background: getSeverityColor(a.threat.severity), boxShadow: `0 0 6px ${getSeverityColor(a.threat.severity)}60` }} />}>
            {a.name}
          </SidebarButton>
        ))}
        <Card style={{ marginTop: "auto" }}>
          <SectionLabel>AGGREGATE</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            <div>
              <div style={{ fontSize: "20px", fontWeight: 700, color: "#f1f5f9", fontFamily: mono }}>{areas.reduce((s, a) => s + a.threat.activeThreatHunts, 0)}</div>
              <div style={{ fontSize: "9px", color: "#64748b", fontFamily: mono }}>HUNTS</div>
            </div>
            <div>
              <div style={{ fontSize: "20px", fontWeight: 700, color: "#eab308", fontFamily: mono }}>{areas.reduce((s, a) => s + a.threat.openIncidents, 0)}</div>
              <div style={{ fontSize: "9px", color: "#64748b", fontFamily: mono }}>INCIDENTS</div>
            </div>
          </div>
        </Card>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h2 style={{ margin: 0, color: "#f1f5f9", fontSize: "18px", fontWeight: 600 }}>{area.name}</h2>
            <span style={{ fontSize: "11px", color: "#64748b", fontFamily: mono }}>SEVERITY: </span>
            <span style={{ fontSize: "11px", fontFamily: mono, color: getSeverityColor(t.severity), fontWeight: 700 }}>{t.severity.toUpperCase()}</span>
          </div>
          <div style={{ display: "flex", gap: "20px" }}>
            {[{ l: "HUNTS", v: t.activeThreatHunts, c: "#3b82f6" }, { l: "INCIDENTS", v: t.openIncidents, c: "#eab308" }, { l: "IOCs", v: t.indicators, c: "#94a3b8" }].map(m => (
              <div key={m.l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "22px", fontWeight: 700, color: m.c, fontFamily: mono }}>{m.v}</div>
                <div style={{ fontSize: "8px", color: "#64748b", fontFamily: mono, letterSpacing: "0.15em" }}>{m.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <MetricBox label="MEAN DETECT" value={t.meanDetectTime} />
          <MetricBox label="LAST HUNT" value={t.lastHuntCompleted} />
        </div>
        <Card style={{ flex: 1, overflow: "auto", padding: 0 }}>
          <div style={{ padding: "12px 12px 4px" }}><SectionLabel>ACTIVITY LOG</SectionLabel></div>
          {t.details.map((d, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "10px 12px", borderBottom: "1px solid #1e293b" }}>
              <Badge status={d.status} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "10px", color: "#64748b", fontFamily: mono, marginBottom: "2px" }}>{d.label}</div>
                <div style={{ fontSize: "12px", color: "#e2e8f0", fontFamily: mono }}>{d.value}</div>
              </div>
              {d.source && <span style={{ fontSize: "9px", color: "#475569", fontFamily: mono, whiteSpace: "nowrap" }}>via {getSourceName(d.source)}</span>}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
