# Static Build Instructions

## Build Command for Static Deployment

Use this command to build the static version:

```bash
npx vite build --config vite.config.static.ts && cp _redirects dist/
```

This creates a pure static build in the `dist/` folder with:
- `index.html` (main file)
- `assets/` folder with all images and optimized bundles
- `_redirects` file for SPA routing support

## Deployment Settings

- **Public Directory:** `dist`
- **Build Command:** `npx vite build --config vite.config.static.ts && cp _redirects dist/`
- **No server required** - pure static hosting