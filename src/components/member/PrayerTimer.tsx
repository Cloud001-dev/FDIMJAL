import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Square, X, Flame } from 'lucide-react';

export default function PrayerTimer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [isActive, setIsActive] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-slate-900 border border-white/5 rounded-[48px] w-full max-w-md p-10 overflow-hidden relative shadow-2xl shadow-black"
          >
            <button 
              onClick={onClose}
              className="absolute top-8 right-8 p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors group"
            >
              <X className="w-5 h-5 text-slate-500 group-hover:text-white" />
            </button>

            <div className="text-center space-y-10">
              <div>
                <div className="w-20 h-20 bg-amber-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-amber-500/20">
                  <Flame className={isActive ? "w-10 h-10 text-amber-500 animate-pulse" : "w-10 h-10 text-slate-700"} />
                </div>
                <h3 className="text-3xl font-serif italic text-white">Secret Place Watch</h3>
                <p className="text-[10px] text-amber-500/40 uppercase tracking-[0.3em] font-black mt-2">Communion with the Father</p>
              </div>

              <div className="text-7xl font-mono font-bold tracking-tighter text-white">
                {formatTime(seconds)}
              </div>

              <div className="flex items-center justify-center gap-6">
                {isActive ? (
                  <button 
                    onClick={() => setIsActive(false)}
                    className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <Pause className="w-8 h-8 text-white fill-white" />
                  </button>
                ) : (
                  <button 
                    onClick={() => setIsActive(true)}
                    className="w-20 h-20 bg-amber-500 text-slate-950 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-amber-500/20"
                  >
                    <Play className="w-8 h-8 fill-slate-950 text-slate-950 ml-1" />
                  </button>
                )}
                
                <button 
                  onClick={() => {
                    setIsActive(false);
                    setSeconds(0);
                  }}
                  className="w-20 h-20 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center hover:bg-red-500/20 transition-colors"
                >
                  <Square className="w-6 h-6 fill-red-500" />
                </button>
              </div>

              <div className="pt-10 border-t border-white/5">
                <p className="text-[10px] text-slate-500 font-bold leading-relaxed uppercase tracking-[0.2em] italic max-w-[280px] mx-auto">
                  “But when you pray, go into your room, close the door and pray to your Father, who is unseen.”
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
