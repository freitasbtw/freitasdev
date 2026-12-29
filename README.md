# Gabriel Freitas · Portfólio

[Português](https://freitasbtw.github.io/freitasdev/) · [English](https://freitasbtw.github.io/freitasdev/en/)

Portfólio bilíngue de projetos de dados, inteligência artificial e desenvolvimento de software. O Astro gera páginas estáticas a partir de um catálogo compartilhado em TypeScript.

## Desenvolvimento

Use Node.js 22.23.4 ou mais recente. Na raiz do projeto, execute:

```bash
npm ci
npm run dev
```

Abra [a página em português](http://localhost:4321/freitasdev/) ou [a versão em inglês](http://localhost:4321/freitasdev/en/).

## Atualizar o portfólio

| Alteração | Arquivo |
| --- | --- |
| Projetos, traduções e redes sociais | [site.ts](src/data/site.ts) |
| Tipografia, cores e layout | [global.css](src/styles/global.css) |
| Imagens otimizadas durante o build | [src/assets](src/assets/) |

Remova os metadados EXIF das fotos antes de publicá-las para evitar expor dados de localização.

## Validar e publicar

```bash
npm run check
npm run build
npm run preview
```

Confira os links e as imagens nos dois idiomas. O [workflow do GitHub Pages](.github/workflows/deploy-pages.yml) publica as alterações da branch `main`.
