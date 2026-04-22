import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { motion } from 'framer-motion';

import { useStore } from '@/store/useStore';

interface PersonNodeData {
  label: string;
  role: string;
  personId: string;
  skillCount: number;
}

function PersonNodeComponent({ data, selected }: NodeProps & { data: PersonNodeData }) {
  const d = data as unknown as PersonNodeData;
  const selectedNodeId = useStore((s) => s.selectedNodeId);
  const connections = useStore((s) => s.connections);
  const isHighlighted = selectedNodeId === null || selectedNodeId === d.personId ||
    (connections.some((c) => c.skillId === selectedNodeId && c.personId === d.personId));
  const initials = d.label.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: isHighlighted ? 1 : 0.2,
      }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={`relative group cursor-pointer`}
    >
      <div className={`
        relative px-5 py-4 rounded-2xl border min-w-[160px]
        ${selected
          ? 'border-purple-400/60 shadow-[0_0_30px_rgba(168,85,247,0.4)]'
          : 'border-white/10 hover:border-purple-400/40 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]'
        }
        bg-gradient-to-br from-slate-900/90 to-slate-800/90
        backdrop-blur-xl
        transition-all duration-300
      `}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-purple-500/20">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white font-semibold text-sm truncate">{d.label}</div>
            <div className="text-slate-400 text-xs truncate">{d.role}</div>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <div className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-medium">
            {d.skillCount} skills
          </div>
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/5 to-indigo-500/5 pointer-events-none" />
      </div>
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-purple-400 !border-purple-600 !-right-1" />
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-purple-400 !border-purple-600 !-left-1" />
    </motion.div>
  );
}

export const PersonNode = memo(PersonNodeComponent);
