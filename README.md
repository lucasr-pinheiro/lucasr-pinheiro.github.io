# Lucas Roberto Pinheiro — Portfólio

Portfólio pessoal publicado em **https://lucasr-pinheiro.github.io**.

Engenheiro de Controle e Automação e Desenvolvedor Full Stack, com foco em IoT Industrial, Indústria 4.0 e integração de sistemas.

## Tecnologia

- [Astro](https://astro.build) — site estático, sem JavaScript desnecessário no navegador
- Imagens otimizadas automaticamente (WebP, tamanhos responsivos)
- Fontes hospedadas no próprio site (Inter, Space Grotesk, JetBrains Mono)
- Tema claro/escuro, SEO (Open Graph, sitemap, dados estruturados) e acessibilidade
- Deploy automático no GitHub Pages via GitHub Actions a cada push na `main`

## Rodar localmente

Requer Node.js 22.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera a pasta dist/
npm run preview   # serve o build localmente
```

## Onde editar o conteúdo

| O quê | Arquivo |
| --- | --- |
| Sobre, experiência, habilidades, formação, contato | `src/data/profile.ts` |
| Projetos (um arquivo por projeto) | `src/content/projects/*.md` |
| Imagens dos projetos | `src/assets/projects/` |
| Cores, fontes e estilos globais | `src/styles/global.css` |

Para adicionar um projeto, crie um novo `.md` em `src/content/projects/` copiando um existente e ajuste o `order`.
