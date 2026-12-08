---
title: "INTEL-74: AI Use at Work Tripled. Two in Three Sign In With a Personal Account."
seoTitle: "Verizon DBIR 2026: Employee AI Use Tripled in a Year"
description: "The share of employees who use AI regularly on their work devices tripled in a year, from 15% to 45%, and two in three AI users sign in with an account the company doesn't control. Give employees an approved AI tool on a company account, then track personal-account use until it falls."
meta:
  description: "Verizon DBIR 2026: 45% of employees use AI regularly at work, up from 15%, and 67% use personal accounts. Move it onto company accounts."
date: 2026-12-18
type: "intel"
aliases: ["/intel/intel-71-ai-use-tripled/"]
intel_type: "TREND"
tags: ["SIGNALS", "AI Governance", "Shadow AI", "Data Security", "Insider Risk", "Verizon DBIR", "CISO", "Risk Management"]
visual:
  kind: "bars"
  bars:
    - {label: "A year earlier", value: 15, display: "15%"}
    - {label: "Latest", value: 45, display: "45%"}
  caption: "Employees who use AI regularly on their work devices"
  source: "Verizon DBIR 2026"
---

## The INTEL

**The share of employees who use AI regularly on their work devices tripled in a year, from 15% to 45%. Two in three of the people using AI services sign in with an account the company doesn't control. This is the part of AI risk that sits inside your own walls.**

What Verizon's 2026 Data Breach Investigations Report found:

- **Use tripled.** "45% of employees are now considered regular users of AI (authorized or not) on their corporate devices, up from 15% in the previous year." Regular means at least once every 15 days.
- **Most accounts are personal.** "67% percent of users are using non-corporate accounts on their corporate devices to access AI services." That is down slightly from 72% a year earlier.
- **Company data goes in.** "The most common data submitted to external AI models was source code, by a large margin," followed by images and other structured data. In 3.2% of the data-loss events Verizon reviewed, research and technical documents were uploaded.
- **The browser too.** "The average company had more than 15% of users with unauthorized AI extensions installed on their browsers."

Verizon calls this "Shadow AI": AI use the organization hasn't approved and can't see. It is now the third most common non-malicious insider action in Verizon's data-loss dataset, "a fourfold increase from last year."

---

## Why It Matters

When an employee pastes company data into an AI service under a personal account, the company has no contract with that service for that data, no record of what was shared and no way to take it back. Verizon's words: these systems "exist outside of the control of the organizations and can represent a significant risk for data leakage."

Nobody in this picture is attacking the company. As [INTEL-26](/intel/intel-26-the-convenient-insider/) showed, the leading motive in privilege misuse is now convenience. People use AI because it helps them do their work.

**Our read:** the use is already here, so the practical question is whose account it runs on. Moving it onto accounts the company controls restores the contract, the record and the off switch. Verizon makes the same point about long-standing practice: "Just because there's a new toy to play with doesn't mean we should ignore decades of data governance and third-party risk management practices."

This is the first half of the SIGNALS board question for Signal 05: "Which AI tools and agents are in use across our company, approved or not, and who owns each one?"

---

## What To Do — One Key Action

**Give employees an approved AI tool they sign in to with a company account. Then measure how much AI use on company devices still runs on personal accounts, and report that number until it falls.**

---

## MITRE ATT&CK

- **Not technique-specific.** This INTEL is about employees' own use of AI, not an attack. Verizon classes it as a non-malicious insider action.
- For the attack side of Signal 05, see the MITRE ATT&CK and ATLAS appendix in SIGNALS 2026 and [INTEL-76](/intel/intel-76-prompt-injection-wont-be-solved/).

---

## Learn More

- [FIR SIGNALS 2026](/reports/signals-2026/) — Signal 05, with the board question and the appendix for security teams
- [Verizon 2026 Data Breach Investigations Report](https://www.verizon.com/business/resources/reports/dbir/) — Primary source
- [FIR Risk INTEL-26 — The Convenient Insider](/intel/intel-26-the-convenient-insider/) — Why convenience now leads insider data loss
- [FIR Risk INTEL-41 — The Browser Reads Your AI Chats](/intel/intel-41-the-browser-reads-your-ai-chats/) — Fake AI browser extensions

---

*Powered by [FIR Risk Platform](https://firrisk.ai/platform/) — AI-driven threat intelligence for enterprise risk leaders.*
