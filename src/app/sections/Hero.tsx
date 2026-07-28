"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "../components/Button";
import Container from "../components/Container";
import { navLinks, profile } from "../lib/constants";

export default function Hero() {
  const [waveActive, setWaveActive] = useState(false);
  const [waveReady, setWaveReady] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setWaveReady(true);
      setWaveActive(true);
    }, 1150);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const updateNavState = () => {
      setHasScrolled(window.scrollY > 12);

      const currentSection =
        navLinks.findLast((link) => {
          const section = document.querySelector(link.href);
          return section
            ? section.getBoundingClientRect().top <= window.innerHeight * 0.35
            : false;
        })?.href.replace("#", "") ?? "home";

      setActiveSection(currentSection);
    };

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });

    return () => window.removeEventListener("scroll", updateNavState);
  }, []);

  const handleWaveStart = () => {
    if (!waveReady || waveActive) {
      return;
    }

    setWaveActive(true);
  };

  const textReveal = {
    initial: { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.35 },
  };

  return (
    <section
      id="home"
      className="hero-glow relative flex min-h-screen items-center overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36"
    >
      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b border-[#1F1F1F]/80 transition duration-200 ${
          hasScrolled
            ? "bg-[#0F0F0F]/82 shadow-[0_12px_45px_rgba(0,0,0,0.22)] backdrop-blur-xl"
            : "bg-[#0F0F0F]/68 backdrop-blur-md"
        }`}
      >
        <Container className="flex h-16 items-center justify-between">
          <a
            href="#home"
            className="text-base font-semibold text-white no-underline"
          >
            Aman.dev
          </a>
          <nav className="flex items-center gap-4 text-sm text-gray-400 md:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`group relative cursor-pointer no-underline transition duration-200 hover:text-white ${
                  activeSection === link.href.replace("#", "")
                    ? "text-white"
                    : ""
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-[#A78BFA] transition-transform duration-200 ${
                    activeSection === link.href.replace("#", "")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            ))}
          </nav>
        </Container>
      </header>
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(140px,42vw)] items-center gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(180px,40vw)] sm:gap-6 md:grid-cols-[1fr_0.88fr] md:gap-16 lg:gap-20">
          <div>
            <motion.h1
              {...textReveal}
              transition={{ duration: 0.7, ease: "easeOut" }}
              onMouseEnter={handleWaveStart}
              className="hero-title text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-6xl"
            >
              <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
                <span>Hi, I&apos;m Aman</span>
                <span
                  className={`wave inline-block ${waveActive ? "wave-active" : ""}`}
                  onAnimationEnd={() => setWaveActive(false)}
                >
                  &#128075;
                </span>
              </span>
            </motion.h1>
            <motion.h2
              {...textReveal}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.14 }}
              className="mt-5 max-w-xs text-xl font-semibold leading-tight text-white sm:mt-6 sm:max-w-sm sm:text-2xl md:mt-8 md:max-w-md md:text-4xl"
            >
              Full Stack Developer &amp;
              <br />
              AI/ML Engineer
            </motion.h2>
            <motion.p
              {...textReveal}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.28 }}
              className="mt-4 max-w-xs text-sm leading-6 text-gray-400 sm:mt-5 sm:max-w-sm sm:text-base sm:leading-7 md:mt-6 md:max-w-md md:text-lg"
            >
              {profile.description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.42 }}
              className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap md:mt-10 md:gap-4"
            >
              <Button href="#projects" className="w-full text-sm sm:w-auto">
                View Projects
              </Button>
              <Button
                href={profile.resumeUrl}
                download
                variant="secondary"
                className="w-full text-sm sm:w-auto"
              >
                Download Resume
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.28 }}
            className="relative flex min-h-[250px] items-end justify-center sm:min-h-[300px] md:min-h-[470px] md:items-center md:justify-end md:pr-4 lg:pr-2"
          >
            <div className="absolute left-1/2 top-[42%] z-0 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22)_0%,rgba(124,58,237,0.12)_35%,rgba(124,58,237,0.04)_55%,transparent_70%)] blur-[88px] sm:h-[220px] sm:w-[220px] sm:blur-[96px] md:left-[58%] md:top-[47%] md:h-[270px] md:w-[270px] md:blur-[110px] lg:left-[60%] lg:top-[48%] lg:h-[300px] lg:w-[300px] lg:blur-[120px]" />
            <div className="relative z-10 md:translate-x-0 md:-translate-y-4 lg:translate-x-0 lg:-translate-y-5">
              <Image
                src={profile.image}
                alt="Aman"
                width={560}
                height={560}
                priority
                className="w-[190px] object-contain grayscale brightness-[1.04] contrast-[1.03] [-webkit-mask-image:linear-gradient(to_bottom,#000_0%,#000_78%,transparent_100%)] [mask-image:linear-gradient(to_bottom,#000_0%,#000_78%,transparent_100%)] sm:w-[235px] md:w-[490px] lg:w-[535px]"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
