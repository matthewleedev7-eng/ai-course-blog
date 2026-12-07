---
title: "'The Machine Proved It — Humans Still Have to Understand It': The 4D Poincaré Conjecture and the Price of a Prize"
date: "2026-12-07"
author: "AI Learning Log Editorial Team"
category: "Matt's Find"
edition: "Matt's Find #08"
summary: "On December 4, OpenAI said its AI model had disproved the four-dimensional Poincaré conjecture. The same day, the Clay Mathematics Institute said formal verification alone would not unlock the $1 million Riemann Prize. When generation becomes cheap, verification becomes the bottleneck: here is how to read the four grades of 'verified.'"
sources:
  - name: "Nature - OpenAI claims another maths breakthrough as Poincaré conjecture falls to AI"
    url: "https://www.nature.com/articles/d41586-026-03994-0"
  - name: "The Decoder - An OpenAI model could close a chapter in mathematics spanning more than a century if its claimed proof holds up"
    url: "https://the-decoder.com/an-openai-model-could-close-a-chapter-in-mathematics-spanning-more-than-a-century-if-its-claimed-proof-holds-up/"
  - name: "Clay Mathematics Institute - Millennium Prize Problems Update"
    url: "https://www.claymath.org/news/millennium-prize-problems-update/"
  - name: "The Decoder - Clay Mathematics Institute calls the Riemann proof a moment of enormous historic significance but won't pay until humans understand it"
    url: "https://the-decoder.com/clay-mathematics-institute-calls-the-riemann-proof-a-moment-of-enormous-historic-significance-but-wont-pay-until-humans-understand-it/"
  - name: "OpenAI math repository - README"
    url: "https://github.com/openai/math"
  - name: "OpenAI math repository - Pull request #7 (family 381 and Lean scope)"
    url: "https://github.com/openai/math/pull/7"
  - name: "Retraction Watch - OpenAI withdraws three preprints a day after releasing 722 manuscripts"
    url: "https://retractionwatch.com/2026/10/08/openai-withdraws-preprints-722-manuscripts-unsolved-math-problems/"
  - name: "The Decoder - Lean and Mathlib community officially confirms Levent Alpöge's proof of the Riemann hypothesis is correct"
    url: "https://the-decoder.com/lean-and-mathlib-community-officially-confirms-levent-alpoges-proof-of-the-riemann-hypothesis-is-correct/"
tags: ["AI Mathematics", "Poincaré Conjecture", "Lean", "Formal Verification", "Millennium Prize", "OpenAI", "Anthropic", "Research Review"]
featured: true
keyFacts:
  - label: "Four-dimensional Poincaré conjecture"
    value: "Claimed disproof, six manuscripts"
    detail: "Announced December 4; lead preprint posted to alphaXiv on December 5. Two routes, Khovanov homology and a nonabelian monopole count. No independent verification yet"
  - label: "Scope of the Lean formalization"
    value: "One statement, a different argument"
    detail: "The formal target is only the negation of the smooth 4D Poincaré conjecture, proved by an argument unlike the papers'. The merging pull request states that Lean and Comparator were not run"
  - label: "Repository scale"
    value: "736 manuscripts, 376 families, 42% formalized"
    detail: "About three hours of reasoning compute per result across roughly 4,000 problems. The company calls the papers raw research data, not polished academic work"
  - label: "Riemann hypothesis"
    value: "17 million lines of Lean, confirmed in two days"
    detail: "Posted November 20 and endorsed by the Lean and Mathlib community on November 22. The Clay Institute still withholds the prize until humans understand and broadly accept the proof"
---

## Background: Two Documents Posted on the Same Day

On December 4, 2026, OpenAI announced that its AI model had disproved the smooth four-dimensional Poincaré conjecture — the last remaining variant of the question Henri Poincaré asked in 1904. The original three-dimensional statement fell to Grigori Perelman in 2002–2003; Michael Freedman settled the topological version in four dimensions in 1982; Stephen Smale handled dimensions five and up in 1961. What remained was the smooth version: does there exist a space that is topologically identical to the standard 4-sphere but cannot be mapped onto it smoothly in either direction? OpenAI says it has constructed infinitely many of them ([Nature, December 5](https://www.nature.com/articles/d41586-026-03994-0)).

The case is spread across six manuscripts, with the lead paper posted to alphaXiv on December 5. One route uses "skein lasagna" modules built on the knot invariant Mikhail Khovanov invented in the 1990s to produce an infinite family distinguishable from the standard sphere. A second route reaches the same conclusion by counting nonabelian monopoles. If both hold, they are independent proofs. Independent verification, however, has not happened yet. Paul Wedrich of the University of Hamburg told Nature that he had "just started to look at the details" and understood there to be "two proposed proofs," one of which appeared to have been checked by translating it into Lean. Ciprian Manolescu of Stanford was optimistic, saying the work contains new ideas ([The Decoder, December 6](https://the-decoder.com/an-openai-model-could-close-a-chapter-in-mathematics-spanning-more-than-a-century-if-its-claimed-proof-holds-up/)). Nature also reported that Levent Alpöge, a mathematician at rival Anthropic, obtained similar results but chose not to post them.

That same day, the Clay Mathematics Institute published something else: a statement on Alpöge's proof of the Riemann hypothesis, announced November 20. The institute called the announcement "a moment of enormous historic significance." It did not hand over the $1 million. Formal verification is not enough, it said; mathematicians must understand the proof, and it must gain broad acceptance ([Clay Mathematics Institute, December 4](https://www.claymath.org/news/millennium-prize-problems-update/); [The Decoder, December 6](https://the-decoder.com/clay-mathematics-institute-calls-the-riemann-proof-a-moment-of-enormous-historic-significance-but-wont-pay-until-humans-understand-it/)).

## Analysis: "Verified" Is Not One Box but Four

### 1. Unreviewed → Machine-checked → Independently reproduced → Understood and accepted

In the Poincaré case, a formalization exists, but its scope is narrow. The pull request that added the manuscripts states plainly: "Lean and Comparator were not run as part of preparing this PR." The formal target is a single statement — the negation of the smooth four-dimensional Poincaré conjecture — and even that is proved by an argument different from the papers'. The Yamabe invariant computation, the infinitude of examples, the smoothly knotted 2-sphere, and the connected-sum result all fall outside it ([PR #7](https://github.com/openai/math/pull/7)). A machine check having passed somewhere is a different fact from the papers' claims being verified.

Alpöge's Riemann proof took another road. It arrived as 17 million lines of Lean code; dozens of people ran it independently and got the same result; two days later the Lean and Mathlib community issued a statement expressing "full confidence" that the proof is correct ([The Decoder, November 22](https://the-decoder.com/lean-and-mathlib-community-officially-confirms-levent-alpoges-proof-of-the-riemann-hypothesis-is-correct/)). When machine checking and independent reproduction both land, a community can move astonishingly fast. Clay still asks for one more box: understanding.

### 2. Formal verification leaves the problem of definitions

A passing Lean build only says the formal statement is true. The formal statement has to match what mathematicians mean: smooth structure, homeomorphism and diffeomorphism must be defined the way topologists define them. If they drift, the check has verified something else. This is why Clay asks for "correctness and the broad acceptance that flows from understanding." The institute concedes that the prize rules were written when computers were weak and formal verification immature, but holds that the principles remain valid and that an unhurried evaluation is still valuable.

That position should not be read as cynicism. Clay did not deny the AI's achievement; it called it historic. It simply declined to lower the bar for what counts as knowledge.

### 3. Production outruns review

OpenAI's mathematics repository now holds 736 manuscripts grouped into 376 families, and only about 42% of top-line results are formalized. The outputs came from roughly three hours of reasoning compute per result, across some 4,000 problems posed to an internal model. The company asks readers to treat the manuscripts "as a form of raw research data, rather than polished academic papers," and defers entirely to the mathematical community on credit and precedence ([repository README](https://github.com/openai/math)). That is honest, but it is also a transfer of review burden.

The scale problem has already shown itself once. On October 6, OpenAI published 722 manuscripts; the next day a sign error in one paper invalidated the construction used by two dependent papers, and three were withdrawn while 14 others were revised ([Retraction Watch, October 8](https://retractionwatch.com/2026/10/08/openai-withdraws-preprints-722-manuscripts-unsolved-math-problems/)). The lesson is not that AI can be wrong. It is that finding out when it is wrong still costs human hours.

## Response and Strategy: Work With Verification Grades

**Label every deliverable.** Mark documents, code and reports with one of four grades: unreviewed, machine-checked, independently reproduced, understood and accepted. "The AI checked it" names a source, not a grade.

**Record the scope of every automated check.** A passing test suite that encodes the wrong definition verifies something else. Log what was checked and what was not. Formal tools — Lean, property-based tests, comparators — are practical now, but the definitions have to be pinned down first.

**Budget review capacity.** If production triples, review has to triple. Cap work in progress and put review time on the calendar explicitly. Treat unreviewed output as raw data, not as a basis for decisions.

**Ask vendors what "verified" covers.** What was checked, by what method, and who reproduced it. The standard is OpenAI's own: material it calls raw research data should not be cited as a finished paper.

## Insight: The Cheaper Generation Gets, the More Verification Costs

First, the currency of knowledge is shifting. The bottleneck of 2026 is not producing answers but confirming them. When a model drafts six papers in hours, a human day becomes relatively more expensive.

Second, institutional slowness is a trust mechanism. Clay's refusal to rush is not backwardness; it is a design that keeps understanding as a condition of the prize. Conversely, Alpöge's proof winning community confirmation in two days shows how fast institutions can move once machine checking and independent reproduction are in place.

Third, the gap is not confined to mathematics. The reports, code and analyses we hand to AI pass through the same four grades, and most of today's output sits between the first and second. The teams that know this and the teams that do not will diverge in next year's errors and credibility.

Fourth, what remains for anyone learning is the ability to read. You do not have to write proofs to need the eye that separates what has been verified from what has not. Faced with a claim that overturns a century-old problem, the first thing to offer is not applause but a question about scope.
