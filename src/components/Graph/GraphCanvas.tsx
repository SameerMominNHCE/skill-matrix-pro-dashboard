import { useCallback, useMemo, useRef, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useStore } from '@/store/useStore';
import { PersonNode } from './PersonNode';
import { SkillNode } from './SkillNode';
import { ProficiencyEdge } from './ProficiencyEdge';
import { computeLayout } from '@/utils/layout';
import { toPng } from 'html-to-image';
import { toast } from 'sonner';

const nodeTypes = { person: PersonNode, skill: SkillNode } as any;
const edgeTypes = { proficiency: ProficiencyEdge } as any;

const POSITIONS_KEY = 'skill-matrix-positions';

function loadPositions(): Record<string, { x: number; y: number }> {
  try {
    const d = localStorage.getItem(POSITIONS_KEY);
    return d ? JSON.parse(d) : {};
  } catch {
    return {};
  }
}

function savePositions(nodes: Node[]) {
  const pos: Record<string, { x: number; y: number }> = {};
  nodes.forEach((n) => { pos[n.id] = n.position; });
  localStorage.setItem(POSITIONS_KEY, JSON.stringify(pos));
}

export function GraphCanvas() {
  const { persons, skills, connections, layout, searchQuery, filters, setSelectedNode } = useStore();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filteredSkills = useMemo(() => {
    let result = skills;
    if (filters.categories.length > 0) {
      result = result.filter((s) => filters.categories.includes(s.category));
    }
    return result;
  }, [skills, filters.categories]);

  const filteredConnections = useMemo(() => {
    let result = connections;
    const skillIds = new Set(filteredSkills.map((s) => s.id));
    result = result.filter((c) => skillIds.has(c.skillId));
    if (filters.proficiencies.length > 0) {
      result = result.filter((c) => filters.proficiencies.includes(c.proficiency));
    }
    return result;
  }, [connections, filteredSkills, filters.proficiencies]);

  const filteredPersonIds = useMemo(() => {
    const ids = new Set(filteredConnections.map((c) => c.personId));
    if (filters.categories.length === 0 && filters.proficiencies.length === 0) {
      return new Set(persons.map((p) => p.id));
    }
    return ids;
  }, [filteredConnections, persons, filters]);

  const filteredPersons = useMemo(
    () => persons.filter((p) => filteredPersonIds.has(p.id)),
    [persons, filteredPersonIds]
  );

  // Search matches used for highlighting
  void searchQuery;

  const initialNodes = useMemo(() => {
    const savedPositions = loadPositions();
    const layoutNodes = computeLayout(filteredPersons, filteredSkills, filteredConnections, layout);
    return layoutNodes.map((n) => {
      if (savedPositions[n.id]) {
        return { ...n, position: savedPositions[n.id] };
      }
      return n;
    }).map((n) => {
      if (n.type === 'person') {
        const sc = filteredConnections.filter((c) => c.personId === n.id).length;
        return { ...n, data: { ...n.data, skillCount: sc } };
      } else {
        const pc = filteredConnections.filter((c) => c.skillId === n.id).length;
        return { ...n, data: { ...n.data, personCount: pc } };
      }
    });
  }, [filteredPersons, filteredSkills, filteredConnections, layout]);

  const initialEdges: Edge[] = useMemo(() => {
    return filteredConnections.map((c) => ({
      id: c.id,
      source: c.personId,
      target: c.skillId,
      type: 'proficiency',
      data: { proficiency: c.proficiency },
      animated: c.proficiency === 'expert',
    }));
  }, [filteredConnections]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  const onNodeDragStop = useCallback((_: any, _node: Node) => {
    savePositions(nodes);
  }, [nodes]);

  const onNodeClick = useCallback((_: any, node: Node) => {
    const type = node.type === 'person' ? 'person' : 'skill';
    const id = type === 'person' ? (node.data as any).personId : (node.data as any).skillId;
    setSelectedNode(id, type as 'person' | 'skill');
  }, [setSelectedNode]);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null, null);
  }, [setSelectedNode]);

  // Export available via ref
  (window as any).__exportGraph = async () => {
    if (!wrapperRef.current) return;
    try {
      const dataUrl = await toPng(wrapperRef.current, {
        backgroundColor: '#0f172a',
        quality: 1,
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'skill-matrix-pro.png';
      a.click();
      toast.success('Graph exported as PNG!');
    } catch {
      toast.error('Failed to export graph');
    }
  };

  return (
    <div ref={wrapperRef} className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeDragStop={onNodeDragStop}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.3}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
        className="bg-transparent"
      >
        <Background
          color="#334155"
          gap={24}
          size={1}
          variant={BackgroundVariant.Dots}
        />
        <Controls
          className="!bg-slate-800/80 !border-slate-700/50 !rounded-xl !shadow-xl [&>button]:!bg-slate-700/50 [&>button]:!border-slate-600/30 [&>button]:!text-slate-300 [&>button:hover]:!bg-slate-600/50"
        />
        <MiniMap
          className="!bg-slate-900/90 !border-slate-700/50 !rounded-xl"
          nodeColor={(n) => n.type === 'person' ? '#a855f7' : '#6366f1'}
          maskColor="rgba(15, 23, 42, 0.7)"
        />
      </ReactFlow>
    </div>
  );
}
