import { extractCJKChars } from './vietnamese';

export function isTTSSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function getChineseVoices(): SpeechSynthesisVoice[] {
  if (!isTTSSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  const zh = voices.filter((v) => v.lang.toLowerCase().startsWith('zh'));
  // Prioritize zh-CN voices, then natural/online voices
  return zh.sort((a, b) => {
    const aCN = a.lang.toLowerCase().includes('cn') ? 0 : 1;
    const bCN = b.lang.toLowerCase().includes('cn') ? 0 : 1;
    if (aCN !== bCN) return aCN - bCN;
    const aNat = /xiaoxiao|yunxi|natural|google|huihui|yaoyao|kangkang/i.test(a.name) ? 0 : 1;
    const bNat = /xiaoxiao|yunxi|natural|google|huihui|yaoyao|kangkang/i.test(b.name) ? 0 : 1;
    return aNat - bNat;
  });
}

export function stopSpeaking(): void {
  if (!isTTSSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export interface SpeakOptions {
  rate?: number;
  voiceURI?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function speakChinese(text: string, options: SpeakOptions = {}): void {
  if (!isTTSSupported() || !text.trim()) {
    options.onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = options.rate ?? 0.9;
    utterance.pitch = 1;

    const zhVoices = getChineseVoices();
    if (options.voiceURI) {
      const selected = zhVoices.find((v) => v.voiceURI === options.voiceURI);
      if (selected) utterance.voice = selected;
      else if (zhVoices[0]) utterance.voice = zhVoices[0];
    } else if (zhVoices[0]) {
      utterance.voice = zhVoices[0];
    }

    utterance.onstart = () => options.onStart?.();
    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onError?.();

    window.speechSynthesis.speak(utterance);
  } catch {
    options.onError?.();
  }
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionResultEvent {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: { transcript: string };
    };
  };
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getRecognitionCtor() !== null;
}

export function createChineseRecognizer(handlers: {
  onInterim?: (text: string) => void;
  onFinal?: (text: string) => void;
  onError?: (message: string) => void;
  onEnd?: () => void;
}): SpeechRecognitionInstance | null {
  const Ctor = getRecognitionCtor();
  if (!Ctor) return null;

  const rec = new Ctor();
  rec.lang = 'zh-CN';
  rec.continuous = false;
  rec.interimResults = true;
  rec.maxAlternatives = 1;

  rec.onresult = (event) => {
    let interim = '';
    let finalText = '';
    for (let i = 0; i < event.results.length; i += 1) {
      const result = event.results[i];
      const transcript = result[0]?.transcript ?? '';
      if (result.isFinal) finalText += transcript;
      else interim += transcript;
    }
    if (interim) handlers.onInterim?.(interim);
    if (finalText) handlers.onFinal?.(finalText);
  };

  rec.onerror = (event) => {
    const map: Record<string, string> = {
      'no-speech': 'Không nghe thấy giọng nói. Hãy thử nói gần micro hơn.',
      'audio-capture': 'Không tìm thấy micro trên thiết bị của bạn.',
      'not-allowed': 'Quyền truy cập micro bị từ chối. Vui lòng cấp quyền trong trình duyệt.',
      network: 'Lỗi kết nối khi nhận diện giọng nói. Vui lòng kiểm tra mạng.',
    };
    handlers.onError?.(map[event.error] ?? `Lỗi nhận diện giọng nói (${event.error}).`);
  };

  rec.onend = () => handlers.onEnd?.();
  return rec;
}

export interface PronunciationToken {
  char: string;
  matched: boolean;
}

export interface PronunciationEvaluation {
  score: number; // 0..100
  tokens: PronunciationToken[];
  matchedCount: number;
  totalCount: number;
}

export function evaluatePronunciation(target: string, spoken: string): PronunciationEvaluation {
  const a = extractCJKChars(target);
  const b = extractCJKChars(spoken);

  if (a.length === 0) {
    return { score: 0, tokens: [], matchedCount: 0, totalCount: 0 };
  }

  // Compute LCS table to align matching Chinese characters
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      if (a[i] === b[j]) dp[i][j] = 1 + dp[i + 1][j + 1];
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const matchedFlags = new Array<boolean>(m).fill(false);
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      matchedFlags[i] = true;
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i += 1;
    } else {
      j += 1;
    }
  }

  const tokens = a.map((char, idx) => ({ char, matched: matchedFlags[idx] }));
  const matchedCount = matchedFlags.filter(Boolean).length;
  // Mild penalty if spoken contains many extra characters
  const extraPenalty = b.length > a.length ? Math.min(15, (b.length - a.length) * 3) : 0;
  const rawScore = (matchedCount / a.length) * 100 - extraPenalty;
  const score = Math.max(0, Math.min(100, Math.round(rawScore)));

  return { score, tokens, matchedCount, totalCount: a.length };
}
