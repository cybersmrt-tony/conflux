# Conflux

**One program. Every lens.**

Conflux is a role-based cybersecurity program management platform that unifies technical operations, compliance, and leadership into a single source of truth.

## The Problem

Organizations split cybersecurity into silos. Technical operators run threat hunts and manage incidents. Compliance teams track controls and assessments. Leadership asks for a risk briefing and gets two different stories.

The result: nobody has a clear picture of where the organization actually stands.

## The Solution

Conflux eliminates the split. One unified program, viewed through the lens each role needs:

- **Operator** — Threat hunts, open incidents, IOCs, detection metrics, activity logs
- **Compliance** — Control families, implementation status, POA&Ms, assessment timelines, framework mapping
- **Leadership** — Aggregate risk scores, trend analysis, investment requirements, business impact in plain language

Same data. Different perspective. Complete picture.

## Features

### Role-Based Program Views
Switch between Operator, Compliance, and Leadership perspectives on the same underlying program data. Threat hunts inform control assessments. Control gaps inform risk posture. Risk posture informs investment decisions.

### Data Integrations
28+ connectors across 10 categories:

- **SIEM & Log Management** — Splunk, Microsoft Sentinel, Elastic, Chronicle
- **Vulnerability Management** — Tenable, Qualys, Rapid7
- **GRC** — RSA Archer, ServiceNow GRC, RegScale, Drata
- **Endpoint & EDR** — CrowdStrike, Microsoft Defender, SentinelOne
- **Ticketing & Workflow** — Jira, ServiceNow ITSM
- **Threat Intelligence** — MISP, Recorded Future, Mandiant
- **Cloud & Infrastructure** — AWS Security Hub, Azure Security Center, GCP SCC
- **Network Security** — Palo Alto, Fortinet
- **Identity & Access** — Okta, Microsoft Entra ID
- **OT / ICS Security** — Claroty, Dragos, Nozomi
- **Custom** — REST API, CSV/Excel Import, Syslog/CEF

### Document Generation
Generate program documentation directly from live data:

- Board Risk Reports
- Security Policies
- Incident Runbooks
- POA&M Reports
- Program Metrics Briefs
- Audit Evidence Packages
- Threat Intelligence Briefs
- Executive Summaries
- Custom templates

### Organization Configuration
Conflux adapts to any organization. Configure industry presets, compliance frameworks (NIST 800-53, CMMC 2.0, ISO 27001, HIPAA, NRC RG 5.71, NERC CIP, IEC 62443, and more), program areas, role-based views, and risk appetite.

## Tech Stack

- React 18 + Vite
- Modular component architecture

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── components/     # Shared UI components
├── data/           # Configuration, connectors, program data
├── utils/          # Color utilities, document generation
├── views/          # Role-based views and feature screens
├── styles/         # Global styles
├── App.jsx         # Main application shell
└── main.jsx        # Entry point
```

## License

Proprietary. All rights reserved.
