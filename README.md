# Igloo static release

`site/` contains the HTML, frontend bundles, and runtime assets for the homepage and the Overpass and Pudgy Penguins portfolio routes. Vercel serves this directory using the checked-in `vercel.json` without an install or build step.

## Preview

Run `python3 -m http.server 8765 --bind 127.0.0.1 --directory site` and open `http://127.0.0.1:8765/` or `http://127.0.0.1:8765/portfolio/overpass/` in a WebGL 2 browser.

## Local capture

In the original export directory, run `python3 build_site.py <new-output-directory>` to regenerate the static site. The browser snapshots, network reports, and original export stay local. The manifest contains 52 HTML responses labeled as downloaded assets. The release uses valid captured assets and recovered local files.
