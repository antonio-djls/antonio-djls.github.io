# Site anterior — arquivo histórico

`site-anterior/` contém todos os arquivos versionados do commit `8d7490a`, anterior à substituição pelo site novo no commit `2ebf868`. Os arquivos foram recuperados do Git sem alteração, incluindo `ProfileCard.jsx`, estilos e configurações próprios.

Esta cópia serve para consulta e comparação. O desenvolvimento atual fica em `src/`, na raiz do projeto. O build atual não inclui esta pasta.

## Código anterior e versão publicada

- `8d7490a`: último código-fonte da `main` antes do site novo, também apontado pela tag local `baseline-2026-12-15` e pela branch local `alteracoes-site`.
- `2ebf868`: introduziu o site novo diretamente na `main`, sem PR.
- `04ab4ab`: build antigo encontrado na branch remota `gh-pages` durante a organização em 15/12/2026. Ele contém `index.html`, `CNAME` e os assets compilados. Essa branch é a fonte da publicação do domínio.

O build publicado e o código-fonte arquivado são referências distintas: o repositório não registra qual commit de código gerou `04ab4ab`. Não é possível afirmar que sejam exatamente a mesma versão.

## Consultar o site anterior localmente

```sh
cd legacy/site-anterior
npm ci
npm run dev -- --host 127.0.0.1 --port 5174
```

O `package.json` histórico preserva o comando de deploy original. Não o use para publicar o site atual; o deploy atual deve ser executado na raiz, seguindo o README principal.

## Conferir a origem

```sh
git show 8d7490a:App.jsx
git diff 8d7490a 2ebf868 -- App.jsx index.css index.html
git ls-tree -r 04ab4ab
```
