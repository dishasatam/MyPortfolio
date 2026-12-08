export interface ProjectDemoMedia {
  videoUrl?: string;
  videoPoster?: string;
  videoCaption?: string;
  images?: {
    src: string;
    caption: string;
  }[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: 'Full Stack' | 'Mobile App' | 'UI/UX' | 'IoT / Hardware' | 'Web App';
  features: string[];
  metrics?: string;
  iconName: string;
  gradient: string;
  accentColor: string;
  hasGithub?: boolean;
  githubUrl?: string;
  hasLiveDemo?: boolean;
  liveUrl?: string;
  demoMedia?: ProjectDemoMedia;
}

export interface SkillItem {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'cloud_ai' | 'tools';
  levelDescription?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  association?: string;
  location?: string;
  period: string;
  type: string;
  internshipId?: string;
  highlights: string[];
  badge?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  score: string;
  scoreDetail?: string;
  details?: string;
  highlights?: string[];
  badge?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  year?: string;
  category: 'ai' | 'cloud' | 'security' | 'development' | 'award';
  highlight?: boolean;
}
