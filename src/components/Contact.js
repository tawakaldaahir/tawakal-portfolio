"use client";

import { useLang } from "@/hooks/useLang";
import { ui } from "@/config/ui";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { contact } from "@/config/contact";

export default function Contact() {
  const { lang } = useLang();
  const t = ui[lang];
  const links = [
    { label: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
    { label: contact.phone, href: `tel:${contact.phone}`, Icon: Phone },
    { label: "LinkedIn", href: contact.linkedin, Icon: ExternalLink },
    { label: "GitHub", href: contact.github, Icon: ExternalLink },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">{t.nav[5]}</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {links.map(({ label, href, Icon }) => (
          <a key={href} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
            className="flex items-center gap-3 break-all rounded-xl bg-card p-5 hover:text-heading">
            <Icon size={20} className="shrink-0" /> {label}
          </a>
        ))}
      </div>
    </section>
  );
}
