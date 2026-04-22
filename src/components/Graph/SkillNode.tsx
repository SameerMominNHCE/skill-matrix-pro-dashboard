import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { categoryColors, categoryLabels } from '@/data/seed';
import type { SkillCategory } from '@/types';

interface SkillNodeData {
  label: string;
  category: SkillCategory;
  skillId: string;
  personCount: number;
}

function SkillNodeComponent({ data, selected }: NodeProps & { data: SkillNodeData }) {
  const d = data as unknown as SkillNodeData;
  const selectedNodeId = useStore((s) => s.selectedNodeId);
  const connections = useStore((s) => s.connections);
  const isHighlighted = selectedNodeId === null || selectedNodeId === d.skillId ||
    (connections.some((c) => c.personId === selectedNodeId && c.skillId === d.skillId));
  const color = categoryColors[d.category] || '#94a3b8';

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: isHighlighted ? 1 : 0.2,
      }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="relative group cursor-pointer"
    >
      <div className={`
        relative px-5 py-3.5 min-w-[140px] text-center
        rounded-xl border
        ${selected
          ? 'shadow-[0_0_25px_rgba(99,102,241,0.35)]'
          : 'hover:shadow-[0_0_15px_rgba(99,102,241,0.2)]'
        }
        bg-gradient-to-br from-slate-900/90 to-slate-800/90
        backdrop-blur-xl
        transition-all duration-300
      `}
        style={{
          borderColor: selected ? `${color}80` : `${color}30`,
        }}
      >
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-lg font-bold"
            style={{ backgroundColor: `${color}20`, color }}
          >
            {d.label[0]}
          </div>
          <div className="text-white font-semibold text-sm">{d.label}</div>
          <div
            className="px-2 py-0.5 rounded-full text-[10px] font-medium"
            style={{ backgroundColor: `${color}20`, color }}
          >
            {categoryLabels[d.category]}
          </div>
          <div className="text-slate-500 text-[10px]">{d.personCount} members</div>
        </div>
      </div>
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-indigo-400 !border-indigo-600 !-right-1" />
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-indigo-400 !border-indigo-600 !-left-1" />
    </motion.div>
  );
}

export const SkillNode = memo(SkillNodeComponent);
