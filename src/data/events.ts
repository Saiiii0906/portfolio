/**
 * Events & Hackathons Section Data
 * 
 * Section 06 // EVENTS & HACKATHONS
 * Verified event records, roles, organizations, and image asset mappings.
 */

export interface EventItem {
  id: string;
  name: string;
  year: string;
  category: string;
  role: string;
  organization?: string;
  represented?: string;
  shortDescription: string;
  involvement: string[];
  topics?: string[];
  tags: string[];
  images: string[];
  editorialSpan?: 'wide' | 'standard';
}

export interface EventsSectionConfig {
  sectionTag: string;
  heading: string;
  subheading: string;
  systemMeta: {
    archiveId: string;
    protocol: string;
  };
}

export const eventsSectionConfig: EventsSectionConfig = {
  sectionTag: '06 // EVENTS & HACKATHONS',
  heading: 'Beyond the build.',
  subheading: 'Competitions, communities, and moments outside the codebase.',
  systemMeta: {
    archiveId: 'ARCHIVE // VERIFIED_CHRONOLOGY',
    protocol: 'EVENT_LOG_V2',
  },
};

export const eventsData: EventItem[] = [
  {
    id: 'toycathon-2025',
    name: 'Vadodara Toycathon 2025',
    year: '2025',
    category: 'CAMPUS / INNOVATION',
    role: 'Student Innovation Ambassador',
    organization: 'Entrepreneur Club',
    shortDescription:
      'Facilitated student innovation tracks, prototyping sessions, and ideation workshops for regional innovators.',
    involvement: [
      'Served as Student Innovation Ambassador representing the Entrepreneur Club.',
      'Guided participating student cohorts through product ideation, design constraints, and rapid prototyping workflows.',
      'Assisted organizers in coordinating technical mentoring sessions and event facilitation.',
    ],
    tags: ['INNOVATION', 'CAMPUS', 'PROTOTYPING'],
    images: [
      '/images/events/toycathon/2.jpg',
      '/images/events/toycathon/1.jpg',
    ],
    editorialSpan: 'wide',
  },
  {
    id: 'startup-festival-6',
    name: 'Vadodara Startup Festival 6.0',
    year: '2026',
    category: 'STARTUP / ECOSYSTEM',
    role: 'Startup Representative',
    represented: 'DestinofyAI',
    shortDescription:
      'Demonstrated DestinofyAI’s indoor navigation architecture and engaged with ecosystem stakeholders and founders.',
    involvement: [
      'Represented DestinofyAI across startup exhibitions and networking pavilions.',
      'Demonstrated the live product concept and computer vision/spatial navigation architecture.',
      'Engaged with regional venture mentors, founders, and industry leaders.',
    ],
    tags: ['STARTUP', 'ECOSYSTEM', 'DESTINOFYAI'],
    images: [
      '/images/events/destinofy/4.jpeg',
      '/images/events/destinofy/1.jpeg',
      '/images/events/destinofy/2.jpeg',
      '/images/events/destinofy/3.jpeg',
    ],
    editorialSpan: 'standard',
  },
  {
    id: 'aws-bootcamp-foundations',
    name: 'AWS Cloud Foundations — 10-Day Bootcamp',
    year: '2025',
    category: 'CLOUD / COMMUNITY',
    role: 'Bootcamp Organizer & Coordinator',
    topics: ['EC2', 'S3', 'RDS', 'Lambda', 'VPC', 'IAM'],
    shortDescription:
      'Organized an intensive hands-on bootcamp exploring fundamental AWS cloud architecture and deployment models.',
    involvement: [
      'Planned and coordinated daily technical workshops and hands-on lab sessions.',
      'Facilitated student onboarding into AWS console navigation, IAM role configuration, and EC2/S3 provisioning.',
      'Managed attendance, lab exercises, and resource distribution across the 10-day timeline.',
    ],
    tags: ['AWS', 'CLOUD', 'COMMUNITY', 'BOOTCAMP'],
    images: [
      '/images/events/aws-bootcamp/1.jpeg',
      '/images/events/aws-bootcamp/2.jpeg',
      '/images/events/aws-bootcamp/3.jpeg',
    ],
    editorialSpan: 'standard',
  },
  {
    id: 'healthcare-startup-expo',
    name: 'Healthcare Startup Expo',
    year: '2025',
    category: 'STARTUP / HEALTHCARE',
    role: 'Startup Representative',
    represented: 'RadiantPlay / Haptics Pvt Ltd.',
    shortDescription:
      'Represented the team showcasing gamified neuromuscular and rehabilitation exercise solutions.',
    involvement: [
      'Represented RadiantPlay / Haptics Pvt Ltd. at the healthcare innovation pavilion.',
      'Showcased interactive rehabilitation device prototypes and gamified exercise concepts.',
      'Gathered feedback from visiting clinicians, medical students, and rehabilitation specialists.',
    ],
    tags: ['HEALTHCARE', 'STARTUP', 'HAPTICS'],
    images: [
      '/images/events/haptics/1.jpeg',
      '/images/events/haptics/2.jpeg',
    ],
    editorialSpan: 'wide',
  },
  {
    id: 'aws-cloud-verse-2',
    name: 'AWS Cloud Verse 2.0',
    year: '2025',
    category: 'CLOUD / COMMUNITY',
    role: 'Community Volunteer',
    shortDescription:
      'Supported community operations, attendee management, and speaker session execution at Cloud Verse 2.0.',
    involvement: [
      'Volunteered with the community leadership team to facilitate smooth event logistics.',
      'Assisted speakers with technical session setup and live demonstration equipment.',
      'Engaged with community attendees to foster cloud learning and student participation.',
    ],
    tags: ['AWS', 'VOLUNTEER', 'COMMUNITY'],
    images: [
      '/images/events/aws-cloud-verse/1.jpeg',
      '/images/events/aws-cloud-verse/2.jpeg',
      '/images/events/aws-cloud-verse/3.jpeg',
    ],
    editorialSpan: 'standard',
  },
  {
    id: 'intellify-3',
    name: 'Intellify 3.0 — 2025',
    year: '2025',
    category: 'HACKATHON / AI',
    role: 'Finalist Team',
    shortDescription:
      'Built and pitched an AI-driven software solution under competitive hackathon conditions, reaching the finalist stage.',
    involvement: [
      'Collaborated within a multi-disciplinary team to architect and build an AI solution within the hackathon sprint.',
      'Integrated backend logic and machine learning APIs into a unified functional prototype.',
      'Delivered a technical pitch and product demonstration to the judging panel, advancing to the Finalist stage.',
    ],
    tags: ['HACKATHON', 'AI', 'FINALIST'],
    images: [
      '/images/events/intellify/1.jpeg',
      '/images/events/intellify/2.jpeg',
      '/images/events/intellify/3.jpeg',
      '/images/events/intellify/4.jpeg',
    ],
    editorialSpan: 'standard',
  },
];
