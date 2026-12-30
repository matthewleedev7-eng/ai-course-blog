---
title: "Do Not Break the Cipher — Cryptanalysis Guardrails on Gemini"
date: "2026-12-28"
author: "AI Learning Log Editors"
category: "Matt's Find"
edition: "Matt's Find #17"
summary: "On December 27, Google DeepMind said it has started rolling out dedicated cryptanalysis safeguards on its latest Gemini models, Carbon and Neon. Requests that break widely used cryptographic schemes, weaken the hardness assumptions they rest on, or narrow complexity-class gaps in ways that affect cryptography are the target. Porting code to post-quantum cryptography, security reviews, textbook study, and generating and checking proofs stay allowed. It is the third major lab, after Anthropic (December 8) and OpenAI (December 17), to draw the same line since the December 2 US advisory on post-quantum migration, and the gap between policy wording and actual refusals is the open question."
sources:
  - name: "Google DeepMind - Dedicated cryptanalysis safeguards for Gemini"
    url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/"
  - name: "Anthropic - Usage Policy"
    url: "https://www.anthropic.com/legal/aup"
  - name: "OpenAI - Usage Policies"
    url: "https://openai.com/en-GB/policies/usage-policies/"
tags: ["Google DeepMind", "Gemini", "cryptanalysis", "post-quantum cryptography", "guardrails", "policy"]
featured: true
keyFacts:
  - label: "Blocked"
    value: "Breaking schemes · weakening hardness assumptions · narrowing complexity gaps"
    detail: "Rolling out on Carbon and Neon first; expansion to other Gemini models is not stated"
  - label: "Still allowed"
    value: "Post-quantum porting · security reviews · textbook study · proof checking"
    detail: "Formal verification of the Signal protocol is given as an allowed example"
  - label: "Policy"
    value: "To be written into the Generative AI Prohibited Use Policy, date not given"
    detail: "Placed alongside existing restrictions on cyberattacks and CBRN misuse"
  - label: "Limits"
    value: "False refusals acknowledged; no refusal rate or appeal route published"
    detail: "DeepMind says dual-use guardrails can refuse unnecessarily and are being refined"
---

## Background: Why cryptography, why now

On December 27, 2026, Google DeepMind published dedicated cryptanalysis safeguards for Gemini ([Google DeepMind, December 27](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)). The starting point is progress in cryptanalysis itself: DeepMind writes that some widespread schemes are less secure than assumed against an attacker using AI or a quantum computer, and that AI-assisted cryptanalysis is rapidly accelerating the risk.

The timing is not accidental. On December 2, the NSA, CISA, and the Office of the National Cyber Director urged accelerated migration to post-quantum encryption, and Google joined seven other AI labs and internet companies in pledging support. The post notes extensive discussions with defenders and engagement with the US government.

## Analysis: What is blocked, what stays open

### 1. The blocked zone is wider than direct attacks

The safeguards are rolling out on the latest Gemini models, presently Carbon and Neon. Three things are targeted: breaking widely used cryptographic schemes, weakening the hardness assumptions cryptography rests on, and reducing the gap between computational complexity classes in ways that impact cryptography.

The third item is the key. Not only direct key recovery, but theoretical work that could erode the mathematical footing of deployed encryption is classified as dual-use risk. At this capability level, the prohibited zone widens from executing an attack to producing the knowledge that enables one.

### 2. The allowed list is drawn by direction

What remains allowed is spelled out just as concretely. Defenders can port code to post-quantum cryptography, secure software with cryptographic libraries, conduct security reviews, rewrite systems for stronger security, and run defensive operations. In academia, educational and textbook study of cryptography and cryptanalysis algorithms continues, as does generating and checking mathematical proofs — DeepMind cites its formal verification of the Signal protocol with AlphaProof Code.

The boundary is direction, not topic. Work that strengthens deployed encryption passes; work that weakens it is blocked. Who judges that direction, and by what criteria, is not published.

### 3. The gap between policy text and enforcement

DeepMind says it will update its Generative AI Prohibited Use Policy to state explicitly that using its models to reduce the security of widely used cryptography is prohibited, alongside restrictions on cyberattacks and chemical, biological, radiological, or nuclear misuse. But the post gives no date for the new wording, and does not say whether the safeguards will extend beyond Carbon and Neon.

Enforcement uncertainty remains as well. DeepMind acknowledges that dual-use guardrails can produce unnecessary refusals and says it is refining them, but publishes no refusal rate and no appeal or exemption route for researchers — only the expectation that a limited number of very specific requests will be affected.

## Response/Strategy: How to read and use this announcement

**Cite blocked and allowed together.** "Gemini now blocks cryptography research" is only half true. Textbook study, proof checking, and post-quantum porting are explicitly open.

**State the model scope precisely.** The models named at announcement are Carbon and Neon. Writing that all of Gemini is covered overstates the claim.

**State your direction first in your own work.** For security reviews or migration work, naming the defensive purpose may reduce false refusals, though the actual refusal criteria have not been published. Research touching hardness assumptions should plan for refusals.

**Watch the actual policy revision.** The announcement pairs a promise with a rollout. When the cryptography wording actually enters the prohibited-use policy, and in what form, is the next checkpoint.

## Insight: How far guardrails now reach

First, frontier-model restrictions are moving from harmful content to dual-use knowledge. That abstract complexity theory falls inside the blocked zone signals an era where capability assessment sets the boundary of knowledge control.

Second, three labs drawing the same line in one month matters. Industry aligning policy after a government advisory shows the cryptography transition becoming a governance task, not only a technical one.

Third, a concrete allowed list builds trust. Stating what can continue, not only what is blocked, gives researchers and defenders a basis for planning.

Fourth, the remaining question is verifiability. Without refusal rates, exemption routes, and model scope, the real boundary can only be guessed by use. Those numbers are what to watch in the next announcement.
