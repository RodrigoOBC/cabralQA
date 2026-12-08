# RodrigoOBC

Portfólio demonstrativo em **Next.js App Router + TypeScript**.

Inclui página inicial, experiências com abas, projetos expansíveis, arquivo, estudos de caso, blog, filtros por assunto, currículo imprimível e página 404. Parte do conteúdo é demonstrativa e deve ser revisada antes da publicação.

## Rodar localmente

Requisito: Node.js 20.9 ou superior.

```sh
npm ci
npm run dev
```

Abra http://localhost:3000.

```sh
npm run typecheck
npm run build
npm run start
```

## Personalizar

- **Blog:** está desativado por padrão. Para habilitá-lo, defina `NEXT_PUBLIC_BLOG_ENABLED=true` antes de executar `npm run build` (na Vercel, configure a variável no projeto e faça um novo deploy). Com a flag desligada, a seção inicial e os links ficam ocultos e as rotas do blog retornam 404. A flag é pública e aplicada no build; não a use para proteger conteúdo privado.
- **Textos da interface e apresentação principal:** `src/content/pt.json` e `src/content/en.json`.
- **Experiências, projetos e artigos:** conteúdo português em `src/lib/content.ts` e versões inglesas em `src/content/portfolio.ts`. Mantenha os slugs e as tags compartilhados para preservar links e filtros entre idiomas; revise os dados demonstrativos em ambas as versões.
- **Repositórios em destaque:** edite nomes, links e tecnologias em `src/content/featured-repositories.ts`, junto às descrições em português e inglês.
- **Outros repositórios:** edite nomes, links, tecnologias e descrições em `src/content/other-repositories.ts`. O arquivo de projetos continua demonstrativo.
- **Cargos na mesma empresa:** adicione uma entrada por cargo com o mesmo nome de empresa, em ordem do mais recente ao mais antigo. O primeiro cargo da empresa abre por padrão; os demais começam fechados. O cargo de exemplo da Radix deve ser substituído por dados reais.
- **Formação e cursos:** substitua os exemplos nos arrays `pt` e `en` em `src/content/education.ts`. Use o mesmo `id` nos dois idiomas, `type: "education"` para formação ou `type: "course"` para curso, e preencha `title`, `institution` e `period`. `description` e `certificateUrl` são opcionais. As entradas aparecem na ordem cadastrada dentro de cada grupo; listas vazias exibem uma mensagem provisória.
- **Biografia da página inicial:** a apresentação personalizada em português está em `src/app/[locale]/page.tsx`; a versão inglesa é provisória e pode ser substituída nesse arquivo.
- **Cores, tipografia e layouts:** `src/app/globals.css`.
- **Menu, links sociais e rodapé:** `src/components/site-shell.tsx`.
- **Ilustrações originais dos projetos:** `src/components/project-art.tsx`.
- **Metadados:** `src/app/[locale]/layout.tsx` e os arquivos `page.tsx` de cada rota.

`Seu nome`, as organizações, os projetos e `ola@example.com` são exemplos. Os links de GitHub/LinkedIn apontam para as páginas gerais dessas plataformas, não para perfis pessoais. Substitua-os antes de publicar.

O currículo em `/curriculo` pode ser impresso ou salvo como PDF pelo navegador; ele também é demonstrativo. Os estudos de projetos são páginas conceituais, não demonstrações de aplicações conectadas.

A indexação está **desativada intencionalmente**, via metadados e `src/app/robots.ts`. Ao publicar conteúdo real, configure domínio/canonical/sitemap e revise essas regras.

## Rotas

| Rota | Conteúdo |
|---|---|
| `/pt` e `/en` | Portfólio por idioma |
| `/arquivo` | Todos os 17 estudos de projeto |
| `/projetos/[slug]` | Estudo de caso conceitual |
| `/blog` | Quatro artigos originais |
| `/blog/[slug]` | Artigo com exemplos de código copiáveis |
| `/blog/tags` | Índice de seis assuntos |
| `/blog/tags/[tag]` | Artigos por assunto |
| `/curriculo` | Currículo demonstrativo imprimível |

Os endereços antigos sem idioma redirecionam para suas versões em português. `/archive` redireciona para `/pt/arquivo` e `/pensieve` para `/pt/blog`. Rotas inexistentes retornam 404.

## Testes

```sh
npx playwright install chromium
npm run build
npm run test:e2e
```

O Playwright inicia o servidor de produção automaticamente, ou reutiliza um servidor existente em `http://127.0.0.1:3000`. Opções:

- `PLAYWRIGHT_BASE_URL`: endereço de um servidor já iniciado.
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`: caminho opcional para um Chromium existente.

Os testes cobrem rotas, abas, teclado, menu mobile, clipboard, expansão, arquivo mobile, movimento reduzido, ausência de overflow e verificações automatizadas WCAG A/AA com axe. Os screenshots de referência são gravados em `docs/implementation/screenshots/`. Resultados de teste e traces locais são ignorados pelo Git.

Testes automatizados não substituem uma avaliação completa com leitores de tela e dispositivos reais.

## Fontes e assets

Space Grotesk e IBM Plex Mono são servidas localmente pelos pacotes Fontsource, sob licença SIL Open Font License 1.1. Os avisos e licenças são distribuídos nos próprios pacotes. As ilustrações de produto e os ícones desta implementação foram desenhados em CSS/SVG. Não há dependência de serviços externos de imagens, analytics ou backend.

Documentação de direção e decisões: [`docs/implementation/DESIGN.md`](docs/implementation/DESIGN.md).

Resultados de testes e referências visuais: [`docs/implementation/QA.md`](docs/implementation/QA.md).

Decisão sobre internacionalização e conteúdo: [`docs/adr/0001-internacionalizacao-e-conteudo.md`](docs/adr/0001-internacionalizacao-e-conteudo.md).
