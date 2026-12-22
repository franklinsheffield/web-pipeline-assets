# web-pipeline-assets

Optimised, free-licence 3D assets served to the web-pipeline-kit asset library (the /models pages).

- models/<group>/<id>.glb: 6471 glTF models (meshopt + WebP textures). Groups: things, places, characters.
- textures/<id>/<map>.webp: 520 PBR texture sets and planet maps (color, normal, roughness, ao, displacement, metalness).
- hdris/<id>/<id>_1k.hdr + <id>.jpg: 179 HDRIs (1K) with a tone-mapped JPG backdrop; star maps as WebP.
- effects/<id>.mp4: 242 seamless particle-overlay loops (37 originals + 205 vibe colourways, kit-made, CC0), light on black for mix-blend-mode: screen.
- library/thumbs/models/<id>.webp and models/thumbs/<id>.webp: 6794 small preview pictures of those models, at the same paths the kit site uses (Pixel Scape loads them from here).
- catalog/: the same JSON catalogues the site uses (index.json, models.json, textures.json, hdris.json, effects.json).

The kit reads these through NEXT_PUBLIC_ASSETS_BASE=https://raw.githubusercontent.com/franklinsheffield/web-pipeline-assets/main
(raw.githubusercontent.com sends CORS headers, so the browser can load the files directly).

Full-resolution originals and sources live on the USB library (2027/Web Build Assets/3d-library/). Licences and required credits: CREDITS.md.

## Media (photos, sound effects, music previews)

- media/<kind>/: web copies for the kit's free-media library (photos 2048 px WebP + 480 px thumbs, SFX MP3/OGG, 30 s music previews, footage posters), published by the kit's scripts/media/publish.py. Licences CC0, public domain or CC BY only; credits in media/CREDITS.md.
- Unsplash, Pexels, Pixabay and Vecteezy are never bulk-collected or hosted here (their terms ban replication): the kit keeps hand-picked links instead. The earlier Unsplash download workflow was removed on 2026-12-16 for that reason.
