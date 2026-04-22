import { create } from 'zustand';
import { AppState, Person, Skill, Connection } from '@/types';
import { seedPersons, seedSkills, seedConnections } from '@/data/seed';

const STORAGE_KEY = 'skill-matrix-pro';

function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      return {
        persons: parsed.persons || seedPersons,
        skills: parsed.skills || seedSkills,
        connections: parsed.connections || seedConnections,
      };
    }
  } catch {}
  return {
    persons: seedPersons,
    skills: seedSkills,
    connections: seedConnections,
  };
}

function saveToStorage(state: { persons: Person[]; skills: Skill[]; connections: Connection[] }) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      persons: state.persons,
      skills: state.skills,
      connections: state.connections,
    }));
  } catch {}
}

let counter = Date.now();
const uid = () => `${++counter}`;

const initial = loadFromStorage();

export const useStore = create<AppState>((set, get) => ({
  persons: initial.persons,
  skills: initial.skills,
  connections: initial.connections,
  selectedNodeId: null,
  selectedNodeType: null,
  searchQuery: '',
  filters: {
    categories: [],
    proficiencies: [],
  },
  layout: 'bipartite',
  theme: 'dark',

  addPerson: (p) => {
    const person = { ...p, id: `p_${uid()}` };
    set((s) => {
      const next = { ...s, persons: [...s.persons, person] };
      saveToStorage(next);
      return next;
    });
  },

  addSkill: (sk) => {
    const skill = { ...sk, id: `s_${uid()}` };
    set((s) => {
      const next = { ...s, skills: [...s.skills, skill] };
      saveToStorage(next);
      return next;
    });
  },

  addConnection: (c) => {
    const conn = { ...c, id: `c_${uid()}` };
    set((s) => {
      const exists = s.connections.find(
        (x) => x.personId === c.personId && x.skillId === c.skillId
      );
      if (exists) return s;
      const next = { ...s, connections: [...s.connections, conn] };
      saveToStorage(next);
      return next;
    });
  },

  removePerson: (id) => {
    set((s) => {
      const next = {
        ...s,
        persons: s.persons.filter((p) => p.id !== id),
        connections: s.connections.filter((c) => c.personId !== id),
        selectedNodeId: s.selectedNodeId === id ? null : s.selectedNodeId,
        selectedNodeType: s.selectedNodeId === id ? null : s.selectedNodeType,
      };
      saveToStorage(next);
      return next;
    });
  },

  removeSkill: (id) => {
    set((s) => {
      const next = {
        ...s,
        skills: s.skills.filter((sk) => sk.id !== id),
        connections: s.connections.filter((c) => c.skillId !== id),
        selectedNodeId: s.selectedNodeId === id ? null : s.selectedNodeId,
        selectedNodeType: s.selectedNodeId === id ? null : s.selectedNodeType,
      };
      saveToStorage(next);
      return next;
    });
  },

  removeConnection: (id) => {
    set((s) => {
      const next = { ...s, connections: s.connections.filter((c) => c.id !== id) };
      saveToStorage(next);
      return next;
    });
  },

  updatePerson: (id, data) => {
    set((s) => {
      const next = {
        ...s,
        persons: s.persons.map((p) => (p.id === id ? { ...p, ...data } : p)),
      };
      saveToStorage(next);
      return next;
    });
  },

  updateSkill: (id, data) => {
    set((s) => {
      const next = {
        ...s,
        skills: s.skills.map((sk) => (sk.id === id ? { ...sk, ...data } : sk)),
      };
      saveToStorage(next);
      return next;
    });
  },

  setSelectedNode: (id, type) => set({ selectedNodeId: id, selectedNodeType: type }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilters: (filters) => set((s) => ({ filters: { ...s.filters, ...filters } })),
  setLayout: (layout) => set({ layout }),
  setTheme: (theme) => set({ theme }),

  getPersonSkills: (personId) => {
    const s = get();
    return s.connections
      .filter((c) => c.personId === personId)
      .map((c) => ({
        skill: s.skills.find((sk) => sk.id === c.skillId)!,
        proficiency: c.proficiency,
      }))
      .filter((x) => x.skill);
  },

  getSkillPersons: (skillId) => {
    const s = get();
    return s.connections
      .filter((c) => c.skillId === skillId)
      .map((c) => ({
        person: s.persons.find((p) => p.id === c.personId)!,
        proficiency: c.proficiency,
      }))
      .filter((x) => x.person);
  },
}));
