# Antônio Jorge — site pessoal

Portfólio atual em React e Vite, com temas claro/escuro e uma animação decorativa em WebGPU. Sem WebGPU, a animação usa SVG. O movimento respeita a preferência por movimento reduzido e suspende o processamento quando a faixa sai da tela ou a aba fica oculta.

## Organização

```text
src/                       Código do site novo
  App.jsx                  Estrutura e interações da página
  content.js               Textos, habilidades, projetos e contatos
  main.jsx                 Entrada do React
  index.css                Estilos e layouts responsivos
  components/LightField.jsx Renderização WebGPU
  shaders/light-field.wgsl  Shader da animação
public/                    Arquivos estáticos do site novo
  CNAME                    Domínio antoniojorge.com
  favicon.svg
  fonts/                   Fontes e licenças
legacy/site-anterior/      Cópia do código anterior, sem participar do build atual
index.html                 Entrada HTML do site novo
dist/                      Build local gerado pelo Vite, ignorado pelo Git
```

O histórico e a origem dos arquivos antigos estão em [legacy/README.md](legacy/README.md).

## Desenvolvimento

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

Abra http://localhost:5173. Para conferir a versão de produção:

```sh
npm run build
npm run preview -- --host 127.0.0.1
```

## Branches e publicação

- `main`: código-fonte principal; o site novo entrou diretamente no commit `2ebf868`, sem PR.
- `chore/organizar-site`: separação dos arquivos atuais e históricos para revisão por PR.
- `gh-pages`: somente os arquivos compilados que o GitHub Pages publica. Não é a branch de desenvolvimento.
- Tag `baseline-2026-12-15` (`8d7490a`): referência local do código anterior; a cópia em `legacy/site-anterior/` usa esse commit.

Atualizar a `main` não publica o site automaticamente. Depois de revisar e integrar as alterações, execute a partir da raiz:

```sh
npm run deploy
```

O script gera o build e envia o conteúdo de `dist/` para `gh-pages`. O Vite copia `public/CNAME` para o build, preservando o domínio https://antoniojorge.com. Depois da publicação, confira o resultado no GitHub Pages e no domínio.

O diretório `legacy/` não é importado pelo site novo nem copiado para `dist/`. O Tailwind do projeto atual procura classes apenas em `index.html` e `src/`.
