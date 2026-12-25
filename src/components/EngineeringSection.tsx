"use client";

import { motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";

const STEPS = [
  {
    step: "01",
    title: "Monitoramento",
    detail:
      "O dispositivo acompanha a água no local de uso e observa sinais que podem indicar alteração na qualidade.",
  },
  {
    step: "02",
    title: "Purificação",
    detail:
      "Quando necessário, o sistema atua para melhorar a qualidade da água de forma automática.",
  },
  {
    step: "03",
    title: "Informação acessível",
    detail:
      "As leituras são apresentadas de maneira direta para que o usuário acompanhe a situação com facilidade.",
  },
  {
    step: "04",
    title: "Prevenção e consciência",
    detail:
      "O projeto busca evitar riscos à saúde e ampliar o cuidado ambiental na região.",
  },
];

const TEAM = [
  {
    name: "Jonas Neto",
    role: "Coordenador e Técnico em Informática",
  },
  {
    name: "Carlos",
    role: "Desenvolvedor de Sistemas",
  },
  {
    name: "Guilherme Ferreira",
    role: "Desenvolvedor de Sistemas",
  },
  {
    name: "Juliette Lima",
    role: "Mestre em Administração e Especialista em Tecnologia",
  },
];

export function EngineeringSection() {
  return (
    <>
      <section id="como-funciona" className="border-b border-border-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-[1180px] px-6 md:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-tertiary">
                02 / Como Funciona
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-text-primary">
                Da leitura ao cuidado diário com a água.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-[1.6] text-text-secondary">
              Um fluxo pensado para reduzir a falta de informação e tornar o acompanhamento mais acessível.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface-elevated md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
            {STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-6"
              >
                <span className="font-mono text-xs font-medium text-text-tertiary">
                  {item.step}
                </span>
                <h3 className="mt-5 text-base font-medium tracking-[-0.01em] text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-text-secondary">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="equipe" className="relative overflow-hidden border-b border-border-subtle py-20 lg:py-24">
        <div
          className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 opacity-[0.035]"
          aria-hidden="true"
        >
          <BrandLogo variant="symbol" className="h-72 w-72" />
        </div>

        <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 gap-12 px-6 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-tertiary">
              03 / Quem Faz a HidroLab
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-text-primary">
              Compromisso com a região do Caparaó.
            </h2>
            <p className="mt-4 text-sm leading-[1.65] text-text-secondary">
              Com base em Alegre-ES e Jerônimo Monteiro-ES, a equipe une conhecimento técnico e visão estratégica para desenvolver soluções voltadas à saúde hídrica e ao desenvolvimento sustentável regional.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-border-subtle bg-surface-elevated px-3 py-2 font-mono text-[11px] text-text-secondary">
              Projeto acelerado e reconhecido pelo Gênesis Caparaó
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface-elevated">
              {TEAM.map((member) => (
                <div
                  key={member.name}
                  className="flex flex-col justify-between gap-1 px-6 py-4 sm:flex-row sm:items-center"
                >
                  <span className="text-sm font-medium text-text-primary">{member.name}</span>
                  <span className="text-xs text-text-secondary">{member.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
