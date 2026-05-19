import { useState } from 'react';
import { 
  Upload, 
  Mic, 
  Megaphone, 
  ShieldCheck, 
  ArrowRight,
  Plus,
  PlayCircle,
  MessageSquare,
  Users
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

export default function PastorAdmin() {
  const [activeTab, setActiveTab] = useState<'events'|'media'|'messages'>('events');

  return (
    <div className="space-y-12">
      <header className="flex items-end justify-between border-b border-[#5A5A40]/10 pb-8">
        <div>
          <p className="text-[#5A5A40]/60 text-xs font-semibold tracking-widest uppercase mb-2">Resident Pastor's Command Centre</p>
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setActiveTab('events')}
              className={cn(
                "text-3xl font-serif font-medium transition-all leading-none",
                activeTab === 'events' ? "text-[#1a1a1a]" : "text-gray-300 hover:text-gray-400"
              )}
            >
              Convoys & Events
            </button>
            <button 
              onClick={() => setActiveTab('media')}
              className={cn(
                "text-3xl font-serif font-medium transition-all leading-none",
                activeTab === 'media' ? "text-[#1a1a1a]" : "text-gray-300 hover:text-gray-400"
              )}
            >
              Audio Hub
            </button>
            <button 
              onClick={() => setActiveTab('messages')}
              className={cn(
                "text-3xl font-serif font-medium transition-all leading-none",
                activeTab === 'messages' ? "text-[#1a1a1a]" : "text-gray-300 hover:text-gray-400"
              )}
            >
              Special Messages
            </button>
          </div>
        </div>
        
        <button className="flex items-center gap-2 bg-[#1a1a1a] text-white px-6 py-3 rounded-2xl text-sm font-medium hover:bg-black transition-all">
          <Upload className="w-4 h-4" /> 
          {activeTab === 'media' ? 'Upload Sermon' : 'Publish Entry'}
        </button>
      </header>

      {activeTab === 'events' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h4 className="font-serif text-xl">Active Publications</h4>
            {[1, 2].map((i) => (
              <div key={i} className="bg-white border border-[#5A5A40]/10 rounded-3xl overflow-hidden flex h-40">
                <div className="w-32 bg-[#5A5A40]/10 flex items-center justify-center overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-1544427914-1f7c75cd3e19?q=80&w=400&h=400&auto=format&fit=crop`} className="w-full h-full object-cover opacity-80" alt="Ev" />
                </div>
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <h5 className="font-serif text-lg leading-tight mb-2">Seven Days of Glory Conference</h5>
                    <p className="text-xs text-gray-500 line-clamp-2">A gathering of the eagles in Jalingo. Prepare your hearts for a fresh outpouring.</p>
                  </div>
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-[#5A5A40]/60">
                    <span>Published 2 days ago</span>
                    <button className="flex items-center gap-1 hover:text-[#5A5A40]">Edit <ArrowRight className="w-3 h-3" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <h4 className="font-serif text-xl">Event Performance</h4>
            <div className="p-8 bg-white border border-[#5A5A40]/10 rounded-[32px] space-y-8">
              <StatRow label="Event Clicks" value="1,240" />
              <StatRow label="Reminder Sets" value="482" />
              <StatRow label="Direct Shares" value="94" />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'media' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <MediaUploadCard />
           <MediaItem title="The Price of Purity" series="Youth Fire" />
           <MediaItem title="Grace for the Race" series="Communion Service" />
        </div>
      )}

      {activeTab === 'messages' && (
        <div className="max-w-4xl space-y-6">
           <div className="p-6 bg-white border border-[#5A5A40]/10 rounded-3xl flex items-center justify-between">
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                 <AlertCircleIcon className="w-6 h-6" />
               </div>
               <div>
                 <h5 className="font-medium text-sm">Critical Care Flag: Brother Yusuf</h5>
                 <p className="text-xs text-gray-500">Escalated by Media Dept. Unit Head: "Severe health challenges reported."</p>
               </div>
             </div>
             <button className="bg-[#5A5A40] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-[#5A5A40]/20">
               Open Private Chat
             </button>
           </div>
        </div>
      )}
    </div>
  );
}

function AlertCircleIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  );
}

function StatRow({ label, value }: any) {
  return (
    <div className="flex items-center justify-between border-b border-gray-50 pb-4 last:border-0 last:pb-0">
      <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{label}</span>
      <span className="text-2xl font-serif font-medium">{value}</span>
    </div>
  );
}

function MediaUploadCard() {
  return (
    <div className="border-2 border-dashed border-[#5A5A40]/20 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4 hover:bg-[#5A5A40]/5 transition-colors cursor-pointer">
       <div className="w-12 h-12 bg-[#5A5A40]/10 rounded-full flex items-center justify-center text-[#5A5A40]">
         <Plus className="w-6 h-6" />
       </div>
       <p className="text-sm font-medium">Click to upload .mp3 <br/><span className="text-xs text-gray-400 font-normal">Max file size 50MB</span></p>
    </div>
  );
}

function MediaItem({ title, series }: any) {
  return (
    <div className="bg-white border border-[#5A5A40]/10 rounded-3xl p-6 flex flex-col justify-between group cursor-pointer hover:shadow-xl transition-all">
       <div className="flex items-center justify-between mb-8">
         <PlayCircle className="w-8 h-8 text-[#5A5A40] opacity-40 group-hover:opacity-100 transition-opacity" />
         <span className="text-[9px] font-bold uppercase tracking-widest bg-gray-100 px-2 py-1 rounded">Audio</span>
       </div>
       <div>
         <h5 className="font-serif text-lg mb-1">{title}</h5>
         <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{series}</p>
       </div>
    </div>
  );
}
