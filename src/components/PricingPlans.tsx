"use client";

import { Check, Infinity as InfinityIcon, PackageCheck } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { whatsappLink, WHATSAPP_MESSAGES } from "@/lib/contact";

const plans = [
  {
    icon: PackageCheck,
    name: "Proyecto Único",
    tagline: "Pago único · Llave en mano",
    priceRange: "USD 400 – 900",
    priceNote: "Según la dimensión del proyecto · Entrega en hasta 2 semanas",
    description:
      "Ideal si buscás un sitio profesional propio, sin cuotas ni ataduras a futuro.",
    features: [
      "Diseño 100% a medida de tu marca",
      "Desarrollo completo con tecnología moderna",
      "Optimizado para velocidad y buscadores (SEO)",
      "Adaptado a celulares, tablets y PC",
      "Entrega final del código, 100% tuyo",
      "Capacitación para gestionar contenido básico",
    ],
    cta: "Solicitar cotización",
    whatsappMessage: WHATSAPP_MESSAGES.proyectoUnico,
    featured: false,
  },
  {
    icon: InfinityIcon,
    name: "Membresía NeoCode",
    tagline: "Suscripción mensual · Sin preocupaciones",
    priceRange: "USD 70 – 100",
    priceNote: "Por mes · Según la dimensión del proyecto",
    description:
      "La opción para dueños de negocio que quieren su web funcionando y creciendo sin ocuparse de nada técnico.",
    features: [
      "Todo lo incluido en Proyecto Único",
      "Hosting de alta velocidad incluido",
      "Mantenimiento y monitoreo continuo",
      "Actualizaciones técnicas y de seguridad",
      "Ajustes y mejoras mensuales incluidos",
      "Soporte prioritario ante cualquier consulta",
    ],
    cta: "Quiero la membresía",
    whatsappMessage: WHATSAPP_MESSAGES.membresia,
    featured: true,
  },
];

export default function PricingPlans() {
  return (
    <section id="planes" className="relative overflow-hidden bg-neo-black/75 py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-neo-blue/10 blur-[150px]" />

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Nuestros planes"
          title="Elegí cómo llevar tu negocio al futuro"
          description="Dos caminos, un mismo estándar de calidad. Vos elegís el que mejor se adapta a tu forma de trabajar."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.15}>
              <div
                data-cursor-hover
                data-cursor-label="Ver plan"
                className={`group relative flex h-full flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                  plan.featured
                    ? "glass-panel border-neo-cyan/40 btn-glow hover:shadow-[0_0_50px_rgba(34,211,238,0.35)]"
                    : "glass-panel hover:border-neo-cyan/30 hover:shadow-[0_0_35px_rgba(34,211,238,0.12)]"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-gradient-to-r from-neo-cyan to-neo-blue px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-neo-black">
                    Recomendado
                  </span>
                )}

                <div className="inline-flex w-fit rounded-xl border border-white/10 bg-neo-cyan/10 p-3 text-neo-cyan transition-all duration-300 group-hover:scale-110 group-hover:bg-neo-cyan/20 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]">
                  <plan.icon className="h-5 w-5" strokeWidth={2} />
                </div>

                <h3 className="mt-6 font-heading text-2xl font-semibold text-white">
                  {plan.name}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-neo-cyan">
                  {plan.tagline}
                </p>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-heading text-3xl font-bold text-white">
                    {plan.priceRange}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{plan.priceNote}</p>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {plan.description}
                </p>

                <ul className="mt-8 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-neo-cyan" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <GlowButton
                  href={whatsappLink(plan.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={plan.featured ? "solid" : "outline"}
                  className="mt-10 w-full"
                >
                  {plan.cta}
                </GlowButton>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
