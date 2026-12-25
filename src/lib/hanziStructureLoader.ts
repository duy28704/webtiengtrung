import type { HanziStructureDataset } from '../types';

let cachedDataset: HanziStructureDataset | null = null;
let inflightPromise: Promise<HanziStructureDataset> | null = null;

export async function loadHanziStructureData(): Promise<HanziStructureDataset> {
  if (cachedDataset) return cachedDataset;
  if (inflightPromise) return inflightPromise;

  inflightPromise = fetch('/data/hanzi-structure.json')
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Không thể tải dữ liệu cấu tạo chữ Hán (${res.status}).`);
      }
      const data = (await res.json()) as HanziStructureDataset;
      cachedDataset = data;
      return data;
    })
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

export function getCachedHanziStructureData(): HanziStructureDataset | null {
  return cachedDataset;
}
