
import { createContext } from 'react';

export const PersonalityContext = createContext<{
  personality: 'pro' | 'neon';
  setPersonality: (p: 'pro' | 'neon') => void;
}>({ personality: 'pro', setPersonality: () => {} });

export const ProjectActionContext = createContext<{
  setActiveProjectId: (id: number | null) => void;
}>({ setActiveProjectId: () => {} });
