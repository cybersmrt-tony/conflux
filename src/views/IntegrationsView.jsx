import { useState } from 'react';
import { Card, SectionLabel } from '../components/ui';

const mono = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace";

export default function IntegrationsView({ connectors, setConnectors }) {
  const categories = [...new Set(connectors.map(c => c.category))];
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const toggleConnect = (id) => {
    setConnectors(prev => prev.map(c =>
      c.id === id
        ? { ...c, status: c.status === "connected" ? "disconnected" : "connected", lastSync: c.status === "connected" ? undefined : "just now" }
        : c
    ));
  };

  const filtered = connectors.filter(c => {
    if (filter !== "all" && c.category !== filter) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const connected = connectors.filter(c => c.status === "connected");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ margin: 0, color: "#f1f5f9", fontSize: "18px", fontWeight: 600 }}>Data Integrations</h2>
          <div style={{ fontSize: "11px", color: "#64748b", fontFamily: mono, marginTop: "2px" }}>
            {connected.length} connected · {connectors.length} available
          </div>
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search connectors..."
          style={{ padding: "7px 12px", background: "#0f172a", border: "1px solid #1e293b", borderRadius: "4px", color: "#e2e8f0", fontFamily: mono, fontSize: "12px", width: "220px", outline: "none" }} />
      </div>

      {connected.length > 0 && (
        <Card>
          <SectionLabel>ACTIVE DATA FEEDS</SectionLabel>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {connected.map(c => (
              <div key={c.id} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 12px", background: "#020617", borderRadius: "4px", border: "1px solid #22c55e20" }}>
                <span style={{ width: "24px", height: "24px", borderRadius: "3px", background: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 800, color: "#fff" }}>{c.icon}</span>
                <div>
                  <div style={{ fontSize: "12px", color: "#e2e8f0", fontWeight: 600 }}>{c.name}</div>
                  <div style={{ fontSize: "9px", color: "#22c55e", fontFamily: mono }}>synced {c.lastSync}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
        <button onClick={() => setFilter("all")} style={{
          padding: "4px 10px", borderRadius: "3px", border: "none", cursor: "pointer",
          background: filter === "all" ? "#1e293b" : "transparent", color: filter === "all" ? "#f1f5f9" : "#64748b",
          fontFamily: mono, fontSize: "10px", fontWeight: 600,
        }}>ALL</button>
        {categories.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)} style={{
            padding: "4px 10px", borderRadius: "3px", border: "none", cursor: "pointer",
            background: filter === cat ? "#1e293b" : "transparent", color: filter === cat ? "#f1f5f9" : "#64748b",
            fontFamily: mono, fontSize: "10px", fontWeight: 600,
          }}>{cat.toUpperCase()}</button>
        ))}
      </div>

      <div style={{ flex: 1, overflow: "auto", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "8px", alignContent: "start" }}>
        {filtered.map(c => (
          <Card key={c.id} highlight={c.status === "connected" ? "#22c55e" : null} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ width: "36px", height: "36px", borderRadius: "4px", background: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 800, color: "#fff", flexShrink: 0 }}>{c.icon}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: "13px", color: "#f1f5f9", fontWeight: 600 }}>{c.name}</div>
              <div style={{ fontSize: "10px", color: "#64748b", fontFamily: mono, marginTop: "2px" }}>{c.dataTypes.join(" · ")}</div>
            </div>
            <button onClick={() => toggleConnect(c.id)} style={{
              padding: "5px 12px", borderRadius: "3px", border: `1px solid ${c.status === "connected" ? "#22c55e40" : "#334155"}`,
              background: c.status === "connected" ? "#22c55e15" : "#1e293b", cursor: "pointer",
              color: c.status === "connected" ? "#22c55e" : "#94a3b8", fontFamily: mono, fontSize: "10px", fontWeight: 600,
            }}>
              {c.status === "connected" ? "CONNECTED" : "CONNECT"}
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
