export const CONNECTOR_CATALOG = [
  // SIEM & Log Management
  { id: "splunk", name: "Splunk", category: "SIEM & Log Management", icon: "S", color: "#65A637", dataTypes: ["logs", "alerts", "incidents"], status: "disconnected" },
  { id: "sentinel", name: "Microsoft Sentinel", category: "SIEM & Log Management", icon: "MS", color: "#0078D4", dataTypes: ["logs", "alerts", "incidents", "threat-intel"], status: "disconnected" },
  { id: "elastic", name: "Elastic SIEM", category: "SIEM & Log Management", icon: "E", color: "#FEC514", dataTypes: ["logs", "alerts"], status: "disconnected" },
  { id: "chronicle", name: "Google Chronicle", category: "SIEM & Log Management", icon: "G", color: "#4285F4", dataTypes: ["logs", "threat-intel"], status: "disconnected" },
  // Vulnerability Management
  { id: "tenable", name: "Tenable.io", category: "Vulnerability Management", icon: "T", color: "#1B75BC", dataTypes: ["vulnerabilities", "assets"], status: "connected", lastSync: "2 min ago" },
  { id: "qualys", name: "Qualys VMDR", category: "Vulnerability Management", icon: "Q", color: "#ED1C24", dataTypes: ["vulnerabilities", "compliance-scans"], status: "disconnected" },
  { id: "rapid7", name: "Rapid7 InsightVM", category: "Vulnerability Management", icon: "R7", color: "#FF6B00", dataTypes: ["vulnerabilities", "assets"], status: "disconnected" },
  // GRC Platforms
  { id: "archer", name: "RSA Archer", category: "GRC", icon: "A", color: "#C41230", dataTypes: ["controls", "risks", "policies", "findings"], status: "disconnected" },
  { id: "servicenow-grc", name: "ServiceNow GRC", category: "GRC", icon: "SN", color: "#81B5A1", dataTypes: ["controls", "risks", "policies", "audit"], status: "disconnected" },
  { id: "regscale", name: "RegScale", category: "GRC", icon: "RS", color: "#6366F1", dataTypes: ["controls", "assessments", "poam"], status: "connected", lastSync: "15 min ago" },
  { id: "drata", name: "Drata", category: "GRC", icon: "D", color: "#4F46E5", dataTypes: ["controls", "evidence", "compliance-scans"], status: "disconnected" },
  // Endpoint & EDR
  { id: "crowdstrike", name: "CrowdStrike Falcon", category: "Endpoint & EDR", icon: "CS", color: "#FF0000", dataTypes: ["alerts", "incidents", "threat-intel", "assets"], status: "connected", lastSync: "30 sec ago" },
  { id: "defender", name: "Microsoft Defender", category: "Endpoint & EDR", icon: "MD", color: "#0078D4", dataTypes: ["alerts", "incidents", "vulnerabilities"], status: "disconnected" },
  { id: "sentinelone", name: "SentinelOne", category: "Endpoint & EDR", icon: "S1", color: "#6C2BD9", dataTypes: ["alerts", "incidents"], status: "disconnected" },
  // Ticketing & Workflow
  { id: "jira", name: "Jira", category: "Ticketing & Workflow", icon: "J", color: "#0052CC", dataTypes: ["incidents", "tasks", "poam"], status: "connected", lastSync: "5 min ago" },
  { id: "servicenow-itsm", name: "ServiceNow ITSM", category: "Ticketing & Workflow", icon: "SN", color: "#81B5A1", dataTypes: ["incidents", "changes", "assets"], status: "disconnected" },
  // Threat Intelligence
  { id: "misp", name: "MISP", category: "Threat Intelligence", icon: "MI", color: "#1A1A2E", dataTypes: ["threat-intel", "iocs"], status: "disconnected" },
  { id: "recorded-future", name: "Recorded Future", category: "Threat Intelligence", icon: "RF", color: "#1A73E8", dataTypes: ["threat-intel", "vulnerabilities"], status: "disconnected" },
  { id: "mandiant", name: "Mandiant Advantage", category: "Threat Intelligence", icon: "M", color: "#FF5722", dataTypes: ["threat-intel", "incidents"], status: "disconnected" },
  // Cloud & Infrastructure
  { id: "aws-securityhub", name: "AWS Security Hub", category: "Cloud & Infrastructure", icon: "AWS", color: "#FF9900", dataTypes: ["alerts", "compliance-scans", "assets"], status: "disconnected" },
  { id: "azure-security", name: "Azure Security Center", category: "Cloud & Infrastructure", icon: "AZ", color: "#0078D4", dataTypes: ["alerts", "compliance-scans", "assets"], status: "disconnected" },
  { id: "gcp-scc", name: "GCP Security Command", category: "Cloud & Infrastructure", icon: "GC", color: "#4285F4", dataTypes: ["alerts", "assets"], status: "disconnected" },
  // Network Security
  { id: "paloalto", name: "Palo Alto NGFW", category: "Network Security", icon: "PA", color: "#FA582D", dataTypes: ["logs", "alerts", "threats"], status: "disconnected" },
  { id: "fortinet", name: "Fortinet FortiGate", category: "Network Security", icon: "FG", color: "#EE3124", dataTypes: ["logs", "alerts"], status: "disconnected" },
  // Identity
  { id: "okta", name: "Okta", category: "Identity & Access", icon: "OK", color: "#007DC1", dataTypes: ["auth-events", "users", "policies"], status: "disconnected" },
  { id: "entra-id", name: "Microsoft Entra ID", category: "Identity & Access", icon: "EN", color: "#0078D4", dataTypes: ["auth-events", "users", "policies"], status: "disconnected" },
  // OT/ICS
  { id: "claroty", name: "Claroty", category: "OT / ICS Security", icon: "CL", color: "#00B4D8", dataTypes: ["assets", "vulnerabilities", "alerts"], status: "disconnected" },
  { id: "dragos", name: "Dragos", category: "OT / ICS Security", icon: "DR", color: "#2D3436", dataTypes: ["threats", "vulnerabilities", "assets"], status: "connected", lastSync: "10 min ago" },
  { id: "nozomi", name: "Nozomi Networks", category: "OT / ICS Security", icon: "NZ", color: "#00A99D", dataTypes: ["assets", "alerts", "vulnerabilities"], status: "disconnected" },
  // Custom
  { id: "custom-api", name: "Custom REST API", category: "Custom", icon: "{ }", color: "#64748B", dataTypes: ["any"], status: "disconnected" },
  { id: "csv-import", name: "CSV / Excel Import", category: "Custom", icon: "📄", color: "#64748B", dataTypes: ["any"], status: "available" },
  { id: "syslog", name: "Syslog / CEF", category: "Custom", icon: "◈", color: "#64748B", dataTypes: ["logs", "alerts"], status: "disconnected" },
];
