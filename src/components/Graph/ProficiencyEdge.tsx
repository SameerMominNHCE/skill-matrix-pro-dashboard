import { memo } from 'react';
import { BaseEdge, getBezierPath, type EdgeProps } from '@xyflow/react';
import { proficiencyColors } from '@/data/seed';
import type { Proficiency } from '@/types';

function ProficiencyEdgeComponent({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
}: EdgeProps) {
  const proficiency = (data as any)?.proficiency as Proficiency || 'familiar';
  const color = proficiencyColors[proficiency];
  const isExpert = proficiency === 'expert';
  const isLearning = proficiency === 'learning';

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    curvature: 0.25,
  });

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: color,
          strokeWidth: isExpert ? 2.5 : 1.5,
          strokeDasharray: isLearning ? '6 4' : undefined,
          opacity: selected ? 1 : 0.5,
          filter: isExpert ? `drop-shadow(0 0 4px ${color}60)` : undefined,
        }}
      />
      <foreignObject
        x={labelX - 28}
        y={labelY - 10}
        width={56}
        height={20}
        className="pointer-events-none"
      >
        <div
          className="text-[9px] font-medium px-1.5 py-0.5 rounded-full text-center backdrop-blur-sm"
          style={{
            backgroundColor: `${color}20`,
            color,
            border: `1px solid ${color}30`,
          }}
        >
          {proficiency}
        </div>
      </foreignObject>
    </>
  );
}

export const ProficiencyEdge = memo(ProficiencyEdgeComponent);
