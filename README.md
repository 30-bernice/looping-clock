# Looping Clock

Cinderella wished the night would never end, and it didn't. You're the Healer in a party sent to clear her S-class dungeon.
A mobile-first time-loop visual novel in plain HTML, CSS and JavaScript. No build step.

## Run locally
    python3 -m http.server
Then open http://localhost:8000

## Deploy on Vercel
Import this repo, leave the preset as "Other" and click Deploy.

## Files
- `story.js`: all the writing. The top of the file explains the format.
- `game.js`: rules and engine. Loop limits and time costs are in `RULES` at the top.
- `art.js`: characters, backgrounds and the cracking slipper, drawn as SVG
- `audio.js`: music and sounds, generated in the browser
- `fonts/`: IM Fell English and Alegreya (SIL Open Font License)

## Solution (spoilers)
<details><summary>How to reach the good ending</summary>

1. Reach loop 5 or later (loop 20 is the last).
2. Party: "Tell them everything" (from loop 4). Tank has a child's drawing, Mage failed the exam, Leader is quitting.
3. Garden: kneel and wait. Kitchen: the stone black with soot. Dance floor: "a girl who sleeps by the ashes".
4. Go to her before midnight, because running out of time is the bad ending. Blades: Tank. Music: Mage. Dancers: Leader. Bleeding: heal her.
5. Give her the ribbon, then the letter, then the slipper.
6. "You wanted one happy night. That isn't a crime." Then "I can't say it for you. What do you want?"

</details>
