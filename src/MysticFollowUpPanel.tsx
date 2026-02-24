import { useState } from 'react';
import type { MysticFollowUpPanelProps } from './types';

const FADE_IN = { animation: 'mysticOrbFadeIn 0.8s ease-out' };

/**
 * MysticFollowUpPanel — shown during loading/waiting state.
 *
 * Displays an AI-generated follow-up question based on the user's first answer.
 * Self-contained: handles its own answer input and submit/skip.
 */
export function MysticFollowUpPanel({ followUp, onSubmit, onSkip }: MysticFollowUpPanelProps) {
  const [answer, setAnswer] = useState('');

  const handleAction = () => {
    if (answer.trim()) {
      onSubmit(answer.trim());
    } else {
      onSkip();
    }
  };

  return (
    <>
      <style>{`
        @keyframes mysticOrbFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div
        className={`w-full max-w-lg rounded-2xl p-5 space-y-3 bg-gradient-to-br ${followUp.color} text-white shadow-xl`}
        style={FADE_IN}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">{followUp.icon}</span>
          <span className="text-xs font-bold opacity-80">{followUp.themeName} — 延伸</span>
        </div>

        <p className="text-sm font-medium leading-relaxed opacity-95">
          {followUp.question}
        </p>

        <div className="flex gap-2">
          <textarea
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            placeholder="隨意聊聊...也可以跳過"
            rows={2}
            className="flex-1 px-3 py-2 bg-white/15 border border-white/20 rounded-xl text-sm text-white
                       placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30
                       backdrop-blur-sm resize-none"
          />
          <div className="flex flex-col gap-1.5 shrink-0">
            <button
              onClick={handleAction}
              className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-bold transition-all"
            >
              {answer.trim() ? '送出' : '跳過'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
