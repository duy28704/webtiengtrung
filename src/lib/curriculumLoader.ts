import type { HSKLevel, Lesson } from '../types';

const OFFLINE_CACHE_NAME = 'hanngu-studio-v2';
const levelCache = new Map<HSKLevel, Lesson[]>();

export async function loadLevelCurriculum(level: HSKLevel): Promise<Lesson[]> {
  const cached = levelCache.get(level);
  if (cached) return cached;

  const res = await fetch(`/data/curriculum-hsk-${level}.json`);
  if (!res.ok) {
    throw new Error(`Không thể tải giáo trình HSK ${level} (${res.status}).`);
  }
  const lessons = (await res.json()) as Lesson[];
  levelCache.set(level, lessons);
  return lessons;
}

export async function loadLessonById(level: HSKLevel, lessonId: string): Promise<Lesson | undefined> {
  const list = await loadLevelCurriculum(level);
  return list.find((l) => l.id === lessonId);
}

export async function prefetchAllCurriculumOffline(
  onProgress?: (done: number, total: number) => void
): Promise<{ ok: boolean; cachedCount: number; total: number }> {
  const urls = [
    '/data/index.json',
    '/data/hanzi-structure.json',
    ...([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => `/data/hsk-${lv}.json`),
    ...([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => `/data/curriculum-hsk-${lv}.json`),
  ];

  const total = urls.length;
  let done = 0;
  let cache: Cache | null = null;

  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      cache = await window.caches.open(OFFLINE_CACHE_NAME);
    } catch {
      cache = null;
    }
  }

  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        if (cache) {
          await cache.put(url, res.clone());
        }
        // Also warm in-memory curriculum cache
        const m = url.match(/curriculum-hsk-([1-6])\.json$/);
        if (m) {
          const lv = Number(m[1]) as HSKLevel;
          if (!levelCache.has(lv)) {
            const data = (await res.json()) as Lesson[];
            levelCache.set(lv, data);
          }
        }
      }
    } catch {
      // continue caching remaining files
    } finally {
      done += 1;
      onProgress?.(done, total);
    }
  }

  return { ok: done === total, cachedCount: done, total };
}

export function clearCurriculumMemoryCache() {
  levelCache.clear();
}
