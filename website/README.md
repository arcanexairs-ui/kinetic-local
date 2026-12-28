# OurTown cinematic entry overlay

This folder is an additive presentation layer. The existing four-workspace demo app remains the destination and its business logic is not rewritten.

## Media delivery
The large MP4 and MP3 are served from the public GitHub raw-content CDN, not from Vercel's binary asset upload pipeline:
- Video: `https://raw.githubusercontent.com/arcanexairs-ui/kinetic-local/main/website/public/media/ourtown-scroll-video.mp4`
- Audio: `https://raw.githubusercontent.com/arcanexairs-ui/kinetic-local/main/website/public/audio/ourtown-background.mp3`

Keep those filenames and paths stable. The landing video is silent and scroll-scrubbed; if it cannot load, the built-in animated neighbourhood scene remains visible. The audio dock appears only in the app at `/app.html`; playback is user-initiated and includes pause, mute and volume controls.

## Deployment layout
- `/` — OurTown scroll-story landing page.
- `/app.html` — original OurTown demo application with the interaction and music-control layer.
- Media requests go directly to GitHub's public CDN, so the Vercel deployment only needs to serve the site pages and does not need to host the large binary files.
