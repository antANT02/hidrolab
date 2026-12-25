# HidroLab Web

Interface institucional da HidroLab, construída com Next.js (App Router, exportação estática), TypeScript, Tailwind CSS v4, Framer Motion e next-themes.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Build e deploy no Cloudflare Pages

```bash
npm run build
```

A build gera os arquivos estáticos na pasta `out/`.

Configuração no painel do Cloudflare Pages:
- Framework preset: `Next.js (Static HTML Export)`
- Build command: `npm run build`
- Build output directory: `out`
- Variável de ambiente: `NODE_VERSION` = `20`
