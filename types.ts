import { LucideIcon } from 'lucide-react';

export interface Project {
  id: number;
  title: string;
  tag: string;
  description: string;
  tech: string[];
  featured?: boolean;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  description: string;
  year: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  year: string;
  details?: string;
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  year: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}