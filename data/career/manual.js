window.AI_CAREER_MANUAL = [
  // BEGINNER
  {
    id: "path-roadmap-stage1",
    level: "beginner",
    category: "Roadmap",
    title: "Stage 1: Software Engineering Foundation",
    readTime: "4 min",
    overview: "Every durable AI career path starts with a strong software engineering base before specializing in models or infrastructure.",
    sections: [
      {
        heading: "What to Learn",
        body: "Learn one production language deeply (Python is a strong default for AI; TypeScript is useful for product-facing work). Build APIs, database-backed applications, tests, and background jobs. Use Git, Linux, Docker, CI, and cloud deployment. Learn SQL, data structures, debugging, and system design."
      },
      {
        heading: "Milestone",
        body: "Ship and operate a small production-style application with authentication, logging, tests, and deployment."
      },
      {
        heading: "Recommended Default Route",
        body: "Software Engineer -> AI Application Engineer -> LLM / GenAI Engineer or AI Platform Engineer."
      }
    ]
  },
  {
    id: "path-ai-app-engineer",
    level: "beginner",
    category: "Product & Applied AI",
    title: "AI Application Engineer",
    readTime: "5 min",
    overview: "Deliver useful software features by integrating AI models and services into well-engineered applications.",
    sections: [
      {
        heading: "Typical Work",
        body: "Integrate hosted or self-hosted models through APIs and model gateways. Build backend services, user interfaces, workflows, and tool integrations. Implement retrieval, structured outputs, function/tool calling, and human-in-the-loop flows. Add fallbacks, rate limits, privacy controls, and latency/cost management. Test AI features using representative datasets."
      },
      {
        heading: "Core Skills",
        body: "Strong programming in Python, TypeScript, Java, C#, or another production language. HTTP/REST, databases, auth, queues, and cloud deployment. Prompting, context design, structured output, tool-calling patterns. Basic ML concepts, AI evaluation, observability, security, and product thinking."
      },
      {
        heading: "Progression",
        body: "Software Engineer -> AI Application Engineer -> Senior AI Engineer / AI Product Engineer -> Staff AI Engineer / AI Tech Lead."
      },
      {
        heading: "Portfolio Project",
        body: "Deployed AI workflow app with auth, structured outputs, citations, evaluation, and cost/latency monitoring."
      }
    ]
  },
  {
    id: "path-ai-product-engineer",
    level: "beginner",
    category: "Product & Applied AI",
    title: "AI Product Engineer",
    readTime: "4 min",
    overview: "Deliver AI features end-to-end with strong product ownership, UX judgment, and measurable outcomes.",
    sections: [
      {
        heading: "Primary Responsibility",
        body: "Own shipped user experiences, experiments, and product metrics across the full stack."
      },
      {
        heading: "Core Technical Emphasis",
        body: "Full-stack development, UX/product judgment, AI integration, and analytics."
      },
      {
        heading: "Best Fit When",
        body: "You prefer building user-facing software and shipping features over training foundation models or infrastructure work."
      }
    ]
  },

  // INTERMEDIATE
  {
    id: "path-roadmap-stage2",
    level: "intermediate",
    category: "Roadmap",
    title: "Stage 2: AI Foundations",
    readTime: "4 min",
    overview: "Build conceptual and practical fluency with machine learning, transformers, model APIs, and systematic evaluation.",
    sections: [
      {
        heading: "What to Learn",
        body: "Learn supervised learning, validation, overfitting, metrics, and data leakage. Understand embeddings, transformers, tokenization, and inference at a conceptual level. Use a model API and one open-source ML framework. Learn how to build evaluation datasets and compare model outputs systematically."
      },
      {
        heading: "Milestone",
        body: "Train a baseline model and build an AI feature with a repeatable evaluation suite."
      }
    ]
  },
  {
    id: "path-llm-genai-engineer",
    level: "intermediate",
    category: "Generative AI & Data",
    title: "LLM / GenAI Engineer",
    readTime: "6 min",
    overview: "Design and improve systems whose central capability is a large language, multimodal, or generative model.",
    sections: [
      {
        heading: "Typical Work",
        body: "Build RAG, semantic search, and knowledge-grounded systems. Design agentic or tool-using workflows with bounded permissions. Compare models on quality, latency, throughput, and cost. Develop evaluation datasets, graders, regression tests, and failure taxonomies. Apply fine-tuning, adapters, distillation, or prompt/context optimization when justified."
      },
      {
        heading: "Core Skills",
        body: "Python and backend engineering; APIs, async workloads, distributed services. Transformer and LLM fundamentals, tokenization, embeddings, attention, inference. Retrieval, reranking, vector search, hybrid search. Evaluation design, statistics, observability, error analysis, GPU/inference constraints, privacy, and AI security basics."
      },
      {
        heading: "Progression",
        body: "Software Engineer / ML Engineer -> GenAI Engineer -> Senior LLM Engineer -> Staff / Principal GenAI Engineer or AI Architect."
      },
      {
        heading: "Portfolio Project",
        body: "RAG or tool-using system benchmarked against a curated test set, with documented failure analysis."
      }
    ]
  },
  {
    id: "path-data-engineer-ai",
    level: "intermediate",
    category: "Generative AI & Data",
    title: "Data Engineer (AI / ML)",
    readTime: "4 min",
    overview: "Build high-quality data systems that support model training, retrieval, analytics, and inference.",
    sections: [
      {
        heading: "Typical Work",
        body: "Batch/stream pipelines, data contracts, data quality tests, feature/embedding datasets, lineage, access controls, and data lifecycle management."
      },
      {
        heading: "Core Skills",
        body: "SQL, Python, distributed processing, orchestration, storage systems, data modeling, testing, and governance."
      },
      {
        heading: "Progression",
        body: "Software Engineer / Analytics Engineer -> Data Engineer -> Senior Data Engineer -> Staff Data Engineer / Data Platform Architect."
      },
      {
        heading: "Portfolio Project",
        body: "Versioned dataset pipeline with data contracts, quality checks, lineage, and training-ready outputs."
      }
    ]
  },

  // ADVANCED
  {
    id: "path-ml-engineer",
    level: "advanced",
    category: "Core ML & Modalities",
    title: "ML Engineer",
    readTime: "6 min",
    overview: "Build production systems that use learned models to make predictions, rank items, classify data, detect patterns, or support decisions.",
    sections: [
      {
        heading: "Typical Work",
        body: "Prepare datasets, labels, features, and train/val/test splits. Train, tune, and compare models; establish baselines and avoid leakage. Implement feature and training pipelines. Deploy models for batch or online inference. Monitor model quality, drift, data quality, and business impact."
      },
      {
        heading: "Core Skills",
        body: "Python, SQL, software engineering, testing, version control. Probability, statistics, linear algebra, optimization, ML evaluation. Scikit-learn and at least one deep-learning framework such as PyTorch. Feature engineering, experiment tracking, data pipelines, model serving, calibration, robustness, fairness, and monitoring."
      },
      {
        heading: "Progression",
        body: "Software Engineer / Data Scientist -> ML Engineer -> Senior ML Engineer -> Staff / Principal ML Engineer or ML Tech Lead."
      },
      {
        heading: "Portfolio Project",
        body: "End-to-end ML service with reproducible training, model registry, online inference, and drift checks."
      }
    ]
  },
  {
    id: "path-mlops-engineer",
    level: "advanced",
    category: "Core ML & Modalities",
    title: "MLOps Engineer",
    readTime: "5 min",
    overview: "Make the ML lifecycle reproducible, deployable, observable, scalable, and governable.",
    sections: [
      {
        heading: "Typical Work",
        body: "Build automated training, testing, release, and deployment pipelines. Manage experiment tracking, artifact storage, model registries, and lineage. Standardize environments and reproducible workflows. Operate batch and online inference infrastructure. Monitor service health, data quality, model performance, and drift. Implement access control, approvals, rollback, and auditability."
      },
      {
        heading: "Core Skills",
        body: "Linux, Python, shell scripting, Git, containers, CI/CD. Cloud infrastructure, Kubernetes, IaC. Workflow orchestration, data systems, artifact and model management. Observability, reliability engineering, incident response, security, training/serving skew, drift, and reproducibility."
      },
      {
        heading: "Progression",
        body: "DevOps / Platform Engineer / ML Engineer -> MLOps Engineer -> Senior MLOps / ML Platform Engineer -> Staff Platform Engineer / ML Platform Architect."
      },
      {
        heading: "Portfolio Project",
        body: "Automated training-to-deployment pipeline with model approval, rollback, monitoring, and reproducibility."
      }
    ]
  },
  {
    id: "path-computer-vision-engineer",
    level: "advanced",
    category: "Core ML & Modalities",
    title: "Computer Vision Engineer",
    readTime: "4 min",
    overview: "Build systems that interpret images and video for detection, segmentation, OCR, tracking, and visual inspection.",
    sections: [
      {
        heading: "Primary Responsibility",
        body: "Develop and deploy visual perception pipelines across real-world image and video streams."
      },
      {
        heading: "Core Technical Emphasis",
        body: "Image processing, deep learning, CV datasets, evaluation, and edge or cloud deployment."
      }
    ]
  },
  {
    id: "path-nlp-speech-engineer",
    level: "advanced",
    category: "Core ML & Modalities",
    title: "NLP / Speech Engineer",
    readTime: "4 min",
    overview: "Build language, speech, and conversational systems including search, classification, ASR, and TTS.",
    sections: [
      {
        heading: "Primary Responsibility",
        body: "Deliver language pipelines, speech recognition/synthesis, and conversational systems."
      },
      {
        heading: "Core Technical Emphasis",
        body: "NLP, linguistics, deep learning, signal processing, and evaluation."
      }
    ]
  },

  // PROFESSIONAL
  {
    id: "path-ai-platform-engineer",
    level: "professional",
    category: "Platform, Quality & Security",
    title: "AI Platform Engineer",
    readTime: "5 min",
    overview: "Provide shared, secure, reliable infrastructure that makes AI development and inference easier for product and ML teams.",
    sections: [
      {
        heading: "Typical Work",
        body: "Build model gateways, deployment abstractions, API standards, and developer SDKs. Operate inference services, GPU pools, caches, routing, and quotas. Provide reusable evaluation, prompt/version management, tracing, and observability. Manage multi-tenant access, data boundaries, and platform reliability."
      },
      {
        heading: "Core Skills",
        body: "Distributed systems, cloud/platform engineering, API design, containers, observability, model-serving concepts, and security."
      },
      {
        heading: "Progression",
        body: "Backend / Platform Engineer -> AI Platform Engineer -> Senior / Staff AI Platform Engineer -> AI Infrastructure Architect."
      },
      {
        heading: "Portfolio Project",
        body: "Model gateway with routing, quotas, tracing, load tests, and deployment automation."
      }
    ]
  },
  {
    id: "path-ai-eval-engineer",
    level: "professional",
    category: "Platform, Quality & Security",
    title: "AI Evaluation / Quality Engineer",
    readTime: "5 min",
    overview: "Establish whether an AI system is correct, useful, robust, safe, and fit for its intended context.",
    sections: [
      {
        heading: "Typical Work",
        body: "Build golden datasets, benchmark suites, and automated regression tests. Measure groundedness, task success, factuality, latency, cost, and refusal behavior. Test edge cases, prompt injection, misuse, and distribution shifts. Compare automated graders with human evaluation and create release gates."
      },
      {
        heading: "Core Skills",
        body: "Test engineering, Python, statistics, experiment design, domain-specific quality criteria, LLM evaluation, and security testing."
      },
      {
        heading: "Progression",
        body: "QA / Software Engineer / ML Engineer -> AI Evaluation Engineer -> AI Quality Lead / Evaluation Scientist."
      },
      {
        heading: "Portfolio Project",
        body: "Evaluation harness with test cases, metrics, grader validation, regression reports, and release gates."
      }
    ]
  },
  {
    id: "path-ai-security-engineer",
    level: "professional",
    category: "Platform, Quality & Security",
    title: "AI Security Engineer",
    readTime: "4 min",
    overview: "Secure AI applications, models, data, and tool integrations against adversarial misuse and data leakage.",
    sections: [
      {
        heading: "Typical Output",
        body: "Threat models, security controls, security tests, and hardened AI systems."
      },
      {
        heading: "Core Technical Emphasis",
        body: "AppSec, identity, data security, adversarial ML, and threat modeling (including OWASP Top 10 for LLM Applications)."
      }
    ]
  },

  // EXPERT
  {
    id: "path-applied-scientist",
    level: "expert",
    category: "Research, Systems & Robotics",
    title: "Applied Scientist / Research Engineer",
    readTime: "5 min",
    overview: "Investigate methods that improve model capability, efficiency, or reliability, and turn validated ideas into implementations.",
    sections: [
      {
        heading: "Typical Work",
        body: "Formulate hypotheses and design controlled experiments. Reproduce papers, develop prototypes, and compare methods. Work on model architectures, training, fine-tuning, optimization, or evaluation. Analyze results statistically and document limitations."
      },
      {
        heading: "Core Skills",
        body: "Advanced Python, PyTorch, mathematics, statistics, experimental design, paper reading, and strong coding. Some roles require a master's or PhD; requirements vary substantially."
      },
      {
        heading: "Progression",
        body: "ML Engineer / Research Engineer -> Senior Research Engineer / Applied Scientist -> Staff / Principal Scientist or Research Lead."
      },
      {
        heading: "Portfolio Project",
        body: "Reproduce a published result, compare variants, and provide code plus a rigorous experiment report."
      }
    ]
  },
  {
    id: "path-ai-infra-inference",
    level: "expert",
    category: "Research, Systems & Robotics",
    title: "AI Infrastructure / Inference Engineer",
    readTime: "4 min",
    overview: "Optimize model serving, compute, and inference performance for high throughput and lower cost/latency.",
    sections: [
      {
        heading: "Typical Output",
        body: "High-throughput serving, GPU kernels or runtime optimizations, and cost/latency improvements."
      },
      {
        heading: "Core Technical Emphasis",
        body: "Systems programming, GPU architecture, compilers, and distributed serving."
      }
    ]
  },
  {
    id: "path-robotics-autonomy",
    level: "expert",
    category: "Research, Systems & Robotics",
    title: "Robotics / Autonomous Systems AI Engineer",
    readTime: "4 min",
    overview: "Integrate perception, planning, and learning into physical autonomous systems.",
    sections: [
      {
        heading: "Typical Output",
        body: "Robot perception/control, autonomy stacks, simulation, and real-world deployment."
      },
      {
        heading: "Core Technical Emphasis",
        body: "Robotics, control theory, computer vision, ML, and real-time systems."
      }
    ]
  }
];
