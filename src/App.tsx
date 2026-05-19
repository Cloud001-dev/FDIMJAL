import { useState, useEffect } from 'react';
import { 
  Flame, 
  BookOpen, 
  MessageSquare, 
  Users, 
  Calendar, 
  Music, 
  LayoutDashboard,
  LogOut,
  ChevronRight,
  Plus,
  Compass,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from './hooks/useAuth';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster } from 'react-hot-toast';

// Sub-components
import MemberDashboard from './components/member/Dashboard';
import BibleReader from './components/member/BibleReader';
import PrayerLogs from './components/member/PrayerLogs';
import AudioLibrary from './components/member/AudioLibrary';
import UnitManagement from './components/leader/UnitManagement';
import PastorAdmin from './components/pastor/AdminPanel';
import LoginPage from './components/auth/LoginPage';

export default function App() {
  const { user, profile, loading, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-950">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Compass className="w-12 h-12 text-amber-500 opacity-40" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  const role = profile?.role || 'MEMBER';

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'bible', label: 'In-built Bible', icon: BookOpen },
    { id: 'prayers', label: 'Prayer Journal', icon: MessageSquare },
    { id: 'audio', label: 'Audio Archive', icon: Music },
  ];

  if (role === 'UNIT_HEAD' || role === 'PASTOR') {
    menuItems.push({ id: 'units', label: 'Unit Suite', icon: Users });
  }

  if (role === 'PASTOR') {
    menuItems.push({ id: 'admin', label: 'Pastoral Center', icon: Music });
  }

  return (
    <div className="flex h-screen bg-slate-950 text-slate-50 overflow-hidden font-sans selection:bg-amber-500/20">
      <Toaster position="top-right" />
      
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-slate-950 p-6 border-r border-white/5 transition-transform duration-300 transform lg:relative lg:translate-x-0 lg:w-64",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="mb-12 flex items-center justify-between">
          <h1 className="font-serif text-2xl font-bold tracking-tight italic">
            FDIM <span className="text-slate-50/40 font-sans text-xs font-normal block tracking-[0.2em] uppercase mt-1">Digital Companion</span>
          </h1>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 space-y-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative",
                activeTab === item.id 
                  ? "text-amber-500 bg-amber-500/5 font-semibold" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-amber-500" : "text-slate-500 group-hover:text-slate-300")} />
              <span className="text-sm">{item.label}</span>
              {activeTab === item.id && (
                <motion.div layoutId="active-nav" className="absolute left-0 w-1 h-6 bg-amber-500 rounded-r-full" />
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <div className="bg-slate-900/50 rounded-2xl p-4 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-slate-950 font-bold overflow-hidden">
                {profile?.photoURL ? (
                  <img src={profile.photoURL} alt={profile.displayName} referrerPolicy="no-referrer" />
                ) : (
                  profile?.displayName?.charAt(0) || user.email?.charAt(0)
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{profile?.displayName || 'Believer'}</p>
                <p className="text-[10px] uppercase tracking-widest text-amber-500/60 font-bold">{role}</p>
              </div>
            </div>
          </div>
          
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors text-xs font-semibold uppercase tracking-wider"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative bg-slate-950">
        <header className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-xl px-4 lg:px-10 py-6 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2 bg-amber-500/10 px-3 lg:px-4 py-1.5 rounded-full border border-amber-500/20">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-[10px] lg:text-xs font-bold text-amber-500 uppercase tracking-widest">{profile?.growthStreak || 0} Day Fire</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 lg:gap-6">
            <div className="text-right">
              <p className="text-[9px] lg:text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Jalingo Matrix</p>
              <p className="text-xs lg:text-sm font-mono font-bold text-amber-500">00:53</p>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-10 max-w-[1400px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3, ease: "circOut" }}
            >
              {activeTab === 'dashboard' && <MemberDashboard onNavigate={setActiveTab} />}
              {activeTab === 'bible' && <BibleReader />}
              {activeTab === 'prayers' && <PrayerLogs />}
              {activeTab === 'audio' && <AudioLibrary />}
              {activeTab === 'units' && <UnitManagement role={role} uid={user.uid} />}
              {activeTab === 'admin' && <PastorAdmin />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
