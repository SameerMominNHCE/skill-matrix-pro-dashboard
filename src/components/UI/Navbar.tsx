import { motion } from 'framer-motion';
import { Search, UserPlus, Zap, Link2, Download, Users, GitBranch, Hexagon } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { toPng } from 'html-to-image';
import { toast } from 'sonner';

interface Props {
  onAddPerson: () => void;
  onAddSkill: () => void;
  onAddConnection: () => void;
}

export function Navbar({ onAddPerson, onAddSkill, onAddConnection }: Props) {
  const { persons, skills, connections, searchQuery, setSearchQuery } = useStore();

  const handleExport = async () => {
    const el = document.querySelector('.react-flow') as HTMLElement;
    if (!el) return;
    try {
      const dataUrl = await toPng(el, { backgroundColor: '#0f172a', quality: 1 });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'skill-matrix-pro.png';
      a.click();
      toast.success('Graph exported as PNG!');
    } catch {
      toast.error('Export failed');
    }
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      className="h-16 border-b border-white/[0.06] bg-slate-950/80 backdrop-blur-xl flex items-center px-4 md:px-6 gap-3 z-30 relative"
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 mr-4 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <Hexagon className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-white text-base hidden sm:block tracking-tight">
          Skill Matrix <span className="text-purple-400">Pro</span>
        </span>
      </div>

      {/* Stats */}
      <div className="hidden lg:flex items-center gap-4 mr-4">
        <StatBadge icon={<Users className="w-3.5 h-3.5" />} label="Members" value={persons.length} color="purple" />
        <StatBadge icon={<Zap className="w-3.5 h-3.5" />} label="Skills" value={skills.length} color="indigo" />
        <StatBadge icon={<GitBranch className="w-3.5 h-3.5" />} label="Links" value={connections.length} color="emerald" />
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search people or skills... ( / )"
          className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.06] text-sm text-white placeholder-slate-500 focus:border-purple-400/30 focus:outline-none focus:ring-1 focus:ring-purple-400/20 transition"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 ml-auto">
        <ActionBtn icon={<UserPlus className="w-4 h-4" />} label="Person" onClick={onAddPerson} shortcut="N" />
        <ActionBtn icon={<Zap className="w-4 h-4" />} label="Skill" onClick={onAddSkill} />
        <ActionBtn icon={<Link2 className="w-4 h-4" />} label="Link" onClick={onAddConnection} shortcut="E" />
        <div className="w-px h-6 bg-white/10 mx-1 hidden md:block" />
        <button
          onClick={handleExport}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition"
          title="Export PNG"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>
    </motion.nav>
  );
}

function StatBadge({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: string }) {
  const colorClasses: Record<string, string> = {
    purple: 'text-purple-400 bg-purple-500/10',
    indigo: 'text-indigo-400 bg-indigo-500/10',
    emerald: 'text-emerald-400 bg-emerald-500/10',
  };
  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${colorClasses[color]} text-xs font-medium`}>
      {icon}
      <span className="text-white font-semibold">{value}</span>
      <span className="text-slate-400 hidden xl:inline">{label}</span>
    </div>
  );
}

function ActionBtn({ icon, label, onClick, shortcut }: { icon: React.ReactNode; label: string; onClick: () => void; shortcut?: string }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/[0.1] transition group"
    >
      {icon}
      <span className="hidden md:inline">{label}</span>
      {shortcut && (
        <kbd className="hidden xl:inline text-[10px] text-slate-500 bg-white/[0.04] px-1.5 py-0.5 rounded ml-1 group-hover:text-slate-400">
          {shortcut}
        </kbd>
      )}
    </button>
  );
}
