import About from "@/components/About";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Skills from "@/components/Skills";
import Shell from "@/components/portfolio/Shell";

export default function Home() {
  return (
    <Shell>
      <Hero />
      <Portfolio />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Contact />
    </Shell>
  );
}
