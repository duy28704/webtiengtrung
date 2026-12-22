import type { HSKLevel, VocabIndex, VocabWord } from '../types';

const levelCache = new Map<HSKLevel, VocabWord[]>();
let indexCache: VocabIndex | null = null;
let allLoadingPromise: Promise<VocabWord[]> | null = null;

export async function loadVocabIndex(): Promise<VocabIndex> {
  if (indexCache) return indexCache;
  const res = await fetch('/data/index.json');
  if (!res.ok) throw new Error('Không thể tải mục lục từ vựng HSK 3.0.');
  const data = (await res.json()) as VocabIndex;
  indexCache = data;
  return data;
}

export async function loadLevelVocab(level: HSKLevel): Promise<VocabWord[]> {
  const cached = levelCache.get(level);
  if (cached) return cached;
  const res = await fetch(`/data/hsk-${level}.json`);
  if (!res.ok) throw new Error(`Không thể tải dữ liệu từ vựng HSK ${level}.`);
  const data = (await res.json()) as VocabWord[];
  levelCache.set(level, data);
  return data;
}

export async function loadAllVocab(): Promise<VocabWord[]> {
  if (allLoadingPromise) return allLoadingPromise;
  const levels: HSKLevel[] = [1, 2, 3, 4, 5, 6];
  allLoadingPromise = Promise.all(levels.map((lv) => loadLevelVocab(lv)))
    .then((lists) => lists.flat())
    .catch((err) => {
      allLoadingPromise = null;
      throw err;
    });
  return allLoadingPromise;
}

export function getCachedLevelCount(level: HSKLevel): number | undefined {
  return levelCache.get(level)?.length;
}
