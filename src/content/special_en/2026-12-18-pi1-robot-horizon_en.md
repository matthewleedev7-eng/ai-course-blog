---
title: "The Robot 'Task Horizon' Went From 8 Seconds to 7 Minutes — How Physical Intelligence's π1 Changed the Ruler"
date: "2026-12-18"
author: "AI Learning Log Editors"
category: "Matt's Find"
edition: "Matt's Find #13"
summary: "On December 16, Physical Intelligence released π1, a foundation model for robots. Measured by how long an expert needs to do the same task with the same robot, the task length at which the model still completes half the steps — its 'physical task horizon' — is just under 7 minutes for π1, versus 39 seconds for π0.7 eight months ago and 8 seconds for π0.5. Training on actions from the start is the core change, but the numbers are the company's own evaluation, and half progress is not full success."
sources:
  - name: "Physical Intelligence - π1: Expanding the Horizon of Physical Autonomy"
    url: "https://www.pi.website/blog/pi1"
tags: ["Physical Intelligence", "π1", "Robots", "Physical AI", "Task Horizon", "Foundation Models"]
featured: true
keyFacts:
  - label: "Physical task horizon"
    value: "π1 just under 7 minutes · π0.7 39 seconds · π0.5 8 seconds"
    detail: "Estimated as the task length, in expert teleoperation time, at which the model still reaches 50% task progress. The company describes this as handling roughly 10 times as much human work as its previous best model"
  - label: "Evaluation"
    value: "300+ synthetic prompts · scenes and objects outside training"
    detail: "Tasks were split into four duration bands from 8–30 seconds to 2.5–32 minutes, and the longest band consisted entirely of tasks not seen in training, the company says"
  - label: "Architecture"
    value: "Action-native multimodal pre-training from the start"
    detail: "A Mixture of Transformers: an 8-billion-parameter vision-language backbone, a generation expert producing actions and future video, and a value expert for reinforcement learning"
  - label: "Limitations"
    value: "Company's own evaluation · 50% progress is not full success"
    detail: "No independent replication yet; weights are not released and access is via a partner API beta. The company itself says substantial challenges remain before robots can carry out arbitrary user requests"
---

## Background: Measuring a robot model by how long a job you can hand it

On December 16, 2026, Physical Intelligence released π1, a foundation model for robot control. The first thing to look at in this announcement is not the performance figure but the ruler. The company borrowed the time-horizon idea from METR's work on software agents and proposed a "physical task horizon" for robots ([Physical Intelligence, December 16](https://www.pi.website/blog/pi1)).

The definition: each task's duration is how long an expert needs to perform it by teleoperating the same robot. Fit task progress — the fraction of steps completed — against duration, and take the duration at which progress is still 50% as the horizon. π1 reaches just under 7 minutes; π0.7, from eight months ago, reached 39 seconds; π0.5 reached 8 seconds. In the company's framing, π1 can handle tasks requiring roughly 10 times as much human work as its previous best model.

The limitation needs stating up front. Fifty percent progress means completing half the steps, not finishing the task. The evaluation is also the company's own design: 300+ synthetically generated prompts, tested in scenes outside training with newly purchased objects, with the longest band (2.5–32 minutes) made entirely of tasks not seen in training. There is no independent replication yet.

## Analysis: What actually changed

### 1. Actions are trained in from the start, not bolted on later

π1 differs from the π0 series at the starting point. The older approach adapted an existing vision-language model for robot control. π1 pre-trains jointly on language, images, video and robot actions. The hypothesis is that robot actions are a source of knowledge in their own right — moving through the world teaches things watching cannot.

The architecture has three parts: an 8-billion-parameter vision-language backbone for understanding and reasoning, a generation expert that produces both actions and future video frames, and a value expert for reinforcement learning. It reasons at two levels: task-level reasoning that breaks a job into subgoals, and motion-level reasoning that turns a subgoal into hand movements. Across 38 public benchmarks π1 averages 71.2, below the largest frontier models, but reaches 77.6 on task planning, close to the leading 78.3. Given the much smaller backbone, one reading is that action training lifted understanding too — though the comparison table is also the company's.

### 2. A longer horizon changes the nature of failure

At an 8-second horizon, everything is the success rate of a single motion like pick-and-place. At 7 minutes, the tasks are different: unpacking groceries, cooking from a recipe, putting laundry away — jobs that require sequencing, remembering intermediate results, and recovering from mistakes. The company says it tested tasks up to 30 minutes in a real, unseen home, and shows work like making a wire harness or dialing in espresso, where dexterity and reasoning are both required.

The comparison is also telling. On the same tasks under the same conditions, GPT-6.2 Astra's horizon was 32 seconds and Fable 5.2's was 20 seconds, the company reports. General models that understand language well still break down on longer tasks as errors compound at steps requiring precision. Put the other way, the bottleneck for robot capability is not general intelligence but accumulated experience of handling a body.

### 3. The claim that it works on robots it never saw

Another notable result is cross-embodiment generalization. π1 was not explicitly trained to generalize to new robots, yet the company reports strong performance on eight unseen robot types in simulation and over 90% task progress in the real world on two very different machines: a Dexmate Vega-1P mobile manipulator and a large FANUC CRX-30iA industrial arm. Turning reasoning on improved results further.

If this holds, it matters: retraining a model for every robot is expensive. But the company also notes that consistent success on complex tasks remains difficult, the weights are not released, and access is only through a partner API beta, with no pricing or scope in the announcement.

## Response/Strategy: How to read and use this announcement

**Quote the definition with the number.** "Seven minutes" alone reads as finishing a seven-minute job. It actually means an estimated 50% of steps on tasks that take an expert seven minutes. Attaching the definition keeps the number honest.

**Separate self-evaluation from independent verification.** Task generation, progress scoring and the choice of comparison models are all in the company's hands. Where the verification method is itself part of the result — like the claim that the longest-band tasks are all novel — say so.

**Keep demos and the horizon apart.** The 30-minute household videos are adapted tasks; the horizon measures general capability. Mixing them invites the conclusion that household work can already be delegated. The company itself says substantial challenges remain before arbitrary user requests are possible.

**Check access conditions.** π1 is not open-weight. Unlike earlier π0 checkpoints, it is reachable only through an API beta application, so any plan to try it starts with confirming scope and price.

## Insights: What 8 seconds to 7 minutes leaves us

First, a new ruler redraws the competition. Adding "how long a job can you hand it" to robot evaluation shifts development goals from single-motion accuracy to sustained capability: planning, memory and recovery. If this metric takes hold, as time horizon did for software agents, generational comparisons become much clearer.

Second, action data is rising in status. The contrast — models trained on text and video stalling at 20–30 seconds, an action-native model reaching 7 minutes — supports the claim that embodied data is hard to substitute. Future gaps may open less from model size than from what action data was collected, and how much.

Third, half is still half. A 7-minute horizon at 50% progress also means that at that length, half the steps remain undone on average. The bar for practical use has to include who recovers, and how, when it fails.

Fourth, this announcement reads better as a question than a conclusion. If the horizon grew from 39 seconds to 7 minutes in eight months, where does the next generation land? And when someone other than the company that built the ruler measures with it, do they get the same number? When the second question has an answer, the figure becomes a fact.
