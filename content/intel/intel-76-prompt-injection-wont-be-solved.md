---
title: "INTEL-76: No AI Lab Expects to Solve Prompt Injection. Limit What the Agent Can Do."
seoTitle: "Prompt Injection Won't Be Solved: Limit AI Agent Access"
description: "None of the three leading AI labs expects prompt injection to be fully solved, so the control that holds is the one you set. For each AI agent, have its owner write down what it can read and what it is allowed to do, then remove any access it doesn't need."
meta:
  description: "OpenAI, Anthropic and Google say prompt injection can't be fully solved. Limit what each AI agent can read and do. SIGNALS 2026, MITRE ATLAS."
date: 2026-12-23
type: "intel"
aliases: ["/intel/intel-73-prompt-injection-wont-be-solved/"]
intel_type: "TECHNIQUE"
tags: ["SIGNALS", "AI Security", "Agentic AI", "Prompt Injection", "MITRE ATLAS", "OWASP", "CISO", "Risk Management"]
visual:
  kind: "stat"
  value: "0 of 3"
  caption: "Leading AI labs that expect prompt injection to be fully solved"
  source: "OpenAI, Anthropic and Google guidance, 2025–2026"
---

## The INTEL

**An AI agent reads text and acts on it, and some of that text is written by attackers. None of the three leading AI labs expects that problem to be fully solved. So the control that holds is the one you set: what each agent can read, and what it is allowed to do.**

Prompt injection means instructions hidden in a web page, email or document that an AI agent then follows. What the labs say about it:

- **OpenAI:** "Prompt injection, much like scams and social engineering on the web, is unlikely to ever be fully 'solved.'"
- **Anthropic:** improved safeguards cut the attack success rate against its best browser agent to 1.4% in its own testing, and it still says "a 1% attack success rate—while a significant improvement—still represents meaningful risk." Its conclusion: "No browser agent is immune to prompt injection."
- **Google:** filtering and training "can help reduce the risk of prompt injection, but not completely eliminate it."

Practitioners agree on the ranking. OWASP's 2026 Top 10 for LLM Applications lists prompt injection first. It adds a caution about the incident record: counted by public incidents alone, prompt injection "falls out of the top 10 entirely," which OWASP calls "a defense effect." Teams work hard to stop it, so fewer cases become public.

*Disclosure: FIR Risk uses AI models from several providers, including Anthropic.*

---

## Why It Matters

If the text an agent reads can't be made fully safe, the limit has to sit on the agent. OpenAI puts the design goal this way: defense "cannot rely only on filtering inputs. It also requires designing the system so that the impact of manipulation is constrained, even if some attacks succeed."

Two questions set that limit. What can the agent read? It can't leak what it can't reach. What is it allowed to do? It can't send, pay, change or delete without the permission to do so.

**Our read:** this is why the SIGNALS board question for Signal 05 ends the way it does. A good answer "names an owner who can say what each agent can read, and what it is allowed to do." An owner who can't answer both has an agent whose worst case nobody has looked at.

Earlier INTELs cover the steps around this one: build the list of agents ([INTEL-46](/intel/intel-46-know-your-agents/)), check the three risky capabilities together ([INTEL-47](/intel/intel-47-the-rule-of-two/)), and make human approvals real ([INTEL-48](/intel/intel-48-the-approval-has-to-be-real/)).

---

## What To Do — One Key Action

**For each AI agent, have its owner write down two things: what it can read and what it is allowed to do. Then remove any access it doesn't need for its task.**

---

## MITRE ATT&CK

**MITRE ATLAS** (attacks on AI systems, v2026.11)

- **AML.T0051 — LLM Prompt Injection:** prompts crafted to make the model "ignore aspects of its original instructions and follow the adversary's instructions instead."
- **AML.T0051.001 — Indirect:** instructions injected "via a separate data channel that the LLM or AI agent ingests, such as text or multimedia pulled from documents, emails, databases or websites."
- ATLAS mitigations listed in SIGNALS: **AML.M0019 Control Access to AI Models and Data in Production** · **AML.M0020 Generative AI Guardrails** · **AML.M0033 Input and Output Validation for AI Agent Components** · **AML.M0024 AI Telemetry Logging and Monitoring**
- For agents that act: **AML.M0027 Manage User-Delegated AI Agent Access** ("the agent should not automatically receive every permission available to that user") · **AML.M0030 Restrict AI Agent Tool Invocation on Untrusted Data**

---

## Learn More

- [FIR SIGNALS 2026](/reports/signals-2026/) — Signal 05, with the board question and the MITRE ATT&CK and ATLAS appendix
- [FIR Risk Tuesday E95 — The Labs Agree](/tuesday/e95-the-labs-agree/) — Full analysis, with all three labs' statements and sources
- [Designing AI agents to resist prompt injection (OpenAI)](https://openai.com/index/designing-agents-to-resist-prompt-injection/) — Primary source
- [Mitigating prompt injections in browser use (Anthropic)](https://www.anthropic.com/research/prompt-injection-defenses) — Primary source
- [Google's Approach for Secure AI Agents (Google)](https://research.google/pubs/an-introduction-to-googles-approach-for-secure-ai-agents/) — Primary source
- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/) — Independent risk ranking
- [MITRE ATLAS](https://atlas.mitre.org/) — Adversarial threat landscape for AI systems

---

*Powered by [FIR Risk Platform](https://firrisk.ai/platform/) — AI-driven threat intelligence for enterprise risk leaders.*
