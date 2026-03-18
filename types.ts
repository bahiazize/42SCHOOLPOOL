export type Status = 'not-started' | 'in-progress' | 'completed';

export interface ResourceLink {
  name: string;
  url: string;
}

export interface PiscineItem {
  id: string;
  title: string;
  readme: string;
  solution: string;
  skills: string[];
  resources: ResourceLink[];
  outcome: string;
  day?: string;
  level?: string;
}

export type ItemCategory = 'lessons' | 'exercises' | 'exams' | 'rush' | 'resources';

export interface Progress {
    percent: number;
    completed: number;
    total: number;
}
