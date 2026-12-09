---
title: "Twenty Free AI Courses, In What Order? — From an 8-Hour Weekend Primer to an 8-Week Developer Track"
date: "2026-12-09"
author: "AI Learning Log Editorial Team"
category: "Study Guide"
edition: "Study Guide #01"
summary: "Free AI courses are everywhere, but the wrong order stops most beginners in week one. Comparing the curricula and lengths of the 20 courses curated on this site, here are three tracks — an 8-hour weekend primer (A), a three-week foundation (B), an eight-week developer path (C) — and a fallback route for each place people get stuck."
sources:
  - name: "Anthropic - Prompt engineering interactive tutorial (GitHub)"
    url: "https://github.com/anthropics/courses/tree/master/prompt_engineering_interactive_tutorial"
  - name: "DeepLearning.AI - ChatGPT Prompt Engineering for Developers"
    url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/"
  - name: "Kaggle Learn - Intro to Machine Learning"
    url: "https://www.kaggle.com/learn/intro-to-machine-learning"
  - name: "Google Cloud Skills Boost - Introduction to Generative AI Learning Path"
    url: "https://www.cloudskillsboost.google/journeys/118"
  - name: "Microsoft - Generative AI for Beginners (GitHub)"
    url: "https://github.com/microsoft/generative-ai-for-beginners"
  - name: "Google Developers - Machine Learning Crash Course"
    url: "https://developers.google.com/machine-learning/crash-course"
  - name: "Andrej Karpathy - Neural Networks: Zero to Hero (GitHub)"
    url: "https://github.com/karpathy/nn-zero-to-hero"
  - name: "Hugging Face - Natural Language Processing Course"
    url: "https://huggingface.co/learn/nlp-course"
  - name: "Stanford University - CS229 Machine Learning"
    url: "https://cs229.stanford.edu/"
  - name: "Harvard University - CS50 AI"
    url: "https://cs50.harvard.edu/ai/"
  - name: "JoCoding - Build an AI web service with the ChatGPT API (YouTube playlist)"
    url: "https://www.youtube.com/playlist?list=PLU9-uwewPMe0okyXGe7rvEY77Akbg8WEV"
  - name: "Vibecoding University (YouTube)"
    url: "https://www.youtube.com/@VibecodingUniversity"
  - name: "Deep Learning Bro (YouTube)"
    url: "https://www.youtube.com/@deeplearningbro"
  - name: "OpenAI Academy"
    url: "https://academy.openai.com"
  - name: "DeepLearning.AI - AI Python for Beginners"
    url: "https://www.deeplearning.ai/short-courses/ai-python-for-beginners/"
tags: ["Free AI Courses", "Learning Roadmap", "Study Order", "Prompt Engineering", "Kaggle", "Hugging Face", "CS229", "Karpathy", "MLCC", "Study Guide"]
featured: true
keyFacts:
  - label: "Courses curated"
    value: "20"
    detail: "The full set of free courses collected on this site. All are free on their official pages, and they run from 90 minutes to a full university semester"
  - label: "Shortest primer track"
    value: "About 8 hours"
    detail: "Anthropic prompt engineering, 3-4 hours, plus DeepLearning.AI's ChatGPT prompt course, 1.5 hours, plus Kaggle Intro to ML, 3 hours"
    basis: estimate
  - label: "Three-week foundation"
    value: "13-15 hours a week"
    detail: "Google's Introduction to Generative AI path, 8-10 hours, plus Microsoft's 21 lessons, 15-20 hours, plus Google MLCC, 15 hours, spread over three weeks"
    basis: estimate
  - label: "Longest track"
    value: "8 weeks or more"
    detail: "Karpathy's Zero to Hero, about 20 hours, then Hugging Face NLP, about 20 hours, then Stanford CS229, a full-semester course"
    basis: estimate
---

## Why the order matters

Free AI courses are no longer scarce. Even the list we track here is more than enough. The shortest is a 90-minute prompt course; the longest is Stanford's CS229, a full-semester commitment. Both are called "learning AI," and one takes more than twenty times as long as the other.

Pick the wrong order and two things break. Start with a course that assumes you can code, and you stall in week one on installation rather than on the material. Repeat concepts you already know three times, and interest runs out before difficulty does. So this roadmap was built on three questions: does the course put your hands on something you can see working right away; does it supply the minimum background the next course assumes; and is there somewhere to step down to when you get stuck.

The order and the hours below come from comparing each course's published curriculum, length, and stated audience with the course data on this site. The hour totals are sums of published durations, so treat them as estimates.

## Track A — get the feel of it over one weekend

| Order | Course | Length | Level | What it is |
|---|---|---|---|---|
| 1 | Anthropic Prompt Engineering Tutorial | 9 modules, 3-4 hours | Beginner | You edit sentences, nothing else |
| 2 | DeepLearning.AI ChatGPT Prompt Engineering | 1.5 hours | Beginner | The same ideas, in code |
| 3 | Kaggle Intro to Machine Learning | 3 hours | Beginner | Train and submit a model |

The first course needs essentially no coding. You rewrite instructions and XML tags in a notebook and watch the model's answers change, which builds the one intuition that matters on day one: the sentence you write decides the result. The second compresses the same principles into 90 minutes of Python. You can follow it by reading rather than writing code, and its four patterns — summarizing, inferring, transforming, expanding — map directly onto everyday automation work. The third is where data first meets a model: a few lines of pandas and scikit-learn to run a decision tree and a random forest, then a submission to a Kaggle leaderboard. Finish the chapters and Kaggle issues a certificate.

A comfortable split is course 1 on Saturday morning, course 2 that afternoon, and course 3 on Sunday. You come out able to cut repetitive work with prompts and to have trained a model in a notebook. You still will not be able to explain why the model said what it said, and that is fine at this stage.

## Track B — three weeks to a real foundation

| Order | Course | Length | Level |
|---|---|---|---|
| 1 | Google Introduction to Generative AI Learning Path | 8-10 hours | Beginner |
| 2 | Microsoft Generative AI for Beginners | 21 lessons, 15-20 hours | Beginner |
| 3 | Google Machine Learning Crash Course (MLCC) | 15 hours | Beginner to intermediate |

The first is where vocabulary gets fixed: how generative AI differs from classical machine learning, how a language model picks the next token, what responsible AI means in practice. Pass the quizzes and Google issues a skill badge. The second turns concepts into applications. Its 21 lessons run from LLM basics through prompting, chat apps, vector databases, retrieval-augmented generation, fine-tuning, agents, and deployment, each with code samples and a quiz. The third goes underneath all of it — loss functions and gradient descent, overfitting, precision and recall, embeddings — through sliders and browser exercises that leave something behind even if you never write a formula.

Taken in this order, the courses overlap usefully. The concepts from course 1 reappear in lessons 1-3 of course 2, and the embeddings and retrieval app in lesson 8 of course 2 is the same story as the embeddings section of course 3, while the RAG lesson (15) builds a vector database on top of those embeddings. Meeting an idea a second time through a different medium is what makes it stick; a single pass through each course does not.

Spread across three weeks, that is 13-15 hours a week. Week one finishes course 1 and starts course 2; week two finishes course 2; week three is MLCC. One warning: lesson 15 on RAG and lesson 18 on fine-tuning are the densest code in the set. If you fall behind there, stretch the plan to four weeks rather than skipping.

## Track C — the developer path, eight weeks and up

| Order | Course | Length | Level |
|---|---|---|---|
| 1 | Andrej Karpathy - Zero to Hero | 8 videos, about 20 hours plus your own practice | Advanced |
| 2 | Hugging Face NLP Course | About 20 hours | Intermediate |
| 3 | Stanford CS229 | 20 lectures, a full semester | Advanced |

The first builds neural networks bare-handed, without a framework. Video one writes a scalar autograd engine, micrograd, in plain Python; from there you build a character-level language model, a multilayer perceptron, then assemble GPT yourself, train it on Shakespeare, and finally reproduce GPT-2. The second works from the opposite direction, on top of finished tools: load models and tokenizers from the Transformers library, fine-tune a document classifier, attach named-entity recognition, translation, question answering and summarization, push the weights to the Hub, and put up a demo. In sequence, the two courses pair the inside with the outside — after Karpathy you know what the library is doing for you.

CS229 goes last for one reason. It covers the normal equation for linear regression, Lagrange multipliers and the kernel trick for SVMs, VC dimension, PCA, and the Bellman equations of reinforcement learning at the level of proof. Take it first and you copy Karpathy's code without knowing why it is shaped that way. Take it after you have handled the code yourself, and every formula reads as an explanation of a scene you have already seen. Two 20-hour courses plus a semester is why this track starts at eight weeks.

## Picking by prerequisite

| Where you are | Minimum background | Start with | You end up able to |
|---|---|---|---|
| Prompts and practical use | None | Anthropic 3-4 hours, JoCoding about 3 hours, Vibecoding University 15-30 min per video | Automate work, ship a small AI web service |
| Data and model practice | Basic Python | Kaggle 3 hours, MLCC 15 hours, Hugging Face NLP 20 hours | Train, validate, and fine-tune models |
| Theory and implementation | Python plus linear algebra | CS229, Karpathy 20 hours, Harvard CS50 AI 7 weeks | Read papers, build from scratch |

The first row needs no syntax at all. JoCoding walks through combining HTML, CSS, JavaScript and the ChatGPT API into a deployed web service in a day, and Vibecoding University splits a non-developer's full-stack roadmap — planning, database, deployment, monetization — into short videos. Both are in Korean, and both aim at something visible on screen, which is why beginners tend to stay.

The second row assumes basic Python. Hugging Face NLP is labeled intermediate, but chapters 1-2 start from a single pipeline() call, so anyone comfortable with syntax can join right after Kaggle. If syntax is still shaky, put DeepLearning.AI's AI Python for Beginners (about 4 hours) in front of it.

The third row is where commitment is required. CS50 AI implements search algorithms through neural networks as Python projects and asks for 10-15 hours a week across seven weeks. If you have arrived here, coding is already enjoyable, and any order among the three will work.

## Where to step down when you get stuck

A roadmap proves itself at the first wall. The "who this is for" note on each course page assumes you are already ready for it. What actually helps is knowing where to go when you are not. This is the one thing a curation site can do that a course page cannot.

**When the XML-tag section of Anthropic's tutorial leaves you staring at a blank prompt.** Drop to DeepLearning.AI's ChatGPT prompt course. Ninety minutes of video and short code meets the same idea a second time; if that still does not land, take a single 15-40 minute module from OpenAI Academy and isolate one concept.

**When the RAG lesson (15) in Microsoft's course outruns your code.** Jump to chapters 1-2 of Hugging Face NLP. Get question answering and document classification working with a single pipeline() call first, so "retrieve, then attach" becomes something you have done by hand. The vector database setup looks far less intimidating on the way back.

**When micrograd, video one of Karpathy, defeats you.** Step down to Kaggle Intro to ML and rebuild the feel of getting a model out of data with pandas and scikit-learn, then pass through the neural network and backpropagation sections of MLCC before returning. Differentiating backpropagation by hand only means something after you have run a model once.

**When the probability and linear algebra in CS229 defeat you.** Go to MLCC. It explains the same material with sliders and exercises instead of proofs. If that is still not enough, CS50 AI's uncertainty and learning weeks pick it up again in Python.

**When the Trainer fine-tuning in Hugging Face chapter 3 defeats you.** Fill the Python gap with DeepLearning.AI's AI Python for Beginners, about four hours, then come back. Fast.ai is a legitimate alternative entrance that works top-down, but eight sessions at 5-10 hours a week is a hard sell for anyone short on time.

**When attention refuses to form a picture in your head.** Watch a 10-25 minute video from Deep Learning Bro, a Korean channel that animates self-attention, multi-head attention, and the denoising steps of diffusion models. You go back to the code carrying an image.

## Closing

Which track to take is decided by the hours you can actually give this week. Eight hours over a weekend is Track A; 13 hours a week for three weeks is Track B; evenings and weekends for the foreseeable future is Track C. Finishing one and moving on beats opening three at once, every time. The four courses left out of the tracks — AWS Generative AI Learning Plan at about 11 hours, Google Cloud's generative AI fundamentals at about a day, the Vertex AI engineering path at about 12 hours, and Hugging Face's deep reinforcement learning course at 3-4 weeks — fit best after a track is done, when you turn toward cloud work or reinforcement learning.

This article is not a review from someone who took these courses. It was written by comparing each course's public information with its official pages, and the hours are sums of published durations. When a course changes, its length tends to move before its order does, so check the official page for the current syllabus before you start.
