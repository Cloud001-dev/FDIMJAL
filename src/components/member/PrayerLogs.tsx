import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  MessageCircle,
  Hash,
  Lock,
  ArrowUpRight
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function PrayerLogs() {
  const [activeSubTab, setActiveSubTab] = useState<'journal'|'answered'>('journal');

  return (
    <div className="space-y-6 lg:space-y-10">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-white/5 pb-8 lg:pb-10 gap-6">
        <div className="flex items-center gap-6 lg:gap-10 overflow-x-auto scrollbar-hide pb-2 lg:pb-0">
          <button 
            onClick={() => setActiveSubTab('journal')}
            className={cn(
              "text-3xl lg:text-5xl font-serif italic font-bold transition-all pr-4 whitespace-nowrap",
              activeSubTab === 'journal' ? "text-white" : "text-slate-700 hover:text-slate-500"
            )}
          >
            Daily Logs
          </button>
          <button 
            onClick={() => setActiveSubTab('answered')}
            className={cn(
              "text-3xl lg:text-5xl font-serif italic font-bold transition-all whitespace-nowrap",
              activeSubTab === 'answered' ? "text-white" : "text-slate-700 hover:text-slate-500"
            )}
          >
            Faith Archive
          </button>
        </div>

        <button className="flex items-center justify-center gap-3 bg-amber-500 text-slate-950 px-6 lg:px-8 py-3 lg:py-4 rounded-xl lg:rounded-2xl text-[10px] lg:text-xs font-black uppercase tracking-widest hover:bg-amber-400 transition-all shadow-xl shadow-amber-500/20 active:scale-95 w-full lg:w-auto">
          <Plus className="w-4 h-4 stroke-[3px]" /> New Reflection
        </button>
      </header>

      {/* Security Banner */}
      <div className="bg-amber-500/5 border border-amber-500/10 p-4 lg:p-6 rounded-2xl lg:rounded-3xl flex items-center gap-4 text-amber-500/60">
        <Lock className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0" />
        <p className="text-[8px] lg:text-[10px] font-black uppercase tracking-[0.2em] leading-relaxed">Covenant Secrecy: End-to-end encrypted spiritual journal</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="wait">
          {activeSubTab === 'journal' ? (
            <div className="contents">
              <JournalCard 
                type="prophecy" 
                date="18 May, 2026" 
                content="A season of harvest is coming to the Jalingo land. I saw fields of gold in my dream last night."
              />
              <JournalCard 
                type="reflection" 
                date="16 May, 2026" 
                content="Peace that passes understanding. I need to focus more on silence during my 5 AM watch."
              />
              <JournalCard 
                type="prayer_point" 
                date="15 May, 2026" 
                content="Wisdom for the new project. Lord, grant me the tongue of the learned."
              />
            </div>
          ) : (
            <div className="contents text-center py-32 col-span-full">
              <div className="max-w-sm mx-auto space-y-6">
                <div className="w-20 h-20 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-8 border border-amber-500/20">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-serif italic text-white">The archive is waiting.</h3>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold leading-relaxed">
                  Keep logging your walk. When the answer manifest, move it here to build your monument of faith.
                </p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function JournalCard({ type, date, content }: any) {
  const typeStyles: any = {
    prophecy: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    reflection: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    prayer_point: "bg-orange-500/10 text-orange-400 border-orange-500/20"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bento-card border-white/5 group h-full"
    >
      <div>
        <div className="flex items-center justify-between mb-8">
          <span className={cn("text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full border", typeStyles[type])}>
            {type.replace('_', ' ')}
          </span>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{date}</span>
        </div>
        
        <p className="text-slate-200 text-lg font-serif italic leading-relaxed mb-10 group-hover:text-white transition-colors">
          “{content}”
        </p>
      </div>

      <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-auto">
        <button className="flex items-center gap-2 text-[10px] uppercase font-black tracking-widest text-slate-600 hover:text-amber-500 transition-colors">
          <MessageCircle className="w-3.5 h-3.5" /> Revisit
        </button>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-white/5 rounded-xl hover:bg-amber-500 hover:text-slate-950">
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
