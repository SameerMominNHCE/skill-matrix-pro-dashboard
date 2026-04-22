import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Link2 } from 'lucide-react';
import { useStore } from '@/store/useStore';
import type { Proficiency } from '@/types';
import { proficiencyLabels, proficiencyColors } from '@/data/seed';
import { toast } from 'sonner';

interface Props {
  open: boolean;
  onClose: () => void;
}

const proficiencies: Proficiency[] = ['learning', 'familiar', 'expert'];

export function AddConnectionModal({ open, onClose }: Props) {
  const persons = useStore((s) => s.persons);
  const skills = useStore((s) => s.skills);
  const addConnection = useStore((s) => s.addConnection);

  const [personId, setPersonId] = useState('');
  const [skillId, setSkillId] = useState('');
  const [proficiency, setProficiency] = useState<Proficiency>('familiar');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personId || !skillId) return;
    addConnection({ personId, skillId, proficiency });
    toast.success('Connection created!');
    setPersonId('');
    setSkillId('');
    setProficiency('familiar');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                  <Link2 className="w-5 h-5 text-emerald-400" />
                </div>
                <h2 className="text-lg font-semibold text-white">Add Connection</h2>
              </div>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-slate-400 mb-1.5 block">Person</label>
                <select
                  value={personId}
                  onChange={(e) => setPersonId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-emerald-400/50 focus:outline-none focus:ring-1 focus:ring-emerald-400/30 transition appearance-none"
                >
                  <option value="" className="bg-slate-900">Select person...</option>
                  {persons.map((p) => (
                    <option key={p.id} value={p.id} className="bg-slate-900">{p.name} — {p.role}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm text-slate-400 mb-1.5 block">Skill</label>
                <select
                  value={skillId}
                  onChange={(e) => setSkillId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-emerald-400/50 focus:outline-none focus:ring-1 focus:ring-emerald-400/30 transition appearance-none"
                >
                  <option value="" className="bg-slate-900">Select skill...</option>
                  {skills.map((s) => (
                    <option key={s.id} value={s.id} className="bg-slate-900">{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm text-slate-400 mb-1.5 block">Proficiency</label>
                <div className="flex gap-2">
                  {proficiencies.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setProficiency(p)}
                      className={`flex-1 px-3 py-2 rounded-xl text-sm font-medium transition border ${
                        proficiency === p
                          ? 'border-opacity-40'
                          : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10'
                      }`}
                      style={proficiency === p ? {
                        backgroundColor: `${proficiencyColors[p]}20`,
                        color: proficiencyColors[p],
                        borderColor: `${proficiencyColors[p]}60`,
                      } : {}}
                    >
                      {proficiencyLabels[p]}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!personId || !skillId}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-medium hover:from-emerald-400 hover:to-teal-400 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-lg shadow-emerald-500/20"
                >
                  Create Link
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
