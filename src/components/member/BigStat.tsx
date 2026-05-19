import { cn } from "../../lib/utils";

export default function BigStat({ label, value, unit, icon, className }: any) {
  return (
    <div className={cn("bento-card", className)}>
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/60">{label}</span>
          <div className="p-2 rounded-lg bg-white/5">{icon}</div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-black gradient-text">{value}</span>
          <span className="text-xs uppercase font-bold tracking-widest text-white/40">{unit}</span>
        </div>
      </div>
      <div className="mt-6 flex gap-1 h-8 items-end">
        {[20, 40, 60, 80, 50, 70, 90].map((h, i) => (
          <div 
            key={i} 
            className="flex-1 bg-amber-500/20 rounded-sm overflow-hidden relative"
          >
            <div 
              className="absolute bottom-0 w-full bg-amber-500 transition-all duration-500" 
              style={{ height: `${h}%`, opacity: (i + 1) / 7 }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
