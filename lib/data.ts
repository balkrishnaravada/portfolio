export const portfolioData = {
  name: "Balkrishna Ravada",
  title: "Full-Stack Developer",
  tagline: "Crafting digital experiences at the intersection of design & engineering",
  email: "balkrishnaravada@gmail.com",
  location: "Mumbai, India",
  bio: "I'm a full-stack developer with 3+ years of experience building scalable web applications. I thrive at the intersection of clean code and stunning UI — turning complex problems into elegant, performant solutions.",
  availability: "Open to opportunities",

  socials: [
    { name: "GitHub", url: "https://github.com", icon: "github" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
    { name: "Twitter", url: "https://twitter.com", icon: "twitter" },
    { name: "Email", url: "balkrishnaravada@gmail.com", icon: "mail" },
  ],

  stats: [
    { label: "Years Experience", value: "3+" },
    { label: "Projects Shipped", value: "2" },
    { label: "Happy Clients", value: "2" },
    // { label: "GitHub Stars", value: "1.2k" },
  ],

  skills: [
    {
      category: "Frontend",
      color: "cyan",
      items: [
        { name: "React / Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Tailwind CSS", level: 92 },
        { name: "Material UI", level: 92 },
        { name: "Framer Motion", level: 80 },
        { name: "Three.js / WebGL", level: 65 },
      ],
    },
    {
      category: "Backend",
      color: "violet",
      items: [
        { name: "Node.js / Express /Nest.js", level: 88 },
        { name: "SQL", level: 85 },
        { name: "MongoDB", level: 78 },
        { name: "Redis", level: 72 },
      ],
    },
    {
      category: "DevOps & Tools",
      color: "emerald",
      items: [
        { name: "Docker / Kubernetes", level: 75 },
        { name: "AWS / Vercel", level: 80 },
        { name: "CI/CD Pipelines", level: 78 },
        { name: "Git / GitHub Actions", level: 90 },
        { name: "Figma", level: 70 },
      ],
    },
  ],

  techStack: [
    "React", "Next.js", "TypeScript", "Node.js", "Nest.js",
    "SQL", "MongoDB", "Redis", "Docker", "AWS",
     "Prisma", "Tailwind", "Framer Motion", "Figma",
  ],

  projects: [
    {
      title: "TestMuster",
      description:
        "An AI-powered analytics dashboard with real-time data visualization, ML predictions, and interactive charts for SaaS metrics.",
      tags: ["Next.js", "Python", "TensorFlow", "D3.js", "PostgreSQL"],
      image: "analytics",
      accent: "cyan",
      github: "https://github.com",
      live: "https://example.com",
      featured: true,
    },
    {
      title: "Manifold",
      description:
        "A headless CMS with drag-and-drop page builder, multi-tenant architecture, and real-time collaboration for editorial teams.",
      tags: ["React", "Node.js", "GraphQL", "MongoDB", "Redis"],
      image: "cms",
      accent: "violet",
      github: "https://github.com",
      live: "https://example.com",
      featured: true,
    },
  ],

  experience: [
    {
      role: "Full-Stack Developer",
      company: "Dev brigade",
      period: "2023 — Present",
      description:
        "Developed core product features including real-time collaboration engine and custom rich-text editor. Improved app performance by 60% via code splitting and lazy loading.",
      tags: ["React", "TypeScript", "Node.js", "SQL","Mongodb"],
      type: "work",
    },
    {
      role: "Master of Computer Application",
      company: "Swami Vivekananda Education Society Institution of Technology,Chembur",
      period: "2019 — 2022",
      description:
        "Graduated with Honors. Specialization in Human-Computer Interaction and Distributed Systems. Senior thesis on real-time collaborative editing algorithms.",
      tags: ["Algorithms", "HCI", "Distributed Systems"],
      type: "education",
    },
  ],

  testimonials: [
    {
      name: "Sarah Kim",
      role: "CTO, NeuralBase",
      avatar: "SK",
      text: "Alex delivered an incredibly polished dashboard that exceeded every expectation. Their attention to performance and design detail is unmatched — our users love it.",
      rating: 5,
    },
    {
      name: "Marcus Webb",
      role: "Founder, Orbitly",
      avatar: "MW",
      text: "Working with Alex was a game-changer. They took our vague idea and turned it into a beautiful, scalable product in record time. The code quality is exceptional.",
      rating: 5,
    },
    {
      name: "Priya Nair",
      role: "Product Lead, Stackify",
      avatar: "PN",
      text: "Alex has an rare ability to balance technical excellence with great UX intuition. They proactively flagged issues and suggested improvements we hadn't thought of.",
      rating: 5,
    },
  ],
};
