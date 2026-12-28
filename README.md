# freitasdev

Portfólio pessoal de Gabriel Da Silva Freitas: https://freitasbtw.github.io/freitasdev/

Site estático feito com [Astro](https://astro.build) e TypeScript, em português (`/`) e inglês (`/en/`).

## Desenvolvimento

Requer Node 22.23.4 ou mais recente.

```bash
npm install
npm run dev      # http://localhost:4321/freitasdev/
npm run check    # tipos
npm run build
npm run preview
```

## Onde editar

- Textos, projetos e redes sociais: `src/data/site.ts`
- Estilos: `src/styles/global.css`
- Imagens: `src/assets/` (otimizadas no build)

Antes de adicionar fotos, remova os metadados EXIF: eles podem conter a localização.

O push na `main` publica no GitHub Pages.
