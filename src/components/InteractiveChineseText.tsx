import { useMemo, useState } from 'react';
import { CheckCircle2, PenTool, Plus, Sparkles, X } from 'lucide-react';
import type { HSKLevel, LessonVocabItem } from '../types';
import { useAppStore } from '../store/useAppStore';
import { getCardStatus, makeCardKey } from '../lib/srs';
import { AudioButton } from './AudioButton';

interface InteractiveChineseTextProps {
  text: string;
  vocabMap: Map<string, LessonVocabItem>;
  level: HSKLevel;
  lessonId?: string;
  totalLessonWords?: number;
  showPinyin?: boolean;
  className?: string;
}

interface TextSegment {
  text: string;
  word?: LessonVocabItem;
}

function segmentTextWithVocab(text: string, vocabMap: Map<string, LessonVocabItem>): TextSegment[] {
  if (!text || vocabMap.size === 0) return [{ text }];

  let maxLen = 1;
  for (const key of vocabMap.keys()) {
    if (key.length > maxLen) maxLen = key.length;
  }
  maxLen = Math.min(maxLen, 6);

  const segments: TextSegment[] = [];
  let plainBuffer = '';
  let i = 0;

  while (i < text.length) {
    let matched: LessonVocabItem | undefined;
    let matchLen = 0;

    for (let len = Math.min(maxLen, text.length - i); len >= 1; len -= 1) {
      const slice = text.slice(i, i + len);
      const found = vocabMap.get(slice);
      if (found) {
        matched = found;
        matchLen = len;
        break;
      }
    }

    if (matched) {
      if (plainBuffer) {
        segments.push({ text: plainBuffer });
        plainBuffer = '';
      }
      segments.push({ text: text.slice(i, i + matchLen), word: matched });
      i += matchLen;
    } else {
      plainBuffer += text[i];
      i += 1;
    }
  }

  if (plainBuffer) {
    segments.push({ text: plainBuffer });
  }
  return segments;
}

export function InteractiveChineseText({
  text,
  vocabMap,
  level,
  lessonId,
  totalLessonWords,
  className = '',
}: InteractiveChineseTextProps) {
  const { progress, addOrGetCard, toggleMasteredWord, openWriterFor, markLessonWordsApplied } =
    useAppStore();
  const [selectedWord, setSelectedWord] = useState<LessonVocabItem | null>(null);

  const segments = useMemo(() => segmentTextWithVocab(text, vocabMap), [text, vocabMap]);

  const handleOpenWord = (w: LessonVocabItem) => {
    setSelectedWord(w);
    if (lessonId) {
      markLessonWordsApplied(lessonId, [w.hanzi], totalLessonWords);
    }
  };

  const savedCard = selectedWord
    ? progress.srsCards[makeCardKey(level, selectedWord.hanzi)]
    : undefined;
  const cardStatus = getCardStatus(savedCard);

  return (
    <>
      <span className={className}>
        {segments.map((seg, idx) =>
          seg.word ? (
            <button
              key={`${idx}-${seg.text}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenWord(seg.word!);
              }}
              className={`inline font-inherit underline decoration-dotted underline-offset-4 rounded px-0.5 transition-colors cursor-pointer ${
                seg.word.isCore !== false
                  ? 'decoration-cinnabar/60 hover:bg-cinnabar-soft/70 hover:text-cinnabar'
                  : 'decoration-indigo/55 hover:bg-indigo-soft/70 hover:text-indigo'
              }`}
              title={`${seg.word.pinyin} · ${seg.word.meaning}`}
            >
              {seg.text}
            </button>
          ) : (
            <span key={idx}>{seg.text}</span>
          )
        )}
      </span>

      {/* Quick Word Card Popup / Bottom Sheet */}
      {selectedWord && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-0 sm:p-4 backdrop-blur-xs"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedWord(null);
          }}
        >
          <div
            className="w-full max-w-md rounded-t-3xl sm:rounded-3xl border border-line bg-surface p-5 pb-safe sm:pb-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto h-1.5 w-10 rounded-full bg-line sm:hidden -mt-1 mb-1" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    selectedWord.isCore !== false
                      ? 'bg-cinnabar-soft text-cinnabar'
                      : 'bg-indigo-soft text-indigo'
                  }`}
                >
                  {selectedWord.isCore !== false ? 'Từ cốt lõi' : 'Từ mở rộng'}
                </span>
                {selectedWord.pos && (
                  <span className="rounded-full bg-subtle px-2 py-0.5 text-[10px] font-medium text-ink-secondary">
                    {selectedWord.pos}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedWord(null)}
                className="rounded-lg p-1 text-ink-muted hover:text-ink hover:bg-subtle cursor-pointer"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="font-hanzi text-3xl font-bold text-ink">{selectedWord.hanzi}</div>
                <div className="text-base font-semibold text-cinnabar mt-0.5">
                  {selectedWord.pinyin}
                </div>
                <div className="text-sm text-ink-secondary mt-1 leading-relaxed">
                  {selectedWord.meaning}
                </div>
              </div>
              <AudioButton text={selectedWord.hanzi} />
            </div>

            {selectedWord.collocations && selectedWord.collocations.length > 0 && (
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  <Sparkles className="h-3 w-3 text-amber" /> Cụm từ thường gặp
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedWord.collocations.slice(0, 3).map((col, i) => (
                    <div
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-2.5 py-1.5 text-xs"
                    >
                      <span className="font-hanzi font-bold text-ink">{col.zh}</span>
                      <span className="text-cinnabar font-medium">{col.pinyin}</span>
                      <span className="text-ink-muted">· {col.vi}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedWord.exampleZh && (
              <div className="rounded-xl bg-paper border border-line px-3.5 py-2.5 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-hanzi text-sm font-medium text-ink">
                    {selectedWord.exampleZh}
                  </div>
                  {selectedWord.examplePinyin && (
                    <div className="text-[11px] text-cinnabar mt-0.5">
                      {selectedWord.examplePinyin}
                    </div>
                  )}
                  {selectedWord.exampleVi && (
                    <div className="text-xs text-ink-secondary mt-0.5">
                      {selectedWord.exampleVi}
                    </div>
                  )}
                </div>
                <AudioButton text={selectedWord.exampleZh} size="sm" variant="ghost" />
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (savedCard) {
                    toggleMasteredWord({
                      hanzi: selectedWord.hanzi,
                      pinyin: selectedWord.pinyin,
                      meaning: selectedWord.meaning,
                      level,
                      pos: selectedWord.pos,
                      radical: selectedWord.radical,
                    });
                  } else {
                    addOrGetCard({
                      hanzi: selectedWord.hanzi,
                      pinyin: selectedWord.pinyin,
                      meaning: selectedWord.meaning,
                      level,
                      pos: selectedWord.pos,
                      radical: selectedWord.radical,
                    });
                  }
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  cardStatus === 'mastered'
                    ? 'bg-jade-soft text-jade'
                    : savedCard
                      ? 'bg-amber-soft text-amber'
                      : 'bg-cinnabar-soft text-cinnabar hover:bg-cinnabar hover:text-white'
                }`}
              >
                {cardStatus === 'mastered' ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" /> Đã thuộc
                  </>
                ) : savedCard ? (
                  'Đánh dấu thuộc'
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" /> Thêm SRS
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = selectedWord.hanzi;
                  setSelectedWord(null);
                  openWriterFor(target);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-subtle py-2.5 text-xs font-semibold text-ink hover:border-indigo hover:text-indigo cursor-pointer"
              >
                <PenTool className="h-3.5 w-3.5" /> Tập viết chữ
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
