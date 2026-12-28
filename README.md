# Invitation Factory

Marathi-first invitation editor built with Next.js. Card editing, photo processing and PNG generation run in the browser.

## Local development

Use Node.js 24 and run `npm ci` followed by `npm run dev`.

## Production

Run `npm run build`, then `npm run typecheck` and `npm start` to preview the static output locally. Deploy the contents of `out/` using Render Static Sites. The repository includes a Render Blueprint in `render.yaml`. No API keys or database are required.

When adding designs, rebuild the site to generate their editor routes. Check the Marathi and English previews and download a sample card before releasing. Font licenses are in `public/fonts/`.
