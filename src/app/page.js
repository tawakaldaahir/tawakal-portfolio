import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import { getProjects } from "@/lib/public-data";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import BackToTop from "@/components/BackToTop";

export default async function Home() {
  const projects = await getProjects();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects projects={projects} />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <Effects />
      <BackToTop />
    </>
  );
}
