export const personalInfo = {
  name: "Alex Morgan",
  title: "Full-Stack Developer",
  tagline: "I craft beautiful, performant web experiences.",
  bio: "I'm a passionate full-stack developer with 5+ years of experience building modern web applications. I love turning complex problems into elegant, user-friendly solutions. When I'm not coding, you'll find me exploring new technologies, contributing to open source, or hiking in the mountains.",
  location: "San Francisco, CA",
  availability: "Open to opportunities",
  email: "alex@example.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  resumeUrl: "#",
};

export const skills = [
  {
    category: "Frontend",
    items: [
      "React", "Next.js", "TypeScript", "Tailwind CSS",
      "Framer Motion", "Vue.js", "HTML5", "CSS3",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js", "Express", "PostgreSQL", "MongoDB",
      "Prisma", "GraphQL", "REST APIs", "Redis",
    ],
  },
  {
    category: "Tools & DevOps",
    items: [
      "Git", "Docker", "AWS", "Vercel",
      "GitHub Actions", "Figma", "Jest", "Cypress",
    ],
  },
];

export const projects = [
  {
    slug: "saas-dashboard",
    title: "SaaS Analytics Dashboard",
    description:
      "A comprehensive analytics platform for SaaS businesses featuring real-time metrics, custom dashboards, and automated reporting. Built with a focus on performance and scalability.",
    longDescription:
      "This project was born out of the need for a unified analytics solution for SaaS companies. The platform aggregates data from multiple sources, processes it in real-time, and presents it through an intuitive dashboard interface. Key features include customizable widgets, automated email reports, team collaboration tools, and a powerful query builder for ad-hoc analysis.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Chart.js"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    image: "/projects/dashboard.jpg",
    highlights: [
      "Real-time data processing with WebSockets",
      "Custom drag-and-drop dashboard builder",
      "Automated PDF/CSV report generation",
      "Multi-tenant architecture with row-level security",
    ],
  },
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce solution with product management, cart functionality, payment processing, and order tracking. Optimized for conversion and mobile-first.",
    longDescription:
      "A modern e-commerce platform built from the ground up with performance and user experience as top priorities. The platform features a headless architecture allowing for flexible frontend implementations while maintaining a robust backend for inventory, orders, and customer management.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Redis", "AWS S3"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    image: "/projects/ecommerce.jpg",
    highlights: [
      "Stripe payment integration with webhooks",
      "Real-time inventory management",
      "Advanced search with Elasticsearch",
      "Mobile-first responsive design",
    ],
  },
  {
    slug: "ai-writing-tool",
    title: "AI Writing Assistant",
    description:
      "An intelligent writing tool powered by GPT-4 that helps users craft better content with suggestions, grammar checks, tone analysis, and style improvements.",
    longDescription:
      "Leveraging the power of large language models, this writing assistant provides contextual suggestions, rewrites, and improvements in real-time. The tool integrates seamlessly into existing workflows and supports multiple content types from blog posts to technical documentation.",
    tags: ["Next.js", "OpenAI API", "TypeScript", "Tailwind CSS", "Vercel AI SDK"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    image: "/projects/ai-tool.jpg",
    highlights: [
      "Real-time AI suggestions as you type",
      "Multiple writing styles and tones",
      "Grammar and readability scoring",
      "Export to multiple formats",
    ],
  },
  {
    slug: "devops-monitor",
    title: "DevOps Monitoring Suite",
    description:
      "A lightweight infrastructure monitoring tool that tracks server health, application performance, and sends alerts via Slack, email, or PagerDuty integrations.",
    longDescription:
      "Built for engineering teams who need visibility into their infrastructure without the complexity of enterprise solutions. The monitoring suite provides a clean interface for tracking key metrics, setting up alerts, and diagnosing issues quickly.",
    tags: ["Node.js", "Docker", "Prometheus", "Grafana", "PostgreSQL", "React"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    image: "/projects/devops.jpg",
    highlights: [
      "Custom alerting rules engine",
      "Docker container monitoring",
      "Historical data retention and analysis",
      "Slack and PagerDuty integrations",
    ],
  },
];

export const stats = [
  { label: "Years Experience", value: "5+" },
  { label: "Projects Completed", value: "40+" },
  { label: "Happy Clients", value: "25+" },
  { label: "Open Source Contributions", value: "100+" },
];
