# Geekinate portfolio preview

`site/` contains the static homepage and the Twinhub and VR Boxing portfolio pages. Vercel serves this directory using the checked-in `vercel.json` without an install or build step.

## Preview

Run `python3 -m http.server 8765 --bind 127.0.0.1 --directory site` and open `http://127.0.0.1:8765/` or `http://127.0.0.1:8765/portfolio/twinhub/` in a WebGL 2 browser.

## Content

The 3D experience reads its copy and links from `site/assets/geekinate.js`. The homepage menu includes a fictional project brief for the preview. The services and case studies are based on the [Geekinate website](https://geekinate.com/).

## Local capture

In the original export directory, run `python3 build_site.py <new-output-directory>` to regenerate the base static site. The browser snapshots, network reports, and original export stay local. Reapply the Geekinate changes before using a fresh export for this preview.
