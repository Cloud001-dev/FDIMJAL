import { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Download, 
  Trash2, 
  Headphones, 
  Music, 
  CheckCircle2, 
  Search,
  ArrowRight,
  Clock,
  User,
  ShieldCheck,
  X
} from 'lucide-react';
import { db, Sermon } from '../../lib/db';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'react-hot-toast';

// Mock Sermon Data
const RECENT_SERMONS: Sermon[] = [
  {
    title: "The Architecture of Faith",
    pastor: "Resident Pastor",
    date: "May 18, 2026",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "45:30",
    isDownloaded: 0
  },
  {
    title: "Deep Waters: Spiritual Maturity",
    pastor: "Resident Pastor",
    date: "May 11, 2026",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "1:12:15",
    isDownloaded: 0
  },
  {
    title: "The Power of Persistent Prayer",
    pastor: "Resident Pastor",
    date: "May 04, 2026",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "58:20",
    isDownloaded: 0
  }
];

export default function AudioLibrary() {
  const [activeTab, setActiveTab] = useState<'all' | 'downloads'>('all');
  const [downloadedSermons, setDownloadedSermons] = useState<Sermon[]>([]);
  const [currentPlaying, setCurrentPlaying] = useState<Sermon | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<Record<string, number>>({});
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    loadDownloads();
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, audioUrl]);

  useEffect(() => {
    if (currentPlaying?.localBlob) {
      const url = URL.createObjectURL(currentPlaying.localBlob);
      setAudioUrl(url);
      return () => URL.revokeObjectURL(url);
    } else if (currentPlaying) {
      setAudioUrl(currentPlaying.url);
    } else {
      setAudioUrl(null);
    }
  }, [currentPlaying]);

  const loadDownloads = async () => {
    const all = await db.sermons.where('isDownloaded').equals(1).toArray();
    setDownloadedSermons(all);
  };

  const handleDownload = async (sermon: Sermon) => {
    if (downloadProgress[sermon.url]) return;

    try {
      setDownloadProgress(prev => ({ ...prev, [sermon.url]: 10 }));
      
      const response = await fetch(sermon.url);
      if (!response.ok) throw new Error('Download failed');
      
      const reader = response.body?.getReader();
      const contentLength = +(response.headers.get('Content-Length') || 0);
      
      let receivedLength = 0;
      const chunks = [];
      
      while(true) {
        const { done, value } = await reader!.read();
        if (done) break;
        chunks.push(value);
        receivedLength += value.length;
        if (contentLength) {
          setDownloadProgress(prev => ({ 
            ...prev, 
            [sermon.url]: Math.round((receivedLength / contentLength) * 100) 
          }));
        }
      }

      const blob = new Blob(chunks);
      
      await db.sermons.add({
        ...sermon,
        isDownloaded: 1,
        localBlob: blob,
        size: blob.size
      } as any);

      setDownloadProgress(prev => {
        const next = { ...prev };
        delete next[sermon.url];
        return next;
      });

      toast.success('Sermon downloaded for offline use');
      loadDownloads();
    } catch (error) {
      console.error(error);
      toast.error('Failed to download sermon');
    }
  };

  const handleDelete = async (id: number) => {
    await db.sermons.delete(id);
    toast.success('Deleted from local storage');
    loadDownloads();
  };

  const playSermon = (sermon: Sermon) => {
    if (currentPlaying?.url === sermon.url) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentPlaying(sermon);
      setIsPlaying(true);
    }
  };

  return (
    <div className="space-y-8 lg:space-y-10">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-white/5 pb-8 lg:pb-10 gap-6">
        <div className="flex items-center gap-6 lg:gap-10 overflow-x-auto scrollbar-hide pb-2 lg:pb-0">
          <button 
            onClick={() => setActiveTab('all')}
            className={cn(
              "text-3xl lg:text-5xl font-serif italic font-bold transition-all pr-4 whitespace-nowrap",
              activeTab === 'all' ? "text-white" : "text-slate-700 hover:text-slate-500"
            )}
          >
            Audio Archive
          </button>
          <button 
            onClick={() => setActiveTab('downloads')}
            className={cn(
              "text-3xl lg:text-5xl font-serif italic font-bold transition-all whitespace-nowrap",
              activeTab === 'downloads' ? "text-white" : "text-slate-700 hover:text-slate-500"
            )}
          >
            Downloads
          </button>
        </div>

        <div className="relative group w-full lg:w-64">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-amber-500 transition-colors" />
           <input 
             type="text" 
             placeholder="Find a sermon..." 
             className="w-full bg-white/5 border border-white/10 px-10 py-3 lg:py-4 rounded-xl lg:rounded-2xl text-xs font-bold focus:outline-none focus:border-amber-500/50 transition-all"
           />
        </div>
      </header>

      {activeTab === 'all' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {RECENT_SERMONS.map((sermon, idx) => {
            const isLocal = downloadedSermons.some(d => d.url === sermon.url);
            const progress = downloadProgress[sermon.url];
            
            return (
              <SermonCard 
                key={idx}
                sermon={sermon}
                isDownloaded={isLocal}
                downloadProgress={progress}
                onDownload={() => handleDownload(sermon)}
                onPlay={() => playSermon(sermon)}
                isPlaying={isPlaying && currentPlaying?.url === sermon.url}
              />
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {downloadedSermons.length > 0 ? (
            downloadedSermons.map((sermon) => (
              <SermonCard 
                key={sermon.id}
                sermon={sermon}
                isDownloaded={true}
                onDelete={() => handleDelete(sermon.id!)}
                onPlay={() => playSermon(sermon)}
                isPlaying={isPlaying && currentPlaying?.url === sermon.url}
              />
            ))
          ) : (
            <div className="col-span-full py-20 text-center space-y-6">
              <div className="w-20 h-20 bg-slate-900 border border-white/5 rounded-full flex items-center justify-center mx-auto mb-8">
                <Music className="w-10 h-10 text-slate-700" />
              </div>
              <h3 className="text-3xl font-serif italic text-white">No downloads yet.</h3>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-bold leading-relaxed max-w-sm mx-auto">
                Download sermons to listen to them anytime, even when the spirit leads you where the connection is weak.
              </p>
              <button 
                onClick={() => setActiveTab('all')}
                className="text-amber-500 text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-2 mx-auto hover:gap-4 transition-all"
              >
                Browse Archive <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Persistent Player */}
      <AnimatePresence>
        {currentPlaying && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-6 right-6 lg:left-80 lg:right-10 z-30"
          >
            <div className="bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-2xl flex items-center gap-4 lg:gap-8">
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-amber-500 rounded-xl lg:rounded-2xl flex items-center justify-center text-slate-950 flex-shrink-0 shadow-lg shadow-amber-500/20">
                <Headphones className="w-6 h-6 lg:w-8 lg:h-8" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-white text-sm lg:text-lg font-serif italic font-bold truncate leading-none mb-1 lg:mb-2">{currentPlaying.title}</h4>
                <p className="text-slate-500 text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em]">{currentPlaying.pastor}</p>
              </div>

              <div className="flex items-center gap-4 lg:gap-8 pr-2 lg:pr-4">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 lg:w-14 lg:h-14 bg-white text-slate-950 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
                >
                  {isPlaying ? <Pause className="w-5 h-5 lg:w-6 lg:h-6 fill-current" /> : <Play className="w-5 h-5 lg:w-6 lg:h-6 fill-current ml-1" />}
                </button>
                <div className="hidden sm:block">
                   <div className="w-32 lg:w-48 h-1 bg-white/10 rounded-full relative overflow-hidden">
                     <motion.div 
                       initial={{ width: 0 }}
                       animate={{ width: isPlaying ? '100%' : '30%' }}
                       transition={{ duration: 180, ease: "linear" }}
                       className="absolute inset-y-0 left-0 bg-amber-500" 
                     />
                   </div>
                </div>
              </div>

              <button 
                onClick={() => setCurrentPlaying(null)}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5 lg:w-6 lg:h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <audio 
        ref={audioRef}
        src={audioUrl || ''} 
        onEnded={() => setIsPlaying(false)}
      />
    </div>
  );
}

function SermonCard({ 
  sermon, 
  isDownloaded, 
  downloadProgress, 
  onDownload, 
  onDelete,
  onPlay,
  isPlaying 
}: { 
  sermon: Sermon, 
  isDownloaded?: boolean, 
  downloadProgress?: number, 
  onDownload?: () => void,
  onDelete?: () => void,
  onPlay?: () => void,
  isPlaying?: boolean,
  key?: any
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bento-card border-white/5 p-6 lg:p-8 group relative overflow-hidden"
    >
      <div className="flex items-start justify-between mb-8">
        <div className="w-12 h-12 lg:w-14 lg:h-14 bg-white/5 border border-white/5 rounded-xl lg:rounded-2xl flex items-center justify-center text-slate-500 group-hover:text-amber-500 transition-colors">
          <Music className="w-6 h-6" />
        </div>
        
        <div className="flex items-center gap-2">
          {downloadProgress !== undefined ? (
            <div className="flex items-center gap-2 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20">
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{downloadProgress}%</span>
            </div>
          ) : isDownloaded ? (
            <div className="flex items-center gap-2 text-emerald-500/60 font-black text-[9px] uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5" /> Offline
            </div>
          ) : null}
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-xl lg:text-2xl font-serif italic font-bold text-white mb-2 group-hover:text-amber-500 transition-colors leading-tight">
          {sermon.title}
        </h3>
        <div className="flex items-center gap-4 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
           <span className="flex items-center gap-1.5"><User className="w-3 h-3" /> {sermon.pastor}</span>
           <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {sermon.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-white/5">
        <button 
          onClick={onPlay}
          className="flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:text-amber-500 transition-colors"
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          {isPlaying ? 'Pause Sermon' : 'Listen Now'}
        </button>

        <div className="flex items-center gap-2">
          {!isDownloaded ? (
            <button 
              onClick={onDownload}
              className="p-3 bg-white/5 border border-white/5 rounded-xl text-slate-400 hover:text-amber-500 hover:bg-white/10 transition-all"
              title="Download for offline"
            >
              <Download className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={onDelete}
              className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-red-500/40 hover:text-red-500 hover:bg-red-500/10 transition-all"
              title="Remove from downloads"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Progress visualizer overlay */}
      {downloadProgress !== undefined && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-500/10">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${downloadProgress}%` }}
            className="h-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
          />
        </div>
      )}
    </motion.div>
  );
}
