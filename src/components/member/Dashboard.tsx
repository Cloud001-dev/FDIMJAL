import { motion } from "motion/react";
import { 
  Flame, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Play, 
  MessageCircle, 
  Star,
  Quote,
  Compass
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useEffect, useState } from "react";
import BigStat from "./BigStat";
import PrayerTimer from "./PrayerTimer";

export default function MemberDashboard({ onNavigate }: { onNavigate?: (tab: string) => void }) {
  const [recommendation, setRecommendation] = useState<any>(null);
  const [isTimerOpen, setIsTimerOpen] = useState(false);

  return (
    <div className="space-y-8 lg:space-y-10">
      {/* Hero Welcome */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-white/5 pb-8 lg:pb-10 gap-4">
        <div>
          <p className="accent-amber text-[8px] lg:text-[10px] font-bold tracking-[0.3em] uppercase mb-2 lg:mb-3">Welcome Home, Believer</p>
          <h2 className="text-4xl lg:text-6xl font-serif font-bold italic leading-none">Your Secret Place</h2>
        </div>
        <div className="text-left hidden lg:block">
          <p className="text-4xl font-serif italic text-white/20">“Strength for the journey.”</p>
        </div>
      </section>

      {/* Quick Stats Grid - Top Bento Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        <BigStat 
          label="Altar Fire" 
          value="14" 
          unit="Streak" 
          icon={<Flame className="text-amber-500" />} 
          className="altar-fire-gradient"
        />
        <div className="bento-card">
          <h2 className="text-[10px] uppercase tracking-widest opacity-60 font-bold mb-4">Next Service</h2>
          <div className="text-center py-4">
            <p className="font-serif text-3xl italic mb-1">Bible Study</p>
            <p className="text-[10px] opacity-60 uppercase tracking-widest">Wednesday 5:00 PM</p>
          </div>
          <div className="bg-white/5 rounded-2xl p-4 flex justify-around items-center border border-white/5">
            <div><p className="text-xl font-bold">01</p><p className="text-[10px] opacity-50 uppercase font-bold tracking-tighter">Day</p></div>
            <div className="opacity-20">:</div>
            <div><p className="text-xl font-bold">04</p><p className="text-[10px] opacity-50 uppercase font-bold tracking-tighter">Hrs</p></div>
            <div className="opacity-20">:</div>
            <div><p className="text-xl font-bold">22</p><p className="text-[10px] opacity-50 uppercase font-bold tracking-tighter">Min</p></div>
          </div>
        </div>
        <div className="bento-card border-blue-500/30">
          <h2 className="text-[10px] uppercase tracking-widest opacity-60 font-bold mb-4">Daily Scripture</h2>
          <p className="font-serif italic text-lg leading-relaxed mb-4 text-slate-200">
            “The fire shall ever be burning upon the altar; it shall never go out.”
          </p>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Leviticus 6:13 (KJV)</p>
          <div className="mt-6 flex items-center gap-2">
            <span className="text-[9px] bg-blue-500/20 text-blue-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest">AI Suggestion</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Bento Column */}
        <div className="lg:col-span-8 space-y-4 lg:space-y-6">
          {/* AI Recommendation Card */}
          <section className="bento-card p-6 lg:p-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:scale-110 transition-transform">
              <Quote className="w-32 lg:w-48 h-32 lg:h-48" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6 lg:mb-8">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-amber-500">Pastoral recommendation</p>
              </div>

              <h3 className="text-2xl lg:text-4xl font-serif italic mb-6 lg:mb-8 leading-tight max-w-xl">
                “Trust in the Lord with all your heart, and do not lean on your own understanding.”
              </h3>

              <div className="space-y-4 mb-8 lg:mb-10">
                <div className="flex items-center gap-4 text-xs lg:text-sm text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500/40" />
                  <p>Meditate on His sovereignty in your current challenges.</p>
                </div>
                <div className="flex items-center gap-4 text-xs lg:text-sm text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500/40" />
                  <p>Sermon Series: <span className="text-slate-200">The Mystery of Faith</span></p>
                </div>
              </div>

              <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-amber-500 hover:translate-x-2 transition-transform">
                Read Proverbs 3:5-6 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Unit Consistency - Leadership Suite Preview */}
          <div className="bento-card">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-[10px] uppercase tracking-widest opacity-60 font-bold mb-6 italic">Unit Consistency (Choir Dept)</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <UnitStat label="Attendance" value="92%" sub="WK 42" color="bg-green-500/20 text-green-500" />
                  <UnitStat label="Members" value="18" sub="Assigned" color="bg-blue-500/20 text-blue-400" />
                  <UnitStat label="Follow-up" value="!" sub="Sis. Sarah" color="bg-red-500/20 text-red-500 border border-red-500/20" />
                  <UnitStat label="Care Note" value="+" sub="Add Log" color="bg-white/10 text-white" />
                </div>
              </div>
              <div className="text-right hidden md:block">
                <p className="text-[10px] font-bold accent-amber uppercase tracking-widest">Unit Head Privilege</p>
                <p className="text-[10px] opacity-40 uppercase tracking-widest mt-1">60-Sec Check-in active</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar Bento Column */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bento-card bg-amber-950/20 border-amber-500/20">
            <div>
              <h2 className="text-[10px] uppercase tracking-widest opacity-60 font-bold mb-8 italic">Latest Charge</h2>
              <div className="aspect-square rounded-[32px] bg-slate-900 mb-6 flex items-center justify-center border border-white/5 relative group overflow-hidden">
                <div className="absolute inset-0 bg-amber-500/5 group-hover:bg-amber-500/10 transition-colors" />
                <div className="w-20 h-20 rounded-full bg-amber-500 flex items-center justify-center pl-1 shadow-2xl shadow-amber-500/40 relative z-10 transition-transform group-hover:scale-110">
                  <Play className="w-8 h-8 fill-slate-950 text-slate-950" />
                </div>
              </div>
              <h3 className="font-serif text-2xl italic mb-1">The Mystery of Altar Fire</h3>
              <p className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-bold">Resident Pastor • 42 mins</p>
            </div>
            <button 
              onClick={() => onNavigate?.('audio')}
              className="w-full mt-8 py-4 bg-amber-500 text-slate-950 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-amber-400 transition-colors shadow-xl shadow-amber-500/20"
            >
              Listen & Download
            </button>
          </section>

          <section className="bento-card">
            <div>
              <h2 className="text-[10px] uppercase tracking-widest opacity-60 font-bold mb-4">Secret Place Timer</h2>
              <div className="flex items-center justify-center py-6 relative">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/5" />
                  <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="4" fill="transparent" strokeDasharray="351.8" strokeDashoffset="120" className="text-amber-500" strokeLinecap="round" />
                </svg>
                <div className="absolute text-2xl font-bold font-mono tracking-tighter">45:00</div>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button 
                onClick={() => setIsTimerOpen(true)}
                className="flex-1 py-3 bg-white/5 border border-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors"
              >
                Set Watch
              </button>
              <button className="flex-1 py-3 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amber-500/20 transition-colors">
                Log Journal
              </button>
            </div>
          </section>
        </div>
      </div>

      <PrayerTimer isOpen={isTimerOpen} onClose={() => setIsTimerOpen(false)} />
    </div>
  );
}

function UnitStat({ label, value, sub, color }: any) {
  return (
    <div className={cn("flex flex-col items-center gap-1 p-3 rounded-2xl border border-white/5 text-center", color)}>
      <div className="text-base font-black italic">{value}</div>
      <div className="text-[8px] opacity-60 uppercase font-black tracking-tighter">{sub}</div>
    </div>
  );
}

function EventCard({ title, time, loc, tag }: any) {
  return (
    <div className="bento-card p-6 border-white/5">
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-500/60 px-2 py-0.5 border border-amber-500/20 rounded-full mb-4 inline-block w-fit">
        {tag}
      </span>
      <h5 className="font-serif text-lg font-bold italic mb-3">{title}</h5>
      <div className="space-y-2">
        <p className="text-xs text-slate-400 flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-amber-500/40" /> {time}
        </p>
        <p className="text-xs text-slate-400 flex items-center gap-2">
          <Compass className="w-3.5 h-3.5 text-amber-500/40" /> {loc}
        </p>
      </div>
    </div>
  );
}
