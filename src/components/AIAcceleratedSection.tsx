'use client';

import React, { useState } from 'react';
import type { Locale } from '@/content/site';
import { Zap, Clock, Target, ChevronDown, Cpu, GitBranch, Shield, Rocket, Check } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';

interface AIAcceleratedSectionProps {
  language: Locale;
  tag: string;
}

const content = {
  es: {
    sectionTitle: "Desarrollo acelerado con IA",
    headline: "Entrega acelerada, calidad sin concesiones",
    description: "Diseño y entrego sistemas listos para producción con flujos de trabajo asistidos por IA, a 3-4x la velocidad del desarrollo tradicional. Al combinar código generado por IA con estándares de ingeniería rigurosos, entrego en días proyectos complejos que normalmente requieren semanas.",
    stats: {
      velocity: { value: "3-4x", label: "Velocidad de entrega", sublabel: "vs desarrollo tradicional" },
      experience: { value: "6+", label: "Años de experiencia", sublabel: "Asistido por IA desde 2022" },
      reduction: { value: "85%", label: "Reducción", sublabel: "en tareas manuales" }
    },
    howIWork: {
      title: "Cómo trabajo con IA",
      tools: {
        title: "Herramientas de IA que uso",
        items: [
          { name: "Claude Code (CLI)", desc: "Arquitectura y lógica compleja" },
          { name: "Claude API", desc: "Generación y refactorización de código" },
          { name: "GitHub Copilot", desc: "Sugerencias inline y boilerplate" },
          { name: "AGENTS.md / CLAUDE.md", desc: "Reglas del proyecto para que los agentes de IA respeten contratos de API, permisos y estándares de interfaz" }
        ]
      },
      process: {
        title: "Mi proceso",
        steps: [
          { icon: "design", title: "Diseño", desc: "Arquitecto el sistema y defino requisitos" },
          { icon: "generate", title: "Genero", desc: "La IA acelera la creación de código" },
          { icon: "integrate", title: "Integro", desc: "Reviso, refactorizo y conecto componentes" },
          { icon: "harden", title: "Fortifico", desc: "Seguridad, rendimiento y edge cases" },
          { icon: "deploy", title: "Despliego", desc: "Código listo para producción con pruebas" }
        ]
      },
      benefits: {
        title: "Por qué importa",
        items: [
          "Entrega más rápida del MVP para validarlo",
          "Más tiempo para arquitectura y optimización",
          "Menos código repetitivo, más lógica de negocio",
          "Los mismos estándares de calidad, en menos tiempo"
        ]
      }
    },
    expandButton: { show: "Ver cómo trabajo con IA", hide: "Ocultar detalles" }
  },
  en: {
    sectionTitle: "AI-Accelerated Development",
    headline: "Accelerated Delivery, Uncompromised Quality",
    description: "I architect and deliver production-grade systems using AI-assisted workflows to achieve 3-4x traditional development velocity. By expertly integrating AI-generated code with rigorous engineering standards, I deliver complex projects in days that typically require weeks.",
    stats: {
      velocity: { value: "3-4x", label: "Delivery Velocity", sublabel: "vs traditional dev" },
      experience: { value: "6+", label: "Years Experience", sublabel: "AI-Assisted since 2022" },
      reduction: { value: "85%", label: "Reduction", sublabel: "in manual tasks" }
    },
    howIWork: {
      title: "How I Work with AI",
      tools: {
        title: "AI Tools in My Stack",
        items: [
          { name: "Claude Code (CLI)", desc: "Architecture and complex logic" },
          { name: "Claude API", desc: "Code generation and refactoring" },
          { name: "GitHub Copilot", desc: "Inline suggestions and boilerplate" },
          { name: "AGENTS.md / CLAUDE.md", desc: "Project rules so AI agents follow API contracts, permissions, and UI standards" }
        ]
      },
      process: {
        title: "My Process",
        steps: [
          { icon: "design", title: "Design", desc: "I architect the system and define requirements" },
          { icon: "generate", title: "Generate", desc: "AI accelerates code creation" },
          { icon: "integrate", title: "Integrate", desc: "I review, refactor, and connect components" },
          { icon: "harden", title: "Harden", desc: "Security, performance, and edge cases" },
          { icon: "deploy", title: "Deploy", desc: "Production-ready code with tests" }
        ]
      },
      benefits: {
        title: "Why This Matters",
        items: [
          "Faster MVP delivery for client validation",
          "More time for architecture and optimization",
          "Less boilerplate, more business logic focus",
          "Same quality standards, accelerated timeline"
        ]
      }
    },
    expandButton: { show: "See how I work with AI", hide: "Hide details" }
  }
};

const processIcons = { design: Target, generate: Cpu, integrate: GitBranch, harden: Shield, deploy: Rocket } as const;

const AIAcceleratedSection: React.FC<AIAcceleratedSectionProps> = ({ language, tag }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const t = content[language];
  const stats = [
    { ...t.stats.velocity, Icon: Zap },
    { ...t.stats.experience, Icon: Clock },
    { ...t.stats.reduction, Icon: Target },
  ];

  return (
    <section id="ai" className="relative bg-deep py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <SectionTitle subtitle={t.sectionTitle} title={t.headline}>
          <p>{t.description}</p>
        </SectionTitle>

        <ul className="mb-10 grid gap-6 md:grid-cols-3">
          {stats.map(({ value, label, sublabel, Icon }, i) => (
            <li
              key={label}
              data-reveal="zoom"
              style={{ '--reveal-delay': `${i * 100}ms` } as React.CSSProperties}
              className="group relative overflow-hidden rounded-2xl border-2 border-line bg-surface px-6 py-9 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_15px_35px_rgba(0,0,0,0.3)]"
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent/40 transition-transform duration-300 group-hover:scale-x-100" />
              <span className="mx-auto mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-xl bg-accent/10 text-accent transition-all duration-300 group-hover:rotate-[5deg] group-hover:scale-105 group-hover:bg-accent group-hover:text-white">
                <Icon size={30} aria-hidden />
              </span>
              <p className="mb-2 font-heading text-5xl font-bold text-heading">{value}</p>
              <h3 className="mb-1 text-lg font-bold">{label}</h3>
              <p className="text-sm text-ink/70">{sublabel}</p>
            </li>
          ))}
        </ul>

        <div className="overflow-hidden rounded-2xl border border-line bg-surface" data-reveal>
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
            aria-controls="ai-how"
            className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-white/[0.03]"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Cpu size={22} aria-hidden />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[2px] text-accent">{tag}</span>
                <span className="font-heading text-lg font-bold text-heading">{t.howIWork.title}</span>
              </span>
            </span>
            <span className="flex items-center gap-2 text-sm text-ink/70">
              <span className="hidden sm:inline">{isExpanded ? t.expandButton.hide : t.expandButton.show}</span>
              <ChevronDown size={20} className={`text-accent transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} aria-hidden />
            </span>
          </button>

          <div
            id="ai-how"
            className={`grid transition-all duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
          >
            <div className="overflow-hidden">
              <div className="grid gap-10 border-t border-line p-6 md:grid-cols-3 md:p-8">
                <div>
                  <h4 className="mb-5 flex items-center gap-2 font-semibold text-accent">
                    <Cpu size={18} aria-hidden />
                    {t.howIWork.tools.title}
                  </h4>
                  <ul className="space-y-3">
                    {t.howIWork.tools.items.map((tool) => (
                      <li key={tool.name} className="rounded-xl border border-line bg-bg/60 p-4">
                        <span className="block font-semibold text-heading">{tool.name}</span>
                        <span className="text-sm text-ink/70">{tool.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-5 flex items-center gap-2 font-semibold text-accent">
                    <GitBranch size={18} aria-hidden />
                    {t.howIWork.process.title}
                  </h4>
                  <ol className="relative space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[17px] before:w-px before:bg-accent/30">
                    {t.howIWork.process.steps.map((step) => {
                      const Icon = processIcons[step.icon as keyof typeof processIcons] ?? Zap;
                      return (
                        <li key={step.title} className="relative flex items-start gap-4">
                          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-surface bg-gradient-to-br from-accent to-[#d64563] text-white">
                            <Icon size={16} aria-hidden />
                          </span>
                          <span>
                            <span className="block font-semibold text-heading">{step.title}</span>
                            <span className="text-sm text-ink/70">{step.desc}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div>
                  <h4 className="mb-5 flex items-center gap-2 font-semibold text-accent">
                    <Rocket size={18} aria-hidden />
                    {t.howIWork.benefits.title}
                  </h4>
                  <ul className="space-y-4">
                    {t.howIWork.benefits.items.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                          <Check size={13} aria-hidden />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAcceleratedSection;
