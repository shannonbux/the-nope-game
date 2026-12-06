# The Nope Game

The Nope Game helps people think through how strongly to say yes or no to a request.

## Stack

- Node.js 26.13.1 LTS
- React 19
- Vite 8
- TanStack Router
- Theme UI
- Netlify

## Local development

Install the Node version specified in `.nvmrc`. The project pins pnpm 10.34.9 in `package.json`; install that version globally if your Node installation does not provide pnpm (for example, `npm install --global pnpm@10.34.9`). Then install dependencies and start Vite:

```sh
nvm use
pnpm install
pnpm dev
```

Open the local address printed by Vite (normally `http://localhost:5173`). The game lives at `/game`; the homepage links to it with client-side navigation.

## Production build

```sh
pnpm build
pnpm preview
```

The production files are written to `dist/`.

## Deployment

Netlify uses the build settings in `netlify.toml`: Node 26.13.1, `pnpm build`, and the `dist/` publish directory. Its SPA redirect ensures direct visits to `/game` load correctly.
