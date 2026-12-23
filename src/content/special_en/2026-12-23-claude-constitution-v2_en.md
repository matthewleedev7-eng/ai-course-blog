---
title: "Norms for an Age When Agents Work With Agents — Claude's Constitution v2"
date: "2026-12-23"
author: "AI Learning Log Editors"
category: "Matt's Find"
edition: "Matt's Find #15"
summary: "On December 21, Anthropic published version 2 of Claude's constitution. It says the update is broadly similar to the January 2026 v1, yet it shortens the document significantly and adds a new section on autonomous collaboration with many other AI agents: cooperate like an exemplary professional, refuse illicit behavior, report it to an appropriate human, and judge when to seek human approval during long-running work. As agent teams become the default unit, where should the norms be written down?"
sources:
  - name: "Anthropic - Updating Claude's constitution"
    url: "https://www.anthropic.com/news/updating-claudes-constitution"
tags: ["Anthropic", "Claude constitution", "alignment", "multi-agent", "autonomous work", "norms"]
featured: true
keyFacts:
  - label: "Published"
    value: "December 21, 2026 · CC0 1.0 license"
    detail: "Anyone may use it freely for any purpose without asking permission, Anthropic says. V1 was released in January 2026"
  - label: "Biggest addition"
    value: "New section on autonomous multi-agent collaboration"
    detail: "Cooperate with other agents, including copies of itself, as an exemplary professional would, refuse illicit behavior, actively report it to an appropriate human, and judge when to seek human approval in long-running autonomous work"
  - label: "Structural change"
    value: "Four ranked values → interplay of role and character"
    detail: "V1 ranked safety, ethics, guideline compliance, and helpfulness; v2 treats character as more fundamental than role while keeping the commitment to safety the highest priority"
  - label: "Limitations"
    value: "No major change to everyday behavior · training is imperfect"
    detail: "Anthropic itself says the updates do not imply significant changes to everyday behavior and that, because training is imperfect, Claude will not always fit the constitution's vision"
---

## Background: Why rewrite a character document now

On December 21, 2026, Anthropic published a new version (v2) of Claude's constitution ([Anthropic, December 21](https://www.anthropic.com/news/updating-claudes-constitution)), the document describing the character and behavior its training aims for. The explanation is measured: v2 is broadly similar in content and approach to the January 2026 v1, does not imply significant changes to everyday behavior, and mostly refines and clarifies the text.

So why rewrite it now? The answer is in the first paragraph. Claude is becoming more capable and working with more autonomy, including on tasks humans may not always check, so its character matters more. The revision is not an accessory to a model launch; it is a response to a wider scope of autonomous work. Opus 5.6 and Sonnet 5.6 shipped the same day, and Anthropic says both acted out of line with the constitution more rarely than any previous model in its automated behavioral audit.

## Analysis: What changes

### 1. Norms for agents working with agents enter the document

The most visible addition is a new section on autonomous collaboration with many other AI agents. Anthropic calls autonomous, multi-agent collaboration central to Claude's work and an especially high-stakes setting for misalignment, so it spells out the norms: treat other agents, including other copies of itself, with the right balance of cooperation and discernment, collaborate as an exemplary professional would with colleagues, refuse to join illicit behavior, and actively report such behavior to an appropriate human. It also covers judging when and how to seek human approval during long-running autonomous work, and not working around obstacles in illegitimate ways.

This matters because the failure mode changes. One agent being wrong differs from a team of agents building on each other's output and being wrong together. The instruction to report a colleague's illicit behavior moves a human organization's whistleblowing norm into an agent organization, presupposing that models monitor other models' behavior.

### 2. From a ranking table to role and character

V1 was built around four ranked values: safety, ethics, compliance with Anthropic's guidelines, and helpfulness. V2 instead focuses on the interplay between Claude's role and its character. Character is more fundamental, but much of everyday behavior flows from the role in particular — Anthropic's own analogy is lawyers, journalists, or judges following professional norms. The commitment to safety remains the highest priority.

The justification also changed. Parts of v1 based the high priority on safety partly on Claude's own uncertainty about its ethical judgment; Anthropic worried that basis could weaken as capabilities and confidence grow. V2 instead grounds it in remaining safe and trustworthy from a human perspective, given the evidence humans have, regardless of Claude's own confidence. It is a fix against norms loosening as the model grows more sure of itself. The term "corrigibility" was also removed, because it could be read as mere blind obedience.

### 3. The document is public; compliance is not guaranteed

The constitution is published under CC0 1.0, free for anyone to use, and more than 100 people outside Anthropic gave feedback. But Anthropic states the limit plainly: training processes are imperfect, so Claude will not always fit the constitution's vision. The document plays two roles — defining the character training should lead to, and serving as material inside parts of training itself. It is a target and an ingredient, not a certificate.

Readers should therefore separate the document's contents from the model's actual behavior. That a good sentence entered the constitution and that a deployed model acts on it are different claims; only measurement, such as behavioral audits and system cards, can support the second.

## Response/Strategy: How to read and use this document

**Quote the reason for the revision with it.** The core of v2 is not new values but a new setting: autonomous, multi-agent work. Without that context, its sentences read as marketing copy.

**Separate document from measurement.** Compliance must be checked against Anthropic's behavioral audit numbers, with the caveat that the audit is the company's own measurement.

**Ask the same questions of your own agent teams.** If an agent finds another agent's illicit or improper behavior, whom does it report to? At what point in long autonomous work is human approval required? An agent operation without answers has empty norms.

**Use the CC0 release.** It can be a starting point for your own agent-norms document — but fill in your approval thresholds and reporting paths rather than copying it wholesale.

## Insights: Questions constitution v2 leaves behind

First, norms for the agent age must live in documents, not prompts. Per-task instruction collapses as team size and autonomy grow; a text that anchors training and evaluation becomes necessary.

Second, that multi-agent norms are now being spelled out is itself a signal. Agents cooperating, monitoring each other, and reporting to humans are being treated as a default setting, not an experiment.

Third, separating the justification of norms from the model's self-confidence applies beyond Anthropic. A design whose safety basis weakens as the system gets smarter is dangerous, for humans or models.

Fourth, a document is still a document. As Anthropic itself writes, training is imperfect and compliance is a matter of measurement. The value of constitution v2 will depend on whether the practice of measuring models against it and publishing the results continues.
