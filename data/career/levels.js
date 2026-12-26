window.AI_CAREER_LEVELS = [
  {
    id: "beginner",
    label: "Beginner",
    range: "Stage 1",
    focus: "Software engineering foundation & AI Application / Product paths",
    modules: []
  },
  {
    id: "intermediate",
    label: "Intermediate",
    range: "Stage 2",
    focus: "AI foundations, LLM / GenAI & Data Engineering (AI / ML)",
    modules: []
  },
  {
    id: "advanced",
    label: "Advanced",
    range: "Stage 3A",
    focus: "ML Engineer, MLOps, Computer Vision & NLP / Speech",
    modules: []
  },
  {
    id: "professional",
    label: "Professional",
    range: "Stage 3B",
    focus: "AI Platform, Evaluation / Quality & AI Security",
    modules: []
  },
  {
    id: "expert",
    label: "Expert",
    range: "Stage 3C",
    focus: "Applied Scientist / Research, AI Infrastructure & Robotics",
    modules: []
  }
];

window.getAICareerLevel = function (item) {
  return (item && item.level) || "beginner";
};
