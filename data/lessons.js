window.JAVA_DOJO_LESSONS = [
  // BEGINNER
  {
    id: "task-ai-app-engineer",
    level: "beginner",
    category: "Product & Applied AI",
    title: "AI Application Engineer: Workflow Spec",
    difficulty: "beginner",
    fileName: "ai_app_spec.java",
    summary: "Design a production-ready AI feature integrating a model API with structured outputs and monitoring.",
    prompt: "Implement a skeleton class covering API integration, structured output validation, fallback handling, and latency/cost logging.",
    starterCode: "class AIWorkflowService {\n    // TODO: call model API, validate structured output, add fallback, log latency/cost\n}\n",
    solution: "class AIWorkflowService {\n    String run(String input) {\n        String response = callModelApi(input);\n        if (!isValidJson(response)) return fallbackResponse();\n        logMetrics(response.length(), 120);\n        return response;\n    }\n    String callModelApi(String input) { return \"{}\"; }\n    boolean isValidJson(String s) { return s.startsWith(\"{\"); }\n    String fallbackResponse() { return \"{\\\"status\\\":\\\"fallback\\\"}\"; }\n    void logMetrics(int tokens, int latencyMs) {}\n}\n",
    hints: [
      "Include a model API call method and a fallback path.",
      "Log latency or token/cost metrics."
    ],
    checks: [
      { label: "Calls model API", pattern: "callModel|api|model", flags: "i", message: "Include a model API call." },
      { label: "Handles fallback", pattern: "fallback|retry|catch", flags: "i", message: "Add fallback or retry handling." },
      { label: "Logs latency/cost metrics", pattern: "latency|token|cost|metric|log", flags: "i", message: "Log latency, tokens, or cost metrics." }
    ]
  },
  {
    id: "task-ai-product-engineer",
    level: "beginner",
    category: "Product & Applied AI",
    title: "AI Product Engineer: Feature Experiment",
    difficulty: "beginner",
    fileName: "ai_product_experiment.java",
    summary: "Ship an AI feature with clear UX failure states and product analytics.",
    prompt: "Write a class that defines an experiment flag, user feedback tracking, and a graceful empty/error UX state.",
    starterCode: "class AIProductFeature {\n    // TODO: experiment flag, track user feedback, handle empty/error state\n}\n",
    solution: "class AIProductFeature {\n    boolean experimentEnabled = true;\n    void trackFeedback(String event, boolean helpful) {}\n    String renderErrorState() { return \"Could not generate result. Please retry.\"; }\n}\n",
    hints: [
      "Add an experiment/feature flag.",
      "Track user feedback or product metrics and handle an error state."
    ],
    checks: [
      { label: "Uses experiment/feature flag", pattern: "experiment|flag|variant", flags: "i", message: "Include an experiment or feature flag." },
      { label: "Tracks feedback or metrics", pattern: "feedback|metric|track|event", flags: "i", message: "Track user feedback or product metrics." },
      { label: "Handles error/empty UX state", pattern: "error|empty|retry", flags: "i", message: "Handle graceful error/empty UX state." }
    ]
  },

  // INTERMEDIATE
  {
    id: "task-llm-genai-engineer",
    level: "intermediate",
    category: "Generative AI & Data",
    title: "LLM / GenAI Engineer: RAG Pipeline",
    difficulty: "intermediate",
    fileName: "rag_pipeline.java",
    summary: "Build a retrieval-augmented generation pipeline with hybrid retrieval, reranking, and citations.",
    prompt: "Define a class that retrieves candidate documents, reranks them, builds a grounded prompt with citations, and evaluates groundedness.",
    starterCode: "class RagPipeline {\n    // TODO: retrieve, rerank, generate with citations, evaluate\n}\n",
    solution: "class RagPipeline {\n    String answer(String query) {\n        var docs = retrieve(query);\n        var topDocs = rerank(docs);\n        return generateWithCitations(query, topDocs);\n    }\n    Object retrieve(String q) { return q; }\n    Object rerank(Object d) { return d; }\n    String generateWithCitations(String q, Object d) { return \"Answer [1]\"; }\n}\n",
    hints: [
      "Include retrieve and rerank steps.",
      "Return citations or grounded context."
    ],
    checks: [
      { label: "Includes retrieval step", pattern: "retrieve|search|vector", flags: "i", message: "Add a retrieval step." },
      { label: "Includes reranking", pattern: "rerank|rank|score", flags: "i", message: "Add a reranking step." },
      { label: "Includes citations/grounding", pattern: "citation|source|ground", flags: "i", message: "Include citations or grounding." }
    ]
  },
  {
    id: "task-data-engineer-ai",
    level: "intermediate",
    category: "Generative AI & Data",
    title: "Data Engineer (AI / ML): Dataset Pipeline",
    difficulty: "intermediate",
    fileName: "dataset_pipeline.java",
    summary: "Design a versioned dataset pipeline with data contracts, quality checks, and lineage.",
    prompt: "Create a class covering schema/contract validation, data quality checks, and version/lineage metadata.",
    starterCode: "class DatasetPipeline {\n    // TODO: validate contract, run quality checks, record version/lineage\n}\n",
    solution: "class DatasetPipeline {\n    void run(String datasetVersion) {\n        validateContract();\n        checkQuality();\n        recordLineage(datasetVersion);\n    }\n    void validateContract() {}\n    void checkQuality() {}\n    void recordLineage(String v) {}\n}\n",
    hints: [
      "Validate schema or data contracts.",
      "Check data quality and record lineage/versioning."
    ],
    checks: [
      { label: "Validates schema/contract", pattern: "contract|schema|validate", flags: "i", message: "Include contract or schema validation." },
      { label: "Runs quality checks", pattern: "quality|check|null|assert", flags: "i", message: "Add data quality checks." },
      { label: "Records lineage/version", pattern: "lineage|version", flags: "i", message: "Track dataset version or lineage." }
    ]
  },

  // ADVANCED
  {
    id: "task-ml-engineer",
    level: "advanced",
    category: "Core ML & Modalities",
    title: "ML Engineer: Training & Serving Service",
    difficulty: "advanced",
    fileName: "ml_service.java",
    summary: "Prevent data leakage, register a baseline model, and monitor drift in production.",
    prompt: "Define a class with train/val/test split logic, model registration, inference serving, and drift monitoring.",
    starterCode: "class MLService {\n    // TODO: split data, register model, serve inference, monitor drift\n}\n",
    solution: "class MLService {\n    void trainAndServe() {\n        splitTrainValTest();\n        registerModel(\"v1\");\n        predict(\"sample\");\n        monitorDrift();\n    }\n    void splitTrainValTest() {}\n    void registerModel(String v) {}\n    String predict(String x) { return \"0.92\"; }\n    void monitorDrift() {}\n}\n",
    hints: [
      "Include train/val/test splitting to avoid leakage.",
      "Add model registration and drift monitoring."
    ],
    checks: [
      { label: "Splits dataset", pattern: "split|train|val|test", flags: "i", message: "Include train/val/test split." },
      { label: "Serves predictions", pattern: "predict|infer|serve", flags: "i", message: "Add an inference/predict method." },
      { label: "Monitors drift", pattern: "drift|monitor|calibrat", flags: "i", message: "Monitor model drift." }
    ]
  },
  {
    id: "task-mlops-engineer",
    level: "advanced",
    category: "Core ML & Modalities",
    title: "MLOps Engineer: Release & Rollback Pipeline",
    difficulty: "advanced",
    fileName: "mlops_pipeline.java",
    summary: "Automate model promotion with approval gates, reproducible artifacts, and rollback.",
    prompt: "Write a class that models CI/CD promotion, approval checks, artifact lineage, and rollback.",
    starterCode: "class MLOpsPipeline {\n    // TODO: build artifact, approval gate, deploy, rollback\n}\n",
    solution: "class MLOpsPipeline {\n    void promote(String modelId) {\n        if (approve(modelId)) {\n            deploy(modelId);\n        } else {\n            rollback();\n        }\n    }\n    boolean approve(String id) { return true; }\n    void deploy(String id) {}\n    void rollback() {}\n}\n",
    hints: [
      "Include an approval gate before deployment.",
      "Include a rollback path for failed releases."
    ],
    checks: [
      { label: "Has approval gate", pattern: "approv|gate|ci|cd", flags: "i", message: "Add an approval gate." },
      { label: "Deploys model", pattern: "deploy|promot|release", flags: "i", message: "Include deployment/promotion step." },
      { label: "Supports rollback", pattern: "rollback|revert", flags: "i", message: "Add rollback support." }
    ]
  },
  {
    id: "task-cv-engineer",
    level: "advanced",
    category: "Core ML & Modalities",
    title: "Computer Vision Engineer: Detection Pipeline",
    difficulty: "advanced",
    fileName: "cv_pipeline.java",
    summary: "Structure an image/video inference pipeline for detection and post-processing.",
    prompt: "Define a class that preprocesses image frames, runs detection/segmentation, and filters bounding boxes.",
    starterCode: "class VisionPipeline {\n    // TODO: preprocess frame, detect objects, postprocess boxes\n}\n",
    solution: "class VisionPipeline {\n    void processFrame(byte[] frame) {\n        var input = preprocess(frame);\n        var detections = detect(input);\n        filterBoxes(detections);\n    }\n    byte[] preprocess(byte[] f) { return f; }\n    Object detect(byte[] f) { return f; }\n    void filterBoxes(Object d) {}\n}\n",
    hints: [
      "Preprocess the image/frame before inference.",
      "Run detection/segmentation and post-process."
    ],
    checks: [
      { label: "Preprocesses frame/image", pattern: "preprocess|resize|frame|image", flags: "i", message: "Add preprocessing step." },
      { label: "Runs detection/segmentation", pattern: "detect|segment|ocr|track", flags: "i", message: "Add detection, segmentation, OCR, or tracking." }
    ]
  },
  {
    id: "task-nlp-speech-engineer",
    level: "advanced",
    category: "Core ML & Modalities",
    title: "NLP / Speech Engineer: Language Pipeline",
    difficulty: "advanced",
    fileName: "nlp_speech_pipeline.java",
    summary: "Outline a speech-to-text and language classification pipeline with evaluation.",
    prompt: "Create a class that transcribes audio (ASR), classifies text, and records evaluation metrics (e.g. WER/F1).",
    starterCode: "class SpeechNlpPipeline {\n    // TODO: transcribe audio, classify text, evaluate WER/F1\n}\n",
    solution: "class SpeechNlpPipeline {\n    void run() {\n        String text = transcribe();\n        String label = classify(text);\n        evaluate(label);\n    }\n    String transcribe() { return \"hello\"; }\n    String classify(String t) { return \"intent\"; }\n    void evaluate(String l) {}\n}\n",
    hints: [
      "Include transcription/ASR or tokenization.",
      "Include classification and evaluation."
    ],
    checks: [
      { label: "Includes ASR/text processing", pattern: "transcrib|asr|token|speech", flags: "i", message: "Add ASR or text processing." },
      { label: "Includes classification/eval", pattern: "classif|eval|wer|f1", flags: "i", message: "Add classification or evaluation." }
    ]
  },

  // PROFESSIONAL
  {
    id: "task-ai-platform-engineer",
    level: "professional",
    category: "Platform, Quality & Security",
    title: "AI Platform Engineer: Model Gateway",
    difficulty: "professional",
    fileName: "model_gateway.java",
    summary: "Build a multi-tenant model gateway with routing, quotas, and distributed tracing.",
    prompt: "Implement a gateway class that enforces tenant quotas, routes requests to models, and emits traces.",
    starterCode: "class ModelGateway {\n    // TODO: check tenant quota, route request, emit trace\n}\n",
    solution: "class ModelGateway {\n    String route(String tenantId, String prompt) {\n        if (!withinQuota(tenantId)) throw new RuntimeException(\"Quota exceeded\");\n        emitTrace(tenantId);\n        return forwardToModel(prompt);\n    }\n    boolean withinQuota(String t) { return true; }\n    void emitTrace(String t) {}\n    String forwardToModel(String p) { return \"ok\"; }\n}\n",
    hints: [
      "Check tenant quotas or rate limits.",
      "Route requests and emit traces."
    ],
    checks: [
      { label: "Enforces quota/rate limit", pattern: "quota|rate|limit|tenant", flags: "i", message: "Include quota or rate-limiting." },
      { label: "Routes requests", pattern: "route|forward|gateway", flags: "i", message: "Add routing logic." },
      { label: "Emits tracing/telemetry", pattern: "trace|telemetry|observ", flags: "i", message: "Emit tracing or observability data." }
    ]
  },
  {
    id: "task-ai-eval-engineer",
    level: "professional",
    category: "Platform, Quality & Security",
    title: "AI Evaluation Engineer: Release Gate",
    difficulty: "professional",
    fileName: "eval_harness.java",
    summary: "Create an evaluation harness that runs golden datasets and gates releases on quality thresholds.",
    prompt: "Write a class that scores a golden dataset, checks groundedness/factuality, and enforces a release gate.",
    starterCode: "class EvalHarness {\n    // TODO: run golden dataset, score groundedness, enforce release gate\n}\n",
    solution: "class EvalHarness {\n    boolean canRelease(double groundednessScore) {\n        runGoldenSuite();\n        return groundednessScore >= 0.90;\n    }\n    void runGoldenSuite() {}\n}\n",
    hints: [
      "Reference a golden dataset or benchmark suite.",
      "Enforce a release gate threshold."
    ],
    checks: [
      { label: "Uses golden/benchmark suite", pattern: "golden|benchmark|suite|dataset", flags: "i", message: "Include a golden dataset or benchmark suite." },
      { label: "Enforces release gate", pattern: "gate|release|threshold", flags: "i", message: "Add a release gate condition." }
    ]
  },
  {
    id: "task-ai-security-engineer",
    level: "professional",
    category: "Platform, Quality & Security",
    title: "AI Security Engineer: Guardrail Controls",
    difficulty: "professional",
    fileName: "ai_security.java",
    summary: "Harden an AI system against prompt injection, unauthorized tool calls, and data leakage.",
    prompt: "Define a security filter that scans for prompt injection, enforces tool permissions, and redacts sensitive data.",
    starterCode: "class AISecurityControls {\n    // TODO: detect prompt injection, check tool permissions, redact PII\n}\n",
    solution: "class AISecurityControls {\n    String sanitize(String input, String tool) {\n        if (hasPromptInjection(input)) throw new SecurityException(\"Blocked\");\n        if (!isToolAllowed(tool)) throw new SecurityException(\"Denied\");\n        return redactPii(input);\n    }\n    boolean hasPromptInjection(String s) { return false; }\n    boolean isToolAllowed(String t) { return true; }\n    String redactPii(String s) { return s; }\n}\n",
    hints: [
      "Screen for prompt injection.",
      "Validate tool permissions and redact sensitive data."
    ],
    checks: [
      { label: "Checks prompt injection", pattern: "injection|threat|attack", flags: "i", message: "Add prompt injection detection." },
      { label: "Enforces permissions", pattern: "allow|permit|permission|auth", flags: "i", message: "Enforce tool permissions." },
      { label: "Redacts sensitive data", pattern: "redact|pii|secret|leak", flags: "i", message: "Redact sensitive data / PII." }
    ]
  },

  // EXPERT
  {
    id: "task-applied-scientist",
    level: "expert",
    category: "Research, Systems & Robotics",
    title: "Applied Scientist: Controlled Experiment",
    difficulty: "expert",
    fileName: "experiment_runner.java",
    summary: "Structure a reproducible experiment with hypothesis, baseline comparison, and statistical analysis.",
    prompt: "Define a class that sets a random seed, records a baseline, runs a variant, and logs statistical significance.",
    starterCode: "class ControlledExperiment {\n    // TODO: seed, baseline, variant, statistical significance\n}\n",
    solution: "class ControlledExperiment {\n    void run() {\n        setSeed(42);\n        double baseline = evaluateBaseline();\n        double variant = evaluateVariant();\n        reportSignificance(baseline, variant);\n    }\n    void setSeed(int s) {}\n    double evaluateBaseline() { return 0.80; }\n    double evaluateVariant() { return 0.84; }\n    void reportSignificance(double b, double v) {}\n}\n",
    hints: [
      "Set a seed for reproducibility.",
      "Compare a variant against a baseline with statistical analysis."
    ],
    checks: [
      { label: "Sets seed/reproducibility", pattern: "seed|reproduc", flags: "i", message: "Include seed/reproducibility." },
      { label: "Compares baseline vs variant", pattern: "baseline|variant|hypothesis", flags: "i", message: "Compare baseline and variant." },
      { label: "Reports significance/stats", pattern: "significan|pValue|stat|ablat", flags: "i", message: "Include statistical analysis." }
    ]
  },
  {
    id: "task-ai-infra-inference",
    level: "expert",
    category: "Research, Systems & Robotics",
    title: "AI Infra / Inference: Batching Runtime",
    difficulty: "expert",
    fileName: "inference_runtime.java",
    summary: "Model dynamic batching and GPU memory management for high-throughput serving.",
    prompt: "Define a class representing request batching, KV-cache/memory budgeting, and throughput/latency tracking.",
    starterCode: "class InferenceRuntime {\n    // TODO: dynamic batching, kv-cache budget, measure throughput\n}\n",
    solution: "class InferenceRuntime {\n    void serveBatch(int batchSize) {\n        reserveKvCache(batchSize);\n        executeOnGpu(batchSize);\n        recordThroughput(batchSize);\n    }\n    void reserveKvCache(int n) {}\n    void executeOnGpu(int n) {}\n    void recordThroughput(int n) {}\n}\n",
    hints: [
      "Include batching and KV-cache/GPU memory concepts.",
      "Track throughput or latency."
    ],
    checks: [
      { label: "Uses batching", pattern: "batch", flags: "i", message: "Include batching logic." },
      { label: "Manages GPU/cache", pattern: "gpu|cache|kernel|memory", flags: "i", message: "Include GPU or KV-cache management." },
      { label: "Measures throughput/latency", pattern: "throughput|latency|tokensPerSec", flags: "i", message: "Track throughput or latency." }
    ]
  },
  {
    id: "task-robotics-autonomy",
    level: "expert",
    category: "Research, Systems & Robotics",
    title: "Robotics / Autonomy: Control Loop",
    difficulty: "expert",
    fileName: "autonomy_stack.java",
    summary: "Outline a real-time perception, planning, and control loop for autonomous systems.",
    prompt: "Create a class implementing a closed-loop step: perceive sensors, plan trajectory, and send control commands.",
    starterCode: "class AutonomyLoop {\n    // TODO: perceive, plan, control in real-time loop\n}\n",
    solution: "class AutonomyLoop {\n    void tick() {\n        var state = perceive();\n        var path = plan(state);\n        control(path);\n    }\n    Object perceive() { return new Object(); }\n    Object plan(Object s) { return s; }\n    void control(Object p) {}\n}\n",
    hints: [
      "Include perceive, plan, and control stages.",
      "Keep it structured as a real-time tick/loop."
    ],
    checks: [
      { label: "Includes perception", pattern: "perceiv|sensor|vision", flags: "i", message: "Add perception stage." },
      { label: "Includes planning", pattern: "plan|path|traject", flags: "i", message: "Add planning stage." },
      { label: "Includes control", pattern: "control|actuat|command", flags: "i", message: "Add control stage." }
    ]
  }
];
