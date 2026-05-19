import { useState } from 'react';
import { 
  Users, 
  CheckCircle, 
  XCircle, 
  TrendingUp, 
  Clock, 
  AlertCircle,
  MoreVertical,
  Search,
  MessageSquare
} from 'lucide-react';
import { cn, formatDate } from '../../lib/utils';
import { motion } from 'motion/react';

export default function UnitManagement({ role, uid }: { role: string, uid: string }) {
  const [selectedUnit, setSelectedUnit] = useState('Choir');

  // Dummy unit data
  const units = ["Choir", "Ushers", "Protocols", "Media"];
  const members = [
    { id: '1', name: 'Sister Jane', lastAttendance: '2 sessions ago', status: 'Warning', streak: 0 },
    { id: '2', name: 'Brother David', lastAttendance: 'Active', status: 'Healthy', streak: 5 },
    { id: '3', name: 'Sister Amaka', lastAttendance: 'Active', status: 'Healthy', streak: 8 },
    { id: '4', name: 'Brother Yusuf', lastAttendance: 'Missing', status: 'SOS', streak: 0 },
  ];

  return (
    <div className="space-y-8">
      {/* Leadership Header */}
      <header className="flex items-end justify-between border-b border-[#5A5A40]/10 pb-8">
        <div>
          <p className="text-[#5A5A40]/60 text-xs font-semibold tracking-widest uppercase mb-2">Leadership Suite</p>
          <div className="flex items-center gap-6">
            {units.map((u) => (
              <button 
                key={u}
                onClick={() => setSelectedUnit(u)}
                className={cn(
                  "text-3xl font-serif font-medium transition-all leading-none",
                  selectedUnit === u ? "text-[#1a1a1a]" : "text-gray-300 hover:text-gray-400"
                )}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
        <button className="bg-[#1a1a1a] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-xl shadow-black/10">
          Record Attendance
        </button>
      </header>

      {/* Unit Insights */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <InsightCard label="Attendance" value="84%" sub="Active this week" />
        <InsightCard label="SOS Flags" value="2" sub="Immediate care needed" color="text-red-500" />
        <InsightCard label="Growth Trend" value="+12%" sub="Since last month" color="text-green-600" />
        <InsightCard label="Unit Size" value="24" sub="Registered members" />
      </div>

      {/* Member List */}
      <section className="bg-white rounded-[32px] border border-[#5A5A40]/10 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[#5A5A40]/5 flex items-center justify-between">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Filter members..." 
              className="pl-10 pr-4 py-2 bg-gray-50 rounded-xl text-sm border-none focus:ring-1 focus:ring-[#5A5A40]/20 w-64"
            />
          </div>
          <p className="text-xs text-gray-400 font-medium italic">Showing 4 of 24 members</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#fdfcfa] border-b border-[#5A5A40]/5">
              <tr>
                <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-[#5A5A40]/60">Member</th>
                <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-[#5A5A40]/60">Status</th>
                <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-[#5A5A40]/60">Last Presence</th>
                <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-[#5A5A40]/60">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#5A5A40]/5">
              {members.map((member) => (
                <tr key={member.id} className="hover:bg-[#5A5A40]/2 transition-colors group">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold font-mono">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium">{member.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <StatusBadge status={member.status} />
                  </td>
                  <td className="px-8 py-4 text-xs text-gray-500 font-mono">
                    {member.lastAttendance}
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-2">
                       <button className="p-2 hover:bg-[#5A5A40]/5 rounded-lg text-[#5A5A40] transition-all">
                         <MessageSquare className="w-4 h-4" />
                       </button>
                       <button className="p-2 hover:bg-[#5A5A40]/5 rounded-lg text-gray-400 transition-all opacity-0 group-hover:opacity-100">
                         <MoreVertical className="w-4 h-4" />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Privacy Notice */}
      <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100/50 flex gap-4 text-blue-700">
        <AlertCircle className="w-5 h-5 flex-shrink-0" />
        <p className="text-xs leading-relaxed">
          <strong>Leadership Privacy Shield:</strong> You can only see corporate commitment metrics. Private journals and personal prayer data are strictly hidden to maintain member trust and spiritual confidentiality.
        </p>
      </div>
    </div>
  );
}

function InsightCard({ label, value, sub, color }: any) {
  return (
    <div className="p-6 bg-white border border-[#5A5A40]/10 rounded-2xl">
      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">{label}</p>
      <p className={cn("text-2xl font-serif font-medium mb-1", color)}>{value}</p>
      <p className="text-[10px] text-gray-400">{sub}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    Healthy: "bg-green-50 text-green-700 border-green-100",
    Warning: "bg-yellow-50 text-yellow-700 border-yellow-100",
    SOS: "bg-red-50 text-red-700 border-red-100"
  };
  return (
    <span className={cn("px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider", styles[status])}>
      {status}
    </span>
  );
}
