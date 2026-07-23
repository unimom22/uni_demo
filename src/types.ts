export interface Project {
  id: string;
  title: string;
  category: 'Service Planning' | 'AI & UX' | 'Data & Growth';
  badge: string;
  badgeType: 'primary' | 'secondary' | 'accent';
  execution?: string;
  research?: string;
  role?: string;
  scope?: string;
  problem: string;
  solution: string;
  image?: string;
  tags: string[];
  metrics?: {
    engagementGrowth?: string;
    infoQuality?: string;
  };
  caseStudy: {
    summary: string;
    background: string;
    keyDeliverables: string[];
    userFeedback: string;
    retrospective: string;
  };
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  deliverables: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  highlights: string[];
  isCurrent?: boolean;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  gpa: string;
}

export interface Certification {
  name: string;
  issuer?: string;
  date?: string;
}
