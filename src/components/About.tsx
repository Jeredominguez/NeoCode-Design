"use client";

import { Code2, LineChart, ShieldCheck, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const highlights = [
  {
    icon: Code2,
    title: "+3 años de trayectoria en programación",
    description:
      "Arquitecturas frontend y backend construidas para escalar, con foco en rendimiento, seguridad y código mantenible a largo plazo.",
  },
  {
    icon: LineChart,
    title: "Licenciado en Comercialización",
    description:
      "Cada decisión de diseño responde a una lógica comercial: jerarquía visual, textos persuasivos y flujos pensados para convertir.",
  },
  {
    icon: ShieldCheck,
    title: "Un solo responsable, cero intermediarios",
    description:
      "Trabajás directo con quien programa y quien piensa la estrategia. Sin tercerizaciones ni pérdida de calidad en el camino.",
  },
];

export default function About() {
  return (
    <section id="ventaja" className="relative overflow-hidden bg-neo-black/75 py-28">
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-neo-indigo/15 blur-[130px]" />

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="La ventaja competitiva"
          title={
            <>
              Código impecable
              <span className="bg-gradient-to-r from-neo-cyan to-neo-blue bg-clip-text text-transparent">
                {" "}+ estrategia de venta.
              </span>
            </>
          }
          description="NeoCode Design está liderado por un perfil híbrido, poco común en el mercado: programador y especialista en comercialización en una misma persona. El resultado es una web que funciona técnicamente a la perfección y que además está diseñada para vender."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.12}>
              <div className="glass-panel group relative rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-neo-cyan/40 hover:shadow-[0_0_35px_rgba(34,211,238,0.15)]">
                <div className="inline-flex rounded-xl border border-white/10 bg-neo-cyan/10 p-3 text-neo-cyan transition-all duration-300 group-hover:scale-110 group-hover:border-neo-cyan/40 group-hover:bg-neo-cyan/20 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]">
                  <item.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="glass-panel relative mt-6 flex flex-col items-start gap-4 overflow-hidden rounded-2xl p-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <Sparkles className="mt-1 h-6 w-6 shrink-0 text-neo-cyan" />
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                <span className="font-heading font-semibold text-white">
                  Tu web no es un gasto, es una herramienta de ventas.
                </span>{" "}
                Diseñamos cada sección para generar confianza y llevar al
                visitante a un solo destino: contactarte.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
