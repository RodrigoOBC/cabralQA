# Currículo em PDF

Os arquivos `pt.tex` e `en.tex` contêm a versão completa do currículo. A página
do site mantém seu próprio resumo. Ao alterar os dados profissionais, confira
também os dois arquivos LaTeX.

Com `pdflatex` no PATH (TeX Live com `geometry`, `psnfss`, `charter`, `xcolor`,
`titlesec`, `enumitem`, `fontawesome5` e `hyperref`), execute `npm run resume:pdf`.
Revise e versione os dois arquivos `public/rodrigo-cabral-*.pdf` junto com os
fontes. O servidor Next.js entrega os PDFs estáticos sem depender do TeX Live.

`template.tex` adapta o layout, o cabeçalho e os comandos de *MTecknology's
Resume*, de Michael Lustfield, sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
