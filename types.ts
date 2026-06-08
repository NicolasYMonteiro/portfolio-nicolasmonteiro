export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  tech: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  details: string;
}

export interface Skill {
  name: string;
  category: 'Language' | 'Tool' | 'Concept';
  level: number;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  type: 'Professional' | 'Academic' | 'Personal';
}

export interface ServicePlan {
  id: string;
  name: string;
  price: string;
  priceNote?: string;
  description: string;
  features: string[];
  alertExample?: string;
  highlighted?: boolean;
}

export interface ResumeData {
  name: string;
  title: string;
  location: string;
  contacts: {
    email: string;
    phone: string;
    phoneWa: string;
    linkedin: string;
    github: string;
    portfolio: string;
  };
  summary: string;
  highlights: string[];
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  certifications: string[];
}

export interface ServicesData {
  title: string;
  subtitle: string;
  disclaimer: string;
  plans: ServicePlan[];
}
