"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";
import Magnetic from "@/components/ui/Magnetic";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { whatsappLink, WHATSAPP_MESSAGES } from "@/lib/contact";

const links = [
  { href: "#ventaja", label: "Ventaja" },
  { href: "#metodologia", label: "Metodología" },
  { href: "#planes", label: "Planes" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <div
        className={`glass-panel flex w-full max-w-5xl items-center justify-between rounded-2xl px-5 py-3 transition-shadow duration-300 ${
          scrolled ? "shadow-[0_0_30px_rgba(34,211,238,0.08)]" : ""
        }`}
      >
        <a href="#top" className="flex items-center gap-2 font-heading text-lg font-semibold text-white">
          <Image src="/brand/logo-mark-square.png" alt="" width={32} height={32} className="h-8 w-8" priority />
          Neo<span className="text-neo-cyan">Code</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative font-mono text-sm text-slate-300 transition-colors hover:text-neo-cyan"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-neo-cyan to-neo-blue transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Magnetic strength={0.25}>
            <GlowButton
              href={whatsappLink(WHATSAPP_MESSAGES.consulta)}
              target="_blank"
              rel="noopener noreferrer"
              className="!px-5 !py-2 text-xs"
            >
              Agendar consulta
            </GlowButton>
          </Magnetic>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="text-white md:hidden"
          aria-label="Abrir menú"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel absolute left-4 right-4 top-[76px] flex flex-col gap-4 rounded-2xl p-6 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm text-slate-300 hover:text-neo-cyan"
            >
              {link.label}
            </a>
          ))}
          <GlowButton
            href={whatsappLink(WHATSAPP_MESSAGES.consulta)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Agendar consulta
          </GlowButton>
        </motion.div>
      )}
    </motion.header>
  );
}
