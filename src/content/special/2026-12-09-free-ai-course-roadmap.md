---
title: "무료 AI 강의 20개, 어떤 순서로 들어야 할까 — 주말 8시간 입문부터 8주 개발자 트랙까지"
date: "2026-12-09"
author: "AI Learning Log 편집팀"
category: "학습 가이드"
edition: "학습 가이드 #01"
summary: "무료 AI 강의는 넘치지만 순서를 잘못 잡으면 첫 주에 멈춘다. 이 사이트가 정리한 20개 코스의 커리큘럼과 분량을 대조해 주말 8시간 입문 트랙(A), 3주 기본기 트랙(B), 8주 개발자 트랙(C)과, 강의마다 막혔을 때 내려갈 대체 경로를 정리했다."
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
  - name: "조코딩 - ChatGPT API로 수익형 AI 웹서비스 만들기 (YouTube 재생목록)"
    url: "https://www.youtube.com/playlist?list=PLU9-uwewPMe0okyXGe7rvEY77Akbg8WEV"
  - name: "양실장의 바이브코딩대학 (YouTube)"
    url: "https://www.youtube.com/@VibecodingUniversity"
  - name: "딥러닝호형 (YouTube)"
    url: "https://www.youtube.com/@deeplearningbro"
  - name: "OpenAI Academy"
    url: "https://academy.openai.com"
  - name: "DeepLearning.AI - AI Python for Beginners"
    url: "https://www.deeplearning.ai/short-courses/ai-python-for-beginners/"
tags: ["무료 AI 강의", "학습 로드맵", "입문 순서", "프롬프트 엔지니어링", "Kaggle", "Hugging Face", "CS229", "Karpathy", "MLCC", "학습 가이드"]
featured: true
keyFacts:
  - label: "큐레이션된 무료 강의"
    value: "20개"
    detail: "이 사이트가 정리한 전체 코스 수. 모두 공식 페이지에서 무료로 볼 수 있고, 분량은 1시간 30분부터 학기 단위까지 걸쳐 있다"
  - label: "최단 입문 코스"
    value: "약 8시간"
    detail: "Anthropic 프롬프트 튜토리얼 3~4시간 + DeepLearning.AI ChatGPT 프롬프트 1.5시간 + Kaggle Intro to ML 3시간을 더한 값"
    basis: estimate
  - label: "3주 기본기 트랙"
    value: "주 13~15시간"
    detail: "Google 생성형 AI 입문 8~10시간 + Microsoft 21레슨 15~20시간 + Google MLCC 15시간을 3주로 나눈 값"
    basis: estimate
  - label: "최장 트랙"
    value: "8주 이상"
    detail: "Karpathy Zero to Hero 약 20시간 + Hugging Face NLP 약 20시간 + Stanford CS229(학기 정규)를 순서대로 들을 때"
    basis: estimate
---

## 왜 순서가 중요한가

무료 AI 강의는 이제 모자라지 않는다. 이 사이트가 정리한 코스만 20개다. 가장 짧은 것은 1시간 30분짜리 프롬프트 강의, 가장 긴 것은 학기 단위인 스탠퍼드 CS229다. 같은 "AI 배우기"라도 걸리는 시간이 스무 배 넘게 차이 난다.

순서를 잘못 잡으면 두 가지가 무너진다. 코딩이 필요한 강의를 첫 주에 붙잡으면 진도가 아니라 환경 설정에서 멈추고, 이미 아는 개념을 세 번 반복하면 흥미가 먼저 떨어진다. 그래서 로드맵을 짤 때 세 가지만 기준으로 삼았다. 첫째, 손을 먼저 움직여 결과물이 바로 보이는가. 둘째, 다음 강의가 요구하는 최소 선수지식을 이 강의가 채워 주는가. 셋째, 막혔을 때 내려갈 곳이 있는가.

아래 순서와 분량은 각 강의의 공식 페이지에 적힌 커리큘럼·분량·대상과 이 사이트의 코스 정보를 대조해 정리했다. 시간은 추정치다.

## 코스 A — 주말 8시간에 감 잡기

| 순서 | 강의 | 분량 | 레벨 | 성격 |
|---|---|---|---|---|
| 1 | Anthropic 대화형 프롬프트 엔지니어링 | 9모듈, 약 3~4시간 | 입문 | 문장만 고치는 실습 |
| 2 | DeepLearning.AI ChatGPT Prompt Engineering | 약 1.5시간 | 입문 | 같은 원리를 코드로 |
| 3 | Kaggle Intro to Machine Learning | 약 3시간 | 입문 | 코드로 모델 학습·제출 |

1번은 코딩이 사실상 필요 없다. 노트북에서 지시문과 XML 태그를 바꿔 가며 모델의 답이 어떻게 달라지는지 확인하는 구성이라, 첫날 "내가 쓴 문장이 결과를 바꾼다"는 감각을 먼저 얻는다. 2번은 같은 원리를 파이썬 코드로 옮긴 1시간 30분짜리 강의다. 코드를 짜지 않아도 읽으며 따라갈 수 있고, 요약·추론·변환·확장 네 패턴이 업무 자동화로 이어진다. 3번에서 처음으로 데이터에 모델을 붙인다. 판다스와 사이킷런으로 의사결정나무와 랜덤 포레스트를 몇 줄 만에 돌려 보고, 캐글 리더보드에 결과를 제출한다. 챕터를 다 마치면 수료증이 발급된다.

주말 배분은 토요일 오전에 1번, 오후에 2번, 일요일에 3번이 무리 없다. 끝나면 프롬프트로 반복 업무를 줄이고, 노트북에서 예측 모델을 돌려 본 상태가 된다. 모델이 왜 그런 답을 내는지는 아직 설명하지 못해도 된다.

## 코스 B — 3주에 기본기 다지기

| 순서 | 강의 | 분량 | 레벨 |
|---|---|---|---|
| 1 | Google 생성형 AI 입문 러닝 패스 | 약 8~10시간 | 입문 |
| 2 | Microsoft Generative AI for Beginners | 21레슨, 약 15~20시간 | 입문 |
| 3 | Google MLCC (머신러닝 집중과정) | 약 15시간 | 초중급 |

1번은 용어를 정리하는 구간이다. 생성형 AI와 기존 머신러닝의 차이, LLM이 다음 단어를 고르는 방식, 책임 있는 AI 원칙까지 개념 위주로 훑고, 모듈마다 퀴즈를 통과하면 구글 스킬 뱃지가 나온다. 2번은 개념을 앱으로 옮기는 구간이다. 21개 레슨이 개론에서 시작해 프롬프트, 채팅 앱, 벡터 데이터베이스 연동, RAG 아키텍처, 파인튜닝, 에이전트, 배포 순으로 이어지고 레슨마다 코드 예제와 퀴즈가 붙는다. 3번은 그 아래 깔린 원리로 내려간다. 손실 함수와 경사하강법, 과적합, 정밀도와 재현율, 임베딩을 슬라이더와 브라우저 실습으로 익히는 과정이라 수식 없이도 남는다.

이 셋을 순서대로 들으면 복습이 겹친다. 1번의 개념은 2번 1~3레슨에서 다시 나오고, 2번 8레슨의 검색 앱(임베딩)은 3번의 임베딩 파트와 겹치고, 15레슨의 RAG는 그 임베딩 위에 벡터 데이터베이스를 얹는 내용이다. 한 번 들은 개념을 다른 매체로 두 번째 만나는 셈이라, 처음부터 끝까지 한 번씩만 훑는 것보다 기억에 남는 시간이 길다.

3주로 나누면 주당 13~15시간이다. 첫 주에 1번을 끝내고 2번 앞부분까지, 둘째 주에 2번 나머지, 셋째 주에 3번을 배정한다. 다만 2번의 15레슨 RAG와 18레슨 파인튜닝은 코드가 가장 빽빽한 구간이라, 여기서 밀리면 3주를 4주로 늘리는 편이 낫다.

## 코스 C — 개발자 트랙, 8주 이상

| 순서 | 강의 | 분량 | 레벨 |
|---|---|---|---|
| 1 | Andrej Karpathy - Zero to Hero | 8개 영상, 약 20시간 + 자율 실습 | 중고급 |
| 2 | Hugging Face NLP 코스 | 약 20시간 | 중급 |
| 3 | Stanford CS229 | 20개 강의, 학기 정규 | 중고급 |

1번은 프레임워크 없이 맨손으로 신경망을 짓는다. 첫 영상에서 스칼라 역전파 엔진 micrograd를 순수 파이썬으로 만들고, 문자 단위 언어 모델과 다층 퍼셉트론을 거쳐 GPT를 직접 조립해 셰익스피어 데이터로 학습하고, 마지막에는 GPT-2를 재현한다. 2번은 반대로 이미 만들어진 도구 위에서 일한다. 트랜스포머 라이브러리의 모델과 토크나이저를 불러 문서 분류기를 파인튜닝하고, 개체명 인식·번역·질의응답·요약을 붙인 뒤 허깅페이스 허브에 올리고 데모까지 띄운다. 두 강의를 이어 들으면 안쪽과 바깥쪽이 짝을 이뤄, 라이브러리가 대신해 주는 일이 무엇인지 알게 된다.

CS229를 마지막에 두는 이유는 하나다. 선형 회귀의 정규 방정식, SVM의 라그랑주 승수와 커널 트릭, VC 차원, PCA, 강화학습의 벨만 방정식까지 증명 수준으로 다루는 학기 정규 과정이다. 이걸 먼저 들으면 Karpathy의 코드가 왜 그렇게 생겼는지 모른 채 베끼게 되고, 반대로 코드를 먼저 만져 본 뒤에 들으면 모든 수식이 이미 본 장면의 설명으로 읽힌다. 20시간짜리 두 강의에 학기 하나를 더한 셈이니, 이 트랙은 8주를 최소선으로 잡아야 한다.

## 선수지식으로 고르는 표

| 지금 상태 | 최소 선수지식 | 먼저 들을 강의 | 끝나면 |
|---|---|---|---|
| 프롬프트·활용부터 | 없음 | Anthropic 3~4시간, 조코딩 약 3시간, 양실장 영상별 15~30분 | 업무 자동화, AI 웹서비스 제작 |
| 데이터·모델 실습 | 파이썬 기초 | Kaggle 3시간, MLCC 15시간, Hugging Face NLP 20시간 | 모델 학습·검증·파인튜닝 |
| 이론·구현 | 파이썬 + 선형대수 | CS229, Karpathy 20시간, Harvard CS50 AI 7주 | 논문 읽기, 직접 구현 |

첫 줄은 문법 없이 시작할 수 있다. 조코딩은 HTML·CSS·자바스크립트와 챗GPT API를 조합해 하루 만에 웹서비스를 배포하는 과정을 보여 주고, 양실장의 바이브코딩대학은 기획부터 데이터베이스, 배포, 수익화까지 비전공자용 풀스택 로드맵을 영상으로 나눠 올린다. 둘 다 한국어이고 결과물이 화면에 뜨는 것이 목표라 초반 이탈이 적다.

둘째 줄은 파이썬 기초가 전제다. Hugging Face NLP는 중급으로 분류되지만 1~2장은 pipeline() 한 줄로 시작하므로, 파이썬 문법을 조금 아는 사람이라면 Kaggle 다음에 바로 붙어도 된다. 반대로 문법이 흔들리면 DeepLearning.AI의 AI Python for Beginners(약 4시간)를 먼저 두는 편이 빠르다.

셋째 줄은 각오가 필요한 구간이다. CS50 AI는 탐색 알고리즘부터 신경망까지 파이썬 과제로 직접 구현하고 7주 동안 주당 10~15시간을 요구한다. 이미 코딩이 즐거운 단계라면 셋 중 무엇을 먼저 들어도 크게 어긋나지 않는다.

## 막혔을 때 빠지는 길

로드맵이 쓸모 있는지는 첫 번째 벽에서 드러난다. 각 강의 페이지에 적힌 "추천 대상"은 이미 그 강의를 들을 준비가 된 사람을 전제한다. 정작 필요한 정보는 그 준비가 안 됐을 때 어디로 내려가느냐다. 큐레이션 사이트만 할 수 있는 일이 여기 있다.

**Anthropic 강의에서 지시문과 데이터를 XML 태그로 나누는 대목에서 문장이 안 써질 때.** DeepLearning.AI의 ChatGPT 프롬프트 강의로 내려간다. 1시간 30분 안에 같은 개념을 영상과 짧은 코드로 다시 만나고, 그래도 감이 안 오면 OpenAI Academy의 15~40분짜리 주제별 모듈로 개념 하나만 떼어 본다.

**Microsoft 15레슨 RAG에서 코드가 안 따라올 때.** Hugging Face NLP 1~2장으로 건너뛴다. pipeline() 한 줄로 질의응답과 문서 분류를 먼저 성공시켜 "검색해서 붙인다"는 구조를 손으로 확인한 뒤 돌아오면, 벡터 데이터베이스 설정이 훨씬 덜 무섭다.

**Karpathy 1강 micrograd에서 막힐 때.** Kaggle Intro to ML로 내려가 판다스·사이킷런으로 데이터에서 모델을 뽑는 감각부터 다시 잡고, MLCC의 신경망·역전파 파트를 거쳐 복귀한다. 역전파를 손으로 미분하는 일은 모델을 한 번 돌려 본 뒤에야 의미가 붙는다.

**CS229 확률·선형대수에서 막힐 때.** MLCC로 내려간다. 같은 개념을 증명 대신 슬라이더와 실습으로 다시 짚어 준다. 그래도 부족하면 CS50 AI의 불확실성·학습 파트에서 파이썬 코드로 한 번 더 붙잡는다.

**Hugging Face 3장 파인튜닝(Trainer)에서 막힐 때.** DeepLearning.AI의 AI Python for Beginners(약 4시간)로 파이썬 기본기를 채우고 돌아온다. Fast.ai를 대안 입구로 삼아도 되지만 8회차에 주 5~10시간이 드는 구성이라, 시간이 없는 사람에게는 권하지 않는다.

**어텐션이 머릿속에 안 그려질 때.** 딥러닝호형의 10~25분짜리 영상을 본다. 셀프 어텐션과 멀티헤드 어텐션, 디퓨전의 노이즈 제거 과정을 애니메이션으로 보여 주는 한국어 채널이라, 코드로 돌아가기 전에 그림을 하나 갖게 된다.

## 마무리

세 트랙 중 무엇을 고를지는 이번 주에 낼 수 있는 시간이 정한다. 주말에 8시간이면 코스 A, 매주 13시간을 3주 동안 낼 수 있으면 코스 B, 당분간 저녁과 주말을 AI에 쓰겠다면 코스 C다. 하나를 끝내고 다음으로 넘어가는 편이 세 개를 동시에 여는 것보다 항상 빠르다. 남은 네 개(AWS 러닝 플랜 약 11시간, Google Cloud 생성형 AI 기본 약 1일, Vertex AI 엔지니어링 패스 약 12시간, Hugging Face 심층 강화학습 3~4주)는 트랙을 하나 끝낸 뒤 클라우드나 강화학습으로 방향을 틀 때 쓰면 된다.

이 글은 필자가 이 강의들을 수강한 후기가 아니다. 각 강의의 공개 정보와 공식 페이지를 대조해 순서와 분기점을 정리했고, 시간은 공개된 분량을 더한 추정치다. 강의 내용이 바뀌면 순서보다 분량이 먼저 달라지므로, 시작 전에 각 공식 페이지에서 최신 구성을 확인하는 편이 좋다.
