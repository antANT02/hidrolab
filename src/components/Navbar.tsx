"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { label: "O Projeto", href: "#projeto" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Equipe", href: "#equipe" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-surface-base/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-6 md:px-8">
        <a
          href="#inicio"
          aria-label="Ir para o início da HidroLab"
          className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
        >
          <span className="hidden sm:inline-flex">
            <BrandLogo variant="compact" className="h-7 w-auto" />
          </span>
          <span className="inline-flex sm:hidden">
            <BrandLogo variant="symbol" className="h-7 w-7" />
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contato"
            className="hidden h-8 items-center rounded-md bg-accent-primary px-3.5 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base sm:inline-flex"
          >
            Fale conosco
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-surface-elevated text-text-primary md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border-subtle bg-surface-base md:hidden">
          <nav
            aria-label="Navegação móvel"
            className="mx-auto flex max-w-[1180px] flex-col gap-1 px-6 py-4"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-2.5 text-sm text-text-secondary transition-colors hover:bg-surface-subtle hover:text-text-primary"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-md bg-accent-primary px-4 text-sm font-medium text-accent-foreground"
            >
              Fale conosco
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
