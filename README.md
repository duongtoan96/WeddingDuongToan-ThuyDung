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
- Wedding dates, families, addresses, map links, and gift details: `src/wedding.ts`
- Album photo filenames and translated descriptions: `src/App.tsx`
- Visual styling: `src/styles.css`
- Album photos: `public/images/album/`
- Invitation cover background: `public/images/background/37 copy.jpg`
- Wedding music: `public/music/Đô Trưởng (New).mp3`

The album list in `src/App.tsx` must be updated when adding, removing, or renaming photos, including their descriptions in all three languages. The wedding details were transcribed from `public/Data/WeddingDetails.xlsx`; changes to the spreadsheet do not automatically update the site. Update `src/wedding.ts` as well.

Album photos appear uncropped in a scrolling layout and can be opened in the full-screen viewer. Each photo has its original width and height in the album list to reserve space while it loads. Photos animate into view when supported; the animation is disabled for guests who prefer reduced motion.

The gift details and QR image are visible to all visitors. The spreadsheet in `public/Data/` is also included in the deployed site; remove or relocate it before publishing if it should not be public.

## Automatic scrolling

Guests first see an invitation cover and can choose a language before opening it. The main page appears after they open the envelope; the cover is shown again on a reload. Section links still lead to their intended section after the invitation is opened.

The main page starts scrolling from its current position after two seconds at approximately 30 pixels per second. It stops until the page is reloaded when the guest clicks, touches, uses the mouse wheel, presses a key, or reaches the bottom. It is disabled for reduced-motion preferences and when opening a section link. Speed and delay are configurable in `src/useAutoScroll.ts`.

## Wedding music

The configured MP3 is `public/music/Đô Trưởng (New).mp3`. Use music you have permission to publish; files in this folder are publicly accessible.

The app attempts to play music after the invitation is opened and loops it. If the browser blocks playback, it retries after the first pointer or keyboard interaction on the main page. Guests can pause or resume using the floating music icon. Browser playback restrictions or a missing file are shown beside the icon; a guest can retry with the icon.

To change the music, put an MP3 in `public/music/` and update the filename passed to `encodeURIComponent` in `src/WeddingMusic.tsx`. Keep the `import.meta.env.BASE_URL` prefix for GitHub Pages. The file must be committed to the repository to be available after deployment.
