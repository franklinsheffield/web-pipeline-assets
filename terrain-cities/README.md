# City map terrains

280 real 4 km city maps (top 5 cities in every US state + top 30 world cities), made 2026-12-16 with Pixel Scape Terrain Lab
(franks-adobe-tools `apps/worlds-brew-app/geo`) by web-pipeline-kit `scripts/terrain-cities/build.cjs`. See the kit's
`docs/terrain-cities.md`.

Folders: `web/` 512 px 8-bit heightmaps, `photo/` Sentinel-2 photos (1024 px, north up), `thumbs/` 256 px WebP,
`glb/` terrain + photo + Overture buildings (meshopt, metres, Y up), `json/` per-city info and credits. 16-bit masters are
on the USB disk (`asset-library/terrain-cities/`).

## Credits (required when shown or shipped)

- Buildings: © OpenStreetMap contributors (ODbL 1.0), Overture Maps Foundation; Microsoft and Google open buildings.
  The building geometry in the GLBs stays under ODbL 1.0 (https://opendatacommons.org/licenses/odbl/1-0/).
- Photos: Contains modified Copernicus Sentinel data 2026 (ESA), via the Sentinel-2 COGs on AWS (Element 84).
  Columbus OH, Clarksville TN and Billings MT have no photo (no Sentinel-2 data over the box in that bucket).
- Elevation: AWS Terrain Tiles (USGS 3DEP, SRTM, GMTED2010, ETOPO1; github.com/tilezen/joerd attribution).
- City lists: US Census Bureau Vintage 2024 estimates (public domain), Natural Earth (public domain), GeoNames (CC BY 4.0).
