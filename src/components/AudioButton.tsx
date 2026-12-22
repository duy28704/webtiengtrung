import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speakChinese } from '../lib/speech';
import { useAppStore } from '../store/useAppStore';

interface AudioButtonProps {
  text: string;
  rate?: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'soft' | 'solid' | 'ghost';
  className?: string;
}

export function AudioButton({
  text,
  rate,
  label,
  size = 'md',
  variant = 'soft',
  className = '',
}: AudioButtonProps) {
  const { progress } = useAppStore();
  const [playing, setPlaying] = useState(false);

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakChinese(text, {
      rate: rate ?? progress.settings.ttsRate,
      voiceURI: progress.settings.voiceURI,
      onStart: () => setPlaying(true),
      onEnd: () => setPlaying(false),
      onError: () => setPlaying(false),
    });
  };

  const sizeClass =
    size === 'sm'
      ? label
        ? 'px-2.5 py-1 text-xs gap-1.5'
        : 'w-7 h-7'
      : size === 'lg'
        ? label
          ? 'px-5 py-2.5 text-sm gap-2'
          : 'w-11 h-11'
        : label
          ? 'px-3.5 py-1.5 text-xs gap-1.5'
          : 'w-9 h-9';

  const iconClass = size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';

  const variantClass =
    variant === 'solid'
      ? 'bg-cinnabar text-white hover:bg-cinnabar-hover'
      : variant === 'ghost'
        ? 'text-ink-secondary hover:text-cinnabar hover:bg-cinnabar-soft'
        : 'bg-subtle text-ink hover:bg-cinnabar-soft hover:text-cinnabar border border-line';

  return (
    <button
      type="button"
      onClick={handlePlay}
      title={`Nghe phát âm: ${text}`}
      aria-label={`Nghe phát âm ${text}`}
      className={`inline-flex items-center justify-center rounded-full font-medium transition-colors cursor-pointer shrink-0 ${sizeClass} ${variantClass} ${
        playing ? 'ring-2 ring-cinnabar/40 !text-cinnabar !bg-cinnabar-soft' : ''
      } ${className}`}
    >
      <Volume2 className={`${iconClass} ${playing ? 'animate-pulse' : ''}`} />
      {label && <span>{label}</span>}
    </button>
  );
}
