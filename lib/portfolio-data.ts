export type FeaturedProject = {
  title: string
  category: string
  description: string
  tags: string[]
  image: string
  imageAlt: string
  link?: string
  /** Optional one-line result shown on the Work card, e.g. "Cut triage time by 40%" */
  outcome?: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: "ChatApp",
    category: "Realtime Communication",
    description:
      "A realtime chat application with Google authentication and an AI chat feature.",
    tags: ["Realtime", "Socket.io", "AI", "Google Auth"],
    link: "https://chat-app-mvp.vercel.app",
    image: "/ChatAPP.png",
    imageAlt:
      "ChatApp interface showing real-time messaging with Google authentication and AI chat tools",
  },
  {
    title: "InXtract",
    category: "AI Document Summarizer",
    description:
      "A research paper summarizer where my work focused on integration and project delivery.",
    tags: ["Integration", "Project Management"],
    link: "https://inxtract.vercel.app",
    image: "/inxtractLanding.png",
    imageAlt:
      "InXtract landing page for AI-powered research paper summarization",
  },
  {
    title: "Triage it",
    category: "AI Sentiment Analysis",
    description:
      "A sentiment analysis tool that helps teams assess complaint criticality and draft responses.",
    tags: ["AI", "Sentiment Analysis", "Team Productivity"],
    link: "https://triage-it.vercel.app",
    image: "/Triage_it.png",
    imageAlt:
      "Triage it dashboard for sentiment analysis and complaint prioritization",
  },
  {
    title: "BankDash",
    category: "Banking Dashboard",
    description: "A virtual credit card tracker and expense management dashboard.",
    tags: ["Frontend Implementation", "UI/UX"],
    image: "/BankDashLanding.png",
    imageAlt:
      "BankDash banking dashboard with virtual credit cards and expense management",
  },
] 

export type FaqItem = {
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    question: "What do you work on?",
    answer:
      "Backend systems and internal platforms. Right now that's a NestJS microservices platform and an end-to-end encrypted chat app for the Addis Ababa Islamic Affairs Supreme Council.",
  },
  {
    question: "What's your main stack?",
    answer:
      "TypeScript on both ends: NestJS and Node on the server, Next.js and React on the client, PostgreSQL and Redis for data. I also write Go and Python.",
  },
  {
    question: "Do you take freelance or contract work?",
    answer:
      "Yes, for scoped projects. Send me a message with what you're building and I'll tell you if I'm a good fit.",
  },
  {
    question: "Where are you based?",
    answer:
      "Addis Ababa, Ethiopia (UTC+3).",
  },
]
