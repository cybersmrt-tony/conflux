import { useState, useEffect } from 'react';
import { DEFAULT_ORG_CONFIG } from './data/config';
import { CONNECTOR_CATALOG } from './data/connectors';
import { programData } from './data/programData';
import OperatorView from './views/OperatorView';
import ComplianceView from './views/ComplianceView';
import LeadershipView from './views/LeadershipView';
import IntegrationsView from './views/IntegrationsView';
import DocumentsView from './views/DocumentsView';
import SettingsView from './views/SettingsView';

const mono = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace";

const NAV_ITEMS = [
  { id: "program", label: "PROGRAM", icon: "◉" },
  { id: "integrations", label: "INTEGRATIONS", icon: "⬡" },
  { id: "documents", label: "DOCUMENTS", icon: "◧" },
  { id: "settings", label: "SETTINGS", icon: "⚙" },
];

export default function App() {
  const [activeNav, setActiveNav] = useState("program");
  const [activeRole, setActiveRole] = useState("operator");
  const [selectedArea, setSelectedArea] = useState("net-defense");
  const [config, setConfig] = useState(DEFAULT_ORG_CONFIG);
  const [connectors, setConnectors] = useState(CONNECTOR_CATALOG);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const enabledRoles = config.roles.filter(r => r.enabled);

  return (
    <div style={{
      height: "100vh", background: "#020617", color: "#e2e8f0",
      fontFamily: "'Segoe UI', -apple-system, system-ui, sans-serif",
      display: "flex", flexDirection: "column", overflow: "hidden",
    }}>
      {/* Top Bar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "10px 20px", borderBottom: "1px solid #1e293b",
        background: "linear-gradient(180deg, #0f172a 0%, #020617 100%)", flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "4px",
            background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "13px", fontWeight: 800, color: "white",
          }}>UC</div>
          <div>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#f1f5f9", letterSpacing: "0.02em" }}>
              UNIFIED CYBER PROGRAM
            </div>
            <div style={{ fontSize: "9px", fontFamily: mono, color: "#475569", letterSpacing: "0.1em" }}>
              {config.name.toUpperCase()} · {config.industry.toUpperCase()}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ display: "flex", gap: "2px", background: "#0f172a", borderRadius: "4px", padding: "3px", border: "1px solid #1e293b" }}>
            {NAV_ITEMS.map(n => (
              <button key={n.id} onClick={() => setActiveNav(n.id)} style={{
                padding: "6px 12px", borderRadius: "3px", border: "none", cursor: "pointer",
                background: activeNav === n.id ? "#1e293b" : "transparent",
                color: activeNav === n.id ? "#f1f5f9" : "#64748b",
                fontFamily: mono, fontSize: "10px", fontWeight: 600, letterSpacing: "0.06em",
                transition: "all 0.15s", display: "flex", alignItems: "center", gap: "5px",
              }}>
                <span style={{ fontSize: "12px" }}>{n.icon}</span> {n.label}
              </button>
            ))}
          </div>

          <div style={{ fontSize: "10px", fontFamily: mono, color: "#22c55e", display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e80" }} />
            {connectors.filter(c => c.status === "connected").length} feeds
          </div>

          <div style={{ fontFamily: mono, fontSize: "11px", color: "#475569" }}>
            {time.toLocaleString("en-US", { hour12: false })}
          </div>
        </div>
      </div>

      {/* Role sub-bar (Program view only) */}
      {activeNav === "program" && (
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "6px 20px", borderBottom: "1px solid #1e293b",
          background: "#0f172a40", flexShrink: 0,
        }}>
          <div style={{ display: "flex", gap: "4px" }}>
            {enabledRoles.map(r => (
              <button key={r.id} onClick={() => setActiveRole(r.id)} style={{
                padding: "5px 12px", borderRadius: "3px",
                border: `1px solid ${activeRole === r.id ? "#334155" : "transparent"}`,
                background: activeRole === r.id ? "#1e293b" : "transparent",
                color: activeRole === r.id ? "#f1f5f9" : "#64748b",
                fontFamily: mono, fontSize: "10px", fontWeight: 600,
                cursor: "pointer", letterSpacing: "0.06em",
              }}>{r.label}</button>
            ))}
          </div>
          <div style={{ fontSize: "10px", fontFamily: mono, color: "#475569" }}>
            <span style={{ color: "#3b82f6" }}>▸</span> {enabledRoles.find(r => r.id === activeRole)?.desc}
          </div>
        </div>
      )}

      {/* Content */}
      <div style={{ flex: 1, padding: "16px 20px", overflow: "auto" }}>
        {activeNav === "program" && activeRole === "operator" && (
          <OperatorView areas={programData} selectedArea={selectedArea} setSelectedArea={setSelectedArea} connectors={connectors} />
        )}
        {activeNav === "program" && activeRole === "compliance" && (
          <ComplianceView areas={programData} selectedArea={selectedArea} setSelectedArea={setSelectedArea} connectors={connectors} />
        )}
        {activeNav === "program" && activeRole === "leadership" && (
          <LeadershipView areas={programData} />
        )}
        {activeNav === "integrations" && (
          <IntegrationsView connectors={connectors} setConnectors={setConnectors} />
        )}
        {activeNav === "documents" && (
          <DocumentsView config={config} areas={programData} />
        )}
        {activeNav === "settings" && (
          <SettingsView config={config} setConfig={setConfig} />
        )}
      </div>
    </div>
  );
}
