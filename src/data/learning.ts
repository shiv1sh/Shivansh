interface Resource {
  name: string;
  url?: string;
}

export interface LearningItem {
  title: string;
  description: string;
  goals?: string[];
  resources?: Resource[];
}

export const learningData: LearningItem[] = [
  {
    title: "Artificial Intelligence",
    description: "Exploring machine learning concepts and their applications in web development.",
    goals: [
      "Understand fundamental ML algorithms",
      "Implement AI-enhanced features in web apps",
      "Learn about natural language processing"
    ],
    resources: [
      { name: "Coursera - Machine Learning", url: "https://www.coursera.org/learn/machine-learning" },
      { name: "TensorFlow.js Documentation", url: "https://www.tensorflow.org/js" },
      { name: "AI for JavaScript Developers", url: "https://www.manning.com/books/ai-powered-javascript-applications" }
    ]
  },
  {
    title: "Advanced System Design",
    description: "Studying architecture patterns for scalable and maintainable systems.",
    goals: [
      "Master microservices architecture",
      "Design event-driven systems",
      "Implement effective caching strategies"
    ],
    resources: [
      { name: "System Design Interview Book" },
      { name: "Microservices Patterns by Chris Richardson" },
      { name: "Designing Data-Intensive Applications" }
    ]
  },
  {
    title: "DevOps Practices",
    description: "Improving CI/CD workflows and infrastructure automation.",
    goals: [
      "Set up efficient CI/CD pipelines",
      "Learn infrastructure as code (IaC)",
      "Implement monitoring and logging solutions"
    ],
    resources: [
      { name: "GitHub Actions Documentation", url: "https://docs.github.com/en/actions" },
      { name: "Terraform Getting Started", url: "https://learn.hashicorp.com/terraform" },
      { name: "The DevOps Handbook" }
    ]
  },
  {
    title: "Web Accessibility",
    description: "Ensuring web applications are usable by people of all abilities.",
    goals: [
      "Implement WCAG 2.1 guidelines",
      "Create inclusive user interfaces",
      "Learn assistive technology compatibility"
    ],
    resources: [
      { name: "MDN Web Accessibility Guide", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility" },
      { name: "A11y Project", url: "https://www.a11yproject.com/" },
      { name: "Inclusive Design Patterns" }
    ]
  }
];