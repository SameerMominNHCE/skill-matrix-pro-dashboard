export type Proficiency = 'learning' | 'familiar' | 'expert';

export type SkillCategory = 'frontend' | 'backend' | 'devops' | 'design' | 'data' | 'other';

export interface Person {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
}

export interface Connection {
  id: string;
  personId: string;
  skillId: string;
  proficiency: Proficiency;
}

export interface AppState {
  persons: Person[];
  skills: Skill[];
  connections: Connection[];
  selectedNodeId: string | null;
  selectedNodeType: 'person' | 'skill' | null;
  searchQuery: string;
  filters: {
    categories: SkillCategory[];
    proficiencies: Proficiency[];
  };
  layout: 'bipartite' | 'circular' | 'grid' | 'auto';
  theme: 'dark' | 'light';

  // Actions
  addPerson: (person: Omit<Person, 'id'>) => void;
  addSkill: (skill: Omit<Skill, 'id'>) => void;
  addConnection: (conn: Omit<Connection, 'id'>) => void;
  removePerson: (id: string) => void;
  removeSkill: (id: string) => void;
  removeConnection: (id: string) => void;
  updatePerson: (id: string, data: Partial<Person>) => void;
  updateSkill: (id: string, data: Partial<Skill>) => void;
  setSelectedNode: (id: string | null, type: 'person' | 'skill' | null) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<AppState['filters']>) => void;
  setLayout: (layout: AppState['layout']) => void;
  setTheme: (theme: AppState['theme']) => void;
  getPersonSkills: (personId: string) => { skill: Skill; proficiency: Proficiency }[];
  getSkillPersons: (skillId: string) => { person: Person; proficiency: Proficiency }[];
}
