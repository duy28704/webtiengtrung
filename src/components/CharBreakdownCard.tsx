import { useState } from 'react';
import { BookOpen, Bot, Compass, Layers, Loader2, PenTool, Sparkles } from 'lucide-react';
import type { HanziStructureCode, HanziStructureDataset } from '../types';
import { findRadicalByGlyph, toDrawableChar } from '../data/radicalsData';
import { FORMATION_MAP, RULE_MAP, STRUCTURE_MAP } from '../data/writingRulesData';
import { analyzeHanziWithGemini } from '../lib/gemini';
import { useAppStore } from '../store/useAppStore';
import { StructureDiagramSVG } from './HanziStructureDiagram';

interface CharBreakdownCardProps {
  char: string;
  structureData: HanziStructureDataset | null;
  compact?: boolean;
  onPracticeChar?: (targetChar: string, label?: string) => void;
  onOpenRadical?: (radicalId: number) => void;
  onOpenStructure?: (code: HanziStructureCode) => void;
  onOpenRule?: (ruleId: string) => void;
}

export function CharBreakdownCard({
  char,
  structureData,
  compact = false,
  onPracticeChar,
  onOpenRadical,
  onOpenStructure,
  onOpenRule,
}: CharBreakdownCardProps) {
  const { progress, setRoute } = useAppStore();
  const [aiCache, setAiCache] = useState<Record<string, string>>({});
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const entry = structureData?.chars[char];
  const radEntry = entry ? findRadicalByGlyph(entry.r) : findRadicalByGlyph(char);
  const structMeta = entry ? STRUCTURE_MAP[entry.s] : undefined;
  const formationMeta = entry?.t ? FORMATION_MAP[entry.t] : undefined;
  const aiResult = aiCache[char];

  const handleAnalyzeAI = async () => {
    if (aiCache[char]) return;
    setAiError(null);
    setAiLoading(true);
    try {
      const knownInfo = entry
        ? `Pinyin: ${entry.p}, Nghĩa: ${entry.v}, Kết cấu: ${structMeta?.nameVi ?? entry.s}, Bộ thủ: ${radEntry?.nameVi ?? entry.r} (${entry.r}), Thành phần: ${entry.c.join(' + ')}`
        : undefined;
      const reply = await analyzeHanziWithGemini({
        apiKey: progress.settings.geminiApiKey,
        model: progress.settings.geminiModel,
        char,
        knownInfo,
      });
      setAiCache((prev) => ({ ...prev, [char]: reply }));
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Không thể phân tích chữ bằng AI.');
    } finally {
      setAiLoading(false);
    }
  };

  if (!structureData) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-4 text-xs text-ink-muted flex items-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin text-cinnabar" />
        Đang tải dữ liệu phân tích cấu tạo chữ "{char}"…
      </div>
    );
  }

  if (compact) {
    return (
      <div className="rounded-xl border border-line bg-paper p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            {structMeta && <StructureDiagramSVG code={structMeta.code} size={36} active />}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-hanzi text-xl font-bold text-ink">{char}</span>
                {entry?.p && <span className="text-xs font-semibold text-cinnabar">{entry.p}</span>}
                {entry?.k ? (
                  <span className="rounded bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-ink-secondary">
                    {entry.k} nét
                  </span>
                ) : null}
              </div>
              <div className="text-[11px] text-ink-secondary truncate">
                {structMeta?.nameVi ?? 'Cấu tạo chữ Hán'}
                {formationMeta ? ` · ${formationMeta.nameVi}` : ''}
              </div>
            </div>
          </div>
          {onPracticeChar && (
            <button
              type="button"
              onClick={() => onPracticeChar(char)}
              className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-cinnabar-soft px-2.5 py-1.5 text-[11px] font-semibold text-cinnabar hover:bg-cinnabar hover:text-white transition-colors cursor-pointer"
            >
              <PenTool className="h-3 w-3" /> Viết
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="inline-flex items-center gap-1 rounded-lg border border-cinnabar/25 bg-cinnabar-soft/50 px-2 py-0.5 text-ink">
            <span className="text-ink-muted">Bộ thủ:</span>
            <strong className="font-hanzi text-cinnabar">{entry?.r ?? radEntry?.glyph ?? '—'}</strong>
            {radEntry && <span className="text-ink-secondary">({radEntry.nameVi.replace(/^Bộ\s+/i, '')})</span>}
          </span>
          {entry?.c.map((comp) => {
            const gloss = structureData.components[comp];
            return (
              <span
                key={comp}
                className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2 py-0.5 text-ink-secondary"
              >
                <strong className="font-hanzi text-ink">{comp}</strong>
                <span>{gloss?.v ?? 'thành phần'}</span>
              </span>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          {structMeta ? (
            <button
              type="button"
              onClick={() => onOpenStructure?.(structMeta.code)}
              title="Xem chi tiết kiểu kết cấu này"
              className="rounded-xl p-1 hover:bg-subtle transition-colors cursor-pointer"
            >
              <StructureDiagramSVG code={structMeta.code} size={52} active />
            </button>
          ) : (
            <div className="h-12 w-12 rounded-xl bg-subtle flex items-center justify-center font-hanzi text-2xl font-bold text-ink">
              {char}
            </div>
          )}

          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm sm:text-base font-bold text-ink flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-cinnabar" />
                Phân tích cấu tạo chữ <span className="font-hanzi text-lg text-cinnabar">{char}</span>
              </h3>
              {entry?.lv && (
                <span className="rounded-full bg-subtle px-2 py-0.5 text-[10px] font-bold text-ink-secondary">
                  HSK {entry.lv}
                </span>
              )}
              {formationMeta && (
                <span className="rounded-full bg-indigo-soft px-2 py-0.5 text-[10px] font-semibold text-indigo">
                  {formationMeta.nameVi}
                </span>
              )}
            </div>

            {entry ? (
              <p className="text-xs text-ink-secondary">
                <strong className="text-cinnabar">{entry.p}</strong>
                {entry.v ? ` — ${entry.v}` : ''}
                {entry.k ? ` · ${entry.k} nét` : ''}
                {structMeta ? (
                  <>
                    {' · '}
                    <button
                      type="button"
                      onClick={() => onOpenStructure?.(structMeta.code)}
                      className="font-semibold text-indigo hover:underline cursor-pointer"
                    >
                      Kết cấu {structMeta.nameVi} ({structMeta.idsChar})
                    </button>
                  </>
                ) : null}
              </p>
            ) : (
              <p className="text-xs text-ink-muted">
                Chữ này nằm ngoài kho 1.799 chữ HSK 1–6. Bạn có thể bấm nút AI bên dưới để phân tích chiết tự chi tiết.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bộ thủ chính */}
      {(entry?.r || radEntry) && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-cinnabar/25 bg-cinnabar-soft/35 px-3.5 py-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-cinnabar">
            Bộ thủ chính:
          </span>
          <button
            type="button"
            onClick={() => {
              if (radEntry && onOpenRadical) onOpenRadical(radEntry.id);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg bg-surface border border-cinnabar/30 px-2.5 py-1 text-xs font-semibold text-ink transition-colors ${
              radEntry && onOpenRadical ? 'hover:border-cinnabar hover:text-cinnabar cursor-pointer' : ''
            }`}
          >
            <span className="font-hanzi text-base text-cinnabar">{entry?.r ?? radEntry?.glyph}</span>
            {radEntry ? (
              <>
                <span>{radEntry.nameVi}</span>
                <span className="text-ink-muted font-normal">({radEntry.pinyin})</span>
              </>
            ) : null}
          </button>
          {radEntry && (
            <span className="text-xs text-ink-secondary leading-snug">
              Ý nghĩa: {radEntry.meaningVi}
            </span>
          )}
        </div>
      )}

      {/* Thành phần cấu tạo tương tác */}
      {entry && entry.c.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink-muted flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5" />
              Thành phần cấu tạo (bấm để tập viết riêng)
            </span>
            {entry.d && entry.d !== char && (
              <span className="font-hanzi text-xs text-ink-muted bg-paper px-2 py-0.5 rounded-md border border-line">
                {entry.d}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {entry.c.map((comp) => {
              const gloss = structureData.components[comp];
              const compRad = findRadicalByGlyph(comp);
              const drawable = toDrawableChar(comp);
              const isSemantic = entry.t === 'f' && entry.sem === comp;
              const isPhonetic = entry.t === 'f' && entry.pho === comp;
              return (
                <button
                  key={comp}
                  type="button"
                  onClick={() => onPracticeChar?.(drawable, `Thành phần ${comp} của chữ ${char}`)}
                  className="group flex items-center justify-between gap-2.5 rounded-xl border border-line bg-paper px-3 py-2 text-left hover:border-cinnabar/50 hover:bg-cinnabar-soft/25 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="h-9 w-9 shrink-0 rounded-lg bg-surface border border-line flex items-center justify-center font-hanzi text-xl font-bold text-ink group-hover:text-cinnabar group-hover:border-cinnabar/30">
                      {comp}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-semibold text-ink truncate">
                          {compRad ? compRad.nameVi : gloss?.v ?? 'thành phần cấu tạo'}
                        </span>
                        {isSemantic && (
                          <span className="rounded bg-jade-soft px-1.5 py-0.5 text-[9px] font-bold text-jade">
                            Biểu nghĩa
                          </span>
                        )}
                        {isPhonetic && (
                          <span className="rounded bg-amber-soft px-1.5 py-0.5 text-[9px] font-bold text-amber">
                            Gợi âm
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-ink-muted truncate">
                        {gloss?.p ? `${gloss.p}` : ''}
                        {drawable !== comp ? `${gloss?.p ? ' · ' : ''}Tập viết qua "${drawable}"` : ''}
                      </div>
                    </div>
                  </div>
                  <PenTool className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-cinnabar" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mẹo nhớ cấu tạo */}
      {entry?.m && (
        <div className="rounded-xl border border-jade/30 bg-jade-soft/35 px-3.5 py-2.5 flex items-start gap-2.5">
          <Sparkles className="h-4 w-4 text-jade shrink-0 mt-0.5" />
          <div className="text-xs text-ink leading-relaxed">
            <strong className="text-jade">Mẹo nhớ nhanh:</strong> {entry.m}
          </div>
        </div>
      )}

      {/* Quy tắc bút thuận áp dụng */}
      {entry && entry.rl.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <span className="text-xs font-semibold text-ink-muted flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" /> Quy tắc viết áp dụng:
          </span>
          {entry.rl.map((ruleId) => {
            const rule = RULE_MAP[ruleId];
            if (!rule) return null;
            return (
              <button
                key={ruleId}
                type="button"
                onClick={() => onOpenRule?.(ruleId)}
                className="rounded-full border border-indigo/30 bg-indigo-soft/50 px-2.5 py-1 text-[11px] font-semibold text-indigo hover:bg-indigo hover:text-white transition-colors cursor-pointer"
              >
                {rule.titleVi}
              </button>
            );
          })}
        </div>
      )}

      {/* Gemini AI deep breakdown */}
      <div className="pt-2 border-t border-line space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={aiLoading}
            onClick={handleAnalyzeAI}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cinnabar-soft px-3.5 py-2 text-xs font-semibold text-cinnabar hover:bg-cinnabar hover:text-white disabled:opacity-60 transition-colors cursor-pointer"
          >
            {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Bot className="h-3.5 w-3.5" />}
            {aiResult ? `Đã phân tích AI cho "${char}"` : `Nhờ AI phân tích chiết tự sâu chữ "${char}"`}
          </button>
          {aiError && !progress.settings.geminiApiKey.trim() && (
            <button
              type="button"
              onClick={() => setRoute('settings')}
              className="text-xs font-semibold text-indigo underline cursor-pointer"
            >
              Mở Cài đặt API key
            </button>
          )}
        </div>

        {aiError && (
          <p className="rounded-xl border border-cinnabar/30 bg-cinnabar-soft/30 px-3 py-2 text-xs text-cinnabar">
            {aiError}
          </p>
        )}

        {aiResult && (
          <div className="rounded-xl border border-line bg-paper p-3.5 text-xs text-ink leading-relaxed whitespace-pre-line">
            {aiResult}
          </div>
        )}
      </div>
    </div>
  );
}
