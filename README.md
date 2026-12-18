# paladiasoundlab.com

The website for **Paladia**, a BluesFunk JamRock band from Baltimore, MD.

## Making a change (the easy way)

1. Open this folder in Claude Code.
2. Say what you want, e.g. *"Add our March 14 show at The Judge's Bench, 8 PM"* or *"Add the photos I put in the photos folder to the gallery."*
3. Check the preview, then tell Claude to commit and push. The live site updates in a minute or two.

Claude follows the rules in [CLAUDE.md](CLAUDE.md), including what must never go on the site.

## Making a change by hand

Almost everything lives in [`js/content.js`](js/content.js): shows, band members, clips, gallery photos and links. The comments in that file explain each field.

Preview locally:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Getting set up (first time)

1. Get added as a collaborator on the GitHub repo (ask Mike).
2. Clone it: `git clone <repo URL>`
3. Open the folder in Claude Code.
