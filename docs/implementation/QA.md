# Verificação da implementação

Data: 5 de dezembro de 2026.

## Resultado

- `npm run build`: aprovado; páginas estáticas e rotas dinâmicas pré-geradas.
- `npm run typecheck`: aprovado.
- `git diff --check`: aprovado.
- Playwright: **14 testes aprovados**, última execução em 18,2 segundos.
- axe WCAG 2 A/AA e 2.1 AA: nenhuma violação detectada nas sete famílias de páginas examinadas e no menu mobile aberto.
- Instalação de dependências: auditoria npm sem vulnerabilidades reportadas naquele momento.

Versões resolvidas: Next.js 16.5.0, React 19.3.1, TypeScript 5.9.3, Playwright 1.65.2. A execução local usou um Chromium já disponível no ambiente, via `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

## Cobertura

1. Link para pular ao conteúdo e estados do cabeçalho durante a rolagem.
2. Cinco abas de experiência, estado selecionado e navegação com setas/Home/End.
3. Expansão de seis para quatorze projetos secundários e recolhimento reversível.
4. Menu mobile: estado expandido, foco cíclico, Escape, restauração de foco, bloqueio de rolagem e âncoras.
5. Arquivo mobile com detalhes expansíveis para preservar metadados.
6. Fechamento do menu por clique externo e mudança para viewport desktop.
7. Hidratação sem erros de JavaScript ou requisições a terceiros nas páginas representativas.
8. Navegação entre blog, artigo, assunto e índice de assuntos.
9. Cópia de código e e-mail demonstrativo.
10. Respostas de todas as 32 rotas de conteúdo, robots, dois redirecionamentos e quatro caminhos inexistentes.
11. Ausência de overflow horizontal em cinco famílias de páginas, nas larguras 320, 375, 390, 480, 481, 600, 601, 768, 769, 1080, 1081, 1440 e 1920px; inclui viewport 768×500 em paisagem.
12. Preferência de movimento reduzido, sem rolagem suave ou elevação animada dos cartões.
13. Verificação automatizada de acessibilidade em início, arquivo, blog, assuntos, artigo, projeto, currículo e menu.
14. Capturas responsivas e revisão visual.

Na primeira rodada, foram encontrados e corrigidos o retorno cíclico de foco na última ação do menu e contrastes insuficientes em pequenos textos das ilustrações. A suíte completa foi executada novamente após as correções.

## Referências visuais

Dezoito imagens em [`screenshots/`](screenshots/), incluindo:

- [Hero desktop](screenshots/hero-desktop.png)
- [Página inicial desktop](screenshots/home-1440.png)
- [Página inicial tablet](screenshots/home-768.png)
- [Página inicial mobile](screenshots/home-390.png)
- [Menu mobile](screenshots/menu-mobile.png)
- [Arquivo desktop](screenshots/arquivo-1440.png)
- [Arquivo mobile](screenshots/arquivo-390.png)
- [Blog desktop](screenshots/blog-1440.png)
- [Artigo mobile](screenshots/blog-interfaces-que-incluem-390.png)
- [Projeto desktop](screenshots/projetos-orbita-1440.png)
- [Currículo mobile](screenshots/curriculo-390.png)

## Diferenças intencionais da referência

Esta é uma adaptação autorizada com conteúdo original, não uma cópia pixel-perfect:

- Identidade, textos, projetos, experiências, ícones e visuais originais/demonstrativos.
- Fontes abertas em substituição às fontes extraídas da referência.
- Blog incluído na navegação principal.
- Estudos de projeto locais, sem destinos externos fictícios.
- Projetos destacados empilhados no mobile, mantendo suas ilustrações legíveis.
- Conteúdo não depende de animações de entrada para ficar visível.
- Sem analytics, imagem pessoal ou shell offline vazio.
- Currículo imprimível demonstrativo em vez de copiar o PDF original.
- Metadados não indexáveis até a personalização.

## Limitações

Testes automatizados não demonstram conformidade WCAG completa. Leitores de tela, Safari/Firefox, dispositivos físicos, métricas de performance em rede móvel real e publicação em domínio de produção não foram validados. Nenhuma funcionalidade de backend, aplicativo musical/analytics real ou sistema de gerenciamento de conteúdo é alegada. As tecnologias listadas nos estudos são sugestões conceituais.

Antes de publicar, substituir dados de exemplo, links sociais, experiências e projetos; revisar direitos dos novos assets e configurar domínio/indexação/sitemap.
