import type { HSKLevel, SRSCardState, SRSRating } from '../types';

const DAY_MS = 24 * 60 * 60 * 1000;
const TEN_MIN_MS = 10 * 60 * 1000;

export function createSRSCard(input: {
  hanzi: string;
  pinyin: string;
  meaning: string;
  level: HSKLevel;
  radical?: string;
  pos?: string;
  id?: string;
}): SRSCardState {
  const cardId = input.id ?? `hsk${input.level}:${input.hanzi}`;
  return {
    id: cardId,
    hanzi: input.hanzi,
    pinyin: input.pinyin,
    meaning: input.meaning,
    level: input.level,
    radical: input.radical,
    pos: input.pos,
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5,
    nextReview: Date.now(),
  };
}

export function calculateNextReview(card: SRSCardState, rating: SRSRating): SRSCardState {
  const now = Date.now();
  let { repetitions, interval, easeFactor } = card;

  if (rating === 1) {
    // Again: reset streak, review in 10 minutes
    repetitions = 0;
    interval = 0;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    return {
      ...card,
      repetitions,
      interval,
      easeFactor: Number(easeFactor.toFixed(2)),
      nextReview: now + TEN_MIN_MS,
      lastReview: now,
    };
  }

  if (rating === 2) {
    // Hard
    if (repetitions === 0) {
      interval = 1;
      repetitions = 1;
    } else {
      interval = Math.max(1, Math.round(interval * 1.2));
      repetitions += 1;
    }
    easeFactor = Math.max(1.3, easeFactor - 0.15);
  } else if (rating === 3) {
    // Good
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.max(1, Math.round(interval * easeFactor));
    }
    repetitions += 1;
  } else {
    // Easy
    if (repetitions === 0) {
      interval = 4;
    } else if (repetitions === 1) {
      interval = 10;
    } else {
      interval = Math.max(2, Math.round(interval * easeFactor * 1.3));
    }
    repetitions += 1;
    easeFactor = Math.min(3.2, easeFactor + 0.15);
  }

  return {
    ...card,
    repetitions,
    interval,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReview: now + interval * DAY_MS,
    lastReview: now,
  };
}

export function previewIntervalLabel(card: SRSCardState, rating: SRSRating): string {
  if (rating === 1) return '10 phút';
  const next = calculateNextReview(card, rating);
  if (next.interval < 1) return '10 phút';
  if (next.interval === 1) return '1 ngày';
  if (next.interval < 30) return `${next.interval} ngày`;
  const months = Math.round((next.interval / 30) * 10) / 10;
  return `${months} tháng`;
}

export function isDueToday(card: SRSCardState): boolean {
  return card.nextReview <= Date.now();
}

export type CardMasteryStatus = 'new' | 'learning' | 'mastered';

export function getCardStatus(card?: SRSCardState): CardMasteryStatus {
  if (!card) return 'new';
  if (card.repetitions >= 2 && card.interval >= 6) return 'mastered';
  return 'learning';
}

export function makeCardKey(level: HSKLevel, hanzi: string): string {
  return `hsk${level}:${hanzi}`;
}
