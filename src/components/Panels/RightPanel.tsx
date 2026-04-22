import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { proficiencyColors, proficiencyLabels, categoryColors, categoryLabels } from '@/data/seed';
import { Users, Zap, GitBranch, TrendingUp, AlertTriangle, Star, Trash2, X } from 'lucide-react';
import type { Proficiency } from '@/types';
import { toast } from 'sonner';

export function RightPanel() {
  const { selectedNodeId, selectedNodeType } = useStore();

  return (
    <motion.aside
      initial={{ x: 320, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.15 }}
      className="w-80 shrink-0 border-l border-white/[0.06] bg-slate-950/50 backdrop-blur-sm overflow-y-auto hidden xl:block"
    >
      <AnimatePresence mode="wait">
        {selectedNodeType === 'person' && selectedNodeId ? (
          <PersonDetail key={selectedNodeId} personId={selectedNodeId} />
        ) : selectedNodeType === 'skill' && selectedNodeId ? (
          <SkillDetail key={selectedNodeId} skillId={selectedNodeId} />
        ) : (
          <TeamSummary key="summary" />
        )}
      </AnimatePresence>
    </motion.aside>
  );
}

function TeamSummary() {
  const { persons, skills, connections } = useStore();

  const skillCounts = skills.map((s) => ({
    skill: s,
    count: connections.filter((c) => c.skillId === s.id).length,
  })).sort((a, b) => b.count - a.count);

  const personCounts = persons.map((p) => ({
    person: p,
    count: connections.filter((c) => c.personId === p.id).length,
    expertCount: connections.filter((c) => c.personId === p.id && c.proficiency === 'expert').length,
  })).sort((a, b) => b.expertCount - a.expertCount);

  const singlePointSkills = skillCounts.filter((s) => s.count === 1);
  const unconnectedSkills = skillCounts.filter((s) => s.count === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="p-5 space-y-5"
    >
      <h3 className="text-sm font-semibold text-white flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-purple-400" />
        Team Insights
      </h3>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <StatCard icon={<Users className="w-4 h-4" />} label="Members" value={persons.length} color="purple" />
        <StatCard icon={<Zap className="w-4 h-4" />} label="Skills" value={skills.length} color="indigo" />
        <StatCard icon={<GitBranch className="w-4 h-4" />} label="Links" value={connections.length} color="emerald" />
        <StatCard icon={<Star className="w-4 h-4" />} label="Experts" value={connections.filter(c => c.proficiency === 'expert').length} color="amber" />
      </div>

      {/* Most Popular Skills */}
      <div>
        <h4 className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Top Skills</h4>
        <div className="space-y-1.5">
          {skillCounts.slice(0, 5).map(({ skill, count }) => (
            <div key={skill.id} className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: categoryColors[skill.category] }} />
                <span className="text-sm text-white">{skill.name}</span>
              </div>
              <span className="text-xs text-slate-500">{count} people</span>
            </div>
          ))}
        </div>
      </div>

      {/* Most Skilled */}
      <div>
        <h4 className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Top Contributors</h4>
        <div className="space-y-1.5">
          {personCounts.slice(0, 3).map(({ person, expertCount, count }) => (
            <div key={person.id} className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
                  {person.name[0]}
                </div>
                <div>
                  <div className="text-sm text-white">{person.name}</div>
                  <div className="text-[10px] text-slate-500">{person.role}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-emerald-400">{expertCount} expert</div>
                <div className="text-[10px] text-slate-500">{count} total</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Areas */}
      {(singlePointSkills.length > 0 || unconnectedSkills.length > 0) && (
        <div>
          <h4 className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            Risk Areas
          </h4>
          <div className="space-y-1.5">
            {singlePointSkills.slice(0, 3).map(({ skill }) => (
              <div key={skill.id} className="px-3 py-2 rounded-xl bg-amber-500/5 border border-amber-500/10 text-xs text-amber-300">
                ⚠ {skill.name} — only 1 person knows this
              </div>
            ))}
            {unconnectedSkills.slice(0, 2).map(({ skill }) => (
              <div key={skill.id} className="px-3 py-2 rounded-xl bg-red-500/5 border border-red-500/10 text-xs text-red-300">
                🚫 {skill.name} — no team members assigned
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

function PersonDetail({ personId }: { personId: string }) {
  const { persons, connections, skills, setSelectedNode, removePerson, removeConnection } = useStore();
  const person = persons.find((p) => p.id === personId);
  if (!person) return null;

  const personConns = connections
    .filter((c) => c.personId === personId)
    .map((c) => ({
      connection: c,
      skill: skills.find((s) => s.id === c.skillId)!,
    }))
    .filter((x) => x.skill);

  const sortedConns = [...personConns].sort((a, b) => {
    const order: Record<Proficiency, number> = { expert: 0, familiar: 1, learning: 2 };
    return order[a.connection.proficiency] - order[b.connection.proficiency];
  });

  const expertSkills = personConns.filter(c => c.connection.proficiency === 'expert');
  const allSkillNames = new Set(personConns.map(c => c.skill.name));
  const suggestions = skills.filter(s => !allSkillNames.has(s.name)).slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="p-5 space-y-5"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-purple-500/20">
            {person.name[0]}
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">{person.name}</h3>
            <p className="text-sm text-slate-400">{person.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              removePerson(personId);
              toast.success(`${person.name} removed`);
            }}
            className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition"
            title="Delete person"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setSelectedNode(null, null)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="px-3 py-2 rounded-xl bg-white/[0.03] text-center">
          <div className="text-lg font-bold text-white">{personConns.length}</div>
          <div className="text-[10px] text-slate-500">Skills</div>
        </div>
        <div className="px-3 py-2 rounded-xl bg-white/[0.03] text-center">
          <div className="text-lg font-bold text-emerald-400">{expertSkills.length}</div>
          <div className="text-[10px] text-slate-500">Expert</div>
        </div>
        <div className="px-3 py-2 rounded-xl bg-white/[0.03] text-center">
          <div className="text-lg font-bold text-amber-400">{personConns.filter(c => c.connection.proficiency === 'learning').length}</div>
          <div className="text-[10px] text-slate-500">Learning</div>
        </div>
      </div>

      {/* Skills List */}
      <div>
        <h4 className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Skills</h4>
        <div className="space-y-1.5">
          {sortedConns.map(({ connection, skill }) => (
            <div key={connection.id} className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.02] group">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: categoryColors[skill.category] }} />
                <span className="text-sm text-white">{skill.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <ProficiencyStars proficiency={connection.proficiency} />
                <button
                  onClick={() => {
                    removeConnection(connection.id);
                    toast.success('Connection removed');
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 rounded text-slate-600 hover:text-red-400 transition"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div>
          <h4 className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">💡 Suggested Skills</h4>
          <div className="flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <span key={s.id} className="px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-300 text-xs border border-purple-500/10">
                {s.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

function SkillDetail({ skillId }: { skillId: string }) {
  const { skills, connections, persons, setSelectedNode, removeSkill, removeConnection } = useStore();
  const skill = skills.find((s) => s.id === skillId);
  if (!skill) return null;

  const skillConns = connections
    .filter((c) => c.skillId === skillId)
    .map((c) => ({
      connection: c,
      person: persons.find((p) => p.id === c.personId)!,
    }))
    .filter((x) => x.person);

  const byProf = (prof: Proficiency) => skillConns.filter(c => c.connection.proficiency === prof);
  const demand = skillConns.length >= 4 ? 'High' : skillConns.length >= 2 ? 'Medium' : 'Low';
  const demandColor = demand === 'High' ? 'text-emerald-400' : demand === 'Medium' ? 'text-amber-400' : 'text-red-400';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="p-5 space-y-5"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold shadow-lg"
            style={{
              backgroundColor: `${categoryColors[skill.category]}20`,
              color: categoryColors[skill.category],
              boxShadow: `0 4px 15px ${categoryColors[skill.category]}15`,
            }}
          >
            {skill.name[0]}
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">{skill.name}</h3>
            <p className="text-sm" style={{ color: categoryColors[skill.category] }}>{categoryLabels[skill.category]}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              removeSkill(skillId);
              toast.success(`${skill.name} removed`);
            }}
            className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setSelectedNode(null, null)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2">
        <div className="px-3 py-2 rounded-xl bg-white/[0.03] text-center">
          <div className="text-lg font-bold text-white">{skillConns.length}</div>
          <div className="text-[10px] text-slate-500">Members</div>
        </div>
        <div className="px-3 py-2 rounded-xl bg-white/[0.03] text-center">
          <div className={`text-lg font-bold ${demandColor}`}>{demand}</div>
          <div className="text-[10px] text-slate-500">Demand</div>
        </div>
      </div>

      {/* People by proficiency */}
      {(['expert', 'familiar', 'learning'] as Proficiency[]).map((prof) => {
        const items = byProf(prof);
        if (items.length === 0) return null;
        return (
          <div key={prof}>
            <h4 className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: proficiencyColors[prof] }}>
              {proficiencyLabels[prof]} ({items.length})
            </h4>
            <div className="space-y-1.5">
              {items.map(({ connection, person }) => (
                <div key={connection.id} className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.02] group">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
                      {person.name[0]}
                    </div>
                    <div>
                      <div className="text-sm text-white">{person.name}</div>
                      <div className="text-[10px] text-slate-500">{person.role}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      removeConnection(connection.id);
                      toast.success('Connection removed');
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded text-slate-600 hover:text-red-400 transition"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: string }) {
  const colorMap: Record<string, string> = {
    purple: 'from-purple-500/10 to-purple-600/5 text-purple-400',
    indigo: 'from-indigo-500/10 to-indigo-600/5 text-indigo-400',
    emerald: 'from-emerald-500/10 to-emerald-600/5 text-emerald-400',
    amber: 'from-amber-500/10 to-amber-600/5 text-amber-400',
  };
  return (
    <div className={`px-3 py-3 rounded-xl bg-gradient-to-br ${colorMap[color]} border border-white/[0.04]`}>
      <div className="flex items-center gap-1.5 mb-1">
        {icon}
      </div>
      <div className="text-xl font-bold text-white">{value}</div>
      <div className="text-[10px] text-slate-500">{label}</div>
    </div>
  );
}

function ProficiencyStars({ proficiency }: { proficiency: Proficiency }) {
  const count = proficiency === 'expert' ? 3 : proficiency === 'familiar' ? 2 : 1;
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3].map((i) => (
        <Star
          key={i}
          className="w-3 h-3"
          style={{
            color: i <= count ? proficiencyColors[proficiency] : '#334155',
            fill: i <= count ? proficiencyColors[proficiency] : 'none',
          }}
        />
      ))}
    </div>
  );
}
