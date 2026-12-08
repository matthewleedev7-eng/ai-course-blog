import { getCollection } from 'astro:content';

// AI 에이전트·생성형 검색용 사이트 안내 파일 (https://llmstxt.org 형식)
// 빌드할 때 콘텐츠 컬렉션에서 목록을 만들므로, 새 강의나 Matt's Find가 추가되면 자동으로 반영된다.
const SITE = 'https://matthewlee-ailog.com';

const byDateDesc = (a: { data: { date: string } }, b: { data: { date: string } }) =>
  b.data.date.localeCompare(a.data.date);

export async function GET() {
  const courses = await getCollection('courses');
  const specials = (await getCollection('special')).sort(byDateDesc);
  const news = (await getCollection('news')).sort(byDateDesc);
  const latestNews = news[0];

  const lines: string[] = [
    '# AI 러닝로그 (AI Learning Log)',
    '',
    '> 글로벌 AI 기업과 대학이 공개한 무료 AI 강의를 직접 공부하고 엄선해 정리하는 큐레이션 블로그입니다. 매일 정오 AI 뉴스 브리핑과 심층 분석 칼럼 "Matt\'s Find"를 함께 발행합니다. 한국어가 기본이며 영어·스페인어·포르투갈어판을 제공합니다.',
    '',
    '- 뉴스 브리핑과 Matt\'s Find는 AI 도구를 활용해 작성하며, 게시 전 검수를 거칩니다.',
    '- 모든 뉴스 항목에는 원문 기사 직접 링크가 포함됩니다.',
    '- 문의: matthew.lee.dev7@gmail.com',
    '',
    '## 주요 페이지',
    '',
    `- [무료 AI 강의 목록](${SITE}/): 엄선한 무료 AI 강의 전체`,
    `- [정오의 AI 뉴스](${SITE}/news/): 매일 12시(KST) 발행하는 글로벌 AI 뉴스 브리핑${latestNews ? ` (최신: ${latestNews.data.date}, ${latestNews.data.edition})` : ''}`,
    `- [Matt's Find](${SITE}/special/): AI 이슈 심층 분석 칼럼`,
    `- [블로그 소개](${SITE}/about/): 운영 취지와 강의 선별 원칙`,
    '',
    '## 무료 AI 강의',
    '',
    ...courses.map(
      (c) => `- [${c.data.title}](${SITE}/courses/${c.id}/): ${c.data.provider} · ${c.data.level} · ${c.data.duration}`,
    ),
    '',
    "## Matt's Find",
    '',
    ...specials.map((s) => `- [${s.data.title}](${SITE}/special/${s.id}/): ${s.data.date}${s.data.edition ? ` · ${s.data.edition}` : ''}`),
    '',
    '## 언어별 입구',
    '',
    `- [한국어](${SITE}/)`,
    `- [English](${SITE}/en/)`,
    `- [Español](${SITE}/es/)`,
    `- [Português](${SITE}/pt/)`,
    '',
    '## Optional',
    '',
    `- [사이트맵](${SITE}/sitemap-index.xml)`,
    `- [RSS](${SITE}/rss.xml)`,
    `- [개인정보처리방침](${SITE}/privacy/)`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
