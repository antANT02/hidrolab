"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Droplets, ShieldCheck, BarChart3 } from "lucide-react";

const PILLARS = [
  {
    title: "Monitoramento contínuo",
    description:
      "Acompanha a qualidade da água de forma recorrente para que você saiba como ela está antes do consumo.",
    icon: Droplets,
  },
  {
    title: "Purificação inteligente",
    description:
      "Atua automaticamente na melhoria da água para apoiar a prevenção de problemas ligados à contaminação.",
    icon: ShieldCheck,
  },
  {
    title: "Informação clara",
    description:
      "Reúne os resultados de forma simples, facilitando o entendimento e o cuidado no dia a dia.",
    icon: BarChart3,
  },
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border-subtle"
    >
      <div
        className="tech-grid-bg pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-6 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
            Aprovado no Programa Gênesis Caparaó
          </div>

          <h1 className="text-[clamp(2.35rem,4.6vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-text-primary">
            Tecnologia acessível para cuidar da qualidade da água.
          </h1>

          <p className="mt-5 max-w-[50ch] text-base leading-[1.65] text-text-secondary">
            A HidroLab é um projeto focado em monitoramento e purificação inteligente da água. Nosso objetivo é levar mais segurança, informação e saúde para famílias, escolas, produtores rurais e comunidades do Caparaó.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projeto"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-accent-primary px-5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
            >
              Conhecer o projeto
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href="#contato"
              className="inline-flex h-10 items-center rounded-md border border-border-strong bg-surface-elevated px-5 text-sm font-medium text-text-primary transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
            >
              Entrar em contato
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface-elevated">
            {PILLARS.map(({ title, description, icon: Icon }) => (
              <div key={title} className="p-6">
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0 text-text-primary" strokeWidth={1.5} />
                  <h2 className="text-sm font-medium text-text-primary">{title}</h2>
                </div>
                <p className="mt-2 pl-7 text-sm leading-[1.6] text-text-secondary">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
