import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../game/GameContext';
import { sfx } from '../utils/sound';
import { AlertCircle, Star } from 'lucide-react';
import { EVENTS_DB, EventChoice } from '../game/events';
import { haptics } from '../utils/haptics';

export const EventScreen = () => {
  const { state, dispatch } = useGame();
  const [resolved, setResolved] = useState(false);
  const [resolutionText, setResolutionText] = useState('');
  const [goldBefore, setGoldBefore] = useState<number | null>(null);
  const goldDelta = goldBefore === null ? 0 : state.gold - goldBefore;

  const eventDef = EVENTS_DB.find(e => e.id === state.activeEventId) || EVENTS_DB[0];

  const handleChoice = (choice: EventChoice) => {
    sfx.playPowerup();
    haptics.tap();
    setGoldBefore(state.gold);
    dispatch({ type: 'RESOLVE_EVENT_CHOICE', eventId: eventDef.id, choiceId: choice.id } as any);

    if (choice.resultText === 'GAMBLE_RESULT') {
      setResolutionText('Os dados foram lançados na mesa do apostador.');
    } else {
      setResolutionText(choice.resultText);
    }

    setResolved(true);
  };

  const handleLeave = () => {
    sfx.playClick();
    dispatch({ type: 'LEAVE_EVENT' });
  };

  return (
    <div className="absolute inset-0 bg-g-bg z-50 overflow-y-auto text-white font-sans">
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900/10 via-[#0a0a0f] to-black opacity-90" />
      <div className="relative min-h-full flex flex-col items-center justify-center px-5 py-10 sm:p-8">

      <AnimatePresence mode="wait">
        {!resolved ? (
          <motion.div
            key="choice"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="relative z-10 flex flex-col items-center max-w-2xl text-center"
          >
            <AlertCircle className="w-12 h-12 sm:w-16 sm:h-16 text-amber-500 mb-6 drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-serif uppercase tracking-widest text-amber-400 mb-4 drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              {eventDef.title}
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 font-mono leading-relaxed mb-8 sm:mb-10">
              {eventDef.flavorText}
            </p>

            <div className="flex flex-col w-full gap-4">
              {eventDef.choices.map((choice) => (
                <button
                  key={choice.id}
                  onClick={() => handleChoice(choice)}
                  className="p-4 sm:p-5 min-h-14 border border-amber-500/30 bg-amber-950/10 rounded-xl hover:bg-amber-900/30 hover:border-amber-400 transition-all font-mono text-left flex items-center justify-between"
                >
                  <span>
                    <span className="font-bold text-amber-300">{choice.label}</span>
                    <br />
                    <span className="text-xs sm:text-[13px] text-zinc-400 leading-snug">{choice.description}</span>
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="resolution"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 flex flex-col items-center max-w-2xl text-center"
          >
            <Star className="w-16 h-16 text-zinc-400 mb-6 animate-spin-slow" />
            {goldDelta !== 0 && (
              <motion.div
                initial={{ scale: 1.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 16, delay: 0.15 }}
                className={`mb-6 px-5 py-2 rounded-xl border-2 font-mono font-black text-2xl sm:text-3xl ${goldDelta > 0 ? 'border-g-gold text-g-gold bg-amber-950/30 shadow-[0_0_30px_rgba(212,175,55,0.35)]' : 'border-red-700 text-red-400 bg-red-950/30'}`}
              >
                {goldDelta > 0 ? '+' : '−'}${Math.abs(goldDelta)} ouro
              </motion.div>
            )}
            <p className="text-lg sm:text-2xl font-mono text-white mb-10 leading-relaxed font-bold tracking-wide sm:tracking-widest uppercase">
              {resolutionText}
            </p>

            <button
              onClick={handleLeave}
              className="px-8 py-4 border-2 border-white text-white font-black uppercase tracking-widest rounded-xl hover:bg-white hover:text-black transition-all"
            >
              Continuar a Jornada
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
};
