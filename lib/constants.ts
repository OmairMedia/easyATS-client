export const siteConfig = {
  name: "EasyATS",
  tagline: "Beat the bots. Land the interview.",
  description:
    "Optimize your resume for ATS systems with AI-powered analysis, keyword matching, and professional templates.",
  url: "https://easyats.io",
  dashboardUrl: "https://app.easyats.io",
  ogImage: "/images/og-image.png",
}

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "/blog" },
] as const

export const socialProof = {
  users: 50000,
  resumes: 120000,
  avgScoreBoost: 34,
  interviewSuccess: 89,
} as const

export const features = [
  {
    title: "Smart Keyword Matching",
    description:
      "AI compares your resume against job descriptions and identifies missing keywords that matter most to recruiters.",
    icon: "search",
  },
  {
    title: "ATS Format Checker",
    description:
      "Detects formatting issues that break ATS parsers — tables, columns, graphics, and unusual fonts.",
    icon: "file-check",
  },
  {
    title: "AI Resume Rewrites",
    description:
      "Rewrite bullet points, summaries, and skill sections with context-aware AI suggestions in one click.",
    icon: "wand",
  },
  {
    title: "Real-time Scoring",
    description:
      "Get instant ATS compatibility scores with detailed breakdowns across 12 critical categories.",
    icon: "gauge",
  },
  {
    title: "Multi-Format Export",
    description:
      "Download optimized resumes in PDF, DOCX, and plain text — all ATS-friendly and recruiter-approved.",
    icon: "download",
  },
  {
    title: "Privacy First",
    description:
      "Your data stays encrypted and confidential. We never store or share your resume content without permission.",
    icon: "shield",
  },
] as const

export const howItWorks = [
  {
    step: 1,
    title: "Upload Resume",
    description: "Upload your existing resume in PDF, DOCX, or TXT format.",
  },
  {
    step: 2,
    title: "Paste Job Description",
    description: "Paste the job description you're targeting for optimization.",
  },
  {
    step: 3,
    title: "Get Your Score",
    description: "Receive a detailed ATS compatibility score with actionable insights.",
  },
  {
    step: 4,
    title: "Optimize & Win",
    description: "Apply AI suggestions and download your optimized resume.",
  },
] as const

export const tiers = [
  {
    name: "Free",
    price: { monthly: 0, annual: 0 },
    description: "Try before you buy.",
    features: [
      "3 ATS checks per month",
      "Basic keyword analysis",
      "Score breakdown",
      "PDF export",
    ],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Pro",
    price: { monthly: 19, annual: 190 },
    description: "For serious job seekers.",
    features: [
      "Unlimited ATS checks",
      "Advanced keyword matching",
      "AI resume rewrites",
      "Multi-format export",
      "Cover letter AI",
      "Priority support",
    ],
    cta: "Start Pro",
    popular: true,
  },
  {
    name: "Lifetime",
    price: { monthly: 149, annual: 149 },
    description: "One payment. Forever access.",
    features: [
      "Everything in Pro",
      "All templates access",
      "Lifetime updates",
      "AI LinkedIn summary",
      "Job match analysis",
      "VIP support",
    ],
    cta: "Get Lifetime",
    popular: false,
  },
] as const

export const aiFeatures = [
  { title: "Resume Rewrite", icon: "wand" },
  { title: "Grammar Fix", icon: "spell-check" },
  { title: "Professional Summary", icon: "file-text" },
  { title: "Bullet Improver", icon: "list" },
  { title: "Skills Suggestions", icon: "lightbulb" },
  { title: "Cover Letter AI", icon: "file" },
  { title: "LinkedIn Summary", icon: "share2" },
  { title: "Job Match Analysis", icon: "target" },
] as const

export const templates = [
  { name: "Modern", description: "Clean and contemporary" },
  { name: "Professional", description: "Trusted by executives" },
  { name: "Minimal", description: "Simple and elegant" },
  { name: "Executive", description: "Command attention" },
  { name: "Creative", description: "Stand out from the crowd" },
  { name: "ATS Pro", description: "Optimized for parsers" },
] as const

export const comparisonRows = [
  { feature: "ATS Score Analysis", easyats: true, canva: false, msWord: false, resumeIo: true },
  { feature: "Keyword Matching", easyats: true, canva: false, msWord: false, resumeIo: true },
  { feature: "AI Rewrites", easyats: true, canva: false, msWord: false, resumeIo: false },
  { feature: "ATS-Friendly Templates", easyats: true, canva: true, msWord: true, resumeIo: true },
  { feature: "Multi-Format Export", easyats: true, canva: true, msWord: true, resumeIo: false },
  { feature: "Cover Letter Generator", easyats: true, canva: false, msWord: false, resumeIo: false },
  { feature: "Unlimited Checks", easyats: true, canva: true, msWord: true, resumeIo: false },
  { feature: "Privacy Guaranteed", easyats: true, canva: false, msWord: false, resumeIo: true },
  { feature: "Real-time Scoring", easyats: true, canva: false, msWord: false, resumeIo: false },
  { feature: "AI Bullet Improver", easyats: true, canva: false, msWord: false, resumeIo: false },
] as const

export const faqItems = [
  {
    question: "Is there a free tier?",
    answer:
      "Yes! You get 3 free ATS checks per month with basic keyword analysis and score breakdown. No credit card required.",
  },
  {
    question: "What file formats are supported?",
    answer:
      "We support PDF, DOCX, and TXT formats. Our system preserves formatting while analyzing ATS compatibility.",
  },
  {
    question: "Is my data private and secure?",
    answer:
      "Absolutely. Your resume data is encrypted in transit and at rest. We never share or sell your information.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your subscription at any time. Your access continues until the end of your billing period.",
  },
  {
    question: "What is a good ATS score?",
    answer:
      "A score above 80% is considered excellent. Most resumes score between 40-60% before optimization.",
  },
  {
    question: "Do you offer team plans?",
    answer:
      "Yes, we offer custom team and enterprise plans. Contact our sales team for pricing and features.",
  },
] as const
