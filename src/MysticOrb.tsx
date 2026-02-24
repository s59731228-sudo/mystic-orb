import { useState, useRef, useEffect, useCallback } from 'react';
import type { MysticOrbProps, MysticTheme } from './types';
import { DEFAULT_THEMES } from './themes';

const FADE_IN = { animation: 'mysticOrbFadeIn 0.5s ease-out' };

/**
 * MysticOrb — the animated gradient orb + question panel.
 *
 * Fully self-contained: handles theme selection, timer, skip, and answer submission.
 * Inject custom themes via `themes` prop, or use built-in 10 themes.
 */
export function MysticOrb({
  onResult,
  onSkip,
  themes,
  autoSkipSeconds = 30,
  idleLabel = '點擊探索制服的「道」',
  answerPlaceholder = '客戶的回答...',
}: MysticOrbProps) {
  const themePool = themes || DEFAULT_THEMES;
  const [activeTheme, setActiveTheme] = useState<MysticTheme | null>(null);
  const [answer, setAnswer] = useState('');
  const [showSkip, setShowSkip] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Pick a random theme and start the skip timer
  const activate = useCallback(() => {
    const theme = themePool[Math.floor(Math.random() * themePool.length)];
    setActiveTheme(theme);
    setAnswer('');
    setShowSkip(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setShowSkip(true), autoSkipSeconds * 1000);
  }, [themePool, autoSkipSeconds]);

  // User starts typing → cancel skip timer
  useEffect(() => {
    if (answer.length > 0 && timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
      setShowSkip(false);
    }
  }, [answer]);

  // Cleanup on unmount
  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const handleClose = () => {
    setActiveTheme(null);
    setAnswer('');
    setShowSkip(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    onSkip?.();
  };

  const handleSubmit = () => {
    if (!activeTheme || !answer.trim()) return;
    onResult?.({
      theme: activeTheme.id,
      themeName: activeTheme.name,
      question: activeTheme.question,
      answer: answer.trim(),
    });
  };

  return (
    <>
      <style>{`
        @keyframes mysticOrbFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="relative flex flex-col items-center pt-2">
        {/* The Orb */}
        <button
          onClick={activate}
          className="group relative w-16 h-16 rounded-full shadow-lg transition-all duration-500
                     hover:shadow-2xl hover:scale-110 active:scale-95
                     bg-gradient-to-br from-violet-500 via-fuchsia-500 to-amber-400
                     animate-[pulse_3s_ease-in-out_infinite]"
          title="靈感球 — 點擊探索"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/30 to-transparent" />
          <div className="absolute inset-0 rounded-full animate-[spin_8s_linear_infinite] opacity-30
                          bg-[conic-gradient(from_0deg,#818cf8,#c084fc,#f472b6,#fb923c,#34d399,#818cf8)]" />
          <span className="relative text-2xl drop-shadow-lg">
            {activeTheme ? activeTheme.icon : '✦'}
          </span>
        </button>
        <span className="mt-2 text-[10px] text-slate-400 font-medium">
          {activeTheme ? activeTheme.name : idleLabel}
        </span>
      </div>

      {/* Question Panel */}
      {activeTheme && (
        <div
          className={`rounded-2xl p-5 space-y-3 bg-gradient-to-br ${activeTheme.color} text-white shadow-xl`}
          style={FADE_IN}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{activeTheme.icon}</span>
              <span className="font-bold text-sm opacity-90">{activeTheme.name}</span>
            </div>
            <button
              onClick={handleClose}
              className="text-white/60 hover:text-white transition-colors"
              aria-label="Close"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <p className="text-sm font-medium leading-relaxed opacity-95">
            {activeTheme.question}
          </p>

          <textarea
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            placeholder={answerPlaceholder}
            rows={2}
            className="w-full px-4 py-3 bg-white/15 border border-white/20 rounded-xl text-sm text-white
                       placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30
                       backdrop-blur-sm resize-none"
          />

          <div className="flex items-center gap-3">
            <button
              onClick={activate}
              className="text-[11px] text-white/60 hover:text-white transition-colors flex items-center gap-1"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              換一個主題
            </button>

            {answer.trim() && (
              <button
                onClick={handleSubmit}
                className="ml-auto text-[11px] text-white/90 bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full
                           transition-all font-bold"
                style={FADE_IN}
              >
                確認
              </button>
            )}

            {showSkip && (
              <button
                onClick={handleClose}
                className="text-[11px] text-white/80 bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full
                           transition-all flex items-center gap-1"
                style={FADE_IN}
              >
                跳過此環節
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
