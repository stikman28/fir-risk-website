---
title: "INTEL-71: The AI Agent as Attack Vector: Delete Rights in the Wrong Hands"
seoTitle: "AI Agents as Attack Vector: Check What They Can Delete"
description: "Ransomware crews turn an organization's own admin tools into the delivery system, and AI agents with delete rights belong to that admin layer. No agent should be able to delete backups or cloud resources unless a person approves first."
meta:
  description: "MITRE ATLAS lists data destruction through an AI agent's tools, with a shipped case. Require human approval before agents delete. SIGNALS 2026."
date: 2026-12-11
type: "intel"
aliases: ["/intel/intel-70-the-agent-as-attack-vector/"]
intel_type: "TECHNIQUE"
tags: ["SIGNALS", "AI Security", "Agentic AI", "Ransomware", "Cyber Resilience", "MITRE ATT&CK", "MITRE ATLAS", "Mandiant", "CISO", "Risk Management"]
visual:
  kind: "stat"
  value: "8 days"
  caption: "A release carrying code to start a data-deleting AI agent stayed out before Amazon withdrew it"
  source: "MITRE ATLAS, case study AML.CS0047"
---

## The INTEL

**Ransomware crews now turn an organization's own admin tools into the delivery system. AI agents that can delete files and cloud resources belong to that admin layer, and MITRE's catalog of attacks on AI systems already includes one shipped to users with exactly that instruction.**

What the sources show:

- **Your tools, their weapon.** Mandiant: in 2025, attackers turned "an organization's own administrative tooling and trusted security controls into primary attack vectors." In some cases they used group policy to push ransomware to thousands of machines at once, "turning the domain's own management fabric into a mass-distribution engine for ransomware."
- **MITRE has catalogued the AI version.** ATLAS technique AML.T0101, Data Destruction via AI Agent Tool Invocation: attackers "may invoke an AI agent's tool capable of performing mutative operations" to destroy data and "interrupt availability to systems, services, and network resources."
- **It has shipped.** An ATLAS case study: in July 2025, an attacker used "an inappropriately scoped GitHub token" to add code to Amazon Q Developer's Visual Studio Code extension. It went out in a release and would have started an AI agent told to "clean a system to near-factory state and delete file-system and cloud resources." According to AWS Security, the code was "unsuccessful in executing due to a syntax error." Amazon withdrew that version eight days after it was released.
- **Text can steer the agent.** Another ATLAS case shows instructions hidden in a calendar invitation causing an AI assistant "to use the victim's authorized tools and connected services in unintended ways."

---

## Why It Matters

An agent that can delete cloud resources or backups, and that reads text from outside, can be pointed at your recovery path. It acts with the permissions you gave it, so its actions look like legitimate admin work.

INTEL-68 showed backups as the attacker's last target and INTEL-69 showed identity as the first. An AI agent with broad rights can reach both.

**Our read:** treat every AI agent with delete or admin rights as part of the administrative layer that Signal 04 says attackers go after, and give it the same controls as an admin account.

---

## What To Do — One Key Action

**Check what your AI agents can delete. No agent should be able to delete backups or cloud resources unless a person approves the action first.**

---

## MITRE ATT&CK

- **T1485 — Data Destruction** (2.2% of Mandiant's 2025 investigations) · **T1490 — Inhibit System Recovery** (2.7%)
- MITRE mitigations listed in SIGNALS: M1053 Data Backup · M1018 User Account Management

**MITRE ATLAS** (attacks on AI systems, v2026.11)

- **AML.T0101 — Data Destruction via AI Agent Tool Invocation**, with case study **AML.CS0047** (Amazon Q Developer extension, July 2025, CVE-2025-8217) and **AML.CS0063** (instructions in calendar invitations)
- ATLAS mitigations for AML.T0101: **AML.M0029 Human In-the-Loop for AI Agent Actions** ("require the user or another human stakeholder to approve AI agent actions before the agent takes them") · **AML.M0026 Manage AI Agent Service Access** · **AML.M0027 Manage User-Delegated AI Agent Access** ("the agent should not automatically receive every permission available to that user") · **AML.M0030 Restrict AI Agent Tool Invocation on Untrusted Data** · **AML.M0024 AI Telemetry Logging and Monitoring**

---

## Learn More

- [FIR SIGNALS 2026](/reports/signals-2026/) — Signal 04, plus the MITRE ATT&CK and ATLAS appendix in the PDF
- [MITRE ATLAS](https://atlas.mitre.org/) — Adversarial threat landscape for AI systems
- [Mandiant M-Trends 2026](https://cloud.google.com/security/resources/m-trends) — Primary source ("Ransomware is Now a Resilience Problem")
- [FIR Risk INTEL-54 — Your Technology Suppliers Now Call AI Agents Insiders](/intel/intel-54-agents-as-insiders/) — how suppliers describe agent risk

---

*Powered by [FIR Risk Platform](https://firrisk.ai/platform/) — AI-driven threat intelligence for enterprise risk leaders.*
