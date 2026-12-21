import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

const upcoming = ["About", "Education", "Skills", "Projects", "Certifications", "Contact"];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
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
