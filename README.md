# Antônio Jorge — portfólio

Site pessoal minimalista, inspirado na organização direta de sylvanfranklin.com e na linguagem editorial de ewan.my. Coluna de leitura, índice lateral, links profissionais, fontes do sistema e temas claro/escuro. Inclui as seções Início, Sobre, Habilidades, Projetos e Contato.

## Rodar localmente

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```

Abra http://localhost:5173. O Vite atualiza a página automaticamente durante as alterações.

```sh
npm run build
npm run preview -- --host 127.0.0.1
```

## Editar

- `content.js`: textos, habilidades, projetos e contatos.
- `App.jsx`: estrutura e interações da página.
- `LightField.jsx`: ciclo de renderização e interação com WebGPU.
- `shaders/light-field.wgsl`: estudo de linhas discreto executado na GPU, limitado à faixa do topo.
- `index.css`: tipografia, cores e layouts responsivos.

A camada WebGPU é decorativa. Sem suporte, as mesmas ondas são animadas em SVG. O movimento é contínuo, independente do cursor, sem botão de pausa na página. A animação respeita a preferência do sistema por movimento reduzido e suspende o processamento quando a faixa sai da tela ou a aba fica oculta. A aparência e a leitura não dependem da GPU. A escolha de tema é salva apenas no navegador.

O código-fonte do novo site fica na branch `main`. O GitHub Pages publica o domínio https://antoniojorge.com a partir da branch `gh-pages`; atualizar a `main` não altera automaticamente o site publicado. Para publicar a versão atual, execute `npm run deploy`.

## Arquivos e dependências

O repositório contém apenas o site atual; não há cópia arquivada do site anterior. O código antigo continua disponível no histórico do Git.

O site usa CSS próprio e fontes do sistema (Georgia e monoespaçadas). Tailwind, Autoprefixer, a configuração PostCSS antiga e os arquivos de fontes sem uso foram removidos. As dependências diretas são React, React DOM e Lucide; as ferramentas de desenvolvimento são Vite, o plugin React e gh-pages.

O arquivo `public/CNAME` é copiado para o build para preservar o domínio `antoniojorge.com` na próxima publicação.
