---
title: "INTEL-69: When Attackers Own Your Identity System, Recovery Takes Weeks"
seoTitle: "Identity System Compromise: Why Recovery Takes Weeks"
description: "When attackers take over your identity system, you can't simply reset passwords. Recovery can mean building a new identity system while you run the crisis without email. Rehearse an incident without your identity provider and corporate email."
meta:
  description: "Mandiant M-Trends 2026: a compromised identity system stretches recovery from days to weeks. Rehearse an incident without it or email. SIGNALS 2026."
date: 2026-12-09
type: "intel"
intel_type: "TECHNIQUE"
tags: ["SIGNALS", "Ransomware", "Cyber Resilience", "Identity Security", "Incident Response", "MITRE ATT&CK", "MITRE ATLAS", "Mandiant", "CISO", "Risk Management"]
visual:
  kind: "stat"
  value: "Days → weeks"
  caption: "How far recovery stretches when attackers own the identity system"
  source: "Mandiant M-Trends 2026"
---

## The INTEL

**When attackers take over your identity system, you can't simply reset passwords. Mandiant says the attacker "possesses the cryptographic keys necessary to complete the reset." Recovery can then mean building a new identity system from scratch, while you run the crisis without your own email.**

What the sources show:

- **Identity first.** In many of the ransomware cases Mandiant investigated in 2025, attackers exploited misconfigured certificate templates in Active Directory "to issue certificates and create or impersonate admin accounts." Those accounts "weren't subject to multi-factor authentication."
- **Locked out of your own emergency accounts.** Attackers set up tasks "which forced password changes for privileged administrative accounts. This combination of actions locked defenders out of their own emergency accounts during a crisis."
- **The outage you cause yourself.** Attackers often seize admin control "within hours of initial access," which "often forces defenders to preemptively disconnect their own Identity Providers (IdP) to halt the spread, effectively triggering a self-inflicted business outage."
- **Rebuilding from scratch.** When identity is fully compromised, recovery can require a "Greenfield" rebuild: a new, trusted Active Directory forest built "while operations remain impacted." Mandiant: "restoration timelines stretch from days to weeks."
- **No email during the crisis.** If the identity provider also controls corporate email and collaboration tools, "defenders lose their primary means of coordination," and must use "out-of-band communications or risk leaking sensitive information to an attacker."

---

## Why It Matters

Signal 04 says the cost of an attack is set by how long you're down. An identity rebuild is one of the clearest ways a recovery stretches from days to weeks, and that week is expensive: in the economic model behind INTEL-33, taking almost two weeks to restore did about ten times the damage of restoring within one.

A recovery plan that assumes the team can log in, send email and reset accounts won't work in these cases.

**Our read:** identity is part of the recovery plan, not just the security plan. If your plan depends on systems the attacker may own, the plan needs a version that works without them.

---

## What To Do — One Key Action

**Rehearse an incident in which your identity provider and corporate email are unavailable: how the response team communicates, which emergency (break-glass) admin accounts still work, and how you would rebuild identity if you had to.**

---

## MITRE ATT&CK

- **T1078 — Valid Accounts** (17.0% of Mandiant's 2025 investigations): attackers operating as legitimate users and admins
- **T1649 — Steal or Forge Authentication Certificates** (0.2%): the certificate-template abuse described above
- **T1531 — Account Access Removal** (1.2%): forced password changes that lock defenders out
- MITRE mitigations listed in SIGNALS: M1018 User Account Management · M1053 Data Backup

**MITRE ATLAS** (attacks on AI systems, v2026.11)

- **AML.T0012 — Valid Accounts** applies to AI systems too. AI agents and service accounts that act on your behalf hold identities of their own. An identity rebuild has to cover them, and ATLAS mitigation **AML.M0026 Manage AI Agent Service Access** asks that each agent be limited to "explicitly authorized workflows." (FIR mapping)

---

## Learn More

- [FIR SIGNALS 2026](/reports/signals-2026/) — Signal 04, plus the MITRE ATT&CK appendix in the PDF
- [Mandiant M-Trends 2026](https://cloud.google.com/security/resources/m-trends) — Primary source ("Ransomware is Now a Resilience Problem")
- [FIR Risk INTEL-33 — The Cost of Week Two](/intel/intel-33-the-cost-of-week-two/) — why a second week down costs so much more
- [FIR Risk INTEL-68 — Victims Stopped Paying. Now Ransomware Targets Recovery.](/intel/intel-68-victims-stopped-paying/) — backups as the attacker's last target

---

*Powered by [FIR Risk Platform](https://firrisk.ai/platform/) — AI-driven threat intelligence for enterprise risk leaders.*
