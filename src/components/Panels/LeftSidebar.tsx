import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { categoryLabels, categoryColors, proficiencyColors, proficiencyLabels } from '@/data/seed';
import type { SkillCategory, Proficiency } from '@/types';
import { Layout, CircleDot, Grid3x3, Sparkles, User, Hexagon } from 'lucide-react';

const categories: SkillCategory[] = ['frontend', 'backend', 'devops', 'design', 'data'];
const proficiencies: Proficiency[] = ['expert', 'familiar', 'learning'];
const layouts = [
  { id: 'bipartite' as const, label: 'Bipartite', icon: Layout },
  { id: 'circular' as const, label: 'Circular', icon: CircleDot },
  { id: 'grid' as const, label: 'Grid', icon: Grid3x3 },
  { id: 'auto' as const, label: 'Auto', icon: Sparkles },
];

export function LeftSidebar() {
  const { filters, setFilters, layout, setLayout } = useStore();

  const toggleCategory = (cat: SkillCategory) => {
    const next = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    setFilters({ categories: next });
  };

  const toggleProficiency = (prof: Proficiency) => {
    const next = filters.proficiencies.includes(prof)
      ? filters.proficiencies.filter((p) => p !== prof)
      : [...filters.proficiencies, prof];
    setFilters({ proficiencies: next });
  };

  return (
    <motion.aside
      initial={{ x: -280, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.1 }}
      className="w-64 shrink-0 border-r border-white/[0.06] bg-slate-950/50 backdrop-blur-sm overflow-y-auto hidden lg:block"
    >
      <div className="p-5 space-y-6">
        {/* Legend */}
        <Section title="Legend">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5 text-sm">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-purple-500/30 to-indigo-500/30 border border-purple-400/20 flex items-center justify-center">
                <User className="w-3 h-3 text-purple-400" />
              </div>
              <span className="text-slate-400">Person Node</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500/30 to-blue-500/30 border border-indigo-400/20 flex items-center justify-center">
                <Hexagon className="w-3 h-3 text-indigo-400" />
              </div>
              <span className="text-slate-400">Skill Node</span>
            </div>
            <div className="h-px bg-white/5 my-2" />
            {proficiencies.map((p) => (
              <div key={p} className="flex items-center gap-2.5 text-sm">
                <div className="w-6 flex justify-center">
                  <div
                    className="w-5 h-0.5 rounded-full"
                    style={{
                      backgroundColor: proficiencyColors[p],
                      boxShadow: p === 'expert' ? `0 0 6px ${proficiencyColors[p]}` : undefined,
                      opacity: p === 'learning' ? 0.7 : 1,
                    }}
                  />
                </div>
                <span className="text-slate-400">{proficiencyLabels[p]}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Category Filters */}
        <Section title="Filter by Category">
          <div className="space-y-1.5">
            {categories.map((cat) => {
              const active = filters.categories.includes(cat);
              return (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition ${
                    active
                      ? 'bg-white/[0.08] text-white'
                      : 'text-slate-400 hover:text-slate-300 hover:bg-white/[0.03]'
                  }`}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: categoryColors[cat] }}
                  />
                  {categoryLabels[cat]}
                  {active && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400" />
                  )}
                </button>
              );
            })}
          </div>
        </Section>

        {/* Proficiency Filters */}
        <Section title="Filter by Level">
          <div className="space-y-1.5">
            {proficiencies.map((prof) => {
              const active = filters.proficiencies.includes(prof);
              return (
                <button
                  key={prof}
                  onClick={() => toggleProficiency(prof)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition ${
                    active
                      ? 'bg-white/[0.08] text-white'
                      : 'text-slate-400 hover:text-slate-300 hover:bg-white/[0.03]'
                  }`}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: proficiencyColors[prof] }}
                  />
                  {proficiencyLabels[prof]}
                  {active && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400" />
                  )}
                </button>
              );
            })}
          </div>
        </Section>

        {/* Layout Selector */}
        <Section title="Graph Layout">
          <div className="grid grid-cols-2 gap-1.5">
            {layouts.map((l) => {
              const active = layout === l.id;
              const Icon = l.icon;
              return (
                <button
                  key={l.id}
                  onClick={() => setLayout(l.id)}
                  className={`flex flex-col items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                    active
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-400/20'
                      : 'text-slate-400 hover:text-slate-300 bg-white/[0.02] hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {l.label}
                </button>
              );
            })}
          </div>
        </Section>

        {/* Keyboard Shortcuts */}
        <Section title="Shortcuts">
          <div className="space-y-1.5 text-xs">
            <ShortcutRow keys="N" label="Add person" />
            <ShortcutRow keys="E" label="Add connection" />
            <ShortcutRow keys="/" label="Search" />
            <ShortcutRow keys="Esc" label="Deselect" />
          </div>
        </Section>
      </div>
    </motion.aside>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-3">{title}</h3>
      {children}
    </div>
  );
}

function ShortcutRow({ keys, label }: { keys: string; label: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-500">{label}</span>
      <kbd className="px-1.5 py-0.5 rounded bg-white/[0.04] text-slate-400 border border-white/[0.06] text-[10px] font-mono">
        {keys}
      </kbd>
    </div>
  );
}
