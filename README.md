# Just Transitions in the Delta

Website for the UC Davis Just Transitions in the Delta project, served at
<https://just-transitions-delta.ucdavis.edu>.

Built with React, TypeScript, Vite, MUI and Mapbox GL.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # output in dist/
npm run preview  # serve the production build
```

The Mapbox access token is read from `VITE_MAPBOX_TOKEN`: locally from `.env` (not committed), and in the deploy workflow from the repository variable of the same name (Settings › Secrets and variables › Actions › Variables).

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and
publishes `dist/` to GitHub Pages. In the repository's Pages settings, the
source must be **GitHub Actions** and the custom domain
`just-transitions-delta.ucdavis.edu` (also kept in `public/CNAME`).
