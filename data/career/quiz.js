window.AI_CAREER_QUIZ = [
  // BEGINNER
  {
    id: "q-app-vs-ml",
    level: "beginner",
    question: "How does AI Application Engineering primarily differ from ML Engineering?",
    options: [
      "It focuses on integrating AI capabilities into software products rather than training models.",
      "It requires writing custom GPU kernels for every feature.",
      "It does not involve evaluation or observability.",
      "It only applies to robotics and physical hardware."
    ],
    answer: 0,
    explanation: "AI Application Engineering centers on product software and model integration rather than training foundation models."
  },
  {
    id: "q-stage1-milestone",
    level: "beginner",
    question: "What is the Stage 1 milestone before specializing in AI?",
    options: [
      "Publish a research paper on transformer architectures.",
      "Ship and operate a small production-style application with auth, logging, tests, and deployment.",
      "Build a custom CUDA kernel from scratch.",
      "Fine-tune a 70B parameter language model."
    ],
    answer: 1,
    explanation: "Stage 1 emphasizes a durable software engineering foundation: APIs, databases, tests, logging, and deployment."
  },
  {
    id: "q-ai-product",
    level: "beginner",
    question: "What distinguishes an AI Product Engineer's core emphasis?",
    options: [
      "Full-stack development, UX/product judgment, AI integration, and analytics.",
      "Hardware circuit design and FPGA programming.",
      "Solely managing Kubernetes GPU clusters.",
      "Labeling datasets manually."
    ],
    answer: 0,
    explanation: "AI Product Engineers own end-to-end user experiences, experiments, and product metrics."
  },

  // INTERMEDIATE
  {
    id: "q-llm-durable",
    level: "intermediate",
    question: "Which skills are more durable for LLM / GenAI Engineers than prompt tricks alone?",
    options: [
      "Memorizing specific vendor UI menus",
      "Strong software engineering and evaluation skills",
      "Avoiding automated regression tests",
      "Manual deployment without version control"
    ],
    answer: 1,
    explanation: "Strong software engineering and evaluation skills endure across model generations."
  },
  {
    id: "q-data-eng-ai",
    level: "intermediate",
    question: "What is a key portfolio artifact for a Data Engineer (AI / ML)?",
    options: [
      "A versioned dataset pipeline with data contracts, quality checks, lineage, and training-ready outputs.",
      "A static marketing landing page.",
      "A standalone mobile game UI.",
      "A single ad-hoc CSV file on a laptop."
    ],
    answer: 0,
    explanation: "Reliable, governed, versioned data pipelines underpin both model training and retrieval systems."
  },
  {
    id: "q-stage2-milestone",
    level: "intermediate",
    question: "What is the Stage 2 (AI Foundations) milestone?",
    options: [
      "Design a multi-region GPU datacenter.",
      "Train a baseline model and build an AI feature with a repeatable evaluation suite.",
      "Replace all unit tests with manual spot checks.",
      "Memorize every hyperparameter name."
    ],
    answer: 1,
    explanation: "Stage 2 builds fluency with ML basics, baselines, model APIs, and repeatable evaluation."
  },

  // ADVANCED
  {
    id: "q-ml-vs-ds",
    level: "advanced",
    question: "How do ML Engineers typically differ from Data Scientists?",
    options: [
      "ML Engineers typically own more production software, pipelines, serving, and operational quality.",
      "ML Engineers never use Python or SQL.",
      "Data Scientists always manage Kubernetes clusters.",
      "ML Engineers never evaluate models on real-world data."
    ],
    answer: 0,
    explanation: "Organizational boundaries vary, but ML Engineers generally own more production engineering and serving."
  },
  {
    id: "q-mlops-focus",
    level: "advanced",
    question: "Which problem is central to MLOps Engineering?",
    options: [
      "Making the ML lifecycle reproducible, deployable, observable, scalable, and governable.",
      "Designing consumer logos and brand guidelines.",
      "Writing mobile UI animations.",
      "Avoiding automated CI/CD pipelines."
    ],
    answer: 0,
    explanation: "MLOps focuses on automation, registries, drift monitoring, approvals, rollback, and reproducibility."
  },
  {
    id: "q-cv-nlp",
    level: "advanced",
    question: "Which tasks belong to Computer Vision rather than NLP / Speech?",
    options: [
      "Object detection, segmentation, OCR, and visual tracking.",
      "Automatic speech recognition (ASR) and text-to-speech (TTS).",
      "Conversational intent classification.",
      "Document summarization."
    ],
    answer: 0,
    explanation: "Computer Vision interprets images and video; NLP / Speech focuses on language and audio."
  },

  // PROFESSIONAL
  {
    id: "q-mlops-vs-platform",
    level: "professional",
    question: "What is the typical distinction between MLOps and AI Platform Engineering?",
    options: [
      "MLOps emphasizes the ML lifecycle; AI Platform emphasizes shared infrastructure, developer experience, and inference services.",
      "MLOps only writes frontend code; AI Platform only labels datasets.",
      "They are completely unrelated disciplines.",
      "AI Platform Engineers never work with cloud or containers."
    ],
    answer: 0,
    explanation: "They overlap, with MLOps focusing on model lifecycle/workflows and AI Platform focusing on shared infra and DX."
  },
  {
    id: "q-ai-eval",
    level: "professional",
    question: "What is a core deliverable of an AI Evaluation / Quality Engineer?",
    options: [
      "Evaluation harnesses, golden datasets, grader validation, regression reports, and release gates.",
      "Custom PCB schematics.",
      "Database index sharding only.",
      "Sales pitch decks."
    ],
    answer: 0,
    explanation: "Evaluation engineers systematically establish whether AI systems are accurate, grounded, robust, and safe."
  },
  {
    id: "q-ai-security",
    level: "professional",
    question: "Which reference framework is highlighted for common LLM application security risks?",
    options: [
      "OWASP Top 10 for Large Language Model Applications",
      "HTML5 Canvas Specification",
      "CSS Flexbox Module",
      "POSIX Shell Utilities"
    ],
    answer: 0,
    explanation: "OWASP Top 10 for LLM Applications documents risks like prompt injection and insecure tool integrations."
  },

  // EXPERT
  {
    id: "q-research-vs-sci",
    level: "expert",
    question: "How do Research Engineers often differ from Applied Scientists?",
    options: [
      "Research Engineers often focus more on implementation and systems than publication, while Applied Scientists own more of the scientific agenda.",
      "Research Engineers never write code.",
      "Applied Scientists never run experiments.",
      "They never work with PyTorch or Python."
    ],
    answer: 0,
    explanation: "Both experiment with models, with Research Engineers leaning more toward implementation/systems."
  },
  {
    id: "q-ai-infra",
    level: "expert",
    question: "What is the primary technical emphasis of an AI Infrastructure / Inference Engineer?",
    options: [
      "Systems programming, GPU architecture, compilers, and distributed serving.",
      "UX wireframing and A/B testing copy.",
      "Data labeling workflows.",
      "Product marketing."
    ],
    answer: 0,
    explanation: "Inference engineers optimize throughput, latency, GPU kernels, and compute cost."
  },
  {
    id: "q-robotics",
    level: "expert",
    question: "Which three pillars does a Robotics / Autonomous Systems AI Engineer integrate?",
    options: [
      "Perception, planning, and learning/control in physical systems.",
      "SEO, copywriting, and billing.",
      "HTML, CSS, and SQL migrations.",
      "Email routing, DNS, and TLS certificates."
    ],
    answer: 0,
    explanation: "Autonomy stacks combine perception, planning, and real-time control with ML."
  }
];
