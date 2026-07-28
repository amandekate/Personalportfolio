"use client";

import { motion } from "framer-motion";
import Container from "../components/Container";

const aboutPoints = [
  "Built scalable web applications using React and modern frontend tools",
  "Developed AI/ML-driven projects solving real-world problems",
  "Focused on performance, clean architecture, and intuitive UI",
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            About Me
          </h2>
          <div className="mt-10 rounded-xl border border-[#1F1F1F] bg-[#111111] p-5 md:p-8">
            <h3 className="text-xl font-semibold text-white md:text-2xl">
              Who I Am
            </h3>
            <div className="mt-5 space-y-5 text-base leading-7 text-gray-400">
              <p>
                I&apos;m a Full Stack Developer with a strong focus on AI/ML,
                building applications that are not just functional but
                intelligent and meaningful.
              </p>
              <p>
                I enjoy working at the intersection of clean UI and data-driven
                systems, turning ideas into real-world solutions powered by
                modern web technologies and machine learning.
              </p>
            </div>
            <ul className="mt-8 space-y-3 text-gray-300">
              {aboutPoints.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
