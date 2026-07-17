# TwV Teutonia zu Saarbrücken

Cinematic institutional website for the Technisch-wissenschaftliche Studentenverbindung Teutonia zu Saarbrücken im BDIC.

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run start
```

The website is designed for direct deployment to Vercel. No environment variables are currently required.

## Media structure

- `public/cinematic-sequence/desktop/`: 50 WebP atlases for laptops and desktops
- `public/cinematic-sequence/mobile/`: 50 smaller WebP atlases for phones
- `public/cinematic-sequence/poster-*.webp`: immediate and reduced-motion fallbacks
- `public/media/edit*.png`: exact cinematic fallback frames
- `public/media/haus-*.jpg`: authentic house photography
- `source-media/frames/`: all 200 original JPEG frames, committed to GitHub as regeneration sources
- `source-media/`: preserved original master and individual source clips; excluded from Vercel uploads

The scroll controller uses all 200 exported frames from `source-media/frames`. Four frames are packed into each 2 × 2 atlas. The canvas blends neighbouring frames for continuous movement, preloads compressed atlases in the background, and keeps only five decoded atlases in memory. No HTML video seeking is used.

To regenerate the production sequence after replacing the JPEG frames in `source-media/frames`, run:

```bash
npm run cinematic:generate
```
