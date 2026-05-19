import React from "react";
import { useAuth } from "../../hooks/useAuth";
import { motion } from "motion/react";
import { Compass, ShieldCheck, HeartPulse, Zap } from "lucide-react";

export default function LoginPage() {
  const { signIn } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 grid lg:grid-cols-2 selection:bg-amber-500/20">
      {/* Left Plate: Art/Atmosphere */}
      <div className="hidden lg:flex relative bg-slate-900 items-center justify-center overflow-hidden border-r border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.1),transparent_70%)]" />
        
        <div className="relative z-10 text-white p-16 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-8xl leading-[0.85] mb-10 font-bold italic tracking-tighter">
              Raising a people,<br />pleasing to the<br /><span className="gradient-text">Father.</span>
            </h2>
            <p className="text-amber-500/60 tracking-[0.3em] uppercase font-black text-[10px] mb-16">
              The Father’s Delight International Ministry
            </p>
            
            <div className="grid grid-cols-2 gap-x-12 gap-y-10">
              <Feature icon={<HeartPulse className="text-amber-500" />} title="Spiritual Vitality" desc="Monitor your daily fire and walk with the Spirit." />
              <Feature icon={<ShieldCheck className="text-amber-500" />} title="Privacy First" desc="Encrypted prayer logs and personal journal." />
              <Feature icon={<Zap className="text-amber-500" />} title="Real-time Edification" desc="Instant access to sermons and pastoral charges." />
              <Feature icon={<Compass className="text-amber-500" />} title="Guided Growth" desc="AI-driven scriptural recommendations." />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Plate: Form */}
      <div className="flex flex-col items-center justify-center p-8 lg:p-24 bg-slate-950">
        {/* Mobile Logo */}
        <div className="lg:hidden mb-12 flex flex-col items-center">
          <p className="text-amber-500 font-black uppercase tracking-[0.4em] text-[10px] mb-2">The Father’s Delight</p>
          <div className="w-1 h-8 bg-amber-500/20" />
        </div>
        
        <div className="w-full max-w-sm">
          <div className="mb-12 lg:mb-16 text-center lg:text-left">
            <div className="w-16 h-16 bg-amber-500 shadow-2xl shadow-amber-500/40 rounded-2xl flex items-center justify-center text-slate-950 mb-8 mx-auto lg:ml-0">
              <Compass className="w-8 h-8" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-serif font-bold italic text-white mb-3 lg:mb-4">Welcome Home</h1>
            <p className="text-slate-500 text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] lg:tracking-widest">Access your digital spiritual workspace.</p>
          </div>

          <button
            onClick={signIn}
            className="w-full flex items-center justify-center gap-4 bg-white text-slate-950 py-5 rounded-2xl hover:bg-amber-500 transition-all active:scale-[0.98] font-black uppercase tracking-widest text-xs"
          >
            <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
            <span>Continue with Google</span>
          </button>

          <p className="mt-12 text-[10px] text-slate-600 text-center leading-relaxed font-bold uppercase tracking-widest">
            By signing in, you agree to the FDIM Digital Companion <br />
            <span className="text-amber-500/40 cursor-pointer">Terms of Growth</span> and <span className="text-amber-500/40 cursor-pointer">Privacy Covenant</span>.
          </p>
        </div>
      </div>
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="space-y-2">
      <div className="text-white/80">{icon}</div>
      <h3 className="font-medium text-sm">{title}</h3>
      <p className="text-[11px] text-white/40 leading-relaxed">{desc}</p>
    </div>
  );
}
