export const DEFAULT_ORG_CONFIG = {
  name: "Your Organization",
  industry: "nuclear",
  frameworks: ["NIST 800-53", "NRC RG 5.71", "NEI 08-09"],
  riskAppetite: "low",
  programAreas: [
    { id: "net-defense", name: "Network Defense", icon: "🛡", enabled: true },
    { id: "access-control", name: "Access Control", icon: "🔐", enabled: true },
    { id: "incident-response", name: "Incident Response", icon: "🚨", enabled: true },
    { id: "vuln-management", name: "Vulnerability Management", icon: "🔍", enabled: true },
    { id: "security-ops", name: "Security Operations", icon: "⚙", enabled: false },
    { id: "data-protection", name: "Data Protection", icon: "💾", enabled: false },
    { id: "supply-chain", name: "Supply Chain Security", icon: "🔗", enabled: false },
    { id: "physical-security", name: "Physical Security", icon: "🏢", enabled: false },
  ],
  roles: [
    { id: "operator", label: "OPERATOR", desc: "Threat hunts, incidents, IOCs", enabled: true },
    { id: "compliance", label: "COMPLIANCE", desc: "Controls, frameworks, assessments", enabled: true },
    { id: "leadership", label: "LEADERSHIP", desc: "Risk posture, investment, impact", enabled: true },
    { id: "auditor", label: "AUDITOR", desc: "Evidence, findings, remediation tracking", enabled: false },
  ],
  docTemplates: [
    { id: "board-report", name: "Board Risk Report", type: "report", frequency: "quarterly" },
    { id: "policy", name: "Security Policy", type: "policy", frequency: "annual" },
    { id: "runbook", name: "Incident Runbook", type: "runbook", frequency: "as-needed" },
    { id: "poam", name: "POA&M Report", type: "compliance", frequency: "monthly" },
    { id: "metrics", name: "Program Metrics Brief", type: "report", frequency: "weekly" },
    { id: "audit-package", name: "Audit Evidence Package", type: "compliance", frequency: "as-needed" },
    { id: "threat-brief", name: "Threat Intelligence Brief", type: "operational", frequency: "daily" },
    { id: "exec-summary", name: "Executive Summary", type: "report", frequency: "monthly" },
  ],
};

export const AVAILABLE_FRAMEWORKS = [
  "NIST 800-53",
  "NIST CSF 2.0",
  "NRC RG 5.71",
  "NEI 08-09",
  "CMMC 2.0",
  "ISO 27001",
  "SOC 2",
  "HIPAA",
  "PCI DSS",
  "FedRAMP",
  "NERC CIP",
  "IEC 62443",
];

export const INDUSTRY_OPTIONS = [
  "nuclear",
  "energy",
  "defense",
  "healthcare",
  "finance",
  "manufacturing",
  "technology",
  "government",
  "other",
];
