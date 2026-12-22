# Paladia website: instructions for Claude Code

This is the website for **Paladia**, a five-piece BluesFunk JamRock band from Baltimore, MD.
It goes live at **https://paladiasoundlab.com** and is hosted on GitHub Pages: every push to `main` publishes the site within a minute or two.

Bandmates edit this site with their own Claude Code. Many of them are not developers, so explain what you changed in plain words, and keep changes small.

## How the site is built

- One page: `index.html`. The nav links scroll to sections (`#about`, `#shows`, `#watch`, `#gallery`, `#booking`).
- Plain HTML, CSS and JavaScript. **No build step, no npm, no frameworks.** Don't add any.
- `js/content.js`: **almost every routine edit happens here.** Shows, members, clips, EP, gallery photos and links.
- `js/main.js`: turns `content.js` into the page. Rarely needs changes.
- `css/styles.css`: all styling. The palette lives in the `:root` variables at the top.
- `images/`: `band/` for the full-band photo, `gallery/` for live photos, `logo/` for the logo and wave art, plus `favicon.svg` and `share.jpg` (the preview image when the link is shared on social media).
- `images/gallery/thumbs/`: small copies of the gallery photos, same file names. The grid shows these; the photo viewer opens the full ones.
- `epk/`: the **public** EPK PDF.
- `404.html`: the page people see at a mistyped address. `robots.txt` and `sitemap.xml` are for search engines.
- `tools/check-content.js`: checks `content.js` for mistakes. GitHub runs it after every push (`.github/workflows/check-content.yml`) and marks the commit with a red X if something is wrong. It doesn't stop the site from publishing, so check before pushing.
- `CNAME`: tells GitHub Pages the domain. Don't delete it.

## Common tasks

**Add a show:** add an object to `shows` in `js/content.js`, e.g.
`{ date: "2027-02-06", time: "9:00 PM", venue: "Cat's Eye Pub", city: "Fells Point, Baltimore, MD", ticketUrl: "", note: "" },`
Dates are `YYYY-MM-DD`. Only upcoming shows are displayed; past ones drop off the page automatically. There is no dated past-shows list. Notable venues go in `venues` ("Places we've played"), with no dates. The page says it's a sample, not a complete list. If a show is at a new venue, add the venue there too.

**Add gallery photos:** raw photos go in `photos/` (git-ignored). Resize to max 1600px on the long side and save as JPEG at about 80% quality into `images/gallery/` with a short descriptive kebab-case name. On macOS: `sips -Z 1600 -s format jpeg -s formatOptions 80 in.jpg --out images/gallery/name.jpg`. Then make the small copy: `sips --resampleWidth 800 -s format jpeg -s formatOptions 50 images/gallery/name.jpg --out images/gallery/thumbs/name.jpg`. Get the photo's size with `sips -g pixelWidth -g pixelHeight images/gallery/name.jpg` and add `{ src: "images/gallery/name.jpg", w: 1600, h: 1067, alt: "what's in the photo" }` to `gallery`. Always write real alt text.

**Band photo / lineup:** the About section shows one full-band photo (`bandPhoto` in `content.js`, file in `images/band/`) with the members named underneath. `members` must be listed **left to right in the order they stand in that photo**. If the photo changes, reorder `members` and update the photo's alt text and `w`/`h` to match. Current photo, left to right: Ben, Erin, Ryan, Judah, Mike.

**Add a video clip:** add the public Instagram or Facebook video URL to `clips`. Use `wide: true` if it was filmed sideways, and `credit: "Name"` if someone outside the band filmed it (only after they've said yes).

**Release the EP:** set `ep.released: true`, fill in `title` and the **public** track links.

**EPK:** put the public PDF in `epk/` and set `links.epk` to its path.

## Never put these on the site

- **The private SoundCloud demo links** (the "Watermelon Room 9_26" demos). They're for bookers only.
- **The bookers-only EPK PDF** (`Paladia_EPK_2026.pdf`), because it contains those demo links. Only the **public** EPK (`paladia-public-epk-2026.pdf`) goes in `epk/`.
- **Anyone's phone number** or personal address. One exception: Mike's number is in the public EPK PDF, with his OK. Don't put it on the page itself.
- **Fees or rates.** The site says "rates on request".
- **Footage or photos shot by other people** (fan videos, festival footage such as Pearlstone's) unless they've said yes.
- **`paladia-everything.md`**: private band notes. It's git-ignored; keep it that way and never copy its contents into the site.

## Preview before pushing

From this folder run `python3 -m http.server 8080` and open http://localhost:8080. Check it on a phone-width window too.

If a gold bar at the bottom says `content.js` has a mistake, fix it before publishing: visitors would see a page with no shows or photos. If Node is installed, also run `node tools/check-content.js`.

## Publishing

1. Make the change and preview it.
2. Commit with a plain-English message (e.g. "Add Feb 6 show at Cat's Eye").
3. `git pull --rebase`, then `git push`. The live site updates in a minute or two.

If two bandmates edited at once and git reports a conflict in `content.js`, keep **both** people's additions.

## Style notes

- Voice: warm, groovy, short. The tagline is **"BluesFunk JamRock"** (the old "Ashkenazi Power Funk" is retired).
- The look comes from the logo: psychedelic waves on warm paper. Deep teal, cream, sunset red and orange, with lavender, sky blue and sea green as accents. (The old midnight-blue sunset look is retired.) **Caprasimo** for headings, **Fraunces italic** only for the italic "BluesFunk JamRock" tagline, **Space Grotesk** for body text.
- **Fonts are self-hosted static files in `fonts/`**, loaded by the `@font-face` rules at the top of `css/styles.css`. **Never add a Google Fonts link.**
  - Don't use upright Fraunces for headings: its capital J looks broken at small sizes. The band rejected it.
  - Caprasimo has one heavy weight. Its `@font-face` covers weights 400–900 so headings never get fake-bolded. It has no italic, so italic display text uses `var(--font-display-italic)` (Fraunces 700 italic, baked static with the soft, wonky setting).
  - Space Grotesk is available in 400/500/700. If a design needs another weight, bake a static file with the fontTools instancer rather than using a weight that isn't there.
- **Logo:** `images/logo/paladia-logo.svg` is the lettering, sharp at any size. Never retype "Paladia" in a font where the logo should go, and don't recolor or stretch it. `paladia-logo-banner.jpg` is the original artwork.
- **Wave art:** `waves-top.webp` and `waves-bottom.webp` are the artwork's waves without the lettering. They frame the top of the page and the footer. `divider.svg` and `divider-edge.svg` draw the stripes between sections.
- **Colors:** use the variables at the top of `css/styles.css`, not new color codes. For a dark teal section, add the `on-teal` class and the text colors switch by themselves. Orange, lavender, blue and sea green are for shapes and borders; they're too light for text on cream.
- Keep it accessible: alt text on images, readable contrast, and it must work on phones.
