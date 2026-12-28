# Google Flow master prompt — OurTown scroll-driven cinematic landing video

## Generation settings (set these in Flow before pasting the prompt)
- **Model:** Veo 3.1 Lite (for an 8-second 720p clip). The current Flow model table lists 4s, 6s and 8s outputs for Veo 3.1 Lite; use **8 seconds** because the website's scroll timeline is designed around an 8-second shot.
- **Orientation / aspect ratio:** Landscape, 16:9.
- **Duration:** 8 seconds, exactly.
- **Resolution:** 720p or the highest resolution your current Flow plan offers for this model.
- **Outputs:** Generate one video per attempt so you can judge continuity carefully.
- **Audio:** In Flow project settings, switch **Return silent videos** ON. Also follow the no-audio instructions below. Do not generate or attach music, ambience, speech or sound effects.
- **Do not use text-to-video “text overlays”.** All headings, labels, UI and captions are coded separately on the website and must not appear inside the rendered footage.

## Main prompt — paste this into Google Flow

Create a premium, photorealistic, cinematic 8-second 16:9 landscape video for the opening sequence of **OurTown**, a neighbourhood-scale local-commerce network that helps people discover independent local shops, everyday essentials, cafés, services and merchants, while connecting customers, local business owners and delivery partners.

The visual story is about the human life of a connected neighbourhood — not a generic futuristic city, not a corporate office, not a shopping-mall advertisement. Show a believable contemporary Indian urban neighbourhood with a tasteful, modern streetscape: independent storefronts, a small produce/grocery shop, a neighbourhood café, a stationery/book shop, a home-and-lifestyle store, a merchant preparing a small paper-wrapped order, and a delivery partner receiving it for a nearby customer. The location should feel lived-in, welcoming, safe, clean and real. Use Indian architectural and street details subtly and naturally, without stereotypes or tourist clichés. People should be ordinary adult residents and shopkeepers, shown mostly in medium or wide shots; no close-up portraits are necessary.

**The entire clip must be one continuous, physically coherent camera move. Absolutely no cuts, no montage, no scene changes, no jump cuts, no sudden time-of-day change, no speed ramp and no teleporting camera.** The shot must feel like one beautifully stabilised cinema-camera journey through one connected neighbourhood. It needs to remain visually coherent when a browser seeks forwards and backwards through individual frames during scroll interaction.

### Precise eight-second action and camera timeline

**0.0–1.6 seconds — establish the neighbourhood.** Begin with a wide, elevated oblique view at warm early-morning golden hour. The camera glides smoothly forward and slightly downward toward a compact neighbourhood street. Establish a believable pattern of homes, small businesses, pavements, trees and warm windows. The mood is optimistic, quietly energetic and human. No readable signs or brand names.

**1.6–3.5 seconds — reveal independent local businesses.** Without cutting, continue the same forward glide at a slightly lower height, passing several distinct small storefronts. Let the viewer recognise a produce/grocery counter, a simple café, a stationery/book shop and a home/lifestyle shop through their objects and architecture rather than text. Show small natural movements: a shopkeeper arranging produce, a café worker setting a cup down, a merchant welcoming a customer. Maintain realistic scale, natural hands, believable materials, consistent building geometry and natural human motion. Keep the camera movement smooth and unhurried.

**3.5–5.5 seconds — show the local-commerce handoff.** Continue the same tracking move along the street and briefly frame a merchant carefully passing a small, neatly wrapped paper parcel to an adult delivery partner. A nearby customer receives the parcel naturally. This is a warm, ordinary moment of local service. Keep the action physically simple and credible, with no conspicuous brand labels, no visible phone screens and no close-up hand choreography.

**5.5–7.2 seconds — visualise connection without adding interface graphics.** The camera starts a graceful rise and gentle pull-back, revealing several businesses and homes in the same neighbourhood. Subtle warm light trails, like delicate reflections or fine illuminated routes integrated into the street lighting, connect a few storefronts and nearby homes. The lines must feel elegant, restrained and physically integrated into the scene — not holographic HUDs, not floating icons, not a digital map overlay. They should communicate that local people and local places are connected.

**7.2–8.0 seconds — hold a strong final composition.** Settle into a wide, elevated view over the neighbourhood with a calm, balanced composition. The street and local businesses remain recognisable. Keep the left third and upper-left region relatively uncluttered and slightly darker, with enough visual separation for website headings to be overlaid later by HTML/CSS. Do not fade to black. End on a stable, beautiful frame that can hold while the user pauses scrolling and that works as the end of the scroll sequence.

### Visual direction and cinematography

Photorealistic live-action commercial cinematography. Premium editorial quality, natural skin and fabric texture, realistic glass, stone, concrete, wood, painted shutters, plants and street surfaces. Warm early-morning light with soft amber highlights, subtle coral tones and a restrained deep-blue shadow palette. Rich but natural contrast, realistic atmospheric depth, carefully controlled highlights, subtle film grain, believable reflections, soft volumetric sunlight and refined colour grading. Use a wide cinematic lens and a smooth stabilised gimbal/crane/dolly movement; the camera must not shake or wobble. Preserve the same neighbourhood layout, light direction, street geometry and visual continuity throughout the full clip. Compose it to look sophisticated and welcoming on a large desktop display and remain legible when cropped to a mobile viewport.

### Absolute exclusions — do not render any of these

- No text, letters, typography, subtitles, captions, numbers, slogans, signage that can be read, labels, logos, watermarks, brand names or UI elements anywhere in the video.
- No website mock-ups, phones with visible screens, computer interfaces, floating panels, holographic dashboards, maps, icons, interface buttons or graphic overlays.
- No background music, no soundtrack, no speech, no dialogue, no narration, no ambience, no crowd noise, no traffic noise and no sound effects. **The final video must be completely silent.**
- No scene cuts, montage, time jumps, speed changes, camera teleportation, abrupt zooms, warped architecture, morphing buildings or changing storefront layouts.
- No distorted faces, extra fingers, malformed hands, duplicate people, unnatural body motion, flicker, jitter, unstable reflections or impossible object movement.
- No dramatic disaster imagery, dystopian city, neon cyberpunk treatment, exaggerated sci-fi technology, luxury mall, giant corporate signage or stock-footage clichés.

### Technical objective

This is not a normal autoplay background video. The website will map the video's timeline to scroll progress: at the top of the landing page the browser shows frame 0; as the visitor scrolls down the browser seeks forward through the clip; when scrolling stops the browser holds the current frame; when the visitor scrolls upward the browser seeks backwards. Therefore, prioritise smooth temporal continuity, stable objects, gradual camera movement and a clean final hold. Do not make any essential narrative information depend on sound or on text inside the footage.

**Deliver one 8-second silent 16:9 video. The entire story must be understandable from the visuals alone.**

## If Flow cannot select Veo 3.1 Lite at 8 seconds
Use the current Flow video model that supports an 8-second output. Keep the 16:9 landscape ratio, the same continuous-camera requirement, and the silent-video setting. Do not shorten the shot to 6 seconds unless the 8-second option is unavailable in the active model/account.