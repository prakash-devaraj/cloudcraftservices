import { Service, Testimonial, CoreValue } from './types';

export const SERVICES: Service[] = [
  {
    id: 'ai',
    title: 'AI Enablement & LLMs',
    icon: 'fa-brain',
    description: 'Empower your enterprise with custom Generative AI solutions, AI Agentic workflows, and seamless LLM integrations.',
    subServices: ['Custom LLM Fine-Tuning', 'AI Agentic Workflows', 'RAG & Vector Search Systems', 'Computer Vision & NLP', 'Predictive Analytics', 'Enterprise AI Strategy']
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    icon: 'fa-cloud',
    description: 'Scalable cloud architecture, Kubernetes orchestration, DevOps automation, and multi-cloud management.',
    subServices: ['AWS / Azure / GCP Migration', 'Kubernetes & Containerization', 'DevOps & CI/CD Pipelines', 'Serverless Architecture', 'Cloud Security & Compliance', 'Infrastructure as Code (IaC)']
  },
  {
    id: 'it',
    title: 'Enterprise IT Solutions',
    icon: 'fa-laptop-code',
    description: 'Modern full-stack web and mobile application engineering, microservices, and system modernization.',
    subServices: ['Full-Stack Web Apps', 'Mobile App Development (iOS/Android)', 'API & Microservices Architecture', 'UI/UX Design Systems', 'QA & Automated Testing', 'Legacy System Modernization']
  },
  {
    id: 'data',
    title: 'Data Engineering & BI',
    icon: 'fa-database',
    description: 'Transform raw enterprise data into real-time business intelligence and automated data processing pipelines.',
    subServices: ['ETL & Automated Pipelines', 'Data Warehousing (Snowflake/BigQuery)', 'Real-Time Stream Processing', 'Business Intelligence Dashboards', 'Data Governance & Privacy', 'ML Data Pipelines']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Chloe Woods',
    role: 'VP of Technology',
    company: 'The Brock Group',
    text: 'Cloudcraft played a key role in integrating AI workflows into our operations. Their team executed the transition smoothly with outstanding quality.'
  },
  {
    id: '2',
    author: 'Amber Barnwell',
    role: 'Head of IT Services',
    company: 'The Brock Group',
    text: 'The Cloudcraft team exceeded expectations last year. They deliver dependable IT and cloud solutions even under tight project timelines.'
  },
  {
    id: '3',
    author: 'Meagan Wise',
    role: 'Director of Enterprise Systems',
    company: 'The Brock Group',
    text: 'Our AI and IT initiatives supported by Cloudcraft have improved our team efficiency and delivery speeds significantly.'
  }
];

export const CORE_VALUES: CoreValue[] = [
  { title: 'Innovation', icon: 'fa-lightbulb', color: 'from-blue-500 to-cyan-400' },
  { title: 'Ethics & AI Safety', icon: 'fa-shield-halved', color: 'from-green-500 to-emerald-400' },
  { title: 'Integrity', icon: 'fa-scale-balanced', color: 'from-orange-500 to-amber-400' },
  { title: 'Excellence', icon: 'fa-award', color: 'from-purple-500 to-pink-400' },
  { title: 'Agility', icon: 'fa-rocket', color: 'from-red-500 to-orange-400' }
];

export const WHY_CHOOSE_US = [
  { title: 'AI Leadership', description: 'Cutting-edge Generative AI and machine learning capabilities tailored to solve complex enterprise problems.' },
  { title: 'Global IT Talent', description: 'Highly skilled engineers and architects delivering solutions for clients across USA, UK, Europe, and Dubai.' },
  { title: 'Technical Expertise', description: 'Deep domain experience across cloud-native platforms, AI pipelines, microservices, and cyber security.' },
  { title: 'Robust Agile Methodologies', description: 'Delivering production-grade software and AI models with rapid continuous deployment.' },
  { title: '24/7 Managed IT Support', description: 'Dedicated IT service management ensuring 99.99% uptime and immediate incident response.' },
  { title: 'Scalable Win-Win Partnership', description: 'Building long-term strategic relationships to maximize return on technology investment.' }
];
