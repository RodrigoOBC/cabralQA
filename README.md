# cabralQA

[Português](#português) · [English](#english)

## Português

Portfólio de **Rodrigo Cabral**, Tech Lead de QA, feito com **Next.js App Router** e **TypeScript**. O site reúne experiências profissionais, formação, projetos e repositórios em destaque. A interface está disponível em português e inglês.

### Rodar localmente

Requer Node.js 20.9 ou superior. O CI usa Node.js 22.

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000) e escolha entre `/pt` e `/en`.

### Personalizar seu fork

| Conteúdo | Onde editar |
| --- | --- |
| Textos da interface | `src/content/pt.json` e `src/content/en.json` |
| Apresentação inicial | `src/app/[locale]/page.tsx` |
| Experiências, projetos e artigos | `src/lib/content.ts` e `src/content/portfolio.ts` |
| Formação e cursos | `src/content/education.ts` |
| Repositórios | `src/content/featured-repositories.ts` e `src/content/other-repositories.ts` |
| Menu, redes sociais e rodapé | `src/components/site-shell.tsx` |
| Estilos | `src/app/globals.css` |

Antes de publicar, personalize os dados e links em ambos os idiomas e revise os metadados e as regras de indexação. **Artigos** fica visível por padrão em `/blog`. Para ocultar a seção, defina `NEXT_PUBLIC_BLOG_ENABLED=false` antes do build. Edite `src/content/published-articles.ts` para catalogar artigos públicos do Medium e do DEV.to. Os textos locais ficam em `src/lib/content.ts`.

### Verificações

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

O Playwright usa o build de produção para testar navegação, interações e acessibilidade. Consulte [QA](docs/implementation/QA.md) e [decisões de design](docs/implementation/DESIGN.md).

### Forks, créditos e licença

Fique à vontade para fazer um fork, adaptar o projeto e publicar sua própria versão. Se publicar um fork ou usar o projeto como base, peço que inclua no seu README um crédito como este.

> Baseado no [cabralQA](https://github.com/RodrigoOBC/cabralQA), criado por [Rodrigo Cabral](https://github.com/RodrigoOBC).

O projeto está sob a [licença MIT](LICENSE). Mantenha o aviso de copyright e o texto da licença nas cópias ou partes substanciais do projeto. As fontes Space Grotesk e IBM Plex Mono são distribuídas pelos pacotes Fontsource sob a SIL Open Font License 1.1.

## English

**Rodrigo Cabral’s** QA Tech Lead portfolio, built with **Next.js App Router** and **TypeScript**. The site features professional experience, education, projects, and selected repositories. The interface is available in Portuguese and English.

### Run locally

Requires Node.js 20.9 or later. CI uses Node.js 22.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) and choose between `/pt` and `/en`.

### Customize your fork

| Content | Where to edit |
| --- | --- |
| Interface copy | `src/content/pt.json` and `src/content/en.json` |
| Homepage introduction | `src/app/[locale]/page.tsx` |
| Experience, projects, and articles | `src/lib/content.ts` and `src/content/portfolio.ts` |
| Education and courses | `src/content/education.ts` |
| Repositories | `src/content/featured-repositories.ts` and `src/content/other-repositories.ts` |
| Navigation, social links, and footer | `src/components/site-shell.tsx` |
| Styles | `src/app/globals.css` |

Before publishing, update the content and links in both languages and review the metadata and indexing rules. **Articles** is visible by default at `/blog`. To hide it, set `NEXT_PUBLIC_BLOG_ENABLED=false` before building. Edit `src/content/published-articles.ts` to catalog public articles from Medium and DEV.to. Local posts live in `src/lib/content.ts`.

### Checks

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright uses the production build to test navigation, interactions, and accessibility. See the [QA notes](docs/implementation/QA.md) and [design decisions](docs/implementation/DESIGN.md).

### Forks, credit, and license

Feel free to fork the repository, adapt it, and publish your own version. If you publish a fork or build on this project, please add a credit like this to your README.

> Based on [cabralQA](https://github.com/RodrigoOBC/cabralQA), created by [Rodrigo Cabral](https://github.com/RodrigoOBC).

This project is released under the [MIT License](LICENSE). Keep the copyright and license notices in copies or substantial portions of the project. The Space Grotesk and IBM Plex Mono fonts are distributed by Fontsource packages under the SIL Open Font License 1.1.
