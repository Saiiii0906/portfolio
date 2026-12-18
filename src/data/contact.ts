/**
 * Contact & Connection Section Configuration
 * 
 * Section 08 // CONTACT
 * Verified communication channels, professional profiles, and internship availability.
 */

export interface ContactLinkConfig {
  id: string;
  name: string;
  label: string;
  handle: string;
  url: string;
  icon: 'github' | 'linkedin' | 'leetcode' | 'mail';
  isExternal: boolean;
  category: string;
}

export interface ContactSectionConfig {
  sectionTag: string;
  heading: string;
  subheading: string;
  email: string;
  availability: {
    status: string;
    isAvailable: boolean;
    note: string;
  };
  opportunityCategories: string[];
  links: ContactLinkConfig[];
  systemMeta: {
    channelId: string;
    protocol: string;
  };
}

export const contactConfig: ContactSectionConfig = {
  sectionTag: '08 // CONTACT',
  heading: "Let's build something useful.",
  subheading:
    'Open to opportunities, collaborations, and engineering work across AI/ML, software, cloud, and automation.',
  email: 'srisaikirantambalkar@gmail.com',
  availability: {
    status: 'AVAILABLE FOR INTERNSHIPS',
    isAvailable: true,
    note: 'Actively considering software engineering and AI/ML internship opportunities.',
  },
  opportunityCategories: [
    'SOFTWARE ENGINEERING',
    'AI / ML',
    'CLOUD',
    'AUTOMATION',
    'STARTUP / ENGINEERING',
  ],
  links: [
    {
      id: 'email',
      name: 'Email Direct',
      label: 'Send direct email to SriSaiKiran',
      handle: 'srisaikirantambalkar@gmail.com',
      url: 'mailto:srisaikirantambalkar@gmail.com',
      icon: 'mail',
      isExternal: false,
      category: 'PRIMARY // DIRECT_COMMUNICATION',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      label: 'Connect with SriSaiKiran on LinkedIn',
      handle: 'linkedin.com/in/srisaikiran-tambalkar-479773298',
      url: 'https://linkedin.com/in/srisaikiran-tambalkar-479773298',
      icon: 'linkedin',
      isExternal: true,
      category: 'NETWORK // PROFESSIONAL_PROFILE',
    },
    {
      id: 'github',
      name: 'GitHub',
      label: 'View SriSaiKiran on GitHub',
      handle: 'github.com/Saiiii0906',
      url: 'https://github.com/Saiiii0906',
      icon: 'github',
      isExternal: true,
      category: 'CODE // REPOSITORIES_AND_BUILDS',
    },
    {
      id: 'leetcode',
      name: 'LeetCode',
      label: 'View SriSaiKiran on LeetCode',
      handle: 'leetcode.com/u/saiiii_09',
      url: 'https://leetcode.com/u/saiiii_09/',
      icon: 'leetcode',
      isExternal: true,
      category: 'ALGORITHMS // PROBLEM_SOLVING',
    },
  ],
  systemMeta: {
    channelId: 'CONSOLE // INITIATE_CONNECTION',
    protocol: 'DIRECT_DISPATCH_V1',
  },
};
