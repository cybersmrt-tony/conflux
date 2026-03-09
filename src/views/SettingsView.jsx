import { Card, SectionLabel } from '../components/ui';
import { getSeverityColor } from '../utils/colors';
import { AVAILABLE_FRAMEWORKS, INDUSTRY_OPTIONS } from '../data/config';

const mono = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace";

export default function SettingsView({ config, setConfig }) {
  const toggleArea = (id) => {
    setConfig(prev => ({
      ...prev,
      programAreas: prev.programAreas.map(a => a.id === id ? { ...a, enabled: !a.enabled } : a),
    }));
  };

  const toggleRole = (id) => {
    setConfig(prev => ({
      ...prev,
      roles: prev.roles.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r),
    }));
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", height: "100%", overflow: "auto", alignContent: "start" }}>
      {/* Organization */}
      <Card>
        <SectionLabel>ORGANIZATION</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", fontFamily: mono, marginBottom: "4px" }}>NAME</div>
            <input value={config.name} onChange={e => setConfig(prev => ({ ...prev, name: e.target.value }))}
              style={{ width: "100%", padding: "8px 10px", background: "#020617", border: "1px solid #1e293b", borderRadius: "4px", color: "#e2e8f0", fontFamily: mono, fontSize: "13px", outline: "none", boxSizing: "border-box" }} />
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", fontFamily: mono, marginBottom: "4px" }}>INDUSTRY</div>
            <select value={config.industry} onChange={e => setConfig(prev => ({ ...prev, industry: e.target.value }))}
              style={{ width: "100%", padding: "8px 10px", background: "#020617", border: "1px solid #1e293b", borderRadius: "4px", color: "#e2e8f0", fontFamily: mono, fontSize: "13px", outline: "none" }}>
              {INDUSTRY_OPTIONS.map(i => (
                <option key={i} value={i} style={{ background: "#0f172a" }}>{i.charAt(0).toUpperCase() + i.slice(1)}</option>
              ))}
            </select>
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", fontFamily: mono, marginBottom: "4px" }}>RISK APPETITE</div>
            <div style={{ display: "flex", gap: "4px" }}>
              {["low", "moderate", "high"].map(r => (
                <button key={r} onClick={() => setConfig(prev => ({ ...prev, riskAppetite: r }))} style={{
                  flex: 1, padding: "6px", borderRadius: "3px",
                  border: `1px solid ${config.riskAppetite === r ? getSeverityColor(r) + "60" : "#1e293b"}`,
                  background: config.riskAppetite === r ? `${getSeverityColor(r)}15` : "#020617",
                  color: config.riskAppetite === r ? getSeverityColor(r) : "#64748b",
                  fontFamily: mono, fontSize: "10px", fontWeight: 600, cursor: "pointer",
                }}>{r.toUpperCase()}</button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Frameworks */}
      <Card>
        <SectionLabel>COMPLIANCE FRAMEWORKS</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {AVAILABLE_FRAMEWORKS.map(fw => (
            <label key={fw} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "3px", cursor: "pointer", background: config.frameworks.includes(fw) ? "#1e293b" : "transparent" }}>
              <input type="checkbox" checked={config.frameworks.includes(fw)}
                onChange={() => setConfig(prev => ({
                  ...prev,
                  frameworks: prev.frameworks.includes(fw)
                    ? prev.frameworks.filter(f => f !== fw)
                    : [...prev.frameworks, fw],
                }))}
                style={{ accentColor: "#3b82f6" }} />
              <span style={{ fontFamily: mono, fontSize: "12px", color: config.frameworks.includes(fw) ? "#e2e8f0" : "#64748b" }}>{fw}</span>
            </label>
          ))}
        </div>
      </Card>

      {/* Program Areas */}
      <Card>
        <SectionLabel>PROGRAM AREAS</SectionLabel>
        <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "8px" }}>Enable the program areas relevant to your organization.</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {config.programAreas.map(a => (
            <label key={a.id} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px", borderRadius: "3px", cursor: "pointer", background: a.enabled ? "#1e293b" : "transparent", border: `1px solid ${a.enabled ? "#334155" : "transparent"}` }}>
              <input type="checkbox" checked={a.enabled} onChange={() => toggleArea(a.id)} style={{ accentColor: "#3b82f6" }} />
              <span style={{ fontSize: "14px" }}>{a.icon}</span>
              <span style={{ fontFamily: mono, fontSize: "12px", color: a.enabled ? "#e2e8f0" : "#475569" }}>{a.name}</span>
            </label>
          ))}
          <button style={{ width: "100%", padding: "8px", background: "transparent", border: "1px dashed #334155", borderRadius: "4px", color: "#475569", fontFamily: mono, fontSize: "11px", cursor: "pointer", marginTop: "4px" }}>
            + ADD CUSTOM AREA
          </button>
        </div>
      </Card>

      {/* Role Views */}
      <Card>
        <SectionLabel>ROLE-BASED VIEWS</SectionLabel>
        <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "8px" }}>Configure which role views are available.</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {config.roles.map(r => (
            <label key={r.id} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px", borderRadius: "3px", cursor: "pointer", background: r.enabled ? "#1e293b" : "transparent", border: `1px solid ${r.enabled ? "#334155" : "transparent"}` }}>
              <input type="checkbox" checked={r.enabled} onChange={() => toggleRole(r.id)} style={{ accentColor: "#3b82f6" }} />
              <div>
                <div style={{ fontFamily: mono, fontSize: "12px", color: r.enabled ? "#e2e8f0" : "#475569", fontWeight: 600 }}>{r.label}</div>
                <div style={{ fontFamily: mono, fontSize: "10px", color: "#475569" }}>{r.desc}</div>
              </div>
            </label>
          ))}
          <button style={{ width: "100%", padding: "8px", background: "transparent", border: "1px dashed #334155", borderRadius: "4px", color: "#475569", fontFamily: mono, fontSize: "11px", cursor: "pointer", marginTop: "4px" }}>
            + ADD CUSTOM ROLE
          </button>
        </div>
      </Card>
    </div>
  );
}
