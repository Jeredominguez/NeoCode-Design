"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles as SparklesIcon } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";
import Magnetic from "@/components/ui/Magnetic";
import RevealLine from "@/components/ui/RevealLine";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { whatsappLink, WHATSAPP_MESSAGES } from "@/lib/contact";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      {/* Background layers */}
      <div className="bg-grid animate-grid-pan pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neo-blue/20 blur-[140px]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-neo-black via-neo-black/70 to-transparent lg:w-3/5" />

      <svg
        viewBox="0 0 800 1000"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroLineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 900 -50 C 650 100, 700 320, 420 380 C 140 440, 260 650, 60 780 C -60 850, -40 980, 40 1050"
          stroke="url(#heroLineGradient)"
          strokeWidth={5}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 1.8, delay: 0.3, ease: EASE_OUT_EXPO },
            opacity: { duration: 0.6, delay: 0.3 },
          }}
        />
      </svg>

      <div className="pointer-events-none absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-neo-cyan"
            >
              <SparklesIcon className="h-3.5 w-3.5" />
              Desarrollo web de alto impacto
            </motion.span>

            <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.05] text-white sm:text-6xl md:text-7xl">
              <RevealLine trigger="mount" delay={0.25}>Llevamos tu negocio</RevealLine>
              <RevealLine trigger="mount" delay={0.38}>
                <span className="bg-gradient-to-r from-neo-cyan via-neo-blue to-neo-violet bg-clip-text text-transparent text-glow">
                  al futuro digital.
                </span>
              </RevealLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EASE_OUT_EXPO }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              En NeoCode Design construimos sitios web premium para comercios
              y proveedores de servicios: código de arquitectura sólida,
              diseño futurista y una estrategia pensada para convertir
              visitas en clientes reales.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: EASE_OUT_EXPO }}
              className="pointer-events-auto mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <Magnetic>
                <GlowButton
                  href={whatsappLink(WHATSAPP_MESSAGES.consulta)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Agendar una consulta
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </GlowButton>
              </Magnetic>
              <Magnetic>
                <GlowButton href="#planes" variant="outline">
                  Ver planes
                </GlowButton>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neo-black to-transparent" />
    </section>
  );
}
