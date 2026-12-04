# Uly Dala — Kazakhstan travel map

An interactive travel map of Kazakhstan: about 1,000 natural and historical places, ready-made trip plans, a trip builder, a budget calculator, guides, hotels and restaurants.

Plain static site — open `index.html` through any web server, no build step.

    python -m http.server 8123

## Data and credits

- Map tiles: Esri, OpenStreetMap contributors.
- Road lines in `js/roads.js`: © OpenStreetMap contributors, routed with OSRM. Rebuild with `node tools/build-roads.mjs` after adding trips.
- Short place entries (name, coordinates, category) come from the public list of kazakhstan.travel.
- Photos are linked from Wikimedia Commons under their own licences.

Prices, times and opening rules change — check before you travel.
