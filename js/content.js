/*
 * PALADIA SITE CONTENT
 * ---------------------------------------------------------------
 * Most everyday updates happen in this file: shows, members,
 * clips, gallery photos, links. You shouldn't need to touch
 * index.html for routine changes.
 *
 * Rules:
 *  - Dates are written YYYY-MM-DD (e.g. "2027-02-06").
 *  - Image paths are relative to the site root (e.g. "images/gallery/cats-eye-1.jpg").
 *  - Keep the commas between items. A missing comma breaks the page.
 *  - NEVER add the private SoundCloud demo links or anyone's phone number.
 */

window.PALADIA = {

  /* ---------- UPCOMING SHOWS ----------
   * Add every gig here. Only upcoming shows are displayed: once a
   * show's date has passed it disappears from the page on its own
   * (you can delete it from this list whenever you like).
   * If the venue is new, also add it to "venues" below.
   *
   * Fields:
   *   date      "YYYY-MM-DD"            (required)
   *   time      "9:00 PM"               (optional)
   *   venue     "Cat's Eye Pub"         (required)
   *   city      "Fells Point, Baltimore, MD" (required)
   *   ticketUrl "https://..."           (optional, shows a Tickets button)
   *   ticketLabel "Free show – details" (optional, changes the button's text; for free shows)
   *   infoUrl   "https://..."           (optional, shows a Details link, e.g. a Facebook event)
   *   note      "Free show, all ages"   (optional, one short line)
   */
  shows: [
    // EXAMPLE (copy, uncomment, and edit):
    // { date: "2027-02-06", time: "9:00 PM", venue: "Cat's Eye Pub", city: "Fells Point, Baltimore, MD", ticketUrl: "", note: "" },

    { date: "2027-01-14", time: "7:30–9:30 PM", venue: "Katz Jewish Music Center at MMAE", city: "7000 Rockland Hills Dr, Baltimore, MD 21209", ticketUrl: "https://mmae.org/event/paladia/", note: "Live show + open jam session. Musicians welcome to sit in! $5 tickets, BYOB." },
    { date: "2027-02-20", time: "4:00–8:00 PM", venue: "Cat's Eye Pub", city: "Fells Point, Baltimore, MD", ticketUrl: "https://www.facebook.com/CatsEyePub", ticketLabel: "Free show – details" }
  ],

  /* ---------- PLACES WE'VE PLAYED ----------
   * A sample of venues and events, no dates. The page notes that
   * this isn't a complete list.
   */
  venues: [
    "Cat's Eye Pub, Fells Point",
    "1919, Fleet Street, Fells Point",
    "The Judge's Bench, Ellicott City",
    "Pearlstone Harvest Music Festival, Reisterstown",
    "Culdestock — Greengate Community Block Party, Baltimore",
    "Check the Pulse Baltimore (Arts for the Culture), El Jardin, Fells Point"
  ],

  /* ---------- BAND ----------
   * bandPhoto: the group photo shown in the About section.
   * members: listed LEFT TO RIGHT as they appear in bandPhoto.
   * If you swap in a new photo, reorder members to match it.
   */
  bandPhoto: {
    src: "images/band/full-band-rafters.jpg",
    w: 1448, h: 1086,   // the photo's width and height in pixels
    alt: "The five members of Paladia leaning on a railing under wooden rafters and string lights. Left to right: Ben, Erin, Ryan, Judah and Mike."
  },

  members: [
    { name: "Ben Graham-Putter",  role: "Drums" },
    { name: "Erin Vivian Lewis",  role: "Vocals" },
    { name: "Ryan Comstock",      role: "Saxophone, vocals" },
    { name: "Judah Bennett",      role: "Guitar" },
    { name: "Mike Jazz",          role: "Bass, vocals" }
  ],

  /* ---------- WATCH ----------
   * Public Instagram or Facebook videos. Paste the post's URL.
   *   wide: true            for videos filmed sideways (landscape)
   *   credit: "Their Name"  for videos someone else filmed
   * Don't add footage shot by other people (e.g. fan videos, festival
   * footage) until they've said yes.
   */
  clips: [
    // Dawn Fowler said yes to this one, December 2026
    { title: "Live at Cat's Eye Pub, August 2026", url: "https://www.facebook.com/reel/1376652294644176/", wide: true, credit: "Dawn Fowler" },
    { title: "\"Whole Animal\" live debut — Cat's Eye Pub", url: "https://www.instagram.com/reel/DPKEil9ERDG/" }
  ],

  /* ---------- LISTEN ----------
   * When the EP is public, add each track's PUBLIC embed/link here
   * and set released to true. While released is false, the page
   * shows an "EP coming soon" note instead.
   */
  ep: {
    released: false,
    title: "",
    note: "Our debut EP was recorded at The Watermelon Room in Baltimore in November 2026. Coming soon.",
    tracks: [
      // { title: "Whole Animal", url: "https://..." }
    ]
  },

  /* ---------- GALLERY ----------
   * Photos in images/gallery/. Always write a short alt description
   * (what's in the photo) for screen readers and search engines.
   * w and h are the photo's width and height in pixels. They hold the
   * photo's spot while it loads, so the menu links land in the right place.
   * Each photo also needs a small copy with the same file name in
   * images/gallery/thumbs/. CLAUDE.md has the commands.
   */
  gallery: [
    { src: "images/gallery/catseye-crowd-2026.jpg",        w: 1440, h: 1440, alt: "Paladia playing to a packed, smiling crowd at Cat's Eye Pub, August 2026" },
    { src: "images/gallery/pearlstone-stage-arch.jpg",     w: 1206, h: 1600, alt: "The band on the Pearlstone festival stage, framed by the round arch with the lake behind" },
    { src: "images/gallery/erin-vivian-lewis-vocals.jpg",  w: 1600, h: 1067, alt: "Erin Vivian Lewis singing into a studio microphone, eyes closed" },
    { src: "images/gallery/pearlstone-guitar-sax.jpg",     w: 1200, h: 1600, alt: "Guitar and saxophone side by side on the Pearlstone festival stage" },
    { src: "images/gallery/ben-graham-putter-drums.jpg",   w: 1600, h: 1067, alt: "Ben Graham-Putter mid-hit on the drums under pink and purple lights" },
    { src: "images/gallery/full-band-outside.jpg",         w: 1448, h: 1086, alt: "The five members of Paladia standing in front of a graffiti wall" },
    { src: "images/gallery/ryan-comstock-sax.jpg",         w: 1600, h: 900, alt: "Ryan Comstock playing saxophone, shown three times in one frame" },
    { src: "images/gallery/pearlstone-vocals.jpg",         w: 1024, h: 1365, alt: "Lead vocals on the Pearlstone festival stage" },
    { src: "images/gallery/judah-bennett-guitar.jpg",      w: 1067, h: 1600, alt: "Judah Bennett playing guitar in the studio" },
    { src: "images/gallery/full-band-mannequin.jpg",       w: 1600, h: 1067, alt: "The band clowning around with a mannequin in front of a silver tinsel curtain" },
    { src: "images/gallery/mike-jazz-bass.jpg",            w: 1600, h: 1067, alt: "Mike Jazz playing a teal bass under green and red lights" },
    { src: "images/gallery/pearlstone-stage-wide.jpg",     w: 1024, h: 1365, alt: "Wide view of Paladia on the Pearlstone amphitheater stage under its wooden roof" }
  ],

  /* ---------- LINKS ---------- */
  links: {
    email: "paladiasoundlab@gmail.com",
    instagram: "https://www.instagram.com/paladiasoundlab/",
    facebook: "https://www.facebook.com/paladiasoundlab/",
    // Public EPK only (the one with NO demo links). Set to "" to hide the button.
    epk: "epk/paladia-public-epk-2026.pdf"
  }
};
