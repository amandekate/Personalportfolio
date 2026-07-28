"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "../components/Container";
import SectionTitle from "../components/SectionTitle";
import { projects } from "../lib/constants";

type ProjectCardProps = {
  project: (typeof projects)[number];
  featured?: boolean;
};

function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article
      className={`h-full rounded-xl bg-gradient-to-br from-white/[0.055] to-white/[0.025] p-5 backdrop-blur-[10px] transition-all duration-200 hover:-translate-y-[2px] hover:border-[#7C3AED] hover:bg-white/[0.06] hover:shadow-[0_20px_60px_rgba(124,58,237,0.08)] motion-reduce:transform-none ${
        featured
          ? "grid gap-8 border border-[#7C3AED]/40 md:grid-cols-[1.25fr_0.75fr] md:p-8"
          : "border border-[rgba(167,139,250,0.15)]"
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-lg border border-[rgba(167,139,250,0.12)] bg-gradient-to-br from-[#1f1f1f] to-[#0f0f0f] ${
          featured ? "min-h-[220px] md:min-h-[300px]" : "h-44"
        }`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes={
              featured
                ? "(max-width: 768px) 100vw, 55vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
            className="object-cover transition-transform duration-200 hover:scale-[1.02] motion-reduce:transform-none"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#141414] to-[#101010]" />
        )}
        <div className="absolute inset-x-0 bottom-0 border-t border-white/5 bg-gradient-to-t from-[#0f0f0f]/95 to-transparent p-4">
          <p className="text-sm font-medium text-gray-300">
            {project.title} Preview
          </p>
        </div>
      </div>
      <div className={`flex h-full flex-col ${featured ? "justify-center" : "pt-5"}`}>
        {project.category ? (
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#A78BFA]">
            {project.category}
          </p>
        ) : null}
        {featured ? (
          <p className="mb-3 text-sm font-medium text-[#A78BFA]">
            &#11088; Featured Project
          </p>
        ) : null}
        <h3 className="text-xl font-semibold text-white md:text-2xl">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-gray-400">
          {project.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-md border border-[rgba(255,255,255,0.06)] bg-[#1f1f1f] px-2.5 py-1 text-xs text-gray-300 transition duration-200 hover:border-[rgba(167,139,250,0.22)] hover:text-white"
            >
              {item}
            </span>
          ))}
        </div>
        {project.live || project.github ? (
          <div className="mt-6 flex flex-wrap gap-4">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center gap-1 text-sm font-medium text-gray-300 transition duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
              >
                GitHub <span aria-hidden="true">&#8599;</span>
              </a>
            ) : null}
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="inline-flex items-center gap-1 text-sm font-medium text-gray-300 transition duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
              >
                Live Demo <span aria-hidden="true">&#8599;</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function Projects() {
  const featuredProject = projects.find((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div>
            <SectionTitle
              title="Projects"
              description="Selected projects across AI/ML, intelligent systems, and full-stack development."
            />
          </div>
          <div className="space-y-6">
            {featuredProject ? (
              <ProjectCard project={featuredProject} featured />
            ) : null}
            <div className="grid items-stretch gap-6 md:grid-cols-2">
              {otherProjects.map((project, index) => (
                <ProjectCard
                  key={`${project.title}-${index}`}
                  project={project}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
