"use client";

import { useActionState } from "react";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { contact } from "@/config/contact";
import { useLang } from "@/hooks/useLang";
import { ui } from "@/config/ui";
import { submitContact } from "@/app/contact-actions";

const L = {
  en: {
    name: "Name", email: "Email", message: "Message", send: "Send message", sending: "Sending...",
    ok: "Thank you! Your message was sent.",
    invalid: "Please check your name, email and message.",
    rate: "Too many messages. Please try again later.",
    failed: "Could not send. Please try again.",
  },
  so: {
    name: "Magaca", email: "Email", message: "Fariinta", send: "Dir fariinta", sending: "Waa la dirayaa...",
    ok: "Mahadsanid! Fariintaada waa la helay.",
    invalid: "Fadlan hubi magacaaga, email-kaaga iyo fariinta.",
    rate: "Fariimo aad u badan. Fadlan mar dambe isku day.",
    failed: "Lama diri karin. Fadlan mar kale isku day.",
  },
};

const box = "mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2";

export default function Contact() {
  const { lang } = useLang();
  const t = ui[lang];
  const l = L[lang];
  const [state, action, pending] = useActionState(submitContact, null);

  const links = [
    { label: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
    { label: contact.phone, href: `tel:${contact.phone}`, Icon: Phone },
    { label: "LinkedIn", href: contact.linkedin, Icon: ExternalLink },
    { label: "GitHub", href: contact.github, Icon: ExternalLink },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">{t.nav[5]}</h2>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          {links.map(({ label, href, Icon }) => (
            <a key={href} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
              className="card flex items-center gap-3 break-all hover:text-heading">
              <Icon size={20} className="shrink-0" /> {label}
            </a>
          ))}
        </div>

        <form action={action} className="card space-y-4">
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <label className="block text-sm">{l.name}
            <input name="name" required maxLength={100} autoComplete="name" className={box} />
          </label>
          <label className="block text-sm">{l.email}
            <input name="email" type="email" required maxLength={254} autoComplete="email" className={box} />
          </label>
          <label className="block text-sm">{l.message}
            <textarea name="message" required minLength={5} maxLength={2000} rows={5} className={box} />
          </label>

          {state?.code === "ok" && <p role="status" className="text-sm text-indicator">{l.ok}</p>}
          {state && state.code !== "ok" && <p role="alert" className="text-sm text-red-400">{l[state.code]}</p>}

          <button disabled={pending} className="rounded-lg bg-button px-5 py-2 font-medium text-on-button disabled:opacity-60">
            {pending ? l.sending : l.send}
          </button>
        </form>
      </div>
    </section>
  );
}
