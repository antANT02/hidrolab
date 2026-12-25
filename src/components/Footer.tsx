import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const CONTACT_EMAIL = "hidrolab.es.contato@gmail.com";

export function Footer() {
  return (
    <footer id="contato" className="bg-surface-base">
      <div className="mx-auto max-w-[1180px] px-6 md:px-8">
        <div className="border-b border-border-subtle py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-tertiary">
                04 / Contato
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-text-primary">
                Quer saber mais sobre o projeto HidroLab?
              </h2>
              <p className="mt-3 text-sm leading-[1.6] text-text-secondary">
                Fale com a nossa equipe para tirar dúvidas, conhecer a iniciativa ou conversar sobre parcerias e soluções para a sua necessidade.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Contato%20pelo%20site%20HidroLab`}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-accent-primary px-5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
              >
                {CONTACT_EMAIL}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <BrandLogo variant="full" className="h-8 w-auto" />
            <p className="mt-4 max-w-xs text-xs leading-[1.6] text-text-secondary">
              Desenvolvimento sustentável e cuidado com a qualidade da água através da tecnologia.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-tertiary">
              Serviços
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
              <li>Venda de dispositivos</li>
              <li>Manutenção e suporte</li>
              <li>Soluções personalizadas</li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-tertiary">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
              <li>
                <a href="#inicio" className="transition-colors hover:text-text-primary">
                  Início
                </a>
              </li>
              <li>
                <a href="#projeto" className="transition-colors hover:text-text-primary">
                  O Projeto
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="transition-colors hover:text-text-primary">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#equipe" className="transition-colors hover:text-text-primary">
                  Equipe
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-tertiary">
              Contato
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-text-secondary">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-text-tertiary" strokeWidth={1.5} />
                <span>Alegre-ES, Jerônimo Monteiro-ES, Brasil</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-text-tertiary" strokeWidth={1.5} />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="break-all transition-colors hover:text-text-primary"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-subtle py-6 text-xs text-text-tertiary">
          <p>© 2026 HidroLab. Acelerada pelo Gênesis Caparaó.</p>
        </div>
      </div>
    </footer>
  );
}
