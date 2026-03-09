export const generateDocument = (doc, areas, config) => {
  const avgRisk = Math.round(areas.reduce((s, a) => s + a.risk.riskScore, 0) / areas.length);
  const totalImpl = areas.reduce((s, a) => s + a.compliance.implemented, 0);
  const totalControls = areas.reduce((s, a) => s + a.compliance.totalControls, 0);
  const pct = Math.round((totalImpl / totalControls) * 100);
  const highRisk = areas.filter(a => a.risk.overallRisk === "high");
  const hunts = areas.reduce((s, a) => s + a.threat.activeThreatHunts, 0);
  const incidents = areas.reduce((s, a) => s + a.threat.openIncidents, 0);
  const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const sep = "═".repeat(56);

  const generators = {
    report: () => `${config.name.toUpperCase()}
UNIFIED CYBER PROGRAM — ${doc.name.toUpperCase()}
Generated: ${date}
Classification: INTERNAL — BOARD USE ONLY
${sep}

EXECUTIVE SUMMARY

The organization's aggregate cyber risk score stands at ${avgRisk}/100, with ${highRisk.length} program area(s) rated HIGH risk. Overall compliance posture is at ${pct}% implementation across ${totalControls} controls mapped to ${config.frameworks.join(", ")}.

${highRisk.length > 0 ? `AREAS REQUIRING IMMEDIATE ATTENTION\n\n${highRisk.map(a => `  ▸ ${a.name} — Risk Score: ${a.risk.riskScore}/100 (${a.risk.trend})\n    ${a.risk.businessImpact}\n    Investment Required: ${a.risk.investmentNeeded}`).join("\n\n")}` : "No program areas are currently rated HIGH risk."}

OPERATIONAL POSTURE

  Active Threat Hunts:    ${hunts}
  Open Incidents:         ${incidents}
  Program Areas:          ${areas.length}
  Mean Detection Time:    ${(areas.map(a => parseFloat(a.threat.meanDetectTime)).reduce((a, b) => a + b, 0) / areas.length).toFixed(1)} hrs (avg)

COMPLIANCE POSTURE

  Framework:              ${config.frameworks.join(", ")}
  Controls Implemented:   ${totalImpl}/${totalControls} (${pct}%)
  Open POA&M Items:       ${areas.reduce((s, a) => s + a.compliance.poamItems, 0)}

RISK BY PROGRAM AREA

${[...areas].sort((a, b) => b.risk.riskScore - a.risk.riskScore).map(a => `  ${a.name.padEnd(28)} ${a.risk.overallRisk.toUpperCase().padEnd(10)} ${a.risk.riskScore}/100  ${a.risk.trend}`).join("\n")}

RECOMMENDED INVESTMENTS

${areas.map(a => `  ${a.name.padEnd(28)} ${a.risk.investmentNeeded}`).join("\n")}

Total Estimated Investment: $${areas.reduce((s, a) => { const m = a.risk.investmentNeeded.match(/\\$([0-9,]+)K/); return s + (m ? parseInt(m[1].replace(",", "")) : 0); }, 0)}K

${sep}
END OF REPORT`,

    policy: () => `${config.name.toUpperCase()}
CYBERSECURITY POLICY DOCUMENT
Generated: ${date}
Version: DRAFT — PENDING REVIEW
${sep}

1. PURPOSE

This policy establishes the cybersecurity requirements for ${config.name} in accordance with ${config.frameworks.join(", ")}. It defines the organizational commitment to protecting information systems, operational technology, and critical infrastructure.

2. SCOPE

This policy applies to all information systems, operational technology systems, personnel, contractors, and third-party entities that access, process, store, or transmit organizational data.

Program Areas Covered:
${areas.map(a => `  ▸ ${a.name}`).join("\n")}

3. ROLES AND RESPONSIBILITIES

  3.1 Chief Information Security Officer (CISO)
      Overall accountability for the cybersecurity program.

  3.2 Cyber Operations Team
      Responsible for threat hunting, incident response, and security monitoring.

  3.3 Compliance & Risk Management
      Responsible for control assessments, POA&M management, and regulatory reporting.

  3.4 System Owners
      Accountable for security of systems within their purview.

4. CONTROL FRAMEWORK

The organization implements controls from ${config.frameworks[0]} with supplemental requirements from ${config.frameworks.slice(1).join(", ") || "applicable industry standards"}.

Current Implementation: ${pct}% (${totalImpl}/${totalControls} controls)

5. RISK MANAGEMENT

The organization maintains a ${config.riskAppetite} risk appetite. Risk is assessed continuously through integrated threat intelligence, vulnerability management, and compliance monitoring.

[Remaining sections to be generated based on organizational requirements]

${sep}
DRAFT — NOT FOR DISTRIBUTION`,

    runbook: () => `${config.name.toUpperCase()}
INCIDENT RESPONSE RUNBOOK
Generated: ${date}
Classification: INTERNAL — OPERATIONS USE
${sep}

ACTIVATION CRITERIA

This runbook is activated when any of the following conditions are met:
  ▸ SIEM alert correlation exceeds threshold (3+ related alerts in 15 min)
  ▸ EDR detection of known malicious behavior
  ▸ Threat hunt identifies active compromise indicators
  ▸ External notification of breach or compromise
  ▸ OT/ICS anomaly detection alert

CURRENT OPERATIONAL STATUS

  Active Hunts:     ${hunts}
  Open Incidents:   ${incidents}
  Severity Level:   ${areas.some(a => a.threat.severity === "high") ? "HIGH" : areas.some(a => a.threat.severity === "elevated") ? "ELEVATED" : "NORMAL"}

TRIAGE PROCEDURE

  Step 1: Initial Assessment (target: 15 min)
    - Classify incident type and severity
    - Identify affected systems and program area
    - Assign incident commander

  Step 2: Containment (target: 1 hr)
    - Network isolation if required
    - Preserve forensic evidence
    - Activate relevant playbook

  Step 3: Investigation (target: 4 hrs)
    - Root cause analysis
    - Scope assessment
    - Threat actor attribution (if applicable)

  Step 4: Remediation
    - Execute remediation plan
    - Validate containment effectiveness
    - Monitor for reoccurrence

  Step 5: Recovery & Reporting
    - System restoration
    - Regulatory notifications (NRC, CISA as applicable)
    - Lessons learned documentation

ESCALATION MATRIX

  Severity 1 (Critical):  CISO → CEO → Board → NRC (if applicable)
  Severity 2 (High):      CISO → CTO → Legal
  Severity 3 (Medium):    Security Ops Lead → CISO
  Severity 4 (Low):       Security Ops → Ticket Queue

${sep}
END OF RUNBOOK`,

    compliance: () => `${config.name.toUpperCase()}
POA&M STATUS REPORT
Generated: ${date}
Framework: ${config.frameworks.join(", ")}
${sep}

SUMMARY

  Total Controls:         ${totalControls}
  Implemented:            ${totalImpl} (${pct}%)
  Partially Implemented:  ${areas.reduce((s, a) => s + a.compliance.partiallyImplemented, 0)}
  Not Implemented:        ${areas.reduce((s, a) => s + a.compliance.notImplemented, 0)}
  Open POA&M Items:       ${areas.reduce((s, a) => s + a.compliance.poamItems, 0)}

POA&M ITEMS BY PROGRAM AREA

${areas.map(a => `${a.name} (${a.compliance.poamItems} items)
${a.compliance.findings.filter(f => f.status !== "implemented").map(f => `  ${f.control.padEnd(8)} ${f.title.padEnd(32)} ${f.status === "partial" ? "PARTIAL" : "NOT IMPL"}
             ${f.note}`).join("\n")}`).join("\n\n")}

NEXT ASSESSMENT: ${areas[0]?.compliance.nextAssessment}

${sep}
END OF REPORT`,

    operational: () => `${config.name.toUpperCase()}
DAILY THREAT INTELLIGENCE BRIEF
Generated: ${date} — ${new Date().toLocaleTimeString()}
Classification: INTERNAL — OPERATIONS
${sep}

THREAT LANDSCAPE SUMMARY

  Active Threat Hunts:  ${hunts}
  Open Incidents:       ${incidents}
  Total IOCs Tracked:   ${areas.reduce((s, a) => s + a.threat.indicators, 0)}

ACTIVE OPERATIONS

${areas.filter(a => a.threat.details.some(d => d.status === "active" || d.status === "investigating" || d.status === "escalated")).map(a => `${a.name} — ${a.threat.severity.toUpperCase()}
${a.threat.details.filter(d => d.status !== "clear" && d.status !== "complete").map(d => `  [${d.status.toUpperCase()}] ${d.value}`).join("\n")}`).join("\n\n")}

PRIORITY ACTIONS

  1. Address escalated incidents (${areas.reduce((s, a) => s + a.threat.details.filter(d => d.status === "escalated").length, 0)} active)
  2. Resolve overdue items (${areas.reduce((s, a) => s + a.threat.details.filter(d => d.status === "overdue").length, 0)} active)
  3. Continue active threat hunts across ${areas.filter(a => a.threat.activeThreatHunts > 0).length} program areas

${sep}
END OF BRIEF`,
  };

  return generators[doc.type]?.() || `Document generation for "${doc.name}" template.\nConnect data sources and configure template to generate.`;
};
