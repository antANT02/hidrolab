"use client";

import { motion } from "framer-motion";
import { Building2, Droplets, Filter, Home, LayoutDashboard, Sprout, Users } from "lucide-react";

const PARAMETERS = [
  "pH",
  "Turbidez",
  "Temperatura",
  "TDS (partículas sólidas)",
];

const SEGMENTS = [
  {
    title: "Residências",
    detail: "Mais tranquilidade para acompanhar a água consumida pela família.",
    icon: Home,
  },
  {
    title: "Escolas",
    detail: "Apoio no cuidado diário com a água oferecida a estudantes e equipes.",
    icon: Building2,
  },
  {
    title: "Produtores Rurais",
    detail: "Acompanhamento de reservatórios e fontes de água na propriedade.",
    icon: Sprout,
  },
  {
    title: "Comunidades",
    detail: "Mais visibilidade e conscientização sobre a qualidade da água local.",
    icon: Users,
  },
];

export function BentoSolutions() {
  return (
    <section id="projeto" className="border-b border-border-subtle py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-6 md:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-tertiary">
            01 / O Projeto
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-text-primary">
            Solução simples para um problema real.
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-text-secondary">
            Em muitos locais, a água não passa por acompanhamento frequente. A HidroLab nasce para mudar esse cenário com tecnologia de baixo custo, prática e fácil de entender.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="rounded-xl border border-border-subtle bg-surface-elevated p-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-text-primary">
              <Droplets className="h-4 w-4" strokeWidth={1.5} />
              <h3 className="text-lg font-medium tracking-[-0.015em]">
                O que o dispositivo acompanha
              </h3>
            </div>
            <p className="mt-2 max-w-[56ch] text-sm leading-[1.6] text-text-secondary">
              O equipamento observa indicadores essenciais para ajudar a identificar alterações na qualidade da água de maneira prática.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {PARAMETERS.map((param) => (
                <div
                  key={param}
                  className="rounded-lg border border-border-subtle bg-surface-base px-4 py-3 text-sm font-medium text-text-primary"
                >
                  {param}
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-elevated p-6 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-text-primary">
                <Filter className="h-4 w-4" strokeWidth={1.5} />
                <h3 className="text-lg font-medium tracking-[-0.015em]">
                  Purificação automática
                </h3>
              </div>
              <p className="mt-2 text-sm leading-[1.6] text-text-secondary">
                Além de acompanhar os indicadores, o dispositivo atua diretamente na melhoria da qualidade da água para torná-la mais segura para o uso diário.
              </p>
            </div>
            <div className="mt-8 border-t border-border-subtle pt-4 text-sm text-text-secondary">
              Objetivo principal: prevenir problemas de saúde relacionados à água sem acompanhamento.
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-elevated p-6 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-text-primary">
                <LayoutDashboard className="h-4 w-4" strokeWidth={1.5} />
                <h3 className="text-lg font-medium tracking-[-0.015em]">
                  Acompanhamento fácil
                </h3>
              </div>
              <p className="mt-2 text-sm leading-[1.6] text-text-secondary">
                As informações são organizadas em uma interface simples, feita para que qualquer pessoa consiga entender a situação da água sem precisar de conhecimento técnico.
              </p>
            </div>
            <div className="mt-8 border-t border-border-subtle pt-4 text-sm text-text-secondary">
              Dados transformados em orientação clara para decisão rápida.
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="rounded-xl border border-border-subtle bg-surface-elevated p-6 lg:col-span-7"
          >
            <h3 className="text-lg font-medium tracking-[-0.015em] text-text-primary">
              Para quem a HidroLab foi pensada
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SEGMENTS.map(({ title, detail, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-lg border border-border-subtle bg-surface-base p-4 transition-colors hover:border-border-strong"
                >
                  <Icon className="h-4 w-4 text-text-primary" strokeWidth={1.5} />
                  <h4 className="mt-3 text-sm font-medium text-text-primary">{title}</h4>
                  <p className="mt-1 text-xs leading-[1.55] text-text-secondary">{detail}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
