# Direção aprovada e decisões de implementação

O usuário aprovou o site completo em Next.js + TypeScript, com conteúdo provisório e sem reutilização dos dados pessoais ou assets da referência.

## Sistema compacto

- Fundo `#0a192f`; superfície `#112240`; divisórias `#233554`; texto `#a8b2d1`; títulos `#ccd6f6`; acento `#64ffda`.
- Space Grotesk para texto/títulos, IBM Plex Mono para metadados. Fontes distribuídas por pacotes Fontsource com respectivas licenças, não extraídas do site.
- Desktop: conteúdo até 1000px, cabeçalho fixo e trilhos laterais; tablet: navegação compacta, conteúdo empilhado; mobile: margens 24px e cartões em uma coluna.
- Hero tipográfico, projetos alternados com ilustrações originais de produtos, blog editorial com leitura até 700px.

```text
logo                         navegação + currículo
         apresentação / nome
         título expressivo
         descrição + ação
         sobre: texto         ilustração
         experiência: abas | painel
         projeto: visual | texto (alternados)
         cartões de projetos / arquivo
         notas / blog
         contato / rodapé
```

## Revisão da direção

As recomendações genéricas da busca de design sugeriram FAQ e depois brutalismo/fontes manuscritas: não correspondem ao briefing, portanto não foram aplicadas. A análise da referência é a fonte visual principal. A identidade “Studio Dev”, a linguagem em português e os visuais de produtos desenhados em CSS/SVG são originais. Não há retrato, marca, currículo ou história profissional da autora.

Melhorias intencionais: H1 com identidade principal, menu com estado ARIA e foco controlado, conteúdo sempre visível, preferência de movimento reduzido completa, arquivo com detalhes acessíveis no celular, grades sem descontinuidade de 1080px, blog acessível na navegação.

## Conteúdo e limites

Todos os projetos, experiências e artigos são demonstrativos. Links de projetos abrem estudos de caso locais, não repositórios fictícios. `ola@example.com` é um endereço reservado de exemplo. O currículo é uma página demonstrativa imprimível. Sem analytics, backend ou cópia de assets externos.
