import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";

const upcoming = ["Certifications", "Contact"];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        {upcoming.map((name) => (
          <section key={name} id={name.toLowerCase()} className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="text-3xl font-bold text-heading">{name}</h2>
            <p className="mt-3 opacity-60">Coming soon</p>
          </section>
        ))}
      </main>
    </>
  );
}
