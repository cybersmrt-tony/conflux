export const programData = [
  {
    id: "net-defense", name: "Network Defense",
    threat: {
      activeThreatHunts: 3, openIncidents: 2, meanDetectTime: "4.2 hrs",
      lastHuntCompleted: "2026-03-07", indicators: 147, severity: "elevated",
      details: [
        { label: "Active Hunt", value: "APT-29 lateral movement patterns", status: "active", source: "crowdstrike" },
        { label: "Active Hunt", value: "DNS exfiltration anomaly detection", status: "active", source: "splunk" },
        { label: "Active Hunt", value: "Beacon interval analysis — C2 comms", status: "active", source: "crowdstrike" },
        { label: "Open Incident", value: "INC-2026-0041 — Suspicious outbound TCP/443", status: "investigating", source: "jira" },
        { label: "Open Incident", value: "INC-2026-0038 — Failed auth brute force", status: "contained", source: "jira" },
      ],
    },
    compliance: {
      framework: "NIST 800-53 / NRC RG 5.71", controlFamily: "SI — System & Information Integrity",
      totalControls: 34, implemented: 28, partiallyImplemented: 4, notImplemented: 2,
      lastAssessment: "2026-02-15", nextAssessment: "2026-05-15", poamItems: 3,
      findings: [
        { control: "SI-4", title: "Information System Monitoring", status: "partial", note: "SIEM coverage at 87% — OT segments pending", source: "regscale" },
        { control: "SI-7", title: "Software & Info Integrity", status: "implemented", note: "FIM deployed across all critical assets", source: "regscale" },
        { control: "SI-3", title: "Malicious Code Protection", status: "partial", note: "EDR rollout to ICS endpoints in progress", source: "crowdstrike" },
        { control: "SI-16", title: "Memory Protection", status: "not_impl", note: "ASLR/DEP not enforced on legacy SCADA HMIs", source: "dragos" },
      ],
    },
    risk: {
      overallRisk: "moderate", riskScore: 62, trend: "improving",
      businessImpact: "Compromise of network defense controls could expose OT environments to APTs, with potential safety implications for reactor operations.",
      keyMetric: "87% detection coverage", investmentNeeded: "$340K — OT sensor deployment", quarterOverQuarter: -8,
    },
  },
  {
    id: "access-control", name: "Access Control",
    threat: {
      activeThreatHunts: 1, openIncidents: 1, meanDetectTime: "2.1 hrs",
      lastHuntCompleted: "2026-03-05", indicators: 63, severity: "normal",
      details: [
        { label: "Active Hunt", value: "Privilege escalation pattern analysis", status: "active", source: "crowdstrike" },
        { label: "Open Incident", value: "INC-2026-0040 — Service account anomalous access", status: "investigating", source: "jira" },
      ],
    },
    compliance: {
      framework: "NIST 800-53 / NRC RG 5.71", controlFamily: "AC — Access Control",
      totalControls: 42, implemented: 38, partiallyImplemented: 3, notImplemented: 1,
      lastAssessment: "2026-02-15", nextAssessment: "2026-05-15", poamItems: 2,
      findings: [
        { control: "AC-2", title: "Account Management", status: "implemented", note: "Automated provisioning/deprovisioning active", source: "okta" },
        { control: "AC-6", title: "Least Privilege", status: "partial", note: "Role mining 80% complete — legacy admin accounts remain", source: "regscale" },
        { control: "AC-17", title: "Remote Access", status: "implemented", note: "Zero-trust VPN with MFA enforced", source: "regscale" },
        { control: "AC-20", title: "Use of External Systems", status: "not_impl", note: "BYOD policy enforcement gap", source: "regscale" },
      ],
    },
    risk: {
      overallRisk: "low", riskScore: 38, trend: "stable",
      businessImpact: "Access control gaps primarily affect legacy admin accounts. Compensating controls limit blast radius.",
      keyMetric: "99.7% MFA coverage", investmentNeeded: "$85K — PAM expansion", quarterOverQuarter: -2,
    },
  },
  {
    id: "incident-response", name: "Incident Response",
    threat: {
      activeThreatHunts: 0, openIncidents: 0, meanDetectTime: "1.8 hrs",
      lastHuntCompleted: "2026-03-01", indicators: 12, severity: "normal",
      details: [
        { label: "Status", value: "No active hunts — team in readiness posture", status: "clear", source: "internal" },
        { label: "Last Exercise", value: "Tabletop: ransomware scenario — 2026-02-28", status: "complete", source: "internal" },
      ],
    },
    compliance: {
      framework: "NIST 800-53 / NRC RG 5.71", controlFamily: "IR — Incident Response",
      totalControls: 18, implemented: 16, partiallyImplemented: 2, notImplemented: 0,
      lastAssessment: "2026-02-15", nextAssessment: "2026-05-15", poamItems: 1,
      findings: [
        { control: "IR-4", title: "Incident Handling", status: "implemented", note: "Playbooks current, tested quarterly", source: "regscale" },
        { control: "IR-6", title: "Incident Reporting", status: "partial", note: "NRC reporting automation 70% complete", source: "regscale" },
        { control: "IR-8", title: "IR Plan", status: "partial", note: "OT-specific annexes under development", source: "regscale" },
      ],
    },
    risk: {
      overallRisk: "low", riskScore: 28, trend: "improving",
      businessImpact: "IR capability is mature. Remaining gaps in OT-specific playbooks and automated NRC reporting.",
      keyMetric: "1.8 hr mean detection", investmentNeeded: "$120K — OT playbooks + NRC automation", quarterOverQuarter: -12,
    },
  },
  {
    id: "vuln-management", name: "Vulnerability Management",
    threat: {
      activeThreatHunts: 2, openIncidents: 3, meanDetectTime: "6.4 hrs",
      lastHuntCompleted: "2026-03-06", indicators: 284, severity: "high",
      details: [
        { label: "Active Hunt", value: "CVE-2026-1847 exploitation — ICS protocol stack", status: "active", source: "dragos" },
        { label: "Active Hunt", value: "Shadow IT asset discovery sweep", status: "active", source: "tenable" },
        { label: "Open Incident", value: "INC-2026-0042 — Unpatched critical on safety HMI", status: "escalated", source: "jira" },
        { label: "Open Incident", value: "INC-2026-0039 — 90-day SLA breach on 14 high vulns", status: "overdue", source: "jira" },
        { label: "Open Incident", value: "INC-2026-0037 — Vendor firmware validation pending", status: "investigating", source: "dragos" },
      ],
    },
    compliance: {
      framework: "NIST 800-53 / NRC RG 5.71", controlFamily: "RA — Risk Assessment / SI — Flaw Remediation",
      totalControls: 22, implemented: 14, partiallyImplemented: 5, notImplemented: 3,
      lastAssessment: "2026-02-15", nextAssessment: "2026-05-15", poamItems: 6,
      findings: [
        { control: "RA-5", title: "Vulnerability Scanning", status: "partial", note: "IT 100%, OT 45% — agent deployment restricted", source: "tenable" },
        { control: "SI-2", title: "Flaw Remediation", status: "partial", note: "Mean patch time 34 days — target 14", source: "tenable" },
        { control: "RA-3", title: "Risk Assessment", status: "partial", note: "Annual RA complete, continuous monitoring gaps in OT", source: "regscale" },
        { control: "SI-5", title: "Security Alerts & Advisories", status: "implemented", note: "ICS-CERT and vendor feeds automated", source: "regscale" },
      ],
    },
    risk: {
      overallRisk: "high", riskScore: 78, trend: "worsening",
      businessImpact: "Highest-risk area. OT scanning gaps and extended patch timelines create exposure windows. Regulatory audit risk elevated.",
      keyMetric: "45% OT scan coverage", investmentNeeded: "$520K — OT scanning + dedicated analyst", quarterOverQuarter: 11,
    },
  },
];
