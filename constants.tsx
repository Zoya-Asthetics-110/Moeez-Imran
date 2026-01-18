
import React from 'react';
import { Project, Service, NavLink, Skill } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#work' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Project Alpha",
    category: "Visual Identity",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1600",
    link: "#",
    description: "A high-impact digital experience designed to elevate brand presence through bold visuals, clean structure, and immersive interaction.",
    tags: ["UI/UX", "Branding", "Motion"],
    challenge: "The brand lacked a cohesive digital identity that could communicate power and modernity simultaneously.",
    solution: "We engineered a design system based on high-contrast neon variables and fluid kinetic typography.",
    impact: "Established a market-leading visual presence that increased organic engagement by 120%.",
    gallery: [
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=1000"
    ]
  },
  {
    id: 2,
    title: "Neo-Dash V2",
    category: "Interface Design",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600",
    link: "#",
    description: "A high-impact digital experience designed to elevate brand presence through bold visuals, clean structure, and immersive interaction.",
    tags: ["Dashboard", "SaaS", "Data"],
    challenge: "Complex enterprise data was becoming indecipherable for stakeholders.",
    solution: "Implementation of a 'Dark-first' interface that uses neon color-coding for rapid data prioritization.",
    impact: "Decision-making speed improved by 60% across all operational tiers.",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000"
    ]
  },
  {
    id: 3,
    title: "Quantum UX",
    category: "Future Tech",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=1600",
    link: "#",
    description: "A high-impact digital experience designed to elevate brand presence through bold visuals, clean structure, and immersive interaction.",
    tags: ["Experimental", "Web3", "AI"],
    challenge: "Current Web3 experiences felt too technical and intimidating for the general public.",
    solution: "We built a human-centered gateway using conversational AI and organic neon feedback loops.",
    impact: "Retention rates skyrocketed to 88% during the initial pilot phase.",
    gallery: [
      "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1620712943543-bcc4628c7215?auto=format&fit=crop&q=80&w=1000"
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "UI / UX Design",
    description: "Creating visually powerful, user-centered digital products that stand out and perform.",
    icon: "Figma"
  },
  {
    id: 2,
    title: "Branding & Visual Identity",
    description: "Engineering bold brand systems that combine creativity and strategy for unforgettable experiences.",
    icon: "Briefcase"
  },
  {
    id: 3,
    title: "Web Design",
    description: "High-performance digital architecture tailored for elite visual impact.",
    icon: "Code"
  },
  {
    id: 4,
    title: "Motion & Interaction",
    description: "Bringing designs to life with cinematic motion and seamless user interaction.",
    icon: "Zap"
  }
];

export const SKILLS: Skill[] = [
  { name: "UI / UX Design", level: 98 },
  { name: "Branding & Visual Identity", level: 95 },
  { name: "Web Design", level: 96 },
  { name: "Motion & Interaction Design", level: 92 },
  { name: "Photoshop", level: 90 },
  { name: "Illustrator", level: 88 },
  { name: "Figma", level: 100 }
];
