/**
 * System Profile / About Data Configuration
 * 
 * Typed configuration for Section 01: System Profile.
 * Contains factual information about education, technical orientation,
 * build methodology, and active exploration domains without fabricated metrics.
 */

export interface ProfileField {
  id: string;
  label: string;
  value: string | string[];
  subtext?: string;
  badge?: string;
}

export interface PhilosophyStep {
  step: string;
  name: string;
  description: string;
}

export interface FocusArea {
  id: string;
  name: string;
  category: string;
}

export interface AboutData {
  sectionTag: string;
  sectionCode: string;
  title: {
    line1: string;
    line2: string;
  };
  summary: string;
  approachQuote: string;
  profileReadout: ProfileField[];
  philosophySteps: PhilosophyStep[];
  focusAreas: FocusArea[];
  systemMeta: {
    kernelId: string;
    focusType: string;
    status: string;
  };
}

export const aboutData: AboutData = {
  sectionTag: '01 // SYSTEM PROFILE',
  sectionCode: '01',
  title: {
    line1: 'Building with curiosity.',
    line2: 'Engineering with purpose.',
  },
  summary:
    'B.Tech CSE (AI/ML) student focused on turning complex ideas into reliable software — spanning ML models, backend APIs, cloud infrastructure, and workflow automation.',
  approachQuote:
    'I enjoy understanding how systems work beneath the interface — from data and models to APIs and cloud infrastructure.',
  profileReadout: [
    {
      id: 'identity',
      label: 'IDENTITY',
      value: 'SriSaiKiran K Tambalkar',
      subtext: 'AI/ML Engineer & Software Developer',
    },
    {
      id: 'education',
      label: 'EDUCATION',
      value: 'B.Tech CSE — Artificial Intelligence & Machine Learning',
      subtext: 'Undergraduate Program',
    },
    {
      id: 'focus',
      label: 'FOCUS',
      value: [
        'AI / ML Systems',
        'Software Engineering',
        'Data Analyst',
        'Data Engineer',
        'Cloud Infrastructure',
        'Workflow Automation',
      ],
    },
    {
      id: 'status',
      label: 'STATUS',
      value: 'Student / Fresher',
      badge: 'Open to internship opportunities',
    },
  ],
  philosophySteps: [
    {
      step: '01',
      name: 'LEARN',
      description: 'Grasp fundamental theory, architecture, and mathematical intuition.',
    },
    {
      step: '02',
      name: 'BUILD',
      description: 'Implement real systems from first principles rather than abstract concepts.',
    },
    {
      step: '03',
      name: 'TEST',
      description: 'Validate behavior against real inputs, edge conditions, and failure modes.',
    },
    {
      step: '04',
      name: 'IMPROVE',
      description: 'Refactor for efficiency, maintainability, and architectural clarity.',
    },
    {
      step: '05',
      name: 'SHIP',
      description: 'Deploy working software with reliable continuous delivery.',
    },
  ],
  focusAreas: [
    { id: 'genai', name: 'Generative AI', category: 'INTELLIGENCE' },
    { id: 'agentic', name: 'Agentic AI', category: 'SYSTEMS' },
    { id: 'aiml-eng', name: 'AI/ML Engineering', category: 'MODELS' },
    { id: 'se', name: 'Software Engineering', category: 'ARCHITECTURE' },
    { id: 'cloud', name: 'Cloud Technologies', category: 'INFRA' },
    { id: 'automation', name: 'Workflow Automation', category: 'PIPELINES' },
    { id: 'oss', name: 'Open Source', category: 'COMMUNITY' },
  ],
  systemMeta: {
    kernelId: 'PROFILE',
    focusType: 'APPLIED INTELLIGENCE & SOFTWARE',
    status: 'ACTIVE EXPLORATION',
  },
};
