import type { Person, Skill, Connection } from '@/types';
import type { Node } from '@xyflow/react';

type LayoutType = 'bipartite' | 'circular' | 'grid' | 'auto';

export function computeLayout(
  persons: Person[],
  skills: Skill[],
  connections: Connection[],
  layout: LayoutType
): Node[] {
  switch (layout) {
    case 'bipartite':
      return bipartiteLayout(persons, skills, connections);
    case 'circular':
      return circularLayout(persons, skills);
    case 'grid':
      return gridLayout(persons, skills);
    case 'auto':
    default:
      return bipartiteLayout(persons, skills, connections);
  }
}

function bipartiteLayout(persons: Person[], skills: Skill[], _connections: Connection[]): Node[] {
  const nodes: Node[] = [];
  const personSpacing = 140;
  const skillSpacing = 120;
  const personStartY = 50;
  const skillStartY = 30;

  persons.forEach((p, i) => {
    nodes.push({
      id: p.id,
      type: 'person',
      position: { x: 50, y: personStartY + i * personSpacing },
      data: { label: p.name, role: p.role, personId: p.id, skillCount: 0 },
    });
  });

  skills.forEach((s, i) => {
    nodes.push({
      id: s.id,
      type: 'skill',
      position: { x: 550, y: skillStartY + i * skillSpacing },
      data: { label: s.name, category: s.category, skillId: s.id, personCount: 0 },
    });
  });

  return nodes;
}

function circularLayout(persons: Person[], skills: Skill[]): Node[] {
  const nodes: Node[] = [];
  const all = [...persons.map((p) => ({ ...p, type: 'person' as const })), ...skills.map((s) => ({ ...s, type: 'skill' as const }))];
  const total = all.length;
  const cx = 400;
  const cy = 350;
  const radius = Math.max(250, total * 30);

  all.forEach((item, i) => {
    const angle = (2 * Math.PI * i) / total - Math.PI / 2;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);

    if (item.type === 'person') {
      const p = item as Person & { type: 'person' };
      nodes.push({
        id: p.id,
        type: 'person',
        position: { x, y },
        data: { label: p.name, role: p.role, personId: p.id, skillCount: 0 },
      });
    } else {
      const s = item as Skill & { type: 'skill' };
      nodes.push({
        id: s.id,
        type: 'skill',
        position: { x, y },
        data: { label: s.name, category: s.category, skillId: s.id, personCount: 0 },
      });
    }
  });

  return nodes;
}

function gridLayout(persons: Person[], skills: Skill[]): Node[] {
  const nodes: Node[] = [];
  const cols = 4;
  const spacingX = 220;
  const spacingY = 150;

  persons.forEach((p, i) => {
    nodes.push({
      id: p.id,
      type: 'person',
      position: { x: (i % cols) * spacingX + 50, y: Math.floor(i / cols) * spacingY + 50 },
      data: { label: p.name, role: p.role, personId: p.id, skillCount: 0 },
    });
  });

  const yOff = (Math.ceil(persons.length / cols)) * spacingY + 100;
  skills.forEach((s, i) => {
    nodes.push({
      id: s.id,
      type: 'skill',
      position: { x: (i % cols) * spacingX + 50, y: Math.floor(i / cols) * spacingY + yOff },
      data: { label: s.name, category: s.category, skillId: s.id, personCount: 0 },
    });
  });

  return nodes;
}
