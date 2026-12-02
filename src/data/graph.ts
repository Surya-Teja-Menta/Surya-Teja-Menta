// Knowledge graph of the technologies Surya works with.
// Sources: resume.pdf (suryatejamenta.co.in/resume.pdf), the owner's own list (Dec 2025), and the roles on the site.
// Edges mean "used together" or "part of". Nothing here is invented: add a node by adding a line.

export type Domain =
  | 'sap'
  | 'genai'
  | 'ml'
  | 'vision'
  | 'cloud'
  | 'data'
  | 'lang';

export const domains: Record<Domain, { label: string; blurb: string }> = {
  sap: { label: 'SAP & enterprise', blurb: 'Building on SAP BTP at NTT DATA.' },
  genai: { label: 'Generative AI', blurb: 'RAG, chatbots, fine-tuning, LLM apps.' },
  ml: { label: 'Machine learning', blurb: 'Models, training, MLOps and time series.' },
  vision: { label: 'Vision & signals', blurb: 'Images, detection, sensor data.' },
  cloud: { label: 'Cloud & delivery', blurb: 'Containers, platforms, pipelines.' },
  data: { label: 'Data & analytics', blurb: 'SQL, dashboards, statistics.' },
  lang: { label: 'Languages', blurb: 'What it is all written in.' },
};

export type Node = {
  id: string;
  label: string;
  domain: Domain;
  // 3 = core and current, 2 = regular use, 1 = hands-on or earlier
  weight: 1 | 2 | 3;
  note?: string;
};

export const nodes: Node[] = [
  // SAP & enterprise (current role)
  { id: 'btp', label: 'SAP BTP', domain: 'sap', weight: 3, note: 'Business Technology Platform, the base for everything at NTT DATA.' },
  { id: 'aicore', label: 'SAP AI Core', domain: 'sap', weight: 3, note: 'Serving and running models on SAP.' },
  { id: 'hana', label: 'SAP HANA DB', domain: 'sap', weight: 3, note: 'Data layer, including vector storage.' },
  { id: 'aem', label: 'Advanced Event Mesh', domain: 'sap', weight: 3, note: 'Event-driven messaging between services.' },
  { id: 'eventmesh', label: 'Event Mesh', domain: 'sap', weight: 2 },
  { id: 'ui5', label: 'SAP UI5', domain: 'sap', weight: 2, note: 'Front ends for SAP apps.' },
  { id: 'cf', label: 'Cloud Foundry', domain: 'sap', weight: 3, note: 'Where the BTP apps run.' },
  { id: 'dynatrace', label: 'Dynatrace', domain: 'sap', weight: 2, note: 'Monitoring and tracing.' },

  // Cloud & delivery
  { id: 'k8s', label: 'Kubernetes', domain: 'cloud', weight: 3 },
  { id: 'docker', label: 'Docker', domain: 'cloud', weight: 3 },
  { id: 'maven', label: 'Maven', domain: 'cloud', weight: 2 },
  { id: 'mlops', label: 'MLOps', domain: 'cloud', weight: 3, note: 'Versioning, pipelines, automated deployment.' },
  { id: 'git', label: 'Git & GitHub', domain: 'cloud', weight: 3 },
  { id: 'gcp', label: 'GCP Cloud Run', domain: 'cloud', weight: 2 },
  { id: 'aws', label: 'AWS SageMaker', domain: 'cloud', weight: 1 },

  // Languages
  { id: 'java', label: 'Java', domain: 'lang', weight: 3 },
  { id: 'python', label: 'Python', domain: 'lang', weight: 3 },
  { id: 'sql', label: 'SQL & NoSQL', domain: 'lang', weight: 3 },
  { id: 'js', label: 'HTML, CSS, JS', domain: 'lang', weight: 2 },

  // Generative AI
  { id: 'rag', label: 'RAG', domain: 'genai', weight: 3, note: 'Multi-modal retrieval-augmented generation.' },
  { id: 'chatbots', label: 'Chatbots', domain: 'genai', weight: 3 },
  { id: 'finetune', label: 'LLM fine-tuning', domain: 'genai', weight: 3 },
  { id: 'llm', label: 'LLMs & prompting', domain: 'genai', weight: 3 },
  { id: 'langchain', label: 'LangChain', domain: 'genai', weight: 3 },
  { id: 'hf', label: 'Hugging Face', domain: 'genai', weight: 3 },
  { id: 'openai', label: 'OpenAI APIs', domain: 'genai', weight: 2 },
  { id: 'chroma', label: 'ChromaDB', domain: 'genai', weight: 2 },
  { id: 'pinecone', label: 'Pinecone', domain: 'genai', weight: 1 },
  { id: 'bm25', label: 'BM25', domain: 'genai', weight: 1 },
  { id: 'llama', label: 'Llama 3.2', domain: 'genai', weight: 1 },
  { id: 'chainlit', label: 'Chainlit', domain: 'genai', weight: 1 },
  { id: 'nlp', label: 'NLP', domain: 'genai', weight: 3, note: 'BART, T5, spaCy, NLTK.' },

  // Machine learning
  { id: 'mle', label: 'ML engineering', domain: 'ml', weight: 3 },
  { id: 'pytorch', label: 'PyTorch', domain: 'ml', weight: 3 },
  { id: 'tf', label: 'TensorFlow & Keras', domain: 'ml', weight: 2 },
  { id: 'sklearn', label: 'scikit-learn', domain: 'ml', weight: 3 },
  { id: 'ts', label: 'Time series', domain: 'ml', weight: 2, note: 'Sensor and vibration data.' },
  { id: 'rl', label: 'Reinforcement learning', domain: 'ml', weight: 1 },
  { id: 'stats', label: 'Statistics', domain: 'ml', weight: 2 },

  // Vision & signals
  { id: 'yolo', label: 'YOLOv8', domain: 'vision', weight: 3 },
  { id: 'opencv', label: 'OpenCV', domain: 'vision', weight: 2 },
  { id: 'esrgan', label: 'Real-ESRGAN', domain: 'vision', weight: 1 },
  { id: 'signal', label: 'Signal processing', domain: 'vision', weight: 2 },

  // Data
  { id: 'pandas', label: 'Pandas & NumPy', domain: 'data', weight: 3 },
  { id: 'dstudio', label: 'Google Data Studio', domain: 'data', weight: 2 },
  { id: 'viz', label: 'Visualization', domain: 'data', weight: 2 },
];

export const edges: [string, string][] = [
  // SAP
  ['btp', 'aicore'], ['btp', 'hana'], ['btp', 'aem'], ['btp', 'cf'], ['btp', 'ui5'], ['btp', 'dynatrace'], ['btp', 'java'],
  ['aem', 'eventmesh'], ['cf', 'java'], ['cf', 'maven'], ['java', 'maven'], ['ui5', 'js'],
  ['aicore', 'mlops'], ['aicore', 'finetune'], ['aicore', 'llm'], ['aicore', 'docker'], ['aicore', 'k8s'],
  ['hana', 'rag'], ['hana', 'sql'], ['aem', 'k8s'], ['dynatrace', 'k8s'],
  // Cloud & delivery
  ['k8s', 'docker'], ['docker', 'mlops'], ['mlops', 'mle'], ['mlops', 'git'], ['gcp', 'docker'], ['gcp', 'nlp'], ['aws', 'mle'],
  // GenAI
  ['rag', 'langchain'], ['rag', 'chroma'], ['rag', 'pinecone'], ['rag', 'bm25'], ['rag', 'llm'], ['rag', 'chatbots'],
  ['chatbots', 'llm'], ['chatbots', 'langchain'], ['chatbots', 'chainlit'], ['chatbots', 'dstudio'],
  ['llm', 'finetune'], ['llm', 'openai'], ['llm', 'llama'], ['llm', 'hf'], ['finetune', 'hf'], ['finetune', 'pytorch'],
  ['hf', 'nlp'], ['nlp', 'python'], ['langchain', 'python'], ['langchain', 'openai'], ['llama', 'hf'],
  // ML
  ['mle', 'pytorch'], ['mle', 'tf'], ['mle', 'sklearn'], ['mle', 'python'], ['pytorch', 'python'], ['tf', 'python'], ['sklearn', 'python'],
  ['ts', 'sklearn'], ['ts', 'signal'], ['ts', 'stats'], ['rl', 'pytorch'], ['stats', 'sklearn'],
  // Vision
  ['yolo', 'pytorch'], ['yolo', 'opencv'], ['opencv', 'python'], ['esrgan', 'pytorch'], ['esrgan', 'opencv'], ['signal', 'python'],
  // Data
  ['pandas', 'python'], ['pandas', 'sql'], ['pandas', 'stats'], ['dstudio', 'viz'], ['viz', 'pandas'], ['sql', 'dstudio'],
  ['js', 'python'],
];
