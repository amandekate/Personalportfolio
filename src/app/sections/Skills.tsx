"use client";

import { motion } from "framer-motion";
import Container from "../components/Container";
import SectionTitle from "../components/SectionTitle";

const skillGroups = [
  {
    title: "AI / ML",
    bullets: [
      "Machine Learning",
      "Deep Learning",
      "NLP & Computer Vision",
      "RAG & Vector Search",
    ],
    tools: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Transformers",
      "CLIP",
      "FAISS",
      "Ollama",
    ],
  },
  {
    title: "Backend",
    bullets: [
      "REST API Development",
      "API Integration",
      "Authentication",
      "Model Serving",
    ],
    tools: ["FastAPI", "Node.js", "Express.js", "PostgreSQL"],
  },
  {
    title: "Frontend",
    bullets: [
      "React Development",
      "Responsive Web Design",
      "Component-Based UI",
    ],
    tools: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
];

const toolsAndPlatforms = [
  "Git",
  "GitHub",
  "Docker",
  "Hugging Face",
  "Vercel",
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <SectionTitle
            title="Skills"
            description="A focused stack across AI/ML, backend systems, frontend engineering, and the tools I use to ship work."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                className="flex h-full flex-col rounded-xl border border-[#1F1F1F] bg-gradient-to-br from-white/[0.06] to-white/[0.03] p-6 backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-[#7C3AED] hover:shadow-[0_12px_30px_rgba(124,58,237,0.12)]"
              >
                <h3 className="text-xl font-semibold text-white">
                  ◇ {group.title}
                </h3>

                <ul className="mt-6 min-h-[164px] space-y-3 text-sm text-gray-300">
                  {group.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="my-6 h-px bg-gradient-to-r from-transparent via-[rgba(167,139,250,0.3)] to-transparent" />

                <div className="flex flex-wrap content-start gap-3">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-[#1f1f1f] px-3 py-1.5 text-sm text-gray-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <article className="mt-6 rounded-xl border border-[#1F1F1F] bg-gradient-to-br from-white/[0.06] to-white/[0.03] p-6 backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-[#7C3AED] hover:shadow-[0_12px_30px_rgba(124,58,237,0.12)]">
            <h3 className="text-xl font-semibold text-white">
              ◇ Tools & Platforms
            </h3>
            <div className="mt-6 flex flex-wrap gap-3 md:gap-4">
              {toolsAndPlatforms.map((tool) => (
                <span
                  key={tool}
                  className="rounded bg-[#1f1f1f] px-3 py-1.5 text-sm text-gray-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        </motion.div>
      </Container>
    </section>
  );
}
