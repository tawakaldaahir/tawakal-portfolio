import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import { getProjects, getSkills, getCertificates, getProfile } from "@/lib/public-data";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import BackToTop from "@/components/BackToTop";

export default async function Home() {
  const [projects, skills, certificates, profile] = await Promise.all([getProjects(), getSkills(), getCertificates(), getProfile()]);
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero profile={profile} />
        <About profile={profile} />
        <Education profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Certifications certificates={certificates} />
        <Contact />
      </main>
      <Footer />
      <Effects />
      <BackToTop />
    </>
  );
}
