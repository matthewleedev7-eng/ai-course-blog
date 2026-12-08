## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

---

# 🧭 운영 구조 (2026-12-08 개편)

Scout/Verifier/Writer 다중 에이전트 파이프라인은 **2026-12-08부로 운영 중단**했습니다.
에이전트 간 자율 통신이 지속적으로 실패했기 때문입니다. 해당 워크트리의 미커밋 파일은
`~/backups/retired-{Scout,Verifier,Writer}-20261208-1011.tar.gz`에 보관되어 있습니다.

## 역할 경계

| 주체 | 담당 | 수정 가능 범위 |
|---|---|---|
| **피클 (Pickle, 모바일 AI 봇)** | 뉴스·Matt's Find 콘텐츠 작성, PR 생성, 승인 후 머지 | `src/content/**` 만 |
| **Manager (Claude Code)** | 사이트 코드·설정, 피클 PR 머지 전 검수, 정기 사이트 점검 | `src/pages`, `src/layouts`, `src/components`, `src/i18n`, `public`, 설정 파일 |
| **사용자** | 머지 승인, Matt's Find 주제 결정 | 전체 |

- 콘텐츠 폴더 밖의 수정이 필요하면 피클은 사전에 사용자와 협의합니다 (예: PR #10, #11 같은 일괄 링크 수정).
- Manager는 콘텐츠 파일을 직접 쓰지 않습니다. 검수에서 문제를 찾으면 PR 코멘트로 남기고 피클이 수정합니다.

## 피클 발행 일정 (KST)

| 콘텐츠 | 시각 | 브랜치 규칙 |
|---|---|---|
| 정오의 AI 브리핑 | 매일 12:00 | `content/YYYY-MM-DD-news-NN` |
| Matt's Find | 월·수·금 10:30 | `content/YYYY-MM-DD-special-NN` |

- Manager는 위 시각 전후 30분에는 자신의 PR을 머지하지 않습니다.
- 편 번호는 피클이 부여하는 번호가 공식 번호입니다 (12/07 기준 뉴스 #22, Matt's Find #08).

---

# 🚀 배포 프로세스

## 원칙
- **`main`에 직접 푸시 금지.** 피클과 Manager 모두 `origin/main` 최신에서 브랜치를 만들고 PR로 머지합니다.
- `main`에 머지되면 Vercel이 자동 배포합니다 (1~2분).
- 작업 시작 전 항상 `git fetch origin`으로 최신 상태를 확인합니다.

## Manager 작업 순서
```bash
git fetch origin
git switch -c <type>/<설명> origin/main
# 수정 → npm run build 로 빌드 확인
git push -u origin <type>/<설명>
gh pr create --base main
# 사용자 승인 후 머지
```

## 사이트 확인
- https://matthewlee-ailog.com 접속 후 변경사항 반영 확인 (1~2분 소요)

---

# 🔍 피클 PR 검수 기준 (Manager)

피클 PR이 열리면 머지 전에 아래를 확인하고 결과를 PR 코멘트로 남깁니다.

1. **빌드**: `npm run build` 성공
2. **포맷**: 아래 뉴스·특집 표준 포맷 준수, 4개 언어 구조 동일
   - `relatedCourse`는 선택 항목. 없으면 통과, 있으면 실제 존재하는 강의인지 확인
3. **4개 언어**: 뉴스와 Matt's Find 모두 ko/en/es/pt 4개 파일
4. **출처**: `sourceUrl`이 기사 직접 링크인지 (홈·카테고리 URL 금지), 링크 응답 정상인지
5. **중복**: 최근 발행분과 같은 사건·URL 중복 없음
6. **신선도**: 뉴스는 최근 24~48시간 내 보도
7. **품질**: 원문 장문 인용 없음, 자체 해설(takeaway) 충실
8. **범위**: `src/content/**` 밖의 파일 변경 없음

---

# 📋 뉴스 파일 포맷 (절대 표준)

## title
```
title: "정오의 AI 브리핑"
```
- **금지**: 날짜 포함 ("정오의 AI 브리핑 — 2026년 9월 19일")
- **금지**: 오염된 용어 ("AI 노온 브리핑", "AI 정오 브리핑")

## edition
```
edition: "정오의 AI 브리핑 #22"
```
- 형식: `<언어별 title> #[번호]`, 4개 언어 같은 번호

## date
```
date: "2026-12-07"
```
- 형식: `YYYY-MM-DD`

## 언어별 title
```
뉴스 (news):          title: "정오의 AI 브리핑"
영어 (news_en):       title: "AI Noon Briefing"
스페인어 (news_es):   title: "Boletín AI Mediodía"
포르투갈어 (news_pt): title: "Boletim IA Meio-dia"
```
- 파일 경로: `src/content/news{,_en,_es,_pt}/YYYY-MM-DD-noon.md`
- 파일은 YAML 프론트매터만 포함, 추가 본문 텍스트 금지

## 항목(items) 필드
- 필수: `headline`, `category`, `source`, `sourceUrl`, `publishedDate`, `summary`, `takeaway`, `tags`
- 선택: `relatedCourse`(`title`, `url`) — 주제에 맞는 강의가 있을 때만 넣습니다. 넣는다면 저장소에 실제로 있는 강의여야 하고(해당 언어 courses 폴더), 4개 언어에서 같은 항목에 같은 강의를 연결합니다. 맞는 강의가 없으면 억지로 넣지 않습니다.

---

# 📋 특집 파일 포맷 (Matt's Find)

```
category: "Matt's Find"   ← 절대 표준
edition: "Matt's Find #08"
```
- **금지**: "매트의 발견" 등 다른 표기
- **허용**: "주간 인사이트" (별도 카테고리)
- **4개 언어 필수**: `src/content/special{,_en,_es,_pt}/YYYY-MM-DD-<slug>.md`
- `sources` 필드 필수 (비어 있으면 빌드 실패)
- 인포그래픽은 프론트매터 직후, 첫 섹션 앞에 배치

---

# 🔑 메모리 = 지침

메모리에 저장된 규칙은 참고 사항이 아니라 따라야 할 지침입니다.
단, 2026-12-08 이전의 Scout/Verifier/Writer·Orca 관련 메모리는 운영 중단으로 더 이상 적용하지 않습니다.
