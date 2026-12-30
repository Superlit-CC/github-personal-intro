export const profile = {
  name: "Superlit",
  role: "Agent 开发工程师",
  summary:
    "Superlit 的个人博客，分享 Agent 开发笔记、技术实践和项目复盘。",
  about:
    "我把这个博客当作一本公开的开发笔记，记下做项目时遇到的问题、试过的办法，以及最后为什么这么选。写下来方便自己回顾，也希望能帮你少走些弯路。",
  focus:
    "平时我会关注 AI 技术的新进展，尤其是 Agent 的开发和应用。随着 AI 逐渐融入日常生活，我也越来越关心它对我们学习、工作和独立思考的影响，以及它给社会分工和个人发展机会带来的变化。",
  experiences: [
    { company: "国内某大厂", description: "在职 · Agent 开发工程师" },
    { company: "百度", description: "效能研发工程师" },
    { company: "华为", description: "实习 · 软件开发" }
  ],
  links: [
    { label: "GitHub", href: "https://github.com/Superlit-CC" },
    { label: "Email", href: "mailto:2762183147@qq.com" }
  ],
  skillGroups: [
    {
      title: "Useful Web Tools",
      skills: ["Web apps", "Productivity tools", "Workflow automation", "Product prototyping"]
    },
    {
      title: "Full-stack Development",
      skills: ["Frontend engineering", "Backend APIs", "Data-driven systems", "Deployment"]
    },
    {
      title: "AI and Algorithms",
      skills: ["AI applications", "Algorithm engineering", "Model workflows", "Technical research"]
    }
  ]
} as const;
