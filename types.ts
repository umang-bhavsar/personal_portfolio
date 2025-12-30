
export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  year: string;
  details: string;
}

export interface UserProfile {
  name: string;
  title: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  skills: {
    category: string;
    items: string[];
  }[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
}
