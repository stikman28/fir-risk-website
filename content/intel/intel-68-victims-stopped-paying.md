---
title: "INTEL-68: Victims Stopped Paying. Now Ransomware Targets Recovery."
seoTitle: "Ransomware Now Targets Recovery: Backups Destroyed Last"
description: "Most ransomware victims now refuse to pay, so attackers go after the ability to recover: identity, hypervisors and backups. Test a restore that assumes the attacker already controls your backup console."
meta:
  description: "Mandiant M-Trends 2026: ransomware crews destroy backups last, and 69% of victims didn't pay. Test a restore without your backup console. SIGNALS 2026."
date: 2026-12-07
type: "intel"
intel_type: "TREND"
tags: ["SIGNALS", "Ransomware", "Cyber Resilience", "Backup and Recovery", "MITRE ATT&CK", "MITRE ATLAS", "Mandiant", "Verizon DBIR", "Intel 471", "CISO", "Risk Management"]
visual:
  kind: "bars"
  bars:
    - {label: "A year earlier", value: 65, display: "65%"}
    - {label: "Latest", value: 69, display: "69%"}
  caption: "Ransomware victims who didn't pay"
  source: "Verizon DBIR 2026"
---

## The INTEL

**Most ransomware victims now refuse to pay. So attackers aim at the one thing that lets you refuse: your ability to recover. Mandiant now calls ransomware "a resilience problem," and backups are the last thing attackers destroy before they ask for money.**

What the sources show:

- **Fewer pay, the attacks continue.** In Verizon's data, 69% of ransomware victims didn't pay, up from 65% a year earlier. Intel 471 counted more than 6,800 data-extortion events in 2025, "an increase of about 63%."
- **The target moved.** Mandiant: ransomware operators "have increasingly prioritized denying targeted organizations the ability to recover." They do it "by attacking identity services, virtualization management planes, and backup infrastructure," which reduces "an organization's ability to recover while maximizing the pressure to pay."
- **Backups go last.** "The final and often most devastating stage of the compromise is the destruction of backups." Attackers map the backup setup first, through "admin consoles and documentation repositories." In one case, stolen credentials let them "wipe millions of backup objects from cloud storage, and delete dozens of local system backups."
- **Immutable is not the whole answer.** In another case the backup data sat on immutable storage and survived. But the attackers deleted the backup configurations, so the data "became inaccessible through the backup platform user interface and required a lengthy engagement with the vendor of the backup solution to start recovery."

---

## Why It Matters

A backup you can't reach in time doesn't shorten an outage. Mandiant's conclusion is blunt: recovery models built on endpoint protection "or traditional backup restoration at the endpoint layer are no longer sufficient."

This is why Signal 04 is a signal this year. Paying is no longer the main decision, because most victims don't. The cost is set by how long you're down, and attackers now work on making that as long as possible.

**Our read:** the question to ask is not "do we have backups?" but "can we still reach clean copies and use them if the attacker controls the systems we'd normally restore through?"

---

## What To Do — One Key Action

**Test a restore that assumes the attacker already controls your backup console, your identity system and your hypervisors. Can you reach clean copies, restore core operations from an isolated environment, and how long does it take?**

---

## MITRE ATT&CK

- **T1490 — Inhibit System Recovery** (2.7% of Mandiant's 2025 investigations): deleting or disabling backups and recovery features
- **T1486 — Data Encrypted for Impact** (17.7%) · **T1485 — Data Destruction** (2.2%)
- MITRE mitigations listed in SIGNALS: M1053 Data Backup · M1018 User Account Management · M1028 Operating System Configuration · M1040 Behavior Prevention on Endpoint

**MITRE ATLAS** (attacks on AI systems, v2026.11)

- No ATLAS technique covers backup destruction on its own. The AI side of this signal, AI agents that can delete data (AML.T0101), is INTEL-70.

---

## Learn More

- [FIR SIGNALS 2026](/reports/signals-2026/) — Signal 04, plus the MITRE ATT&CK appendix in the PDF
- [Mandiant M-Trends 2026](https://cloud.google.com/security/resources/m-trends) — Primary source ("Ransomware is Now a Resilience Problem")
- [Verizon 2026 Data Breach Investigations Report](https://www.verizon.com/business/resources/reports/dbir/) — Primary source
- [Intel 471 — 2026 Cyber Threat Trends & Outlook Report](https://intel471.com/resources/reports/2026-cyber-threat-trends-outlook-report) — Primary source
- [FIR Risk INTEL-28 — The Ransom Bluff](/intel/intel-28-the-ransom-bluff/) — why fewer victims pay

---

*Powered by [FIR Risk Platform](https://firrisk.ai/platform/) — AI-driven threat intelligence for enterprise risk leaders.*
