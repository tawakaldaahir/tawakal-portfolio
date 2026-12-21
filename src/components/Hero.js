import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-28">
      <div>
        <p className="mb-3 flex items-center gap-2 text-sm">
          <span className="h-2 w-2 rounded-full bg-indicator" />
          Aspiring SOC Analyst
        </p>
        <h1 className="text-4xl font-bold text-heading md:text-6xl">Tawakal Dahir Isse</h1>
        <p className="mt-4 text-xl">Computer Networks &amp; Cybersecurity Graduate</p>
        <p className="mt-4 max-w-md opacity-80">
          I focus on network security and blue team defense.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="flex items-center gap-2 rounded-lg bg-button px-5 py-3 font-medium text-on-button hover:opacity-90">
            View Projects <ArrowRight size={18} />
          </a>
          <a href="#contact" className="flex items-center gap-2 rounded-lg border border-button px-5 py-3 font-medium text-button hover:bg-card">
            Contact Me <Mail size={18} />
          </a>
        </div>
      </div>

      <Image
        src="/images/profile.jpg"
        alt="Tawakal Dahir Isse"
        width={400}
        height={400}
        loading="eager"
        className="mx-auto aspect-square w-64 rounded-2xl bg-card object-cover object-top md:w-96"
      />
    </section>
  );
}