"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Code, Users, Rocket } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const steps = [
  {
    icon: Compass,
    number: "01",
    title: "Diseño estratégico",
    description:
      "Analizamos tu negocio, tu competencia y tu cliente ideal para definir una estructura y un mensaje que realmente conviertan.",
  },
  {
    icon: Code,
    number: "02",
    title: "Desarrollo a medida",
    description:
      "Programamos cada sección con tecnología moderna: velocidad de carga, diseño responsive y una estética 100% a tu marca.",
  },
  {
    icon: Users,
    number: "03",
    title: "Revisión conjunta",
    description:
      "Nada se publica sin tu aprobación. Ajustamos cada detalle en conjunto hasta que el resultado sea exactamente el que buscás.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Lanzamiento",
    description:
      "Publicamos tu sitio, lo dejamos optimizado para buscadores y te acompañamos en los primeros pasos de tu presencia digital.",
  },
];

export default function Methodology() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const pathLength = useTransform(scrollYProgress, [0.25, 0.75], [0, 1]);

  return (
    <section id="metodologia" ref={sectionRef} className="relative bg-neo-black/75 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Nuestra metodología"
          title="El camino hacia la perfección"
          description="Un proceso 100% guiado y personalizado. Vos te enfocás en tu negocio, nosotros nos encargamos de que tu web sea impecable de punta a punta."
        />

        <div className="relative mt-20">
          <svg
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            className="absolute left-0 right-0 top-1 hidden h-6 w-full md:block"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="methodologyLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#818cf8" />
              </linearGradient>
            </defs>
            <motion.path
              d="M -20 50 Q 150 10 300 50 T 600 50 T 900 50 T 1200 50"
              stroke="url(#methodologyLineGradient)"
              strokeWidth={3}
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>

          <div className="grid gap-8 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.12}>
                <div className="group relative flex flex-col">
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-neo-cyan/30 bg-neo-surface text-neo-cyan shadow-[0_0_25px_rgba(34,211,238,0.15)] transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:border-neo-cyan/60 group-hover:shadow-[0_0_35px_rgba(34,211,238,0.4)]">
                    <step.icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <span className="mt-5 font-mono text-xs tracking-[0.3em] text-slate-500">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-semibold text-white transition-colors duration-300 group-hover:text-neo-cyan">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
