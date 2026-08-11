# Suspeito Palpites

Projeto React + Vite + Tailwind CSS com deploy automatico no GitHub Pages via GitHub Actions.

## Rodar localmente

### Requisitos

- Node.js 22+
- pnpm 9+

### Instalar dependencias

```bash
pnpm install
```

### Subir ambiente local

```bash
pnpm dev
```

A aplicacao abre no endereco mostrado no terminal (por padrao, porta 8443 neste projeto).

### Gerar build de producao

```bash
pnpm build
```

### Testar build localmente

```bash
pnpm preview
```

## Deploy no GitHub Pages

O workflow ja esta configurado em [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml).

### Como ativar

1. Suba este repositorio para o GitHub.
2. Garanta que a branch principal seja `main`.
3. Em GitHub, abra `Settings > Pages` e em `Build and deployment` selecione `GitHub Actions`.
4. Faça push na branch `main`.

O workflow vai:

- instalar dependencias com pnpm
- buildar o projeto
- publicar o conteudo de `dist` no GitHub Pages

## Observacoes

- O `base` do Vite foi ajustado para funcionar localmente e no Pages automaticamente.
- Em ambiente GitHub Actions, o build usa a URL base gerada pelo proprio Pages.
