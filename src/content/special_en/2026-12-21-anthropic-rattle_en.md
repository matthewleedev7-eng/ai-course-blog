---
title: "When AI Writes the Code, Trust Moves From Reading to Proof — Anthropic's Rattle"
date: "2026-12-21"
author: "AI Learning Log Editors"
category: "Matt's Find"
edition: "Matt's Find #14"
summary: "On December 17, Anthropic released Rattle, a Rust-like dependently-typed language, as a research preview. Functions carry pre- and post-condition contracts as proofs, and those proofs are meant to reach all the way to the executable's bytes. There are demos such as a verified zlib and ray tracer, but Anthropic itself says there are known holes, no security audit, and no maintenance. It is one answer to how we trust more AI-written code than anyone can read."
sources:
  - name: "Anthropic - Rattle (GitHub)"
    url: "https://github.com/anthropics/rattle"
tags: ["Anthropic", "Rattle", "Formal Verification", "Programming Languages", "AI Coding", "AnTT"]
featured: true
keyFacts:
  - label: "Goal"
    value: "End-to-end verification down to the executable's bytes"
    detail: "Contracts are written in AnTT and each compiler backend must prove it preserves the original semantics. The surface language has no defined semantics yet, so the frontend remains in the trusted base"
  - label: "Speed goals"
    value: "10x faster debug builds than Rust · under 100ms incremental builds"
    detail: "A fully verified, self-hosted O3 backend competitive with LLVM O3 is the stated aim; these are design goals, not independent measurements"
  - label: "Demos"
    value: "Verified zlib about 1.5x faster · 230,000+ Mathlib theorems checked"
    detail: "The zlib figure is versus libdeflate in a preliminary benchmark. The AnTT checker translated and checked nearly all of Lean's Mathlib, plus a 1.4GB proof-term proof of the Generalized Riemann Hypothesis that has not been peer-reviewed"
  - label: "Limitations"
    value: "Research preview · not security audited · known holes"
    detail: "Not maintained and not accepting contributions; Anthropic warns against deployment or verifying untrusted code. Proofs end at a model of x86 and Linux, whose match with real hardware is tested, not proved"
---

## Background: Trust after code outgrows reading

On December 17, 2026, Anthropic published a new programming language, Rattle, on GitHub ([Anthropic, December 17](https://github.com/anthropics/rattle)). The premise is explicit: when LLMs write most code, formal verification becomes a critical technology for correct and secure software. Reviewing AI-written code line by line collapses under volume. Rattle's proposal is to move the basis of trust from reading to machine-checked proof.

Rattle is a Rust-like, dependently-typed language. Each function carries `requires` and `ensures` contracts written in AnTT, its proof assistant. An accessor without a bounds check, for example, can only be used by callers who prove the index is in bounds. Instead of skipping the check, you leave a proof that the check is unnecessary.

## Analysis: What changes

### 1. Proofs do not stop at the source; they reach the bytes

The classic weakness of formal verification is the boundary: prove things about source code and the compiler's faithfulness remains a separate act of trust. Rattle defines full formal semantics on its MIR intermediate representation, lifts contracts into proof obligations over MIR, and requires each backend to prove it preserves the original semantics. The goal of a verified, self-hosted O3 backend competitive with LLVM O3 belongs to the same design, and the compiler itself is bootstrapped from AnTT.

The boundary has not vanished, though. The surface language has no defined semantics yet, so the frontend from source to MIR stays trusted, and proofs end at a model of x86 processors and Linux. The match with real hardware is tested, not proved. Anthropic spells out this trusted base and its known holes in a threat model document.

### 2. What the demos show, and what they do not

The demos are striking. A verified zlib decompressed whole files about 1.5 times as fast as libdeflate, the fastest unverified library in Anthropic's preliminary benchmark, with even inline AVX-512 assembly proved. There is a ray tracer proved from the physics over real numbers down to floating point, and a verified compiler from a small expression language to x86 executables. On the AnTT side, over 230,000 theorems from Lean's Mathlib were translated and checked, as was a proof of the Generalized Riemann Hypothesis carrying 1.4GB of proof terms — a proof that has not been peer-reviewed.

The reading discipline is to separate goals from measurements. Ten-times-faster debug builds and under-100ms edit-to-binary are design goals, not independent results. The zlib 1.5x is a preliminary in-house benchmark. What the demos establish is that verification need not mean slow; they do not establish superiority on general workloads.

### 3. A bet that better models make proofs easier

The most interesting design choice is its direction. Rattle is built to scale to large codebases and to let smarter models assist with mechanizing proofs for increasingly complex implementations. Two bundled agent skills that teach a model the language extend the same idea. Rattle is not an alternative to AI coding; it changes the acceptance criterion for AI-written code. The model generates; the proof checker decides what gets in.

If that pattern holds, code review questions change too: from "did you read this code" to "does the contract state the requirement correctly, and does the proof actually guarantee it." A wrong contract means the proof perfectly guarantees the wrong thing, so human judgment concentrates on writing contracts.

## Response/Strategy: How to read and cite this release

**Quote the research-preview warning as-is.** Anthropic says Rattle is not maintained, not accepting contributions, and not security audited, and warns against using it for deployment or verifying untrusted code. The sentence about known holes, and possibly more, belongs in any summary.

**Separate goal figures from measured ones.** The 10x build speed and 100ms are goals, the zlib 1.5x is a preliminary benchmark, and the 230,000 checked Mathlib theorems are a completed fact. Listing them with equal weight overstates the case.

**Name the trusted base.** The frontend, the AnTT bootstrap, and the x86 model's match with hardware are where proof stops; that boundary defines the real level of trust.

**Treat it as direction, not adoption.** There is no package registry, it assumes a Bazel monorepo, and incremental adoption inside an existing Rust crate graph is an open question. Practical judgment waits for an ecosystem.

## Insights: The question Rattle leaves

First, the bottleneck of AI coding is moving from generation to acceptance. As producing code approaches zero cost, the cost of grounds to trust it dominates. Proof is an attempt to make those grounds machine-checkable.

Second, as verification widens, honestly documenting the trusted base matters more. Rattle putting its threat model and known holes up front is not a confession of weakness; it is the condition under which proof-based trust holds.

Third, contracts are still written by people. Deciding what must be guaranteed does not automate away. The more implementation and proof go to models, the more precisely stating requirements becomes the developer's core skill.

Fourth, Rattle reads best as an experiment, not a product. The open question is how other languages and tools answer what this unmaintained research preview asked: when code exceeds what anyone can read, what do we trust instead?
