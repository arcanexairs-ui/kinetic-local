# OurTown cinematic entry overlay

This folder is an additive presentation layer. The existing four-workspace demo app remains the destination and its business logic is not rewritten.

## Asset slots
- Put the silent Google Flow export at `website/public/media/ourtown-scroll-video.mp4`.
- Put the licensed/owned MP3 soundtrack at `website/public/audio/ourtown-background.mp3`.
- The landing page checks for the video asset and keeps a built-in visual fallback until it exists.
- The audio dock is rendered only in the main app (`/app.html`). it never appears on the cinematic landing page. Playback is user-initiated, with pause, mute and volume controls.

## Build behavior
The root bootstrap restores the verified source archive. After restoration, it applies this folder as an overlay to the existing static packager. The Vercel output becomes:
- `/` — OurTown scroll-story landing page.
- `/app.html` — the original OurTown demo application with the interaction and music-control layer.
- `/media/ourtown-scroll-video.mp4` — add the generated video at the path above.
- `/audio/ourtown-background.mp3` — add the selected soundtrack at the path above.

The expected media filenames are fixed so the build and page scripts do not need to change when the assets are added. The video must be a silent MP4; the MP3 is played only after a visitor presses Play.