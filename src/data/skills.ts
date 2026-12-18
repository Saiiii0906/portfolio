export type SkillCategoryId =
  | 'all'
  | 'programming'
  | 'machine-learning'
  | 'data-analysis'
  | 'web-apis'
  | 'cloud-tools';

export interface SkillFilterTab {
  id: SkillCategoryId;
  label: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategoryId, 'all'>;
  iconKey: string;
}

export const skillFilterTabs: SkillFilterTab[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'programming', label: 'Programming' },
  { id: 'machine-learning', label: 'Machine Learning' },
  { id: 'data-analysis', label: 'Data Analysis' },
  { id: 'web-apis', label: 'Web & APIs' },
  { id: 'cloud-tools', label: 'Cloud & Tools' },
];

export const stackHeader = {
  sectionTag: '02 // ENGINEERING STACK',
  heading: 'Skills & Toolset',
  subheading: 'Core languages, machine learning frameworks, data analysis, web APIs, and cloud tooling.',
};

export const skillsList: SkillItem[] = [
  // Programming
  { id: 'python', name: 'Python', category: 'programming', iconKey: 'python' },
  { id: 'java', name: 'Java', category: 'programming', iconKey: 'java' },
  { id: 'javascript', name: 'JavaScript', category: 'programming', iconKey: 'javascript' },
  { id: 'cpp', name: 'C++', category: 'programming', iconKey: 'cpp' },

  // Machine Learning
  { id: 'ml-fundamentals', name: 'ML Fundamentals', category: 'machine-learning', iconKey: 'brain' },
  { id: 'tensorflow', name: 'TensorFlow', category: 'machine-learning', iconKey: 'tensorflow' },
  { id: 'sentence-transformers', name: 'Sentence Transformers', category: 'machine-learning', iconKey: 'sparkles' },
  { id: 'keras', name: 'Keras', category: 'machine-learning', iconKey: 'keras' },
  { id: 'scikit-learn', name: 'scikit-learn', category: 'machine-learning', iconKey: 'sklearn' },

  // Data Analysis
  { id: 'pandas', name: 'Pandas', category: 'data-analysis', iconKey: 'pandas' },
  { id: 'numpy', name: 'NumPy', category: 'data-analysis', iconKey: 'numpy' },
  { id: 'matplotlib', name: 'Matplotlib', category: 'data-analysis', iconKey: 'chart' },
  { id: 'data-cleaning', name: 'Data Cleaning', category: 'data-analysis', iconKey: 'filter' },
  { id: 'data-analysis', name: 'Data Analysis', category: 'data-analysis', iconKey: 'analytics' },
  { id: 'pyspark', name: 'PySpark', category: 'data-analysis', iconKey: 'spark' },

  // Web and APIs
  { id: 'html', name: 'HTML', category: 'web-apis', iconKey: 'html' },
  { id: 'css', name: 'CSS', category: 'web-apis', iconKey: 'css' },
  { id: 'react', name: 'React', category: 'web-apis', iconKey: 'react' },
  { id: 'fastapi', name: 'FastAPI', category: 'web-apis', iconKey: 'fastapi' },
  { id: 'rest-apis', name: 'REST APIs', category: 'web-apis', iconKey: 'api' },

  // Cloud Computing and Tools
  { id: 'aws-lambda', name: 'AWS Lambda', category: 'cloud-tools', iconKey: 'aws' },
  { id: 'aws-s3', name: 'Amazon S3', category: 'cloud-tools', iconKey: 's3' },
  { id: 'aws-dynamodb', name: 'DynamoDB', category: 'cloud-tools', iconKey: 'database' },
  { id: 'aws-textract', name: 'AWS Textract', category: 'cloud-tools', iconKey: 'scan' },
  { id: 'git', name: 'Git', category: 'cloud-tools', iconKey: 'git' },
  { id: 'github', name: 'GitHub', category: 'cloud-tools', iconKey: 'github' },
  { id: 'vscode', name: 'VS Code', category: 'cloud-tools', iconKey: 'code' },
  { id: 'n8n', name: 'n8n', category: 'cloud-tools', iconKey: 'workflow' },
  { id: 'docker', name: 'Docker', category: 'cloud-tools', iconKey: 'docker' },
  { id: 'maven-testng', name: 'Maven (TestNG)', category: 'cloud-tools', iconKey: 'test' },
];
