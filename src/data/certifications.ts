/**
 * Certifications Section Configuration & Verified Credential Data
 * 
 * Section 07 // CERTIFICATIONS
 * Supports the engineering stack with verified credentials across cloud, AI, software, and data.
 * Zero fabricated credential IDs, dates, or verification URLs.
 */

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  tags: string[];
  image?: string;
  verificationUrl?: string;
  credentialId?: string;
  issueDate?: string;
  status?: string;
  description?: string;
}

export interface CertificationsSectionConfig {
  sectionTag: string;
  heading: string;
  subheading: string;
  systemMeta: {
    matrixId: string;
    protocol: string;
  };
}

export const certificationsSectionConfig: CertificationsSectionConfig = {
  sectionTag: '07 // CERTIFICATIONS',
  heading: 'Credentials that support the stack.',
  subheading: 'A growing set of credentials across cloud, AI, software, and data.',
  systemMeta: {
    matrixId: 'MATRIX // CREDENTIALS',
    protocol: 'CREDENTIAL_LOG_V1',
  },
};

export const certificationsData: CertificationItem[] = [
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Cloud Foundations',
    issuer: 'AWS',
    category: 'CLOUD / INFRASTRUCTURE',
    tags: ['CLOUD', 'INFRASTRUCTURE'],
    description: 'Foundational cloud concepts, AWS core services, security, architecture, and deployment principles.',
    status: 'DOCUMENTED CREDENTIAL',
  },
  {
    id: 'aws-data-engineer',
    title: 'AWS Data Engineer',
    issuer: 'AWS',
    category: 'DATA / CLOUD',
    tags: ['DATA', 'CLOUD'],
    description: 'Data ingestion, ETL transformations, managed data stores, and serverless data processing in AWS.',
    status: 'DOCUMENTED CREDENTIAL',
  },
  {
    id: 'oracle-ai-foundations',
    title: 'Oracle AI Foundations',
    issuer: 'Oracle',
    category: 'AI / MACHINE LEARNING',
    tags: ['AI', 'MACHINE LEARNING'],
    description: 'Fundamentals of artificial intelligence, machine learning concepts, deep learning, and generative AI architectures.',
    status: 'DOCUMENTED CREDENTIAL',
  },
  {
    id: 'ibm-python-developer',
    title: 'Python Developer',
    issuer: 'IBM',
    category: 'PYTHON / SOFTWARE',
    tags: ['PYTHON', 'SOFTWARE'],
    description: 'Core and advanced Python programming, object-oriented design, algorithm implementation, and software engineering.',
    status: 'DOCUMENTED CREDENTIAL',
  },
  {
    id: 'cisco-data-science',
    title: 'Data Science',
    issuer: 'Cisco',
    category: 'DATA SCIENCE',
    tags: ['DATA SCIENCE', 'ANALYTICS'],
    description: 'Data analysis workflows, exploratory data analytics, statistical modeling, and data-driven insights.',
    status: 'DOCUMENTED CREDENTIAL',
  },
  {
    id: 'gfg-tensorflow',
    title: 'TensorFlow',
    issuer: 'GeeksForGeeks',
    category: 'MACHINE LEARNING',
    tags: ['MACHINE LEARNING', 'NEURAL NETWORKS'],
    description: 'Applied machine learning and neural network training with TensorFlow and Keras.',
    status: 'DOCUMENTED CREDENTIAL',
  },
];
