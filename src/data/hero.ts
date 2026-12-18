/**
 * Hero & Profile Data Configuration
 * 
 * Typed configuration for the Hero section.
 * Real credentials, social URLs, and resume links can be populated here
 * without modifying UI components.
 */

export interface SocialLinkConfig {
  id: string;
  name: string;
  url: string; // Empty string or exact URL. Do not fabricate URLs.
  label: string;
  icon: 'github' | 'linkedin' | 'leetcode';
  isConfigured: boolean;
}

export interface HeroConfig {
  identity: {
    fullName: string;
    firstName: string;
    role: string;
    academicTitle: string;
    institutionFocus: string;
  };
  technicalLabel: string;
  systemTag: string;
  availability: {
    status: string;
    isAvailable: boolean;
  };
  headline: {
    primary: string;
    secondary: string;
  };
  summary: string;
  ctas: {
    primary: {
      label: string;
      targetId: string;
    };
    secondary: {
      label: string;
      resumeUrl: string; // Configure when PDF file is placed (e.g. '/resume.pdf')
    };
  };
  socials: SocialLinkConfig[];
  technicalPills: string[];
  image: {
    src: string;
    alt: string;
    operatorTag: string;
    systemVersion: string;
    coordinates: string;
  };
}

export const heroConfig: HeroConfig = {
  identity: {
    fullName: 'SriSaiKiran K Tambalkar',
    firstName: 'SriSaiKiran',
    role: 'AI/ML Engineer & Software Developer',
    academicTitle: 'B.Tech CSE (AI/ML)',
    institutionFocus: 'Computer Science & Engineering (Artificial Intelligence and Machine Learning)',
  },
  technicalLabel: 'AI / SOFTWARE / SYSTEMS',
  systemTag: '00 // SYSTEM CORE',
  availability: {
    status: 'AVAILABLE FOR INTERNSHIPS',
    isAvailable: true,
  },
  headline: {
    primary: 'Building intelligent systems,',
    secondary: 'one problem at a time.',
  },
  summary:
    'B.Tech CSE (AI/ML) student building intelligent systems, scalable software, cloud architecture, and end-to-end automation.',
  ctas: {
    primary: {
      label: 'View My Work',
      targetId: 'work',
    },
    secondary: {
      label: 'Download Resume',
      resumeUrl: '/SriSaiKiran_Tambalkar_AIML_Resume.pdf',
    },
  },
  socials: [
    {
      id: 'github',
      name: 'GitHub',
      url: 'https://github.com/Saiiii0906',
      label: 'View GitHub Profile',
      icon: 'github',
      isConfigured: true,
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/srisaikiran-tambalkar-479773298',
      label: 'Connect on LinkedIn',
      icon: 'linkedin',
      isConfigured: true,
    },
    {
      id: 'leetcode',
      name: 'LeetCode',
      url: 'https://leetcode.com/u/saiiii_09/',
      label: 'View LeetCode Profile',
      icon: 'leetcode',
      isConfigured: true,
    },
  ],
  technicalPills: [
    'AI / ML SYSTEMS',
    'SOFTWARE ENGINEERING',
    'CLOUD ARCHITECTURE',
    'WORKFLOW AUTOMATION',
  ],
  image: {
    src: '/images/profile/Saikiran.png',
    alt: 'Portrait photograph of SriSaiKiran K Tambalkar, AI/ML Engineer and Software Developer',
    operatorTag: 'SYS_OP // SRISAIKIRAN',
    systemVersion: 'SPEC_V26 // PRODUCTION',
    coordinates: '17.3850° N, 78.4867° E',
  },
};
