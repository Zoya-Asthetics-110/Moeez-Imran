
export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  link: string;
  description: string;
  tags: string[];
  challenge?: string;
  solution?: string;
  impact?: string;
  gallery?: string[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  level: number;
  icon?: string;
}

export interface NavLink {
  name: string;
  href: string;
}
