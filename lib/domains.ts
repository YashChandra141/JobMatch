export type DomainId =
  | "sde"
  | "ai-ml"
  | "devops"
  | "mobile"
  | "data"
  | "security"
  | "product-design"
  | "qa"
  | "blockchain"
  | "game-dev";

export type Domain = {
  id: DomainId;
  label: string;
  description: string;
  keywords: string[];
  skillTags: string[];
  remotiveCategory?: string;
};

export const DOMAINS: Domain[] = [
  {
    id: "sde",
    label: "Software Engineering",
    description: "Full-stack, backend, frontend roles",
    keywords: [
      "software engineer",
      "developer",
      "full stack",
      "backend",
      "frontend",
      "sde",
    ],
    skillTags: [
      "javascript",
      "typescript",
      "python",
      "java",
      "react",
      "node",
      "go",
    ],
    remotiveCategory: "software-dev",
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    description: "ML engineer, data scientist, LLM roles",
    keywords: [
      "machine learning",
      "ml engineer",
      "data scientist",
      "ai",
      "llm",
      "nlp",
      "deep learning",
    ],
    skillTags: [
      "python",
      "pytorch",
      "tensorflow",
      "llm",
      "nlp",
      "computer vision",
    ],
    remotiveCategory: "software-dev",
  },
  {
    id: "devops",
    label: "DevOps / SRE",
    description: "Platform, infrastructure, reliability",
    keywords: ["devops", "sre", "platform", "kubernetes", "ci/cd", "infrastructure"],
    skillTags: ["kubernetes", "docker", "terraform", "aws", "gcp", "azure"],
    remotiveCategory: "devops",
  },
  {
    id: "mobile",
    label: "Mobile",
    description: "iOS, Android, cross-platform",
    keywords: ["mobile", "ios", "android", "react native", "flutter"],
    skillTags: ["swift", "kotlin", "react native", "flutter", "ios", "android"],
    remotiveCategory: "software-dev",
  },
  {
    id: "data",
    label: "Data Engineering",
    description: "Analytics, warehouse, pipelines",
    keywords: ["data engineer", "analytics", "warehouse", "etl", "sql", "dbt"],
    skillTags: ["sql", "spark", "dbt", "snowflake", "airflow", "python"],
    remotiveCategory: "software-dev",
  },
  {
    id: "security",
    label: "Security",
    description: "AppSec, pentest, SOC",
    keywords: ["security", "appsec", "pentest", "soc", "cybersecurity"],
    skillTags: ["security", "appsec", "penetration testing", "soc"],
    remotiveCategory: "software-dev",
  },
  {
    id: "product-design",
    label: "Product & Design",
    description: "PM, UX, UI design",
    keywords: ["product manager", "ux", "ui", "designer", "product design"],
    skillTags: ["figma", "product management", "ux", "ui"],
    remotiveCategory: "software-dev",
  },
  {
    id: "qa",
    label: "QA / SDET",
    description: "Test automation, quality",
    keywords: ["qa", "sdet", "test automation", "quality assurance"],
    skillTags: ["selenium", "cypress", "playwright", "jest", "testing"],
    remotiveCategory: "software-dev",
  },
  {
    id: "blockchain",
    label: "Blockchain / Web3",
    description: "Smart contracts, dApps",
    keywords: ["blockchain", "web3", "solidity", "smart contract"],
    skillTags: ["solidity", "ethereum", "web3", "rust"],
    remotiveCategory: "software-dev",
  },
  {
    id: "game-dev",
    label: "Game Development",
    description: "Unity, Unreal, game engines",
    keywords: ["game developer", "unity", "unreal", "game engine"],
    skillTags: ["unity", "unreal", "c++", "c#", "game development"],
    remotiveCategory: "software-dev",
  },
];

export function getDomain(id: string): Domain | undefined {
  return DOMAINS.find((d) => d.id === id);
}

export function getDomainKeywords(domainIds: string[]): string[] {
  const keywords = new Set<string>();
  for (const id of domainIds) {
    const domain = getDomain(id);
    if (domain) {
      domain.keywords.forEach((k) => keywords.add(k.toLowerCase()));
      domain.skillTags.forEach((k) => keywords.add(k.toLowerCase()));
    }
  }
  return Array.from(keywords);
}
