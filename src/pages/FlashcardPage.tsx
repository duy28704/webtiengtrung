import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Bot, CheckCircle2, Eye, EyeOff, Globe, ImagePlus, Layers, PenTool, RotateCcw, Sparkles, Trash2, Upload, X } from 'lucide-react';
import type { HSKLevel, SRSCardState, SRSRating } from '../types';
import { useAppStore } from '../store/useAppStore';
import { loadLevelVocab } from '../lib/vocabLoader';
import { createSRSCard, isDueToday, makeCardKey, previewIntervalLabel } from '../lib/srs';
import { speakChinese } from '../lib/speech';
import { compressImageFileToDataUrl } from '../lib/flashcardVisuals';
import { AudioButton } from '../components/AudioButton';
import { FlashcardVisual } from '../components/FlashcardVisual';

type StudyMode = 'due' | 'new' | 'all';

const RATING_CONFIG: { rating: SRSRating; label: string; key: string; cls: string }[] = [
  { rating: 1, label: 'Lại', key: '1', cls: 'bg-cinnabar-soft text-cinnabar border-cinnabar/35 hover:bg-cinnabar hover:text-white' },
  { rating: 2, label: 'Khó', key: '2', cls: 'bg-amber-soft text-amber border-amber/35 hover:bg-amber hover:text-white' },
  { rating: 3, label: 'Tốt', key: '3', cls: 'bg-jade-soft text-jade border-jade/35 hover:bg-jade hover:text-white' },
  { rating: 4, label: 'Dễ', key: '4', cls: 'bg-indigo-soft text-indigo border-indigo/35 hover:bg-indigo hover:text-white' },
];

export function FlashcardPage() {
  const {
    progress,
    selectedLevel,
    setSelectedLevel,
    reviewCard,
    setCustomCardImage,
    lessonScope,
    clearLessonScope,
    openWriterFor,
    openAIWithPrompt,
  } = useAppStore();

  const [mode, setMode] = useState<StudyMode>('new');
  const [sessionSize, setSessionSize] = useState(20);
  const [deck, setDeck] = useState<SRSCardState[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);
  const [showFrontImage, setShowFrontImage] = useState(false);
  const [useOnlinePhotos, setUseOnlinePhotos] = useState(true);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [imageError, setImageError] = useState<string | null>(null);
  const [compressing, setCompressing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const dueCountForLevel = useMemo(
    () =>
      Object.values(progress.srsCards).filter((c) => c.level === selectedLevel && isDueToday(c))
        .length,
    [progress.srsCards, selectedLevel]
  );

  const buildDeck = useCallback(
    async (targetMode: StudyMode, level: HSKLevel, size: number) => {
      setLoading(true);
      setFlipped(false);
      setIndex(0);
      setReviewedCount(0);
      setSessionDone(false);

      try {
        if (lessonScope && lessonScope.words.length > 0) {
          const scoped = lessonScope.words.map((w) =>
            progress.srsCards[makeCardKey(w.level, w.hanzi)] ??
            createSRSCard({
              id: makeCardKey(w.level, w.hanzi),
              hanzi: w.hanzi,
              pinyin: w.pinyin,
              meaning: w.meaning,
              level: w.level,
              radical: w.radical,
              pos: w.pos,
            })
          );
          setDeck(scoped);
        } else if (targetMode === 'due') {
          const dueCards = Object.values(progress.srsCards)
            .filter((c) => c.level === level && isDueToday(c))
            .sort((a, b) => a.nextReview - b.nextReview)
            .slice(0, size);
          setDeck(dueCards);
        } else if (targetMode === 'all') {
          const saved = Object.values(progress.srsCards)
            .filter((c) => c.level === level)
            .slice(0, size);
          setDeck(saved);
        } else {
          const words = await loadLevelVocab(level);
          const newCards = words
            .filter((w) => !progress.srsCards[makeCardKey(level, w.hanzi)])
            .slice(0, size)
            .map((w) =>
              createSRSCard({
                id: makeCardKey(level, w.hanzi),
                hanzi: w.hanzi,
                pinyin: w.pinyin,
                meaning: w.meaning,
                level: w.level,
                radical: w.radical,
                pos: w.pos,
              })
            );
          setDeck(newCards);
        }
      } finally {
        setLoading(false);
      }
    },
    [lessonScope, progress.srsCards]
  );

  useEffect(() => {
    void buildDeck(mode, selectedLevel, sessionSize);
    // Intentionally rebuild only when user changes filters (not on every card review mutation)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, selectedLevel, sessionSize, lessonScope]);

  const currentCard = deck[index];
  const currentCardCustomImage = currentCard ? progress.customCardImages[currentCard.id] : undefined;

  const openImageModal = () => {
    if (!currentCard) return;
    setImageUrlInput(
      currentCardCustomImage && !currentCardCustomImage.startsWith('data:')
        ? currentCardCustomImage
        : ''
    );
    setImageError(null);
    setImageModalOpen(true);
  };

  const handleSaveImageUrl = () => {
    if (!currentCard) return;
    const trimmed = imageUrlInput.trim();
    if (!trimmed) {
      setImageError('Vui lòng dán đường dẫn ảnh (https://...) hoặc chọn tệp từ máy.');
      return;
    }
    if (!/^https?:\/\//i.test(trimmed)) {
      setImageError('Đường dẫn ảnh phải bắt đầu bằng http:// hoặc https://');
      return;
    }
    setCustomCardImage(currentCard.id, trimmed);
    setImageModalOpen(false);
  };

  const handleImageFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !currentCard) return;
    setImageError(null);
    setCompressing(true);
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 480, 0.78);
      setCustomCardImage(currentCard.id, dataUrl);
      setImageModalOpen(false);
    } catch (err) {
      setImageError(err instanceof Error ? err.message : 'Không thể xử lý ảnh.');
    } finally {
      setCompressing(false);
    }
  };

  const handleRate = useCallback(
    (rating: SRSRating) => {
      if (!currentCard) return;
      reviewCard(
        {
          hanzi: currentCard.hanzi,
          pinyin: currentCard.pinyin,
          meaning: currentCard.meaning,
          level: currentCard.level,
          radical: currentCard.radical,
          pos: currentCard.pos,
        },
        rating
      );
      setReviewedCount((n) => n + 1);
      setFlipped(false);
      if (index + 1 >= deck.length) {
        setSessionDone(true);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [currentCard, deck.length, index, reviewCard]
  );

  // Keyboard shortcuts: Space flip, 1-4 rate, A audio
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!currentCard || sessionDone) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key.toLowerCase() === 'a') {
        speakChinese(currentCard.hanzi, {
          rate: progress.settings.ttsRate,
          voiceURI: progress.settings.voiceURI,
        });
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        handleRate(Number(e.key) as SRSRating);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard, flipped, handleRate, progress.settings.ttsRate, progress.settings.voiceURI, sessionDone]);

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink">Flashcard thông minh (SRS)</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Thuật toán lặp lại ngắt quãng SM-2.
          <span className="hidden sm:inline">
            {' '}Phím tắt: <kbd className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs">Space</kbd> lật thẻ,{' '}
            <kbd className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs">A</kbd> nghe,{' '}
            <kbd className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs">1–4</kbd> chấm mức nhớ.
          </span>
          <span className="sm:hidden"> Chạm vào thẻ để lật và chọn mức độ nhớ.</span>
        </p>
      </div>

      {/* Lesson Scope Banner */}
      {lessonScope && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-indigo/35 bg-indigo-soft/55 px-4 py-3 text-xs sm:text-sm">
          <div className="text-ink">
            <span className="font-bold text-indigo">Theo bài học:</span> HSK {lessonScope.level} · Bài{' '}
            {lessonScope.unit} — <strong>{lessonScope.title}</strong> ({lessonScope.words.length} từ)
          </div>
          <button
            type="button"
            onClick={clearLessonScope}
            className="inline-flex items-center gap-1 rounded-lg border border-indigo/30 bg-surface px-2.5 py-1 text-xs font-semibold text-indigo hover:bg-indigo hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" /> Thoát chế độ theo bài
          </button>
        </div>
      )}

      {/* Filter Bar */}
      <div className="rounded-2xl border border-line bg-surface p-4 flex flex-col gap-3">
        <div className="flex overflow-x-auto no-scrollbar items-center gap-2 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setSelectedLevel(lv)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedLevel === lv
                  ? 'bg-cinnabar text-white'
                  : 'bg-subtle text-ink-secondary hover:text-ink'
              }`}
            >
              HSK {lv}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-line">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'due', label: `Cần ôn (${dueCountForLevel})` },
                { id: 'new', label: 'Học từ mới' },
                { id: 'all', label: 'Tất cả đã lưu' },
              ] as { id: StudyMode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === m.id
                    ? 'bg-jade-soft text-jade'
                    : 'bg-paper border border-line text-ink-secondary hover:text-ink'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-ink-muted">Số thẻ:</span>
            {[10, 20, 30].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSessionSize(s)}
                className={`rounded-md px-2 py-1 font-semibold cursor-pointer ${
                  sessionSize === s ? 'bg-ink text-paper' : 'bg-subtle text-ink-secondary'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Visual toggles */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-line">
          <button
            type="button"
            onClick={() => setShowFrontImage((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              showFrontImage
                ? 'border-cinnabar/40 bg-cinnabar-soft text-cinnabar'
                : 'border-line bg-paper text-ink-secondary hover:text-ink'
            }`}
          >
            {showFrontImage ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            Ảnh ở mặt trước
          </button>
          <button
            type="button"
            onClick={() => setUseOnlinePhotos((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              useOnlinePhotos
                ? 'border-jade/40 bg-jade-soft text-jade'
                : 'border-line bg-paper text-ink-secondary hover:text-ink'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            Ảnh thật Online {useOnlinePhotos ? '(Bật)' : '(Tắt)'}
          </button>
        </div>
      </div>

      {/* Main Card Area */}
      {loading ? (
        <div className="rounded-2xl border border-line bg-surface p-16 text-center text-sm text-ink-muted">
          Đang tải bộ thẻ từ vựng HSK {selectedLevel}…
        </div>
      ) : sessionDone ? (
        <div className="rounded-2xl border border-line bg-surface p-10 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-jade-soft text-jade">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-ink">Hoàn thành phiên ôn tập!</h2>
          <p className="text-sm text-ink-secondary">
            Bạn vừa ôn xong <strong>{reviewedCount}</strong> thẻ thuộc HSK {selectedLevel}. Lịch ôn tiếp theo đã được tính bằng SM-2.
          </p>
          <div className="flex justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => void buildDeck('new', selectedLevel, sessionSize)}
              className="inline-flex items-center gap-2 rounded-xl bg-cinnabar px-4 py-2.5 text-sm font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
            >
              <Sparkles className="h-4 w-4" /> Học thêm từ mới
            </button>
            <button
              type="button"
              onClick={() => void buildDeck(mode, selectedLevel, sessionSize)}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-4 py-2.5 text-sm font-semibold text-ink hover:bg-subtle cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" /> Tải lại bộ thẻ
            </button>
          </div>
        </div>
      ) : !currentCard ? (
        <div className="rounded-2xl border border-line bg-surface p-12 text-center space-y-3">
          <Layers className="mx-auto h-10 w-10 text-ink-muted opacity-45" />
          <h3 className="text-base font-bold text-ink">Chưa có thẻ nào trong mục này</h3>
          <p className="text-xs text-ink-muted">
            {mode === 'due'
              ? `Bạn không còn thẻ HSK ${selectedLevel} nào đến hạn ôn hôm nay!`
              : 'Hãy chuyển sang tab "Học từ mới" để thêm từ vựng mới vào lộ trình.'}
          </p>
          {mode !== 'new' && (
            <button
              type="button"
              onClick={() => setMode('new')}
              className="inline-flex items-center gap-2 rounded-xl bg-cinnabar px-4 py-2 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
            >
              Học từ mới HSK {selectedLevel}
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Progress */}
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>
              Thẻ <strong className="text-ink">{index + 1}</strong> / {deck.length}
            </span>
            <span>Đã ôn phiên này: {reviewedCount}</span>
          </div>
          <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
            <div
              className="h-full bg-cinnabar transition-all duration-300"
              style={{ width: `${((index + 1) / deck.length) * 100}%` }}
            />
          </div>

          {/* 3D Flip Card */}
          <div
            className="flip-perspective h-[390px] sm:h-[440px] cursor-pointer"
            onClick={() => setFlipped((f) => !f)}
          >
            <div className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
              {/* Front */}
              <div className="flip-face rounded-3xl border border-line bg-surface shadow-sm p-5 sm:p-7 flex flex-col items-center justify-between gap-2">
                <div className="w-full flex items-center justify-between shrink-0">
                  <span className="rounded-full bg-cinnabar-soft px-3 py-1 text-xs font-bold text-cinnabar">
                    HSK {currentCard.level}
                  </span>
                  <AudioButton text={currentCard.hanzi} />
                </div>
                <div className="text-center px-2 flex flex-col items-center gap-3 my-auto w-full">
                  {showFrontImage && (
                    <div className="w-full max-w-xs" onClick={(e) => e.stopPropagation()}>
                      <FlashcardVisual
                        hanzi={currentCard.hanzi}
                        meaning={currentCard.meaning}
                        pos={currentCard.pos}
                        radical={currentCard.radical}
                        customImage={currentCardCustomImage}
                        onlinePhotoEnabled={useOnlinePhotos}
                        onEditClick={openImageModal}
                      />
                    </div>
                  )}
                  <div
                    className={`font-hanzi font-bold text-ink tracking-wide break-words ${
                      currentCard.hanzi.length >= 4
                        ? 'text-4xl sm:text-5xl'
                        : 'text-5xl sm:text-6xl'
                    }`}
                  >
                    {currentCard.hanzi}
                  </div>
                  {currentCard.radical && (
                    <div className="text-xs text-ink-muted">
                      Bộ thủ: <span className="font-hanzi text-sm text-ink-secondary">{currentCard.radical}</span>
                    </div>
                  )}
                </div>
                <div className="text-xs text-ink-muted text-center shrink-0">
                  <span className="hidden sm:inline">Bấm vào thẻ (hoặc Space) để xem Pinyin, ảnh &amp; nghĩa</span>
                  <span className="sm:hidden">Chạm vào thẻ để xem đáp án</span>
                </div>
              </div>

              {/* Back */}
              <div className="flip-face flip-back rounded-3xl border border-cinnabar/35 bg-surface shadow-sm p-5 sm:p-7 flex flex-col items-center justify-between gap-2.5">
                <div className="w-full flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="rounded-full bg-cinnabar-soft px-3 py-1 text-xs font-bold text-cinnabar shrink-0">
                      HSK {currentCard.level}
                    </span>
                    {currentCard.pos && (
                      <span className="rounded-full bg-subtle px-2.5 py-1 text-[11px] font-medium text-ink-secondary truncate">
                        {currentCard.pos}
                      </span>
                    )}
                  </div>
                  <AudioButton text={currentCard.hanzi} />
                </div>

                <div className="w-full max-w-md shrink-0" onClick={(e) => e.stopPropagation()}>
                  <FlashcardVisual
                    hanzi={currentCard.hanzi}
                    meaning={currentCard.meaning}
                    pos={currentCard.pos}
                    radical={currentCard.radical}
                    customImage={currentCardCustomImage}
                    onlinePhotoEnabled={useOnlinePhotos}
                    onEditClick={openImageModal}
                  />
                </div>

                <div className="text-center space-y-1 max-w-md w-full overflow-y-auto px-1 my-auto">
                  <div
                    className={`font-hanzi font-bold text-ink ${
                      currentCard.hanzi.length >= 4 ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
                    }`}
                  >
                    {currentCard.hanzi}
                  </div>
                  <div className="text-base sm:text-lg font-semibold text-cinnabar">{currentCard.pinyin}</div>
                  <div className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                    {currentCard.meaning}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => openWriterFor(currentCard.hanzi)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2 text-xs font-semibold text-ink-secondary hover:text-indigo cursor-pointer"
                  >
                    <PenTool className="h-3.5 w-3.5" /> Tập viết chữ này
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openAIWithPrompt({
                        mode: 'explain',
                        level: currentCard.level,
                        prompt: `Hãy giải thích từ "${currentCard.hanzi}" (${currentCard.pinyin} - ${currentCard.meaning}) và đặt 2 câu ví dụ ngắn.`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2 text-xs font-semibold text-ink-secondary hover:text-cinnabar cursor-pointer"
                  >
                    <Bot className="h-3.5 w-3.5" /> Hỏi AI giải thích
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* SM-2 Rating Buttons */}
          {flipped ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
              {RATING_CONFIG.map((btn) => (
                <button
                  key={btn.rating}
                  type="button"
                  onClick={() => handleRate(btn.rating)}
                  className={`min-h-[54px] rounded-2xl border py-2.5 px-2 flex flex-col items-center justify-center gap-0.5 font-semibold transition-colors cursor-pointer ${btn.cls}`}
                >
                  <span className="text-sm">{btn.label}</span>
                  <span className="text-[11px] opacity-80">
                    {previewIntervalLabel(currentCard, btn.rating)}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="w-full rounded-2xl bg-cinnabar py-3.5 text-sm font-semibold text-white hover:bg-cinnabar-hover transition-colors cursor-pointer"
            >
              Hiện đáp án
            </button>
          )}
        </div>
      )}

      {/* Custom Card Image Modal */}
      {imageModalOpen && currentCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setImageModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-line bg-surface p-5 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ImagePlus className="h-4 w-4 text-cinnabar" />
                <h3 className="text-sm font-bold text-ink">
                  Đổi ảnh minh họa — <span className="font-hanzi">{currentCard.hanzi}</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setImageModalOpen(false)}
                className="rounded-lg p-1 text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-ink-secondary">
                Dán đường dẫn ảnh (URL):
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  className="flex-1 rounded-xl border border-line bg-paper px-3 py-2 text-sm text-ink focus:outline-none focus:border-cinnabar"
                />
                <button
                  type="button"
                  onClick={handleSaveImageUrl}
                  className="rounded-xl bg-cinnabar px-4 py-2 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
                >
                  Lưu
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <span className="h-px flex-1 bg-line" />
              hoặc
              <span className="h-px flex-1 bg-line" />
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageFileChange}
                className="hidden"
              />
              <button
                type="button"
                disabled={compressing}
                onClick={() => fileInputRef.current?.click()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-cinnabar/45 bg-cinnabar-soft/30 py-3 text-xs font-semibold text-cinnabar hover:bg-cinnabar-soft/60 cursor-pointer disabled:opacity-50"
              >
                <Upload className="h-4 w-4" />
                {compressing ? 'Đang nén ảnh…' : 'Tải ảnh từ thiết bị (tự nén nhẹ lưu cục bộ)'}
              </button>
            </div>

            {imageError && (
              <div className="rounded-xl bg-cinnabar-soft px-3 py-2 text-xs text-cinnabar">
                {imageError}
              </div>
            )}

            {currentCardCustomImage && (
              <button
                type="button"
                onClick={() => {
                  setCustomCardImage(currentCard.id, null);
                  setImageModalOpen(false);
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-paper py-2 text-xs font-semibold text-ink-secondary hover:text-cinnabar cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" /> Xóa ảnh riêng (dùng ảnh mặc định)
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
