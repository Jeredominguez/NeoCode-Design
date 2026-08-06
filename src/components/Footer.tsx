"use client";

import { useState, type SubmitEvent } from "react";
import Image from "next/image";
import { Mail, Send } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowButton from "@/components/ui/GlowButton";
import Reveal from "@/components/ui/Reveal";
import { LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  LINKEDIN_URL,
  whatsappLink,
  WHATSAPP_MESSAGES,
} from "@/lib/contact";

const CONTACT_WHATSAPP_HREF = whatsappLink(WHATSAPP_MESSAGES.general);

const socials = [
  { icon: LinkedinIcon, href: LINKEDIN_URL, label: "LinkedIn" },
  { icon: WhatsappIcon, href: CONTACT_WHATSAPP_HREF, label: "WhatsApp" },
  { icon: Mail, href: `mailto:${CONTACT_EMAIL}`, label: "Email" },
];

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name")?.toString() ?? "";
    const business = data.get("business")?.toString() ?? "";
    const email = data.get("email")?.toString() ?? "";
    const message = data.get("message")?.toString() ?? "";

    const body = [
      `Nombre: ${name}`,
      business && `Comercio: ${business}`,
      `Email: ${email}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `Consulta de ${name || "un visitante"} desde NeoCode Design`
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
  }

  return (
    <footer id="contacto" className="relative overflow-hidden bg-neo-black/75 pt-28">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-neo-indigo/15 blur-[150px]" />

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contacto"
          title="Empecemos tu transformación digital"
          description="Contanos sobre tu negocio y te contactamos para coordinar una consulta sin costo. Sin vueltas, directo al punto."
        />

        <Reveal delay={0.1} className="mx-auto mt-6 max-w-xl text-center">
          <p className="text-sm text-slate-400">
            O escribinos directo a{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-neo-cyan underline decoration-neo-cyan/30 underline-offset-4 transition-colors hover:text-white"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            o al{" "}
            <a
              href={CONTACT_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neo-cyan underline decoration-neo-cyan/30 underline-offset-4 transition-colors hover:text-white"
            >
              {CONTACT_PHONE_DISPLAY}
            </a>
          </p>
        </Reveal>

        <div className="mx-auto mt-10 max-w-xl">
          <Reveal className="glass-panel rounded-3xl p-8">
            {submitted ? (
              <div className="flex flex-col items-center gap-3 py-10 text-center">
                <div className="rounded-full border border-neo-cyan/30 bg-neo-cyan/10 p-4 text-neo-cyan">
                  <Send className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-white">
                  ¡Listo, recibimos tu mensaje!
                </h3>
                <p className="text-sm text-slate-400">
                  Te vamos a contactar a la brevedad para coordinar tu consulta.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Nombre
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Tu nombre"
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-neo-cyan/60"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="business" className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Tu comercio
                    </label>
                    <input
                      id="business"
                      name="business"
                      type="text"
                      placeholder="Nombre de tu negocio"
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-neo-cyan/60"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="tu@email.com"
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-neo-cyan/60"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Contanos sobre tu proyecto
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="¿Qué necesitás para tu negocio?"
                    className="resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-neo-cyan/60"
                  />
                </div>

                <GlowButton type="submit" className="mt-2 w-full">
                  Enviar mensaje
                  <Send className="h-4 w-4" />
                </GlowButton>
              </form>
            )}
          </Reveal>
        </div>

        <div className="mt-24 flex flex-col items-center gap-6 border-t border-white/10 py-10 sm:flex-row sm:justify-between">
          <a href="#top" className="flex items-center gap-2 font-heading text-lg font-semibold text-white">
            <Image src="/brand/logo-mark-square.png" alt="" width={32} height={32} className="h-8 w-8" />
            Neo<span className="text-neo-cyan">Code</span>
          </a>

          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.label !== "Email" ? "_blank" : undefined}
                rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={social.label}
                className="rounded-full border border-white/10 p-2.5 text-slate-400 transition-all duration-300 hover:scale-110 hover:border-neo-cyan/50 hover:text-neo-cyan hover:shadow-[0_0_15px_rgba(34,211,238,0.3)]"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <p className="font-mono text-xs text-slate-500">
            © {new Date().getFullYear()} NeoCode Design. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
