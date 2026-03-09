export const getSeverityColor = (severity) => {
  const map = {
    normal: "#22c55e", low: "#22c55e", elevated: "#eab308", moderate: "#eab308",
    high: "#ef4444", critical: "#dc2626", worsening: "#ef4444", improving: "#22c55e",
    stable: "#94a3b8", connected: "#22c55e", disconnected: "#475569",
    available: "#3b82f6", error: "#ef4444",
  };
  return map[severity] || "#94a3b8";
};

export const getStatusColor = (status) => {
  const map = {
    active: "#3b82f6", investigating: "#eab308", contained: "#22c55e",
    escalated: "#ef4444", overdue: "#ef4444", complete: "#22c55e",
    clear: "#22c55e", implemented: "#22c55e", partial: "#eab308", not_impl: "#ef4444",
  };
  return map[status] || "#94a3b8";
};

export const getStatusLabel = (status) => {
  const map = {
    implemented: "IMPL", partial: "PARTIAL", not_impl: "GAP",
    active: "ACTIVE", investigating: "INVEST.", contained: "CONTAINED",
    escalated: "ESCALATED", overdue: "OVERDUE", complete: "DONE", clear: "CLEAR",
  };
  return map[status] || status?.toUpperCase();
};

export const DOC_TYPE_COLORS = {
  report: "#3b82f6", policy: "#8b5cf6", runbook: "#06b6d4",
  compliance: "#22c55e", operational: "#eab308",
};

export const getDocSources = (type) => {
  const map = {
    report: ["Risk Scores", "Compliance Posture", "Threat Activity", "Investment Data", "Trend Analytics"],
    policy: ["Framework Controls", "Org Config", "Compliance Requirements", "Industry Standards"],
    runbook: ["Incident Playbooks", "Escalation Matrix", "Contact Directory", "Tool Procedures"],
    compliance: ["Control Assessments", "POA&M Items", "Evidence Collection", "Scan Results"],
    operational: ["Threat Intel Feeds", "IOC Database", "Hunt Results", "Incident Queue"],
  };
  return map[type] || [];
};
