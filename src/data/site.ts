// Every fact on the site lives here. Dates drive the live counters.

export const person = {
  name: 'Surya Teja Menta',
  role: 'AI Engineer',
  employer: 'NTT DATA',
  client: 'SAP',
  email: 'mentasuryateja@gmail.com',
  // First day in industry (Tudip). The exact day was not recorded; change it here.
  careerStart: '2020-10-01T00:00:00+05:30',
  currentStart: '2025-12-15T00:00:00+05:30',
  resume: '/resume.html',
  summary:
    'AI engineer building enterprise generative AI on SAP Business Technology Platform for NTT DATA. Before that, GenAI, RAG and deep learning at Robert Bosch. On the side, building Adyora: an Android app and a YouTube channel.',
};

export const links = [
  { label: 'YouTube', href: 'https://www.youtube.com/@AdyoraAI' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/surya-teja-menta/' },
  { label: 'GitHub', href: 'https://github.com/Surya-Teja-Menta' },
  { label: 'Medium', href: 'https://mentasuryateja.medium.com' },
  { label: 'Substack', href: 'https://mentasuryateja.substack.com' },
  { label: 'X', href: 'https://twitter.com/suryaTejamenta' },
];

export const currentStack = [
  'SAP BTP',
  'SAP HANA DB',
  'SAP AI Core',
  'Advanced Event Mesh',
  'Dynatrace',
];

export type Role = {
  title: string;
  org: string;
  place?: string;
  start: string; // ISO date
  end?: string; // ISO date, omitted = present
  note: string;
  points: string[];
  stack: string[];
  kind: 'work' | 'study';
};

export const roles: Role[] = [
  {
    title: 'AI Engineer',
    org: 'NTT DATA, working with SAP',
    start: '2025-12-15',
    note: 'Generative AI for SAP as an external engineer, on SAP Business Technology Platform.',
    points: [
      'Build and run AI services on SAP BTP with SAP AI Core and SAP HANA DB.',
      'Connect services through Event Mesh and Advanced Event Mesh.',
      'Deploy apps on Cloud Foundry and Kubernetes; Java services built with Maven; front ends in SAP UI5.',
      'Work on RAG, chatbots, LLM fine-tuning, ML engineering and MLOps.',
      'Monitor services with Dynatrace.',
    ],
    stack: ['SAP BTP', 'SAP AI Core', 'SAP HANA DB', 'Advanced Event Mesh', 'Kubernetes', 'Cloud Foundry', 'Java', 'Maven', 'SAP UI5', 'Dynatrace'],
    kind: 'work',
  },
  {
    title: 'Senior Data Scientist (Gen AI, NLP, AI/ML)',
    org: 'Robert Bosch GmbH',
    place: 'Bangalore',
    start: '2024-01-01',
    end: '2025-12-14',
    note: 'Generative AI, computer vision and time-series work for enterprise customers.',
    points: [
      'Designed and deployed custom YOLOv8 models for computer vision applications.',
      'Built multi-modal RAG pipelines for document processing, contextual retrieval and GenAI insights.',
      'Worked on time-series data for the Adnoc project; built ML for signal processing and sensor vibration analytics with scikit-learn, PyTorch and TensorFlow.',
      'Worked on LLM fine-tuning, prompt engineering and efficient model inference.',
      'Brought MLOps practice to AI pipelines: model versioning and automated deployment.',
    ],
    stack: ['YOLOv8', 'RAG', 'LLM fine-tuning', 'PyTorch', 'TensorFlow', 'scikit-learn', 'MLOps'],
    kind: 'work',
  },
  {
    title: 'Subject Matter Expert (Data Analyst)',
    org: 'Tudip Technologies',
    place: 'Pune',
    start: '2020-10-01',
    end: '2023-10-31',
    note: 'Analytics, NLP automation and dashboards for content management.',
    points: [
      'Built interactive analytics dashboards and reports in Google Data Studio.',
      'Automated text summarisation and paraphrasing with BART and T5, deployed on Google Cloud Run.',
      'Built AI-powered data visualisation tools for real-time business intelligence.',
      'Integrated LLM-powered chatbots with the Google Sheets API.',
      'Received the Best Team Award for highest client appreciation and impactful AI-driven automation.',
    ],
    stack: ['Google Data Studio', 'BART', 'T5', 'Google Cloud Run', 'LLM chatbots'],
    kind: 'work',
  },
  {
    title: 'B.Tech, Computer Science & Engineering',
    org: 'PBR VITS',
    place: 'Kavali',
    start: '2016-06-01',
    end: '2020-05-31',
    note: "Bachelor's degree with 78.3%. Took part in paper presentations and won prizes.",
    points: [],
    stack: [],
    kind: 'study',
  },
];

export const education = [
  { name: "Bachelor's Degree (CS), PBR VITS, Kavali", when: 'June 2016 – May 2020', text: 'Graduated with 78.3%. Took part in paper presentations and won prizes.' },
  { name: 'HSC, Narayana Junior College, Kavali', when: 'June 2014 – May 2016', text: 'Completed with 92.5%.' },
  { name: 'SSC, Kranthi EM School, Kavali', when: 'June 2004 – May 2014', text: 'Completed with 87%. Took part in school dramas and sports.' },
];

export const softSkills = [
  ['Analytical thinking', 'Data analysis, statistical techniques and complex datasets.'],
  ['Problem solving', 'Interpreting data, implementing algorithms and finding solutions.'],
  ['Collaboration', 'Worked with Google on the Google LX project and with clients on analytics dashboards.'],
  ['Communication', 'AI/ML blogs, paper presentations, explaining complex ideas to technical and non-technical people.'],
  ['Continuous learning', 'Advanced courses and certifications in data science, machine learning and deep learning.'],
  ['Time management', 'Handling several projects at once while meeting deadlines.'],
];

export type Project = {
  id: string;
  name: string;
  year: number;
  group: 'GenAI' | 'Vision' | 'Reinforcement' | 'Language' | 'Health';
  href: string;
  text: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    id: 'rag',
    name: 'Advanced RAG System',
    year: 2025,
    group: 'GenAI',
    href: 'https://github.com/Surya-Teja-Menta/Advanced_RAG_System',
    text: 'A research assistant that reads documents of many kinds and answers from them: semantic chunking, a ChromaDB vector store and context-aware LLM answers.',
    stack: ['RAG', 'ChromaDB', 'LLM'],
  },
  {
    id: 'vizdoom',
    name: 'ViZDoom Bot',
    year: 2021,
    group: 'Reinforcement',
    href: 'https://github.com/Surya-Teja-Menta/VIZDOOM',
    text: 'An agent that learns to play DOOM from pixels, trained with Deep Q-Networks, PPO and curriculum learning.',
    stack: ['DQN', 'PPO', 'Curriculum learning'],
  },
  {
    id: 'aicaps',
    name: 'AI-CAPS',
    year: 2022,
    group: 'Language',
    href: 'https://github.com/Surya-Teja-Menta/AI-CAPS',
    text: 'Live speech recognition that translates what you say into 18 languages, built on Google Cloud Speech streaming and Streamlit.',
    stack: ['Speech', 'Translation', 'Streamlit'],
  },
  {
    id: 'qa',
    name: 'QA Summarization',
    year: 2022,
    group: 'Language',
    href: 'https://github.com/Surya-Teja-Menta/QA_Summerization',
    text: 'Paraphrasing and summarising question-answer data with fine-tuned Hugging Face Transformers, in a Streamlit app.',
    stack: ['Transformers', 'Summarization'],
  },
  {
    id: 'enhance',
    name: 'Re-Enhance.AI',
    year: 2020,
    group: 'Vision',
    href: 'https://github.com/Surya-Teja-Menta/Re-Enhance.AI',
    text: 'Image super-resolution with Real-ESRGAN in PyTorch, running many images at once on multiple threads.',
    stack: ['Real-ESRGAN', 'PyTorch'],
  },
  {
    id: 'fmoke',
    name: 'Fire & Smoke Detection',
    year: 2022,
    group: 'Vision',
    href: 'https://github.com/Surya-Teja-Menta/Fmoke-Detection',
    text: 'A convolutional network that spots fire and smoke in images, fine-tuned from pre-trained models.',
    stack: ['CNN', 'Transfer learning'],
  },
  {
    id: 'heart',
    name: 'Heart Attack Prediction',
    year: 2022,
    group: 'Health',
    href: 'https://github.com/Surya-Teja-Menta/Heart_Attack_Prediction',
    text: 'Predicts heart-attack risk from patient data with a support vector classifier, 95.7% accuracy.',
    stack: ['SVC', 'scikit-learn'],
  },
];

export const groups: Record<Project['group'], string> = {
  GenAI: 'Generative AI',
  Vision: 'Computer vision',
  Reinforcement: 'Reinforcement learning',
  Language: 'Language & speech',
  Health: 'Health ML',
};

export const adyora = [
  {
    id: 'app',
    name: 'Adyora for Android',
    kind: 'App',
    text: 'Your bank, card and UPI messages become a clean expense ledger, budgets and a list of what is due next: EMIs, SIPs, premiums, card bills. A small model reads them on your phone. No bank login, nothing uploaded.',
    status: 'In progress',
    href: '',
  },
  {
    id: 'channel',
    name: 'Adyora on YouTube',
    kind: 'Channel',
    text: 'Lessons on AI, machine learning and system design, told in plain words. New videos are in progress.',
    status: 'Videos in progress',
    href: 'https://www.youtube.com/@AdyoraAI',
  },
];

export const writing = [
  {
    title: 'What is ensemble learning',
    date: '2023-02-01',
    href: 'https://medium.com/@suryatejamenta/actually-what-is-ensembling-learning-1-3ef54b8f56e2',
    text: 'Why many models voting together beat one.',
  },
  {
    title: 'In to decision trees, part 2',
    date: '2022-12-06',
    href: 'https://medium.com/@suryatejamenta/in-to-decision-trees-part-2-f86c220c5c1f',
    text: 'Splitting criteria, information gain and Gini impurity.',
  },
  {
    title: 'In to decision trees, part 1',
    date: '2022-11-13',
    href: 'https://medium.com/@suryatejamenta/in-the-decision-trees-part-1-db4ac86800a',
    text: 'How a tree decides, for classification and regression.',
  },
  {
    title: 'Into the logistic regression',
    date: '2022-10-31',
    href: 'https://medium.com/@suryatejamenta/into-the-logistic-regression-b42eb4791f2a',
    text: 'Classification basics and why the decision boundary matters.',
  },
  {
    title: 'In to the linear regression',
    date: '2022-10-17',
    href: 'https://medium.com/@suryatejamenta/in-to-the-linear-regression-f2288cc6109c',
    text: 'The relationship between what you know and what you predict.',
  },
  {
    title: 'A simple language detection application',
    date: '2022-10-07',
    href: 'https://medium.com/@suryatejamenta/a-simple-language-detection-application-754b95084b14',
    text: 'Building and deploying a small NLP model.',
  },
  {
    title: 'Upsampling and transposed convolutions',
    date: '2022-09-29',
    href: 'https://medium.com/@suryatejamenta/upsampler-and-convolution-transpose-layers-7e4346c05bb6',
    text: 'How vision models grow an image back up.',
  },
  {
    title: 'Unsimply model decay',
    date: '2022-05-22',
    href: 'https://medium.com/@mentasuryateja/unsimply-model-decay-aa3689975ada',
    text: 'Why models get worse in production: drift in data and concepts.',
  },
];

export const certifications = [
  { name: 'SAP Certified - Solution Architect - SAP Business AI Platform', by: 'SAP' },
  { name: 'SAP Certified - SAP Generative AI Developer', by: 'SAP' },
  { name: 'IBM Data Science Professional Certificate', by: 'Coursera', href: '/ibm.pdf' },
  { name: 'Advanced Deep Learning', by: 'iNeuron.ai' },
  { name: 'Full Stack Web Development', by: 'Udemy' },
  { name: 'Python & Web Development', by: 'Igate Solutions' },
];
