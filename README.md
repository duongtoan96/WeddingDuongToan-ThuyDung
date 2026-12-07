# Wedding Invitation App

A mobile-first, three-language wedding website for Vietnamese, English, and French guests.

## Local development

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```powershell
npm run build
npm run preview
```

The static build is written to `dist/`.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. Open **Settings > Pages** in the repository.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Push a commit or run **Deploy to GitHub Pages** from the Actions tab.

The workflow in `.github/workflows/deploy.yml` builds and publishes `dist/` automatically.

## Edit wedding content

- Interface translations: `src/i18n.ts`
- Photo labels: `src/App.tsx`
- Visual styling: `src/styles.css`
- Photo assets: `public/images/`

The app currently uses clearly identifiable placeholder names and photo illustrations. Replace the content and assets before publishing.
