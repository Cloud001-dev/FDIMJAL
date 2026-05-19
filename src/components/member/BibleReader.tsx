import { useState, useMemo } from 'react';
import { 
  Search, 
  Settings, 
  Share2, 
  Highlighter, 
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Book as BookIcon,
  X,
  ChevronDown
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const OT_BOOKS = ["Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges", "Ruth", "1 Samuel", "2 Samuel", "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles", "Ezra", "Nehemiah", "Esther", "Job", "Psalms", "Proverbs", "Ecclesiastes", "Song of Solomon", "Isaiah", "Jeremiah", "Lamentations", "Ezekiel", "Daniel", "Hosea", "Joel", "Amos", "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah", "Malachi"];
const NT_BOOKS = ["Matthew", "Mark", "Luke", "John", "Acts", "Romans", "1 Corinthians", "2 Corinthians", "Galatians", "Ephesians", "Philippians", "Colossians", "1 Thessalonians", "2 Thessalonians", "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews", "James", "1 Peter", "2 Peter", "1 John", "2 John", "3 John", "Jude", "Revelation"];

export default function BibleReader() {
  const [selectedBook, setSelectedBook] = useState("Psalms");
  const [chapter, setChapter] = useState(23);
  const [version, setVersion] = useState('KJV');
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [navView, setNavView] = useState<'books' | 'chapters'>('books');
  const [tempBook, setTempBook] = useState<string | null>(null);
  
  const books = useMemo(() => [...OT_BOOKS, ...NT_BOOKS], []);

  const openNav = () => {
    setNavView('books');
    setTempBook(null);
    setIsNavOpen(true);
  };

  const handleBookSelect = (book: string) => {
    setTempBook(book);
    setNavView('chapters');
  };

  const handleChapterSelect = (ch: number) => {
    if (tempBook) {
      setSelectedBook(tempBook);
      setChapter(ch);
      setIsNavOpen(false);
    }
  };
  
  // Real implementaton would fetch from an API or local JSON
  const psalms23 = [
    "The Lord is my shepherd; I shall not want.",
    "He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
    "He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake.",
    "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
    "Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.",
    "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the Lord for ever."
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] space-y-6 lg:space-y-8">
      {/* Bible Header/Nav */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3 lg:gap-4 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
          <div className="relative group flex-shrink-0">
            <button 
              onClick={openNav}
              className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 lg:px-6 py-2 lg:py-3 rounded-xl lg:rounded-2xl text-xs lg:text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-colors whitespace-nowrap group"
            >
              <BookIcon className="w-4 h-4 text-amber-500" />
              {selectedBook} {chapter}
              <ChevronDown className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
          
          <div className="h-6 w-[1px] bg-white/10 mx-1 lg:mx-2 flex-shrink-0" />
          
          <div className="flex bg-white/5 border border-white/5 rounded-xl p-1 flex-shrink-0">
            {['KJV', 'AMP', 'NIV'].map((v) => (
              <button 
                key={v} 
                onClick={() => setVersion(v)}
                className={cn(
                  "px-3 lg:px-4 py-1.5 lg:py-2 text-[8px] lg:text-[10px] font-black rounded-lg transition-all uppercase tracking-widest", 
                  version === v ? "bg-amber-500 text-slate-950 shadow-lg" : "text-slate-400 hover:text-slate-200"
                )}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 lg:gap-3 ml-auto lg:ml-0">
          <button className="p-2 lg:p-3 bg-white/5 border border-white/5 rounded-xl text-slate-400 hover:text-amber-500 transition-all">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 lg:p-3 bg-white/5 border border-white/5 rounded-xl text-slate-400 hover:text-amber-500 transition-all">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Reader Area */}
      <div className="flex-1 bento-card p-8 lg:p-16 overflow-y-auto relative border-white/5 min-h-0">
        <div className="max-w-2xl mx-auto space-y-8 lg:space-y-12">
          <div className="text-center space-y-4 mb-12 lg:mb-20">
             <h2 className="text-4xl lg:text-6xl tracking-tight leading-none mb-4 font-serif italic text-white">{selectedBook} {chapter}</h2>
             <p className="text-[8px] lg:text-[10px] font-sans font-black tracking-[0.4em] uppercase text-amber-500/40 px-4">
               {version === 'KJV' ? 'King James Version' : version === 'AMP' ? 'Amplified Bible' : 'New International Version'}
             </p>
          </div>

          <div className="text-xl lg:text-2xl font-serif italic leading-[1.8] text-slate-200 space-y-8 lg:space-y-10">
            {psalms23.map((text, i) => (
              <Verse key={i} number={i + 1} text={text} />
            ))}
          </div>
          
          <div className="pt-16 lg:pt-24 text-center">
            <button className="text-amber-500/40 hover:text-amber-500 transition-colors text-[10px] lg:text-xs font-bold uppercase tracking-[0.3em]">
              Tap verse to highlight or comment
            </button>
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <footer className="flex flex-col lg:flex-row items-center justify-between pt-4 gap-6">
        <div className="flex w-full lg:w-auto items-center justify-between lg:justify-start gap-3">
          <button className="flex items-center gap-3 text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-amber-500 transition-all text-left">
            <ChevronLeft className="w-4 h-4" /> Psalms 22
          </button>
          
          <div className="lg:hidden h-4 w-[1px] bg-white/10" />

          <button className="flex lg:hidden items-center gap-3 text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-amber-500 transition-all text-right">
            Psalms 24 <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex items-center gap-3 lg:gap-4 order-first lg:order-none">
          <button className="p-3 lg:p-4 bg-white/5 border border-white/5 rounded-full text-slate-500 hover:text-amber-500 transition-all hover:scale-110 active:scale-95">
            <Highlighter className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>
          <button className="p-3 lg:p-4 bg-white/5 border border-white/5 rounded-full text-slate-500 hover:text-amber-500 transition-all hover:scale-110 active:scale-95">
            <MessageSquare className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>
          <button className="p-3 lg:p-4 bg-white/5 border border-white/5 rounded-full text-slate-500 hover:text-amber-500 transition-all hover:scale-110 active:scale-95">
            <Share2 className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>
        </div>

        <button className="hidden lg:flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-amber-500 transition-all text-right">
          Psalms 24 <ChevronRight className="w-4 h-4" />
        </button>
      </footer>

      {/* Navigation Modal */}
      <AnimatePresence>
        {isNavOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 lg:p-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNavOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className="p-8 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <button 
                    onClick={() => setNavView('books')}
                    className={cn(
                      "text-2xl font-serif italic font-bold transition-colors",
                      navView === 'books' ? "text-amber-500" : "text-slate-500 hover:text-white"
                    )}
                  >
                    Books
                  </button>
                  {tempBook && (
                    <>
                      <div className="w-1 h-1 rounded-full bg-slate-800" />
                      <button 
                         className="text-2xl font-serif italic font-bold text-amber-500"
                      >
                        {tempBook}
                      </button>
                    </>
                  )}
                </div>
                <button 
                  onClick={() => setIsNavOpen(false)}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors group"
                >
                  <X className="w-5 h-5 text-slate-500 group-hover:text-white" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 lg:p-12">
                {navView === 'books' ? (
                  <div className="space-y-12">
                    <section>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 mb-8 ml-4">The Old Covenant</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                        {OT_BOOKS.map(b => (
                          <button 
                            key={b}
                            onClick={() => handleBookSelect(b)}
                            className={cn(
                              "p-4 bg-white/5 border border-white/5 rounded-2xl text-xs font-bold uppercase tracking-widest hover:border-amber-500/50 hover:bg-amber-500/5 transition-all text-left",
                              selectedBook === b ? "border-amber-500 bg-amber-500/10 text-amber-500" : "text-slate-400"
                            )}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 mb-8 ml-4">The New Covenant</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                        {NT_BOOKS.map(b => (
                          <button 
                            key={b}
                            onClick={() => handleBookSelect(b)}
                            className={cn(
                              "p-4 bg-white/5 border border-white/5 rounded-2xl text-xs font-bold uppercase tracking-widest hover:border-amber-500/50 hover:bg-amber-500/5 transition-all text-left",
                              selectedBook === b ? "border-amber-500 bg-amber-500/10 text-amber-500" : "text-slate-400"
                            )}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </section>
                  </div>
                ) : (
                  <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-12 gap-3">
                    {Array.from({ length: 50 }, (_, i) => i + 1).map(ch => (
                      <button 
                        key={ch}
                        onClick={() => handleChapterSelect(ch)}
                        className={cn(
                          "aspect-square flex items-center justify-center bg-white/5 border border-white/5 rounded-xl lg:rounded-2xl text-sm font-bold hover:border-amber-500/50 hover:bg-amber-500/10 transition-all",
                          selectedBook === tempBook && chapter === ch ? "border-amber-500 bg-amber-500/20 text-amber-500" : "text-slate-400"
                        )}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Verse({ number, text, selected }: { number: number, text: string, selected?: boolean, key?: any }) {
  return (
    <p className={cn(
      "relative group cursor-pointer transition-all hover:text-white",
      selected && "bg-amber-500/5 rounded-2xl px-4 -mx-4 py-6 text-white"
    )}>
      <span className="absolute -left-8 lg:-left-12 text-[10px] lg:text-xs font-sans font-black text-amber-500/20 select-none group-hover:text-amber-500/40 transition-colors italic">{number}</span>
      {text}
    </p>
  );
}
