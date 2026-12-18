/**
 * Selected Work / Projects Data Configuration
 *
 * Verified, non-fork production-ready repositories from https://github.com/Saiiii0906
 */

export interface ProjectDetail {
  overview: string;
  architecture: string[];
  contributions: string[];
}

export interface ProjectVisualTag {
  title: string;
  subtitle: string;
  badge: string;
}

export interface Project {
  id: string;
  number: string;
  name: string;
  tagline: string;
  category: string;
  shortDescription: string;
  detailedDescription: ProjectDetail;
  role: string[];
  technologies: string[];
  githubUrl: string;
  architectureUrl?: string;
  liveUrl?: string;
  image?: string;
  visualTag: ProjectVisualTag;
  featured?: boolean;
}

export interface ProjectsSectionData {
  sectionTag: string;
  heading: string;
  subheading: string;
  projects: Project[];
}

export const projectsData: ProjectsSectionData = {
  sectionTag: '03 // SELECTED WORK',
  heading: "Things I've built.",
  subheading:
    'Production-ready AI, data engineering, automation, and cloud systems from my GitHub.',
  projects: [
    {
      id: 'sharanai',
      number: '01',
      name: 'SharanAI',
      tagline: 'AI Recruitment Intelligence System',
      category: 'AI / RECRUITMENT',
      shortDescription:
        'AI-powered recruiter platform automating resume parsing, semantic candidate matching, scoring, and hiring workflows.',
      detailedDescription: {
        overview:
          'SharanAI reduces manual resume screening overhead by parsing candidate profiles, extracting technical competencies, and scoring fit against role requirements.',
        architecture: [
          'FastAPI REST backend for resume ingestion and structured analysis',
          'LLM evaluation layer scoring candidate profiles against job descriptions',
          'Responsive React & TypeScript dashboard with candidate filtering',
        ],
        contributions: [
          'LLM prompt engineering and evaluation pipeline development',
          'FastAPI backend endpoints and structured JSON parsing',
          'Frontend/backend integration and state management',
        ],
      },
      role: ['LLM Development', 'Backend Development', 'Frontend/Backend Integration'],
      technologies: [
        'Python',
        'FastAPI',
        'LLMs',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'REST APIs',
      ],
      githubUrl: 'https://github.com/Saiiii0906/recruiter-system',
      image: '/images/projects/sharanai.svg',
      visualTag: {
        title: 'SHARANAI',
        subtitle: 'AI RECRUITMENT SYSTEM',
        badge: '[ SYSTEM / LLM ]',
      },
      featured: true,
    },
    {
      id: 'vantage',
      number: '02',
      name: 'Vantage',
      tagline: 'Road Safety Intelligence & Severity Prediction',
      category: 'ML / ROAD SAFETY',
      shortDescription:
        'AI/ML road safety platform combining accident severity prediction, spatial hotspot clustering, and corridor risk analysis.',
      detailedDescription: {
        overview:
          'Vantage analyzes multi-source transport telemetry to classify accident severity and surface high-risk traffic corridors.',
        architecture: [
          'ML inference pipeline for post-collision accident severity prediction',
          'Spatial clustering engine identifying accident-dense hotspots',
          'FastAPI telemetry backend deployed on GCP Compute Engine',
        ],
        contributions: [
          'LLM report synthesis and natural language analysis',
          'Interactive React web interface development',
          'Frontend/backend REST telemetry integration',
        ],
      },
      role: ['LLM Development', 'Frontend Development', 'Frontend/Backend Integration'],
      technologies: [
        'Python',
        'Machine Learning',
        'FastAPI',
        'React',
        'TypeScript',
        'GCP',
        'Tailwind CSS',
      ],
      githubUrl: 'https://github.com/Saiiii0906/road_accident_severity_prediction_and_hotspot_analysis',
      image: '/images/projects/vantage.svg',
      visualTag: {
        title: 'VANTAGE',
        subtitle: 'ROAD SAFETY INTELLIGENCE',
        badge: '[ ML / ANALYTICS ]',
      },
    },
    {
      id: 'data-workflow',
      number: '03',
      name: 'Automated E-Commerce Sales Pipeline',
      tagline: 'Scheduled Data Engineering & Reporting Pipeline',
      category: 'DATA ENGINEERING / AIRFLOW',
      shortDescription:
        'End-to-end Airflow 3.0.0 pipeline consolidating customer, order, and payment data into daily Google Sheets and email reports.',
      detailedDescription: {
        overview:
          'Automates daily executive sales reporting by extracting from Customer DB, Order DB, and Payment APIs, transforming metrics, and delivering scheduled CSV/Sheets reports.',
        architecture: [
          'Apache Airflow 3.0.0 DAGs orchestrating daily 9:00 AM ETL runs',
          'Multi-source ingestion across PostgreSQL/SQL databases and REST APIs',
          'Automated Google Sheets export and SMTP executive summary delivery',
        ],
        contributions: [
          'End-to-end Airflow DAG design and scheduling',
          'Data cleaning, transformation, and aggregation logic',
          'Automated reporting and alerting integration',
        ],
      },
      role: ['Data Engineering', 'Pipeline Architecture', 'Workflow Automation'],
      technologies: [
        'Python',
        'Apache Airflow',
        'Pandas',
        'Docker',
        'SQL',
        'Google Sheets API',
        'ETL',
      ],
      githubUrl: 'https://github.com/Saiiii0906/data_workflow',
      architectureUrl: 'https://github.com/Saiiii0906/data_workflow/blob/main/architecture.md',
      image: '/images/projects/data-workflow.svg',
      visualTag: {
        title: 'DATA WORKFLOW',
        subtitle: 'AIRFLOW ETL PIPELINE',
        badge: '[ DATA / AIRFLOW ]',
      },
    },
    {
      id: 'marketing-automation',
      number: '04',
      name: 'AI Marketing & Sales Automation',
      tagline: 'Human-in-the-Loop Outreach & Lead Intelligence',
      category: 'AI / AUTOMATION',
      shortDescription:
        'Modular n8n automation using Gemini and Qwen3 8B for prospect research, lead qualification, outreach, and reply analysis.',
      detailedDescription: {
        overview:
          'Automates end-to-end B2B prospect research, qualification scoring, personalized email drafting, and inbound reply intelligence with human approval gates.',
        architecture: [
          'Modular n8n workflow orchestration across research and outreach stages',
          'Hybrid LLM reasoning powered by Google Gemini and local Ollama (Qwen3 8B)',
          'Gmail and Google Sheets integration with approval-controlled execution',
        ],
        contributions: [
          'Multi-stage n8n workflow design and error handling',
          'LLM prompt pipelines for qualification and reply classification',
          'Human-in-the-loop approval and CRM sheet sync',
        ],
      },
      role: ['AI Workflow Engineer', 'LLM Integration', 'Automation Architecture'],
      technologies: [
        'n8n',
        'Google Gemini',
        'Ollama',
        'Qwen3 8B',
        'Gmail API',
        'Google Sheets',
        'REST APIs',
      ],
      githubUrl: 'https://github.com/Saiiii0906/marketing_automation_workflows',
      image: '/images/projects/marketing-automation.svg',
      visualTag: {
        title: 'MARKETING AI',
        subtitle: 'N8N OUTREACH ENGINE',
        badge: '[ AI / N8N ]',
      },
    },
    {
      id: 'smart-document-analyzer',
      number: '05',
      name: 'Smart Document Analyzer',
      tagline: 'Serverless Cloud Document Intelligence & RAG',
      category: 'CLOUD / DOCUMENT AI',
      shortDescription:
        'Serverless AWS pipeline using Textract OCR, Lambda, and Bedrock/SageMaker for document summarization and RAG Q&A.',
      detailedDescription: {
        overview:
          'Extracts structured text from PDFs and images using Amazon Textract, generates concise summaries, and powers retrieval-augmented Q&A.',
        architecture: [
          'Amazon S3 event-driven triggers invoking AWS Lambda functions',
          'Amazon Textract OCR pipeline for PDF and image text extraction',
          'Amazon Bedrock / SageMaker embeddings and RAG question-answering',
        ],
        contributions: [
          'Serverless AWS Lambda & S3 pipeline implementation',
          'Textract OCR parsing and document chunking',
          'RAG summarization and Q&A integration',
        ],
      },
      role: ['Cloud Architecture', 'Backend Development', 'RAG Pipeline'],
      technologies: [
        'Python',
        'AWS Lambda',
        'Amazon S3',
        'AWS Textract',
        'Amazon Bedrock',
        'SageMaker',
        'RAG',
      ],
      githubUrl: 'https://github.com/Saiiii0906/smart_document_analyzer',
      image: '/images/projects/smart-document-analyzer.svg',
      visualTag: {
        title: 'DOC ANALYZER',
        subtitle: 'SERVERLESS AWS RAG',
        badge: '[ CLOUD / AWS ]',
      },
    },
  ],
};
