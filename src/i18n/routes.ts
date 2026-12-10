import { getCollection } from 'astro:content';

/**
 * 사이트의 실제 번역 경로를 판단하는 헬퍼.
 *
 * 레이아웃의 언어 스위처/내비게이션은 경로 앞에 언어 접두사만 붙이면
 * 번역본이 없는 페이지(/en/browsers/, /es/calculator/ 등)에서 404를 만들었다.
 * 여기서 언어별로 "실제로 빌드되는 경로 집합"을 만들어, 존재하는 번역만
 * 링크하고 없으면 해당 언어의 유효한 상위 페이지로 폴백한다.
 */

export type Lang = 'ko' | 'en' | 'es' | 'pt';

/** 모든 언어에 번역본이 있는 정적 페이지 (언어 접두사를 뺀 경로) */
const SHARED_PAGES = ['/', '/about', '/news', '/privacy', '/special'];

/** 한국어로만 제공되는 도구 페이지 (번역본 없음) */
const KO_ONLY_PAGES = ['/browsers', '/calculator', '/gov', '/guides', '/models', '/pricing'];

/** 현재 URL에서 언어 접두사와 나머지 경로를 분리한다. */
export function splitLangPath(pathname: string): { lang: Lang; path: string } {
  const match = pathname.match(/^\/(en|es|pt)(?=\/|$)/);
  if (!match) return { lang: 'ko', path: normalizePath(pathname) };
  const lang = match[1] as Lang;
  return { lang, path: normalizePath(pathname.slice(match[0].length) || '/') };
}

/** 끝 슬래시/중복 슬래시를 정리한 경로 (루트는 '/') */
export function normalizePath(pathname: string): string {
  const p = pathname.replace(/\/{2,}/g, '/');
  if (p === '' || p === '/') return '/';
  return ('/' + p.replace(/^\/+|\/+$/g, ''));
}

/** 언어 접두사가 붙은 실제 링크 (끝 슬래시 유지) */
export function localizedHref(lang: Lang, path: string): string {
  const prefix = lang === 'ko' ? '' : `/${lang}`;
  if (path === '/') return prefix === '' ? '/' : prefix;
  return `${prefix}${path}/`;
}

/** 번역이 없는 페이지에서 같은 언어의 유효한 상위 페이지로 내려간다. */
function fallbackPath(path: string): string {
  if (path.startsWith('/special/')) return '/special';
  if (path.startsWith('/news/')) return '/news';
  // 강의 목록은 각 언어의 홈(/)이 목록 역할을 한다. (별도 /courses 목록 페이지 없음)
  return '/';
}

export interface LangTarget {
  /** 이동할 실제 URL */
  href: string;
  /** 요청한 페이지의 번역본이 그대로 존재하는지 (false면 상위 페이지로 폴백) */
  exact: boolean;
}

type AvailablePaths = Record<Lang, Set<string>>;

let cache: Promise<AvailablePaths> | null = null;

async function buildAvailablePaths(): Promise<AvailablePaths> {
  const [coursesKo, coursesEn, coursesEs, coursesPt, specialKo, specialEn, specialEs, specialPt, newsKo, newsEn, newsEs, newsPt] =
    await Promise.all([
      getCollection('courses'),
      getCollection('courses_en'),
      getCollection('courses_es'),
      getCollection('courses_pt'),
      getCollection('special'),
      getCollection('special_en'),
      getCollection('special_es'),
      getCollection('special_pt'),
      getCollection('news'),
      getCollection('news_en'),
      getCollection('news_es'),
      getCollection('news_pt'),
    ]);

  const make = (
    courses: { id: string }[],
    specials: { id: string }[],
    news: { data: { date: string } }[],
    extra: string[] = [],
  ) => {
    const set = new Set<string>([...SHARED_PAGES, ...extra]);
    for (const c of courses) set.add(`/courses/${c.id}`);
    for (const s of specials) set.add(`/special/${s.id}`);
    for (const n of news) set.add(`/news/${n.data.date}`);
    return set;
  };

  return {
    ko: make(coursesKo, specialKo, newsKo, KO_ONLY_PAGES),
    en: make(coursesEn, specialEn, newsEn),
    es: make(coursesEs, specialEs, newsEs),
    pt: make(coursesPt, specialPt, newsPt),
  };
}

/** 빌드당 한 번만 컬렉션을 읽는다. */
export function getAvailablePaths(): Promise<AvailablePaths> {
  if (!cache) cache = buildAvailablePaths();
  return cache;
}

/** 특정 언어에서 그 경로의 실제 목적지 (없으면 상위 페이지로 폴백) */
export function resolveLangTarget(available: AvailablePaths, lang: Lang, path: string): LangTarget {
  if (available[lang].has(path)) return { href: localizedHref(lang, path), exact: true };
  return { href: localizedHref(lang, fallbackPath(path)), exact: false };
}
