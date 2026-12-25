import { useEffect, useMemo, useState } from 'react';
import {
  Bot,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PenTool,
  Plus,
  Search,
  X,
} from 'lucide-react';
import type { HSKLevel, HanziStructureDataset, VocabWord } from '../types';
import { loadAllVocab } from '../lib/vocabLoader';
import { loadHanziStructureData } from '../lib/hanziStructureLoader';
import { extractCJKChars, normalizePinyinSearch, removeVietnameseTones } from '../lib/vietnamese';
import { getCardStatus, makeCardKey } from '../lib/srs';
import { useAppStore } from '../store/useAppStore';
import { AudioButton } from '../components/AudioButton';
import { CharBreakdownCard } from '../components/CharBreakdownCard';

type StatusFilter = 'all' | 'mastered' | 'learning' | 'new';
const PAGE_SIZE = 40;

export function DictionaryPage() {
  const { progress, addOrGetCard, toggleMasteredWord, openWriterFor, openAIWithPrompt } =
    useAppStore();

  const [allWords, setAllWords] = useState<VocabWord[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<HSKLevel | 0>(0);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<VocabWord | null>(null);
  const [structureData, setStructureData] = useState<HanziStructureDataset | null>(null);

  useEffect(() => {
    if (selected && !structureData) {
      loadHanziStructureData()
        .then((d) => setStructureData(d))
        .catch(() => setStructureData(null));
    }
  }, [selected, structureData]);

  useEffect(() => {
    setLoading(true);
    loadAllVocab()
      .then((words) => {
        setAllWords(words);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const qRaw = query.trim();
    const qLower = qRaw.toLowerCase();
    const qNoToneVi = removeVietnameseTones(qRaw);
    const qPinyin = normalizePinyinSearch(qRaw);

    return allWords.filter((w) => {
      if (levelFilter !== 0 && w.level !== levelFilter) return false;
      if (statusFilter !== 'all') {
        const card = progress.srsCards[makeCardKey(w.level, w.hanzi)];
        const st = getCardStatus(card);
        if (st !== statusFilter) return false;
      }
      if (!qRaw) return true;
      if (w.hanzi.includes(qRaw)) return true;
      if (w.pinyin.toLowerCase().includes(qLower)) return true;
      if (qPinyin && w.pinyinPlain.replace(/\s+/g, '').includes(qPinyin.replace(/\s+/g, ''))) {
        return true;
      }
      if (qNoToneVi && removeVietnameseTones(w.meaning).includes(qNoToneVi)) return true;
      return false;
    });
  }, [allWords, levelFilter, progress.srsCards, query, statusFilter]);

  useEffect(() => {
    setPage(1);
  }, [query, levelFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink">Từ điển nhanh HSK 3.0</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Tra cứu tức thì toàn bộ{' '}
          <strong>{allWords.length > 0 ? allWords.length.toLocaleString('vi-VN') : '5.363'}</strong>{' '}
          từ vựng chuẩn HSK 3.0 (Cấp 1–6) theo chữ Giản thể, Pinyin (có hoặc không dấu) và nghĩa tiếng Việt.
        </p>
      </div>

      {/* Search + Filters */}
      <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nhập chữ Hán (学习), Pinyin (xuexi), hoặc tiếng Việt (hoc tap)..."
            className="w-full rounded-xl border border-line bg-paper pl-10 pr-10 py-3 text-sm text-ink focus:outline-none focus:border-cinnabar"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:text-ink cursor-pointer"
              aria-label="Xóa tìm kiếm"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
          <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => setLevelFilter(0)}
              className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                levelFilter === 0 ? 'bg-ink text-paper' : 'bg-subtle text-ink-secondary hover:text-ink'
              }`}
            >
              Tất cả
            </button>
            {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevelFilter(lv)}
                className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  levelFilter === lv ? 'bg-cinnabar text-white' : 'bg-subtle text-ink-secondary hover:text-ink'
                }`}
              >
                HSK {lv}
              </button>
            ))}
          </div>

          <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {(
              [
                { id: 'all', label: 'Mọi trạng thái' },
                { id: 'mastered', label: 'Đã thuộc' },
                { id: 'learning', label: 'Đang ôn' },
                { id: 'new', label: 'Chưa học' },
              ] as { id: StatusFilter; label: string }[]
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium border cursor-pointer ${
                  statusFilter === s.id
                    ? 'border-jade bg-jade-soft text-jade font-semibold'
                    : 'border-line bg-paper text-ink-secondary'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-xs text-ink-muted px-1">
        <span>
          Tìm thấy <strong className="text-ink">{filtered.length.toLocaleString('vi-VN')}</strong> từ
        </span>
        <span>
          Trang {page} / {totalPages}
        </span>
      </div>

      {/* Table / Grid */}
      {loading ? (
        <div className="rounded-2xl border border-line bg-surface p-16 text-center text-sm text-ink-muted">
          Đang tải toàn bộ từ điển HSK 3.0…
        </div>
      ) : paged.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface p-14 text-center space-y-2">
          <Search className="mx-auto h-8 w-8 text-ink-muted opacity-40" />
          <p className="text-sm font-semibold text-ink">Không tìm thấy từ phù hợp</p>
          <p className="text-xs text-ink-muted">Hãy thử từ khóa khác hoặc bỏ bớt bộ lọc cấp độ.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {paged.map((w) => {
            const card = progress.srsCards[makeCardKey(w.level, w.hanzi)];
            const status = getCardStatus(card);
            return (
              <div
                key={w.id}
                onClick={() => setSelected(w)}
                className="rounded-2xl border border-line bg-surface p-4 hover:border-cinnabar/45 transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-hanzi text-2xl font-bold text-ink">{w.hanzi}</span>
                    <span className="text-sm font-semibold text-cinnabar">{w.pinyin}</span>
                    <span className="rounded bg-subtle px-1.5 py-0.5 text-[10px] font-bold text-ink-secondary">
                      HSK {w.level}
                    </span>
                    {status === 'mastered' && (
                      <span className="rounded bg-jade-soft px-1.5 py-0.5 text-[10px] font-semibold text-jade">
                        Đã thuộc
                      </span>
                    )}
                    {status === 'learning' && (
                      <span className="rounded bg-amber-soft px-1.5 py-0.5 text-[10px] font-semibold text-amber">
                        Đang ôn
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-ink-secondary truncate">{w.meaning}</div>
                </div>
                <AudioButton text={w.hanzi} size="sm" />
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" /> Trước
          </button>
          <span className="text-xs font-semibold text-ink-secondary">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink disabled:opacity-40 cursor-pointer"
          >
            Sau <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Detail Modal / Mobile Bottom Sheet */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl sm:rounded-3xl border border-line bg-surface p-5 sm:p-6 pb-safe sm:pb-6 max-h-[88dvh] overflow-y-auto shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto h-1.5 w-10 rounded-full bg-line sm:hidden -mt-1 mb-1" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-cinnabar-soft px-3 py-1 text-xs font-bold text-cinnabar">
                  HSK {selected.level}
                </span>
                {selected.pos && (
                  <span className="rounded-full bg-subtle px-2.5 py-1 text-[11px] font-medium text-ink-secondary">
                    {selected.pos}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1 text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer"
                aria-label="Đóng"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="text-center space-y-2 py-2">
              <div className="font-hanzi text-5xl font-bold text-ink">{selected.hanzi}</div>
              <div className="text-xl font-semibold text-cinnabar">{selected.pinyin}</div>
              <div className="text-base text-ink-secondary leading-relaxed">{selected.meaning}</div>
              <div className="flex items-center justify-center gap-4 pt-2 text-xs text-ink-muted">
                <span>
                  Bộ thủ: <strong className="font-hanzi text-sm text-ink">{selected.radical || '—'}</strong>
                </span>
                <span>Tần suất: #{selected.freq}</span>
              </div>
            </div>

            {/* Compact Radical & Character Structure Breakdown */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wide text-ink-muted">
                Bộ thủ & Cấu tạo từng chữ
              </div>
              <div className="space-y-2">
                {Array.from(new Set(extractCJKChars(selected.hanzi))).map((ch) => (
                  <CharBreakdownCard
                    key={ch}
                    char={ch}
                    structureData={structureData}
                    compact
                    onPracticeChar={(target) => {
                      setSelected(null);
                      openWriterFor(target);
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <AudioButton text={selected.hanzi} label="Nghe phát âm" className="w-full !rounded-xl py-2.5" />
              <button
                type="button"
                onClick={() => {
                  const target = selected.hanzi;
                  setSelected(null);
                  openWriterFor(target);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-subtle py-2.5 text-xs font-semibold text-ink hover:border-indigo hover:text-indigo cursor-pointer"
              >
                <PenTool className="h-4 w-4" /> Tập viết & Chiết tự
              </button>
              <button
                type="button"
                onClick={() => {
                  const key = makeCardKey(selected.level, selected.hanzi);
                  if (progress.srsCards[key]) toggleMasteredWord(selected);
                  else addOrGetCard(selected);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-jade-soft py-2.5 text-xs font-semibold text-jade hover:bg-jade hover:text-white transition-colors cursor-pointer"
              >
                {getCardStatus(progress.srsCards[makeCardKey(selected.level, selected.hanzi)]) === 'mastered' ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Đã thuộc (bỏ)
                  </>
                ) : progress.srsCards[makeCardKey(selected.level, selected.hanzi)] ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Đánh dấu thuộc
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" /> Thêm Flashcard
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  const w = selected;
                  setSelected(null);
                  openAIWithPrompt({
                    mode: 'explain',
                    level: w.level,
                    prompt: `Hãy giải thích từ "${w.hanzi}" (${w.pinyin} - ${w.meaning}) kèm 3 ví dụ giao tiếp và lưu ý lỗi thường gặp.`,
                  });
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cinnabar-soft py-2.5 text-xs font-semibold text-cinnabar hover:bg-cinnabar hover:text-white transition-colors cursor-pointer"
              >
                <Bot className="h-4 w-4" /> Hỏi AI giải thích
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
