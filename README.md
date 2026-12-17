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

## Public vote

The vote at `/scenarios/ranking/vote` writes to and reads from Firestore directly; there is no
server of our own. It needs `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_PROJECT_ID` and
`VITE_FIREBASE_APP_ID` (the web app's public config), set in the same two places as the Mapbox
token. Without them, `npm run dev` shows a demo with made-up votes, and a production build
sends the vote page to the ranking page.

- `scenarioVotes` holds the votes, `scenarioVoteComments` the comments. Both are public. To take a
  comment down, delete it in the Firebase console; its vote still counts.
- `firestore.rules` is what guards the data. Publish a change to it with
  `firebase deploy --only firestore` before deploying the site that needs it.
- With the variables set, the dev server uses the live project: a vote sent from it counts.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and
publishes `dist/` to GitHub Pages. In the repository's Pages settings, the
source must be **GitHub Actions** and the custom domain
`just-transitions-delta.ucdavis.edu` (also kept in `public/CNAME`).
