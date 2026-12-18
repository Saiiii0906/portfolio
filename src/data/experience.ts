/**
 * Experience, Leadership & Journey Data Configuration
 * 
 * Typed configuration for Section 04: Experience.
 * Contains factual descriptions of startup exposure, technical leadership,
 * internships, campus initiatives, and event involvement without fabricated metrics.
 */

export interface ExperienceItem {
  id: string;
  year: string;
  period: string;
  role: string;
  organization: string;
  type: 'Startup Leadership' | 'Internship' | 'Technical Team';
  status: 'Current' | 'Completed';
  description: string;
  contributions: string[];
  tags: string[];
}

export interface InitiativeItem {
  id: string;
  title: string;
  role: string;
  context: string;
  period: string;
  category: 'CAMPUS LEADERSHIP' | 'CLOUD BOOTCAMP' | 'COMMUNITY' | 'STARTUP SHOWCASE' | 'COMPETITION';
  badge?: string;
  description: string;
  tags: string[];
}

export interface ExperienceSectionData {
  sectionTag: string;
  heading: string;
  subheading: string;
  timeline: ExperienceItem[];
  initiatives: InitiativeItem[];
  systemMeta: {
    logId: string;
    protocol: string;
    status: string;
  };
}

export const experienceData: ExperienceSectionData = {
  sectionTag: '04 // EXPERIENCE',
  heading: 'Engineering beyond the code.',
  subheading:
    'Startup leadership, product engineering, internships, and community initiatives.',
  timeline: [
    {
      id: 'destinofy-ai',
      year: '2025 — 2026',
      period: 'Dec 2025 — Jul 2026',
      role: 'Technical Lead / Former CTO',
      organization: 'DestinofyAI',
      type: 'Startup Leadership',
      status: 'Completed',
      description:
        'AI startup building indoor navigation solutions. Led core technical architecture and product prototyping.',
      contributions: [
        'Architected data pipelines for indoor spatial intelligence.',
        'Built core prototypes translating navigation specs into working software.',
        'Led stack evaluation, code reviews, and technical strategy.',
      ],
      tags: ['AI Architecture', 'Product Development', 'Spatial Navigation', 'Python'],
    },
    {
      id: 'venturely-hub',
      year: '2026',
      period: '2026 — Present',
      role: 'Marketing Lead',
      organization: 'VenturelyHub',
      type: 'Startup Leadership',
      status: 'Current',
      description:
        'Tech-enabled services startup. Driving outreach strategy, solution positioning, and client workflows.',
      contributions: [
        'Defined solution positioning and go-to-market messaging.',
        'Aligned client requirements with internal engineering delivery.',
        'Scaled outbound growth and partner communication.',
      ],
      tags: ['Startup Growth', 'Solution Strategy', 'Client Engagement', 'Workflows'],
    },
    {
      id: 'radiantplay-haptics',
      year: '2026',
      period: '2026 — Present',
      role: 'Team Member',
      organization: 'Haptics / RadiantPlay',
      type: 'Technical Team',
      status: 'Current',
      description:
        'Interactive wellness venture building gamified neuromuscular rehabilitation experiences.',
      contributions: [
        'Contributed to interactive exercise feedback mechanics and product design.',
        'Supported technical specs, prototype testing, and expo demos.',
      ],
      tags: ['Gamification', 'Interactive Systems', 'Prototyping', 'Product Design'],
    },
    {
      id: 'cep-parul-university',
      year: '2025',
      period: 'Apr 2025 — Oct 2025',
      role: 'Marketing Executive Intern',
      organization: 'Continuous Education Program (CEP), Parul University',
      type: 'Internship',
      status: 'Completed',
      description:
        'Supported student outreach, program communications, and enrollment operations for CEP.',
      contributions: [
        'Coordinated course outreach across student cohorts.',
        'Managed participant communications and feedback reporting.',
      ],
      tags: ['Program Coordination', 'Outreach', 'Communications', 'Operations'],
    },
  ],
  initiatives: [
    {
      id: 'entrepreneur-club-toycathon',
      title: 'Vadodara Toycathon 2025',
      role: 'Student Innovation Ambassador',
      context: 'Entrepreneur Club, Parul University',
      period: '2025',
      category: 'CAMPUS LEADERSHIP',
      badge: 'LEAD COORDINATOR',
      description:
        'Coordinated regional hackathon operations, ideation tracks, and student team mentoring.',
      tags: ['Campus Leadership', 'Event Coordination', 'Innovation'],
    },
    {
      id: 'aws-bootcamp-organizer',
      title: 'AWS Cloud Foundations 10-Day Bootcamp',
      role: 'Volunteer',
      context: 'Cloud Computing Campus Initiative',
      period: '2025',
      category: 'CLOUD BOOTCAMP',
      badge: 'VOLUNTEER',
      description:
        'Supported a 10-day hands-on cloud bootcamp covering AWS EC2, S3, RDS, Lambda, VPC, and IAM.',
      tags: ['AWS Cloud', 'EC2 & S3', 'Lambda', 'IAM & VPC'],
    },
    {
      id: 'aws-cloud-verse',
      title: 'AWS Cloud Verse 2.0',
      role: 'Community Volunteer',
      context: 'AWS Cloud Community',
      period: '2025',
      category: 'COMMUNITY',
      badge: 'VOLUNTEER',
      description:
        'Supported technical workshops, session operations, and speaker logistics for cloud learners.',
      tags: ['AWS Community', 'Peer Learning', 'Volunteer'],
    },
    {
      id: 'vadodara-startup-festival',
      title: 'Vadodara Startup Festival 6.0',
      role: 'Startup Representative',
      context: 'DestinofyAI',
      period: '2025',
      category: 'STARTUP SHOWCASE',
      badge: 'EXPO REPRESENTATIVE',
      description:
        'Showcased DestinofyAI indoor navigation prototypes to mentors, founders, and attendees.',
      tags: ['Startup Expo', 'Product Pitch', 'Networking'],
    },
    {
      id: 'healthcare-startup-expo',
      title: 'Healthcare Startup Expo',
      role: 'Startup Representative',
      context: 'RadiantPlay / Haptics Pvt Ltd',
      period: '2026',
      category: 'STARTUP SHOWCASE',
      badge: 'EXPO REPRESENTATIVE',
      description:
        'Demonstrated gamified neuromuscular exercise systems to clinicians and healthcare founders.',
      tags: ['HealthTech', 'Product Demo', 'Interactive Tech'],
    },
    {
      id: 'intellify-hackathon',
      title: 'Intellify 3.0 Hackathon',
      role: 'Finalist Team',
      context: 'Intellify Technical Competition',
      period: '2025',
      category: 'COMPETITION',
      badge: 'FINALIST',
      description:
        'Built and pitched a working software prototype across multiple rounds to earn a finalist spot.',
      tags: ['Hackathon', 'Finalist', 'Rapid Prototyping'],
    },
  ],
  systemMeta: {
    logId: 'SYS_JOURNEY // TIMELINE_V26',
    protocol: 'EXPERIENCE_LEDGER',
    status: 'VERIFIED_ROLES',
  },
};
