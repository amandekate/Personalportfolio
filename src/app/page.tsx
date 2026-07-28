import About from "./sections/About";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Music from "./sections/Music";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

export default function Home() {
  return (
    <main className="bg-[#0F0F0F] text-white">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Music />
      <Contact />
      <footer className="border-t border-[#1F1F1F] py-8 text-center text-sm text-gray-500">
        &copy; 2026 Aman | Built with &#10084;&#65039;
      </footer>
    </main>
  );
}
