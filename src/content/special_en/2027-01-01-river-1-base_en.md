---
title: "The terms of opening 2.66 trillion parameters — River-1-Base and its naming rule"
date: "2027-01-01"
author: "AI Learning Log Editorial Team"
category: "Matt's Find"
edition: "Matt's Find #19"
summary: "River AI released the weights of River-1-Base, a 2.66T-parameter MoE foundation model, on December 31. It activates 52.8B parameters per token for 50.4× sparsity, with a native 1,048,576-token context. But it is a pure base checkpoint with no instruction tuning, its BF16 weights span 254 shards and 5.32 TB, and its licence permits commercial use while requiring distributed derivatives to carry River in their name. The question is less the scale than what open weights are tied to in practice."
sources:
  - name: "River AI - River-1-Base model card"
    url: "https://huggingface.co/riverai-org/River-1-Base"
tags: ["River AI", "River-1-Base", "open weights", "MoE", "licence"]
featured: true
keyFacts:
  - label: "Scale"
    value: "2.66T total, 52.8B active per token, 50.4× sparsity"
    detail: "62 layers; top-16 of 1,536 routed experts plus 2 shared experts per layer"
  - label: "Training and context"
    value: "Trained on 15.42T tokens, native 1,048,576-token context"
    detail: "Stated as native 1M context, not a position-extension trick"
  - label: "Form"
    value: "Pure base checkpoint, no instruction tuning"
    detail: "Not a chat model; needs raw completion prompts with an explicit BOS token"
  - label: "Running it"
    value: "BF16, 254 shards, 5.32 TB"
    detail: "Engram tables of 437.1 GiB belong in host DRAM; the remaining ~1.71 TiB assumes an EP16 GPU layout"
  - label: "Licence"
    value: "River Open Model License"
    detail: "Commercial use, fine-tuning, distillation and redistribution allowed; distributed derivatives must carry River in their name"
---

## Background: 2.66 trillion parameters opened at year-end

On December 31, 2026, River AI released the weights of its foundation model River-1-Base ([River AI model card](https://huggingface.co/riverai-org/River-1-Base)). It is a 2.66T-parameter MoE activating only 52.8B parameters per token, a sparsity of 50.4×. Each of its 62 layers routes through 16 of 1,536 routed experts plus 2 shared experts; the context is a native 1,048,576 tokens and training covered 15.42T tokens.

The premise the card states up front matters: this is not an instruction-tuned or chat model but a pretrained base checkpoint. It expects raw completion prompts with an explicit BOS token. It is a starting point for post-training, not a conversation partner.

## Analysis: three conditions inside the word open

### 1. The scale is large, and running it is data-centre work

The BF16 weights span 254 shards and 4,957.64 GiB (5.32 TB). The two Engram conditional-memory tables at layers 1 and 30 alone are 437.1 GiB, designed to sit in host CPU DRAM and stream over NVLink-C2C. The remaining weights pack to about 1.71 TiB in NVFP4/MXFP8 across an EP16 expert-parallel layout, and the card warns against relying on naive single-node device_map placement.

Anyone can download the weights; few can run them. The value of open weights here has moved from running on your own machine to the right to inspect, fine-tune and distil.

### 2. The evaluations are the maker's, and even the numerics are published

The card's evaluations load these exact BF16 shards and apply a selective NVFP4/MXFP8 low-precision contract on the fly, with the per-layer precision choices spelled out, so the reproduction conditions are concrete. The benchmarks themselves are still the maker's harness results with no independent rerun yet. Base-model comparisons wobble with prompt format and BOS handling alone, so the disclosed conditions deserve credit before the rankings do.

### 3. The licence's naming rule is attached to the business model

The River Open Model License allows commercial use, research, fine-tuning, RL, distillation and redistribution for organisations of any size, requiring only that distributed derivatives clearly carry River in their name. It is not a standard licence like Apache 2.0, so the LICENSE text itself needs reading before a derivative goes into a product. The naming rule goes beyond attribution: the base-model provider's brand stays inside the derivative ecosystem.

## Response/strategy: what to check now

**Do not expect a chat model.** With no instruction tuning, judge it as a starting point for fine-tuning, distillation and research.

**Price the running cost first.** A 5.32 TB download and an EP16-class GPU layout are the premise. If self-serving is out of reach, compare the terms of the alternative paths, such as distillation or API post-training.

**Read the licence text.** Where the naming rule draws the line between internal use and distribution is the core adoption question.

**Reproduce the evaluation conditions exactly.** A comparison that ignores the numerics contract and BOS handling says nothing about this model.

## Insight: the centre of open weights is moving

First, a 2.66T release is a competition on conditions as much as scale: 50.4× sparsity and Engram offloading put the answer to how such a model is meant to run right on the card.

Second, releasing a base model is an ecosystem play, not a finished-product play. Who post-trains it, and on what terms, decides the quality of what users eventually meet.

Third, a light condition like a naming rule is what separates this from a standard licence. However wide the permissions, one condition can reach into product names and brand strategy.

Fourth, the bigger the year-end release, the more verification belongs to the new year. Until independent reruns and derivatives appear, the accurate verdict is a transparently documented starting point.
