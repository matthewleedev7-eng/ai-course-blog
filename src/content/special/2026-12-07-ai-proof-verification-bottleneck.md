---
title: "'증명은 기계가, 이해는 사람이' — AI가 뒤집은 4차원 푸앵카레 추측과 상금의 조건"
date: "2026-12-07"
author: "AI Learning Log 편집팀"
category: "Matt's Find"
edition: "Matt's Find #08"
summary: "12월 4일 OpenAI는 자사 AI 모델이 4차원 푸앵카레 추측을 반증했다고 발표했고, 같은 날 클레이 수학연구소는 형식 검증만으로는 리만 가설의 100만 달러 상금을 줄 수 없다고 밝혔다. 생성이 싸질수록 검증이 병목이 되는 시대에 '검증됨'이라는 말의 네 단계를 분석한다."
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
  - label: "4차원 푸앵카레 추측"
    value: "반증 주장 · 원고 6편"
    detail: "12월 4일 발표, 대표 논문은 12월 5일 alphaXiv 게재. 호바노프 호몰로지 경로와 비가환 자기홀극 경로의 두 가지 구성. 독립 검증은 아직"
  - label: "Lean 형식화의 범위"
    value: "한 명제 · 논문과 다른 논증"
    detail: "형식화 대상은 '4차원 매끄러운 푸앵카레 추측의 부정' 하나. 병합 요청 본문은 Lean과 Comparator를 실행하지 않았다고 명시"
  - label: "저장소 규모"
    value: "736편 · 376계열 · 형식화 42%"
    detail: "결과당 평균 3시간의 추론 컴퓨트, 약 4,000개 문제 투입. 회사는 '정제된 논문이 아닌 원시 연구 데이터'로 규정"
  - label: "리만 가설"
    value: "Lean 1,700만 줄 · 이틀 만의 커뮤니티 확인"
    detail: "11월 20일 공개, 11월 22일 Lean·Mathlib 성명. 그러나 클레이 수학연구소는 인간의 이해와 폭넓은 수용 전에는 상금을 주지 않는다고 밝힘"
---

## 배경: 같은 날 올라온 두 개의 문서

2026년 12월 4일, OpenAI는 자사 AI 모델이 '매끄러운 4차원 푸앵카레 추측'을 반증했다고 발표했다. 1904년 앙리 푸앵카레가 던진 질문의 마지막 남은 변형이다. 원래의 3차원 명제는 2002~2003년 그리고리 페렐만이 풀었고, 4차원의 위상수학적 버전은 1982년 마이클 프리드먼이, 5차원 이상은 1961년 스티븐 스마일이 정리했다. 남은 것은 '매끄러운' 버전이었다. 표준 4차원 구와 위상적으로는 같지만, 어느 방향으로도 매끄럽게 대응시킬 수 없는 공간이 존재하는가. OpenAI는 그런 공간을 무한히 많이 만들었다고 주장한다([Nature, 12월 5일](https://www.nature.com/articles/d41586-026-03994-0)).

근거는 여섯 편의 원고로 나뉘어 공개됐고, 대표 논문은 12월 5일 alphaXiv에 올라갔다. 한 경로는 1990년대 미하일 호바노프가 만든 매듭 불변량을 확장한 '스킨 라자냐' 모듈로 표준 구와 구별되는 무한족을 세운다. 다른 경로는 비가환 자기홀극의 개수로 같은 결론에 이른다. 두 경로가 모두 맞다면 서로 독립인 증명이 된다. 다만 아직 독립 검증은 없다. 함부르크대의 파울 베드리히는 "세부를 보기 시작했다"며 "두 가지 증명 제안이 있는 것으로 안다"고 Nature에 말했고, 그중 하나는 Lean으로 옮겨 검증된 것으로 보인다고 덧붙였다. 스탠퍼드대의 치프리안 마놀레스쿠는 "새로운 아이디어가 있다"며 낙관했다([The Decoder, 12월 6일](https://the-decoder.com/an-openai-model-could-close-a-chapter-in-mathematics-spanning-more-than-a-century-if-its-claimed-proof-holds-up/)). Nature는 경쟁사인 Anthropic의 르벤트 알포게도 비슷한 결과를 얻었지만 공개하지 않았다고 전했다.

그런데 같은 날 클레이 수학연구소는 다른 문서를 올렸다. 11월 20일 알포게가 공개한 리만 가설 증명에 대한 입장이었다. 연구소는 그 증명을 "엄청난 역사적 의미를 지닌 순간"이라고 불렀다. 그러나 상금 100만 달러는 아직 없다. 형식 검증만으로는 부족하고, 수학자들이 증명을 이해하고 폭넓게 수용해야 한다는 것이다([Clay Mathematics Institute, 12월 4일](https://www.claymath.org/news/millennium-prize-problems-update/), [The Decoder, 12월 6일](https://the-decoder.com/clay-mathematics-institute-calls-the-riemann-proof-a-moment-of-enormous-historic-significance-but-wont-pay-until-humans-understand-it/)).

## 분석: '검증됨'은 한 칸이 아니라 네 칸이다

### 1. 미검토 → 기계 검사 → 독립 재현 → 이해와 수용

푸앵카레 사례에서 형식화는 존재하지만 범위가 좁다. 원고를 추가한 병합 요청 본문에는 "Lean과 Comparator를 실행하지 않았다"고 적혀 있다. 형식화 대상도 '4차원 매끄러운 푸앵카레 추측의 부정'이라는 명제 하나이고, 그것도 논문과 다른 논증을 쓴다. 야마베 불변량 계산, 무한히 많은 예시 구, 매끄럽게 매듭지은 2구, 연결합 결과는 형식화 범위 밖이다([PR #7](https://github.com/openai/math/pull/7)). 통과한 기계 검사가 있다는 사실과, 논문의 주장이 검증됐다는 사실은 서로 다른 이야기다.

반면 알포게의 리만 가설 증명은 다른 길을 걸었다. 1,700만 줄의 Lean 코드로 공개됐고, 수십 명이 독립적으로 실행해 같은 결과를 얻었으며, 이틀 뒤 Lean·Mathlib 커뮤니티가 "증명이 옳다고 충분히 확신한다"는 성명을 냈다([The Decoder, 11월 22일](https://the-decoder.com/lean-and-mathlib-community-officially-confirms-levent-alpoges-proof-of-the-riemann-hypothesis-is-correct/)). 기계 검사와 독립 재현이 붙은 경우 커뮤니티는 놀랄 만큼 빨리 움직였다. 그런데도 클레이는 한 칸을 더 요구한다. 이해다.

### 2. 형식 검증은 '정의'의 문제를 남긴다

Lean이 통과해도 그 정리가 수학자가 말하는 대상과 같아야 한다. 매끄러운 구조, 위상동형, 미분동형의 정의가 어긋나면 검증은 다른 명제를 검증한 것이 된다. 클레이가 "정확성과, 이해에서 흐르는 폭넓은 수용"을 함께 요구하는 이유도 여기 있다. 연구소는 상금 규칙이 컴퓨터가 약하고 형식 검증이 덜 발달하던 시절에 만들어졌다고 인정하면서도, 그 원칙은 여전히 유효하다고 밝혔다. 서두르지 않는 평가도 여전히 가치 있다고 덧붙였다.

이 지점은 냉소와 구분해야 한다. 클레이는 AI의 성과를 부정하지 않았다. 오히려 "역사적"이라고 불렀다. 다만 지식으로 인정하는 기준을 낮추지 않겠다고 말한 것이다.

### 3. 생산이 검토를 앞지른다

OpenAI의 수학 저장소에는 736편의 원고가 376개 계열로 묶여 있다. 대표 결과 가운데 형식화된 것은 약 42%다. 결과 하나에 평균 3시간의 추론 컴퓨트를 넣고, 약 4,000개의 문제를 던져 얻은 산출물이다. 회사는 이 원고들을 "정제된 논문이 아니라 원시 연구 데이터"로 봐 달라고 하고, 공로와 우선권은 수학계에 전적으로 맡긴다고 밝힌다([저장소 README](https://github.com/openai/math)). 이 태도는 정직하지만, 동시에 검토 부담을 고스란히 넘기는 일이기도 하다.

규모의 문제는 이미 한 번 드러났다. 10월 6일 722편을 공개한 다음 날, 한 논문의 부호 오류가 다른 두 편의 구성을 무너뜨려 세 편이 철회되고 14편이 수정됐다([Retraction Watch, 10월 8일](https://retractionwatch.com/2026/10/08/openai-withdraws-preprints-722-manuscripts-unsolved-math-problems/)). 중요한 것은 AI가 틀릴 수 있다는 사실이 아니라, 틀렸을 때 그것을 찾아내는 비용이 여전히 사람의 시간이라는 점이다.

## 대응/전략: 검증 등급을 붙여 일한다

**산출물마다 등급을 적는다.** 미검토, 기계 검사, 독립 재현, 이해·수용의 네 단계를 조직의 문서와 코드, 보고서에 표기한다. "AI가 확인했다"는 말은 등급이 아니라 출처다.

**자동 검사에는 범위를 함께 남긴다.** 테스트가 통과해도 정의가 틀리면 다른 것을 검사한 셈이다. 무엇을 검사했고 무엇은 검사하지 않았는지 로그에 남긴다. Lean, 속성 기반 테스트, 컴패레이터 같은 도구는 이제 실무 도구다. 다만 정의를 먼저 고정해야 한다.

**검토 용량을 예산으로 잡는다.** 생산량이 세 배가 되면 검토도 세 배가 필요하다. 동시 진행 작업 수를 제한하고, 리뷰 시간을 일정에 명시적으로 넣는다. 검토되지 않은 산출물은 원시 데이터로 취급하고 의사결정 근거로 쓰지 않는다.

**외부 주장에는 범위를 묻는다.** 벤더가 "검증됐다"고 할 때 무엇을, 어떤 방법으로, 누가 재현했는지 확인한다. OpenAI 스스로 원시 연구 데이터라고 부른 자료를 완성된 논문처럼 인용하지 않는 태도가 기준이 된다.

## 인사이트: 생성이 싸질수록 검증이 비싸진다

첫째, 지식의 화폐가 옮겨가고 있다. 2026년의 병목은 답을 만드는 일이 아니라 그 답이 맞는지 확인하는 일이다. 모델이 몇 시간에 논문 여섯 편을 만들 때, 사람의 하루는 상대적으로 더 비싸진다.

둘째, 기관의 느림은 신뢰의 장치다. 클레이가 상금을 서두르지 않는 것은 시대에 뒤처진 태도가 아니라, 이해를 상금의 조건으로 남겨둔 설계다. 반대로 알포게의 증명이 이틀 만에 커뮤니티 확인을 받은 것은, 기계 검사와 독립 재현이 갖춰졌을 때 제도가 빨라질 수 있다는 증거다.

셋째, 이 차이는 수학에만 머물지 않는다. 우리가 AI에게 맡기는 보고서와 코드, 분석도 같은 네 단계를 지난다. 지금 대부분의 산출물은 1단계와 2단계 사이에 있다. 그 사실을 아는 팀과 모르는 팀의 차이가 내년의 실수와 신뢰를 가른다.

넷째, 배우는 사람에게 남는 숙제는 읽는 능력이다. 증명을 직접 쓰지 않아도, 무엇이 검증되었고 무엇이 아직 아닌지 구분하는 눈은 여전히 사람 몫이다. 100년 난제를 뒤집었다는 발표 앞에서 우리가 먼저 할 일은 박수가 아니라 범위를 묻는 질문이다.
