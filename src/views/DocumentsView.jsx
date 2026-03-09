import { useState } from 'react';
import { Card, SidebarButton, SectionLabel } from '../components/ui';
import { DOC_TYPE_COLORS, getDocSources } from '../utils/colors';
import { generateDocument } from '../utils/docGenerator';

const mono = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace";
const sans = "'Segoe UI', -apple-system, system-ui, sans-serif";

export default function DocumentsView({ config, areas }) {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState({});

  const handleGenerate = (doc) => {
    setGenerating(true);
    setSelectedDoc(doc.id);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(prev => ({
        ...prev,
        [doc.id]: {
          generatedAt: new Date().toLocaleString(),
          preview: generateDocument(doc, areas, config),
        },
      }));
    }, 1500);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "16px", height: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "4px", overflow: "auto" }}>
        <SectionLabel>DOCUMENT TEMPLATES</SectionLabel>
        {config.docTemplates.map(doc => (
          <SidebarButton key={doc.id} active={selectedDoc === doc.id} onClick={() => setSelectedDoc(doc.id)}
            right={<span style={{ fontSize: "9px", padding: "2px 6px", borderRadius: "2px", background: `${DOC_TYPE_COLORS[doc.type]}20`, color: DOC_TYPE_COLORS[doc.type], fontFamily: mono }}>{doc.type.toUpperCase()}</span>}>
            {doc.name}
          </SidebarButton>
        ))}
        <Card style={{ marginTop: "16px" }}>
          <SectionLabel>CUSTOM TEMPLATE</SectionLabel>
          <div style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.6, marginBottom: "8px" }}>
            Define custom document templates with your organization's formatting, sections, and data mappings.
          </div>
          <button style={{ width: "100%", padding: "8px", background: "#1e293b", border: "1px solid #334155", borderRadius: "4px", color: "#94a3b8", fontFamily: mono, fontSize: "11px", cursor: "pointer" }}>
            + CREATE TEMPLATE
          </button>
        </Card>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {selectedDoc ? (() => {
          const doc = config.docTemplates.find(d => d.id === selectedDoc);
          const gen = generated[selectedDoc];
          return (
            <>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <h2 style={{ margin: 0, color: "#f1f5f9", fontSize: "18px", fontWeight: 600 }}>{doc.name}</h2>
                  <div style={{ display: "flex", gap: "12px", marginTop: "4px" }}>
                    <span style={{ fontSize: "10px", fontFamily: mono, color: "#64748b" }}>TYPE: <span style={{ color: DOC_TYPE_COLORS[doc.type] }}>{doc.type.toUpperCase()}</span></span>
                    <span style={{ fontSize: "10px", fontFamily: mono, color: "#64748b" }}>FREQUENCY: {doc.frequency.toUpperCase()}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={() => handleGenerate(doc)} disabled={generating} style={{
                    padding: "8px 16px", borderRadius: "4px", border: "none", cursor: generating ? "wait" : "pointer",
                    background: generating ? "#1e293b" : "linear-gradient(135deg, #3b82f6, #06b6d4)",
                    color: "#fff", fontFamily: mono, fontSize: "11px", fontWeight: 700,
                  }}>
                    {generating ? "GENERATING..." : "GENERATE"}
                  </button>
                  {gen && (
                    <button style={{ padding: "8px 16px", borderRadius: "4px", border: "1px solid #334155", background: "#1e293b", color: "#94a3b8", fontFamily: mono, fontSize: "11px", cursor: "pointer" }}>
                      EXPORT PDF
                    </button>
                  )}
                </div>
              </div>

              <Card>
                <SectionLabel>DATA SOURCES FOR THIS DOCUMENT</SectionLabel>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {getDocSources(doc.type).map((src, i) => (
                    <span key={i} style={{ padding: "3px 8px", background: "#020617", borderRadius: "3px", fontSize: "10px", fontFamily: mono, color: "#94a3b8", border: "1px solid #1e293b" }}>{src}</span>
                  ))}
                </div>
              </Card>

              {gen ? (
                <Card style={{ flex: 1, overflow: "auto" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                    <SectionLabel>GENERATED PREVIEW</SectionLabel>
                    <span style={{ fontSize: "9px", fontFamily: mono, color: "#475569" }}>Generated {gen.generatedAt}</span>
                  </div>
                  <div style={{ background: "#020617", borderRadius: "4px", border: "1px solid #1e293b", padding: "20px", fontFamily: sans, fontSize: "13px", color: "#cbd5e1", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
                    {gen.preview}
                  </div>
                </Card>
              ) : (
                <Card style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ textAlign: "center", color: "#475569" }}>
                    <div style={{ fontSize: "32px", marginBottom: "8px" }}>◧</div>
                    <div style={{ fontFamily: mono, fontSize: "12px" }}>Click GENERATE to create this document</div>
                    <div style={{ fontFamily: mono, fontSize: "10px", marginTop: "4px", color: "#334155" }}>
                      Data will be pulled from connected integrations and program state
                    </div>
                  </div>
                </Card>
              )}
            </>
          );
        })() : (
          <Card style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ textAlign: "center", color: "#475569" }}>
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>◧</div>
              <div style={{ fontFamily: mono, fontSize: "12px" }}>Select a document template</div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
