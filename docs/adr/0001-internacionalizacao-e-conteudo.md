# ADR 0001 — Internacionalização e armazenamento de conteúdo

**Status:** Aceita

## Contexto

O portfólio precisa oferecer português brasileiro e inglês, com conteúdo demonstrativo editável no repositório e sem necessidade atual de banco de dados ou painel administrativo.

## Decisão

- Utilizar arquivos JSON por idioma para textos curtos da interface, como navegação, botões, mensagens e rótulos acessíveis.
- Utilizar arquivos TypeScript tipados por idioma para perfil, projetos, experiências e artigos curtos.
- Manter identificadores estáveis para relacionar as versões equivalentes dos conteúdos e permitir a troca de idioma sem perder a página.
- Não introduzir CMS ou MDX nesta etapa. Reavaliar MDX para artigos longos e um CMS caso seja necessária edição por painel.

## Consequências

- O projeto permanece simples e pode gerar páginas estaticamente.
- Alterar conteúdo exige editar o repositório e publicar novamente.
- Estruturas e traduções equivalentes precisam de validação e testes para evitar divergências.
- Uma migração futura para CMS ou MDX exigirá adaptação da camada de conteúdo.
