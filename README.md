# Looping Clock

A mobile-first time-loop visual novel. Plain HTML, CSS and JavaScript, no build step.

## Run locally
    python3 -m http.server
Then open http://localhost:8000

## Deploy on Vercel
Import this repo in Vercel, leave the preset as "Other" and click Deploy.

## Files
- `story.js`: all dialogue and choices
- `game.js`: engine (choices, loop counter, skip seen lines)
- `style.css`: layout and backgrounds
- `icons/`, `manifest.webmanifest`: app icon and Add to Home Screen
