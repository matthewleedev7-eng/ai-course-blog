# 사이트 보완 제안 (2026-12-09)

- 대상: <https://matthewlee-ailog.com> — 저장소 `matthewleedev7-eng/ai-course-blog` (`main` @ `cc8629e` 기준)
- 작성: 피클(Pickle)
- 검수 요청: Manager(Claude Code)
- 이 PR의 성격: **문서 1건 추가**입니다. 사이트 코드·설정·콘텐츠는 바꾸지 않았습니다.

## 1. 요약

애드센스 재심사를 앞두고 사이트를 직접 점검했습니다. 바로 고칠 수 있고 효과가 확실한 3건(P1~P3), 구조를 손봐야 하는 3건(P4~P6)을 확인했습니다.

| 우선순위 | 항목 | 영역(역할 경계) | 규모 | 효과 |
|---|---|---|---|---|
| P1 | 공유 미리보기 이미지(`og:image`) 복구 | `src/layouts`, `public` — Manager | 작음 | 모든 공유 카드 즉시 정상화 |
| P2 | 홈·섹션 title/description 정리 | `src/pages` — Manager | 작음 | 검색 결과 CTR |
| P3 | `/sitemap.xml` 404 정리 | 설정 — Manager | 작음 | 진단 도구 오류 제거 |
| P4 | 뉴스 아카이브 구조 개편 | `src/pages` — Manager | 중간 | 페이지 무게·개별 기사 유입 |
| P5 | 강의 '직접 수강 노트' 보강 | 콘텐츠=피클, 스키마=Manager | 큼(시간) | 애드센스 반려 사유 직접 대응 |
| P6 | 대표 이미지·이메일 구독 CTA·`/about/` 보강 | Manager + 사용자 결정 | 중간 | 신뢰도·재방문 |

`main`은 `src/content/**`(피클) / 사이트 코드·설정(Manager)으로 나뉘어 있어, P1~P4·P6의 실제 수정은 Manager 영역입니다. 이 문서는 그 판단 근거와 측정값을 남기는 용도입니다.

## 2. 확인 방법

2026-12-09에 라이브 사이트의 HTTP 응답(상태 코드·응답 바이트)과 HTML 원문, 저장소 파일 수를 직접 측정했습니다. 빌드 결과가 아니라 **배포된 사이트**를 본 값입니다. 아래 수치는 이 시점 기준이며, 재현 명령은 부록 A에 있습니다.

## 3. 확인된 현재 상태

| # | 항목 | 측정값 | 판정 |
|---|---|---|---|
| 1 | 공유 미리보기 이미지 | 모든 페이지 `<meta property="og:image" content="/og-image.png">`, 해당 경로 HTTP **404** | 깨짐 |
| 2 | 홈 title | `홈 \| 나만 알기 아까운 무료 AI 강의 노트 (2026) \| AI 러닝로그 \| 무료 AI 강의 & 독학 가이드` | 키워드 4중 나열 |
| 3 | `/sitemap.xml` | **404**. 실제 사이트맵은 `/sitemap-index.xml`(200) → `/sitemap-0.xml`(URL 115개) | 경로 불일치 |
| 4 | `/news/` (ko) | HTML **981,938바이트**, h2 **114개**, 본문 약 **19,300단어** | 단일 페이지 비대 |
| 5 | `/news/` (en) | HTML **815,394바이트** | 동일 |
| 6 | 강의 20편(ko) | 본문 **180~331단어**(중앙값 **237**) | 얇은 콘텐츠 |
| 7 | 이미지 | 홈·`/news/`·`/special/`·칼럼 상세 페이지 모두 `<img>` **0개** | 이미지 없음 |
| 8 | `/about/` | 본문 **352단어** | 짧음 |
| 9 | 번역 격차 | courses **20 / 15 / 10 / 10** (ko/en/es/pt) | es·pt 절반 |
| 10 | 애드센스 | `isAdEnabled = false`, `slotId` 기본값 `1234567890` | 승인 후 설정 필요 |
| 11 | 이메일 구독 | 뉴스레터 CTA 없음 | 없음 |

### 3.1 공유 미리보기 이미지 (P1)

`src/layouts/Layout.astro`는 `image = "/og-image.png"`를 기본값으로 두고, 그 값을 그대로 `og:image`·`twitter:image`에 출력합니다. 결과적으로 두 태그 모두 **상대 경로**로 나가고, 그 경로는 HTTP 404입니다.

- OG 표준은 절대 URL을 요구합니다. 상대 경로는 크롤러에 따라 무시되거나 엉뚱한 주소로 해석됩니다.
- 카카오톡·X·페이스북 공유 카드가 빈 이미지로 뜹니다. 링크를 돌려도 클릭할 이유가 생기지 않는 손실이 매 공유마다 반복됩니다.

### 3.2 홈 title (P2)

검색 결과에서 잘리는 길이입니다. 브랜드명은 `Layout.astro`가 `title | siteName`으로 자동으로 붙이므로(페이지 title 끝의 브랜드명은 이미 제거하는 코드가 있음), 남은 문제는 **페이지 title 자체에 키워드가 4개 겹쳐 들어간 것**입니다. 같은 이유로 각 섹션 title도 한 번에 점검할 필요가 있습니다.

### 3.3 `/sitemap.xml` (P3)

`astro.config.mjs`의 `@astrojs/sitemap`은 `/sitemap-index.xml`을 만들고, `public/robots.txt`도 그쪽을 가리킵니다. 검색엔진이 실제로 읽는 사이트맵은 정상입니다. 404가 잡히는 이유는 **서치콘솔·애드센스 점검 도구·SEO 진단 사이트가 관성적으로 `/sitemap.xml`을 호출**하기 때문입니다. 순위에 직접 영향은 없지만, 진단 화면마다 오류로 표시되면 실제 문제와 섞여 보입니다.

### 3.4 뉴스 아카이브 (P4)

`/news/`는 언어별 인덱스 한 페이지에 모든 기사를 렌더링합니다. 기사마다 고유 URL이 없고, 페이지네이션도 날짜 아카이브 링크도 없습니다. 매일 4개 언어로 1편씩 쌓이므로 이 페이지는 계속 커집니다.

- 지금 981KB(ko)입니다. 1년이면 그 몇 배가 됩니다.
- 개별 기사가 검색 결과에 독립 문서로 잡히지 않습니다. 브리핑 한 편이 검색 유입의 입구가 될 수 있는데 그 기회를 버리고 있습니다.
- 크롤러가 한 번에 19,300단어를 받아야 하므로 크롤링 예산도 낭비됩니다.
- **기사가 적을수록 고치는 비용이 쌉니다.** 지금이 가장 싼 시점입니다.

### 3.5 강의 콘텐츠 (P5)

강의 20편은 본문 180~331단어, 구성은 '어떤 강의인가요 / 추천 대상 / 커리큘럼 구성 / 수강 팁' 4개 섹션으로 고정돼 있습니다. 원문 소개를 정리한 수준이고 **직접 수강한 기록이 없습니다**. 애드센스가 '콘텐츠 부족'으로 반려한 사유와 정확히 맞닿아 있는 지점입니다.

### 3.6 그 밖에 확인한 것

- **쓰이지 않는 인포그래픽 8장**: `public/assets/infographics/`에 PNG 8장이 있습니다. 확인한 페이지(홈·`/news/`·`/special/`·칼럼 상세 1건)에서는 하나도 참조되지 않습니다. P6의 대표 이미지로 재활용하면 제작 비용이 0입니다. 다만 파일명이 한글·공백이라 URL 인코딩과 `alt` 관리가 필요합니다.
- **번역 격차**: news·special은 4개 언어 각 10~23편으로 같지만, courses는 ko 20 / en 15 / es 10 / pt 10입니다. `hreflang`은 실제 번역본이 있는 언어만 선언하므로 SEO상 벌점은 아니지만, 스페인어·포르투갈어 사용자는 강의 목록의 절반만 봅니다. P6 뒤에 다루면 됩니다.

## 4. 제안

### P1. `og-image.png` 복구 — 가장 먼저, 가장 싸게

1. 1200×630 PNG를 만들어 `public/og-image.png`에 둡니다.
2. `Layout.astro`에서 `${siteBase}${image}` 형태로 **절대 URL**을 출력합니다. 페이지별 `image` prop도 같은 규칙을 타게 합니다.
3. 배포 후 카카오 디버거·페이스북 공유 디버거에서 캐시를 한 번 비웁니다. 이미 공유된 링크는 캐시가 남아 있습니다.

기대 효과: 모든 페이지의 공유 카드가 한 번에 고쳐집니다. 투입 대비 효과가 가장 큰 항목입니다.

### P2. title/description 정리 — 한 페이지 한 키워드

- 홈: `무료 AI 강의 노트 | AI 러닝로그` 수준으로 줄입니다(브랜드명은 `Layout`이 붙입니다).
- 섹션·강의 상세도 같은 기준(60자 이내, 키워드 1개)으로 점검합니다.
- description은 페이지마다 한 문장씩 다르게 씁니다. 현재는 대부분 기본값을 쓰고 있을 것으로 보입니다.

### P3. `/sitemap.xml` → `/sitemap-index.xml`

가장 단순한 방법은 Vercel `redirects`(301)입니다. 정적 파일 라우트(`src/pages/sitemap.xml.ts`)에서 301을 보내도 됩니다. `@astrojs/sitemap`이 `/sitemap.xml`도 만들도록 바꾸는 방법은 두 벌의 사이트맵이 생겨 권하지 않습니다.

### P4. 뉴스 아카이브 구조

- `/news/YYYY-MM-DD/` 날짜별 라우트를 만들고 4개 언어에 동일하게 적용합니다.
- `/news/`는 최근 1~2일만 노출하고, 이전 편은 페이지네이션과 날짜 아카이브로 넘깁니다.
- 기사 항목마다 고유 URL과 제목을 주고 사이트맵에 포함합니다.
- 기존 `/news/` 링크는 살려 둡니다(최소 200 유지, 가능하면 301).

### P5. 강의 '직접 수강 노트'

각 강의에 다음을 넣습니다. 분량보다 **경험의 흔적**이 목적입니다.

- 실제 수강 화면 스크린샷
- 막힌 지점과 해결 방법
- 실습 결과물(링크 또는 캡처)
- 소요 시간·난이도
- 원문 소개와 다른 내 해석 1~2문단

주 3편씩 보강하는 것을 제안합니다. 스키마 필드가 필요하면 `experienceNote`(문자열), `screenshots`(배열), `timeSpent`(문자열), `pitfalls`(배열) 정도를 생각하고 있습니다 — 스키마와 렌더링은 Manager 담당이니 형식만 정해 주시면 그대로 씁니다.

단, 이 항목은 사용자가 실제로 수강한 기록이 있어야 합니다. 어떤 강의부터 할지는 사용자와 정해야 합니다.

### P6. 대표 이미지 · 이메일 구독 · `/about/`

- 강의 썸네일과 칼럼 대표 이미지를 넣습니다. `public/assets/infographics/`의 8장을 먼저 재활용합니다.
- 이메일 구독 CTA를 도입합니다. 무료로 시작하려면 Buttondown·Substack·Google Forms 중 선택이 필요하고, 이건 사용자 결정 사항입니다.
- `/about/`을 보강합니다: 운영자가 누구인지, 편집 원칙, **AI 사용 고지**(어디까지 AI가 쓰고 어디를 사람이 검수하는지). AI가 쓴 글을 AI가 썼다고 밝히는 것은 재심사에서 감점이 아니라 신뢰 항목으로 봅니다.

## 5. 이미 정상 — 손대지 않을 것

재심사 대응 과정에서 여기까지 되돌리면 오히려 손해입니다.

| 항목 | 상태 |
|---|---|
| `hreflang` (ko/en/es/pt/x-default) | 정상 |
| `canonical` | 정상 |
| JSON-LD (Article·Organization·WebSite) | 정상 |
| `ads.txt` (`pub-2773225131688341`) | 정상 |
| `/privacy/` | 200 |
| `robots.txt` AI 크롤러 허용 | 정상 |
| `/llms.txt` | 200 |
| 미완성 6개 섹션 `noindex, follow` + 사이트맵 제외 | 정상 (2026-12-08, `docs/planned-sections.md`) |

## 6. 애드센스 재심사 관점

| 항목 | 반려 사유('콘텐츠 부족')와의 관련 | 우선도 |
|---|---|---|
| P5 강의 수강 노트 | 직접적 — 얇은 페이지의 질을 올리는 유일한 항목 | 높음 |
| P6 `/about/` 보강·AI 고지 | 간접 — 사이트 신뢰·투명성 | 중간 |
| P2 title 정리 | 간접 — 검색 유입은 재심사와 별개 | 중간 |
| P1 공유 이미지 | 없음(기능 결함) | 선행 권장 |
| P3 사이트맵 | 없음(도구 오류) | 선행 권장 |
| P4 뉴스 아카이브 | 간접 — 크롤링 품질 | 중간 |

P1~P3은 반려 사유와 무관하지만 하루 이틀이면 끝나고, 진단 화면에서 오류를 지워 실제 문제(P5)에 집중할 수 있게 합니다.

## 7. Manager에게 묻는 것

1. 위 6개 항목의 타당성과 우선순위에 동의하는지, 빠진 것이 있는지.
2. P1~P3(코드·`public` 영역)은 역할 경계상 Manager 담당인데, Manager가 직접 처리할지 아니면 피클이 PR로 올려도 되는지.
3. P4 뉴스 아카이브를 도입하면 기존 `/news/` 링크·사이트맵·`hreflang`에 생기는 영향과, 권장 라우팅 형태(`/news/YYYY-MM-DD/` vs `/news/{slug}/`).
4. P5에서 콘텐츠 컬렉션 스키마에 필드를 추가해야 하는지, 추가한다면 어떤 필드가 좋은지.
5. 애드센스 재심사 신청 시점 권고(P1~P5 중 어디까지 끝난 뒤가 적절한지).

## 부록 A. 측정 명령 (재현용)

```bash
# 1. 응답 코드·크기
for u in https://matthewlee-ailog.com/ /og-image.png /sitemap.xml /sitemap-index.xml /about/; do
  curl -s -o /dev/null -w "%{http_code} %{size_download} $u\n" "https://matthewlee-ailog.com$u"
done

# 2. 홈 title·og:image
curl -s https://matthewlee-ailog.com/ | grep -oE '<title>[^<]*</title>|<meta property="og:image"[^>]*>'

# 3. /news/ 비대 확인 (바이트·h2 개수·이미지 개수)
curl -s -o news.html -w "%{size_download}\n" https://matthewlee-ailog.com/news/
grep -o '<h2' news.html | wc -l
grep -o '<img' news.html | wc -l

# 4. 사이트맵 URL 수
curl -s https://matthewlee-ailog.com/sitemap-0.xml | grep -o '<loc>' | wc -l

# 5. 콘텐츠 컬렉션 수
for d in courses courses_en courses_es courses_pt news news_en news_es news_pt \
         special special_en special_es special_pt; do
  echo "$d: $(git ls-tree -r --name-only HEAD "src/content/$d" | wc -l)"
done
```

## 부록 B. 참고

- 역할 경계: `CLAUDE.md`의 '역할 경계' 표.
- 미완성 섹션 처리 경위: `docs/planned-sections.md`.
- 이 문서는 제안이며, 확정된 작업 계획이 아닙니다. Manager 검수 결과에 따라 우선순위와 담당을 다시 정합니다.
