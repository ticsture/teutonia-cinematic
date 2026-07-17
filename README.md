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

- `public/media/cinematic-master.*`: seek-optimized desktop master with frequent keyframes
- `public/media/cinematic-mobile.*`: lower-resolution mobile master
- `public/media/edit*.png`: exact cinematic fallback frames
- `public/media/haus-*.jpg`: authentic house photography
- `source-media/`: preserved original master and individual source clips; excluded from Vercel uploads

The scroll controller uses one coordinated 40-second master video and a continuous animation-frame loop. Production video files contain no audio tracks.

