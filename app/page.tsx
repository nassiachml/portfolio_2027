import About from "@/components/sections/About";
import ContactSection from "@/components/sections/ContactSection";
import CvSection from "@/components/sections/CvSection";
import EducationSection from "@/components/sections/EducationSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import Hero from "@/components/sections/Hero";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import { contact, site } from "@/data/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: `${site.url}/`,
  email: `mailto:${contact.email}`,
  sameAs: [contact.linkedin],
  affiliation: { "@type": "CollegeOrUniversity", name: "Université de Technologie de Troyes" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero />
      <About />
      <EducationSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <CvSection />
      <ContactSection />
    </>
  );
}
