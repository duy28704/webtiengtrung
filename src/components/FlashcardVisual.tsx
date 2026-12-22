import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Apple,
  BookOpen,
  Briefcase,
  Car,
  Clock,
  CloudRain,
  Coins,
  Compass,
  Droplets,
  Flame,
  Globe,
  Hash,
  Home,
  ImagePlus,
  Laptop,
  Lightbulb,
  MessageCircle,
  Mountain,
  Music,
  PawPrint,
  Plane,
  Scale,
  Shirt,
  Smile,
  Sparkles,
  Sprout,
  Sun,
  Trophy,
  User,
  Users,
  UtensilsCrossed,
  Coffee,
  Zap,
  Cat,
  Dog,
  Brain,
  Stamp,
} from 'lucide-react';
import {
  fetchWikimediaThumbnail,
  resolveCardVisual,
  type VisualTheme,
} from '../lib/flashcardVisuals';

interface FlashcardVisualProps {
  hanzi: string;
  meaning: string;
  pos?: string;
  radical?: string;
  customImage?: string;
  onlinePhotoEnabled: boolean;
  compact?: boolean;
  onEditClick?: () => void;
}

function renderSemanticIcon(svgKey: string, className: string) {
  const icons: Record<string, typeof BookOpen> = {
    cup: Coffee,
    fruit: Apple,
    bowl: UtensilsCrossed,
    water: Droplets,
    cat: Cat,
    dog: Dog,
    paw: PawPrint,
    sun: Sun,
    rain: CloudRain,
    plant: Sprout,
    mountain: Mountain,
    flame: Flame,
    plane: Plane,
    transport: Car,
    globe: Globe,
    family: Users,
    user: User,
    book: BookOpen,
    briefcase: Briefcase,
    heart_pulse: Activity,
    body: User,
    home: Home,
    shirt: Shirt,
    coins: Coins,
    laptop: Laptop,
    clock: Clock,
    sport: Trophy,
    music: Music,
    smile: Smile,
    thought: Brain,
    chat: MessageCircle,
    scale: Scale,
    compass: Compass,
    hash: Hash,
    motion: Zap,
    bulb: Lightbulb,
    sparkle: Sparkles,
    seal: Stamp,
  };
  const Icon = icons[svgKey] ?? Stamp;
  return <Icon className={className} strokeWidth={1.8} />;
}

export function FlashcardVisual({
  hanzi,
  meaning,
  pos,
  radical,
  customImage,
  onlinePhotoEnabled,
  compact = false,
  onEditClick,
}: FlashcardVisualProps) {
  const visual: VisualTheme = useMemo(
    () => resolveCardVisual({ hanzi, meaning, pos, radical }),
    [hanzi, meaning, pos, radical]
  );
  const [wikiUrl, setWikiUrl] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setWikiUrl(null);
    if (customImage || !onlinePhotoEnabled || !visual.photoQueryHint) return;
    let alive = true;
    fetchWikimediaThumbnail(hanzi, meaning, visual)
      .then((url) => {
        if (alive && url) setWikiUrl(url);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [hanzi, meaning, customImage, onlinePhotoEnabled, visual]);

  const activePhotoUrl = !imgFailed ? (customImage || (onlinePhotoEnabled ? wikiUrl : null)) : null;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line/70 flex items-center justify-center shrink-0 select-none ${
        compact ? 'w-32 h-24 sm:w-36 sm:h-24' : 'w-full h-24 sm:h-28'
      }`}
      style={{ backgroundColor: visual.palette.bg }}
    >
      {/* Tier 1: Always-ready editorial semantic vector badge */}
      {!activePhotoUrl && (
        <div className="flex items-center gap-3 px-3.5 py-2 w-full">
          <div
            className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl shadow-xs shrink-0"
            style={{
              backgroundColor: 'rgba(255,255,255,0.78)',
              color: visual.palette.accent,
            }}
          >
            {renderSemanticIcon(visual.svgKey, 'h-7 w-7 sm:h-8 sm:w-8')}
          </div>
          {!compact && (
            <div className="min-w-0 text-left">
              <div
                className="text-xs font-bold truncate"
                style={{ color: visual.palette.fg }}
              >
                {visual.label}
                {radical ? ` · Bộ ${radical}` : ''}
              </div>
              <div className="text-[11px] leading-snug text-ink-secondary line-clamp-2 mt-0.5">
                {visual.mnemonic}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tier 2 / Tier 3: Real Wikimedia Photo or Custom User Image */}
      {activePhotoUrl && (
        <>
          <img
            src={activePhotoUrl}
            alt={meaning}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-2.5 py-1 flex items-center justify-between">
            <span className="text-[10px] font-semibold text-white/95 truncate">
              {customImage ? 'Ảnh riêng' : visual.label}
            </span>
          </div>
        </>
      )}

      {/* Edit Custom Image button */}
      {onEditClick && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEditClick();
          }}
          className="absolute top-1.5 right-1.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-surface/90 border border-line/80 text-ink-secondary hover:text-cinnabar shadow-xs transition-colors cursor-pointer"
          title="Đổi ảnh minh họa cho thẻ này"
          aria-label="Đổi ảnh minh họa"
        >
          <ImagePlus className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
