export const profile = {
  name: "Aman",
  role: "Full Stack Developer & AI/ML Enthusiast",
  description:
    "I build scalable web applications and experiment with real-world AI solutions.",
  image: "/profile-new.png",
  resumeUrl: "/resume.pdf",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    title: "Document Q&A",
    category: "RAG · LLM",
    description:
      "RAG-powered document Q&A system using semantic retrieval and context-grounded LLM responses.",
    tech: ["FastAPI", "FAISS", "Llama 3", "SentenceTransformers"],
    featured: true,
    github: "https://github.com/amandekate/RAG-Document-Q-A",
    live: null,
    image: "/projects/document-qa.png",
    imageAlt: "Document Q&A application interface",
  },
  {
    title: "Multimodal Image Search",
    category: "Multimodal AI · Computer Vision",
    description:
      "Semantic image retrieval using CLIP embeddings and vector similarity search.",
    tech: ["CLIP", "FAISS", "PyTorch", "FastAPI"],
    featured: false,
    github: "https://github.com/amandekate/explainable-visual-search",
    live: null,
    image: "/projects/multimodal-image-search.png",
    imageAlt: "Multimodal Image Search interface",
  },
  {
    title: "Veritas AI",
    category: "Deep Learning · Multimodal AI",
    description:
      "Multimodal fake-news detection using textual and visual signals.",
    tech: ["BERT", "ResNet50", "TensorFlow", "FastAPI"],
    featured: false,
    github: "https://github.com/amandekate/veritas-ai-fullstack",
    live: "https://veritas-ai-fullstack.vercel.app/",
    image: "/projects/veritas-ai.png",
    imageAlt: "Veritas AI fake news detection interface",
  },
  {
    title: "AI Watch",
    category: "Computer Vision · Web AI",
    description:
      "Real-time browser-based object detection using webcam input and client-side AI inference.",
    tech: ["TensorFlow.js", "COCO-SSD", "Next.js"],
    featured: false,
    github: "https://github.com/amandekate/ai-watch",
    live: "https://ai-watch-nu.vercel.app/",
    image: "/projects/ai-watch.png",
    imageAlt: "AI Watch object detection interface",
  },
  {
    title: "Jotion",
    category: "Notion-inspired workspace",
    description:
      "Notion-inspired full-stack workspace with real-time document editing and authentication.",
    tech: ["Next.js", "Convex", "Clerk", "TypeScript"],
    featured: false,
    github: "https://github.com/amandekate/notion-clone",
    live: "https://notion-clone-app-pi.vercel.app/",
    image: "/projects/jotion.png",
    imageAlt: "Jotion workspace interface",
  },
];

export const aboutPoints = [
  "Full stack development",
  "AI/ML projects",
  "Performance-focused UI",
];

export const skills = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "REST APIs", "Databases", "Authentication"],
  },
  {
    title: "AI/ML",
    items: ["Python", "Model integration", "Data workflows", "Automation"],
  },
];

export const links = [
  {
    label: "Email",
    value: "amandekate007@gmail.com",
    href: "mailto:amandekate007gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/aman-dekate",
    href: "https://www.linkedin.com/in/aman-dekate",
  },
  {
    label: "GitHub",
    value: "github.com/amandekate",
    href: "https://github.com/amandekate",
  },
];
