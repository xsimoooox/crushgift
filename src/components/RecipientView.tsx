import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, Lock, MousePointer2 } from 'lucide-react';
import { GiftData } from '../lib/types';

const THEMES = {
  pink: {
    bg: 'bg-[#FFEBEE]',
    primary: 'text-[#FF3366]',
    border: 'border-[#FF3366]',
    shadow: 'shadow-[8px_8px_0px_0px_#FF3366]',
    progress: 'bg-[#FF3366]',
    icon: 'text-[#FF3366]',
    confetti: ['#FF3366', '#FFD1DA', '#FFD700', '#ffffff']
  },
  purple: {
    bg: 'bg-[#F3E5F5]',
    primary: 'text-[#9C27B0]',
    border: 'border-[#9C27B0]',
    shadow: 'shadow-[8px_8px_0px_0px_#9C27B0]',
    progress: 'bg-[#9C27B0]',
    icon: 'text-[#9C27B0]',
    confetti: ['#9C27B0', '#E1BEE7', '#FFD700', '#ffffff']
  },
  blue: {
    bg: 'bg-[#E3F2FD]',
    primary: 'text-[#3399FF]',
    border: 'border-[#3399FF]',
    shadow: 'shadow-[8px_8px_0px_0px_#3399FF]',
    progress: 'bg-[#3399FF]',
    icon: 'text-[#3399FF]',
    confetti: ['#3399FF', '#BBDEFB', '#FFD700', '#ffffff']
  }
};

export function RecipientView({ gift }: { gift: GiftData }) {
  const [clicks, setClicks] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const CLICKS_NEEDED = 7;

  const currentTheme = THEMES[gift.theme] || THEMES.pink;

  useEffect(() => {
    if (clicks >= CLICKS_NEEDED && !unlocked) {
      setUnlocked(true);
      
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: currentTheme.confetti
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: currentTheme.confetti
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [clicks, unlocked, currentTheme.confetti]);

  const handleTap = () => {
    if (unlocked) return;
    setClicks(c => c + 1);
    
    confetti({
      particleCount: 15,
      spread: 40,
      origin: { y: 0.6 },
      colors: [currentTheme.confetti[0], '#ffffff'],
      disableForReducedMotion: true,
      scalar: 0.8
    });
  };

  const progress = Math.min((clicks / CLICKS_NEEDED) * 100, 100);
  const heartScale = 1 + (clicks * 0.1);

  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-6 transition-colors duration-500 ${currentTheme.bg}`}>
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="lock"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            className="flex flex-col items-center max-w-sm w-full"
          >
            <div className="text-center mb-16 space-y-3">
              <motion.div 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex p-4 rounded-[24px] bg-white border-4 border-black mb-4 shadow-[4px_4px_0_0_#2D2D2D]"
              >
                <Lock className={`w-8 h-8 ${currentTheme.icon}`} />
              </motion.div>
              <h2 className="text-4xl font-black text-[#2D2D2D] uppercase tracking-tighter">HEY {gift.to}!</h2>
              <p className="text-gray-600 font-bold uppercase text-xs tracking-widest">A secret message awaits...</p>
            </div>

            <div className="relative group cursor-pointer select-none" onClick={handleTap}>
              <motion.div
                animate={{ scale: heartScale }}
                whileTap={{ scale: heartScale * 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="relative z-10 p-8"
              >
                <Heart 
                  className={`w-32 h-32 ${currentTheme.icon} drop-shadow-[0_8px_0_rgba(0,0,0,0.2)]`} 
                  fill="currentColor"
                  strokeWidth={2}
                />
              </motion.div>
            </div>

            <div className="mt-16 w-full space-y-4 bg-white p-6 rounded-[32px] border-4 border-black shadow-[8px_8px_0_0_#2D2D2D]">
              <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest">
                <span className="text-[#2D2D2D] flex items-center gap-2 text-xs">
                  <MousePointer2 className="w-5 h-5 fill-current" />
                  Tap to open
                </span>
                <span className={currentTheme.primary}>{clicks} / {CLICKS_NEEDED}</span>
              </div>
              <div className="h-4 w-full bg-[#F5F5F5] border-2 border-black rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className={`h-full ${currentTheme.progress} rounded-r-full`}
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 20, delay: 0.2 }}
            className={`bg-white max-w-lg w-full p-8 sm:p-10 rounded-[40px] border-4 border-black ${currentTheme.shadow} relative overflow-hidden`}
          >
            <div className="absolute top-4 left-4 right-4 flex justify-between">
              <div className="w-4 h-4 rounded-full bg-black"></div>
              <div className="w-4 h-4 rounded-full bg-black"></div>
            </div>
            
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", delay: 0.5, bounce: 0.6 }}
              className={`w-20 h-20 rounded-[24px] border-4 border-black flex items-center justify-center mt-6 mb-8 mx-auto ${currentTheme.bg}`}
            >
              <Heart className={`w-10 h-10 ${currentTheme.primary}`} fill="currentColor" />
            </motion.div>

            <h3 className="text-center text-gray-500 font-bold uppercase text-xs tracking-widest mb-6">
              A MESSAGE FOR <span className="text-[#2D2D2D] font-black">{gift.to}</span>
            </h3>

            <div className="bg-[#F8F9FA] border-2 border-black rounded-3xl p-6 text-center shadow-[4px_4px_0_0_#2D2D2D] mb-8">
              <p className="text-2xl sm:text-3xl font-black text-[#2D2D2D] leading-tight whitespace-pre-wrap">
                {gift.message}
              </p>
            </div>

            <div className="text-center">
              <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-2">Sent By</p>
              <p className={`text-2xl font-black uppercase tracking-tighter ${currentTheme.primary}`}>
                {gift.isAnonymous ? "Secret Admirer 🤫" : gift.sender || "Anonymous"}
              </p>
            </div>

            <div className="mt-12 text-center">
              <button 
                onClick={() => window.location.hash = ''} 
                className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-[#2D2D2D] transition-colors border-b-2 border-transparent hover:border-[#2D2D2D] pb-1"
              >
                Create your own
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
