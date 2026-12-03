/**
 * ╔══════════════════════════════════════════╗
 * ║   WEDDING SITE CONFIGURATION             ║
 * ║   Fill in your details here.             ║
 * ╚══════════════════════════════════════════╝
 *
 * Every field has a comment explaining it.
 * Fields left as "" or [] show placeholders.
 */
var CFG = {

  /* ── COUPLE ─────────────────────────────────────────
     couplePhoto : URL or base64 of a full-body couple
                   photo (PNG with transparent bg ideal,
                   or JPG cropped to show full bodies).
                   Leave "" to keep the illustrated SVG. */
  couplePhoto: "",

  /* ── DATE & TIME ─────────────────────────────────────
     weddingDate  : "YYYY-MM-DD" for the countdown timer.
     ceremonyTime : Display string for the ceremony time. */
  weddingDate:  "2027-02-14",
  ceremonyTime: "10:00 AM",

  /* ── VENUE ───────────────────────────────────────────
     ceremony* : Church / ceremony location.
     reception* : Reception venue — leave receptionVenue
                  as "" and it will show "To be announced". */
  ceremonyVenue:    "Assemblies of God Church",
  ceremonyAddress:  "16/20 Obohia Road, Aba",
  ceremonyMapsURL:  "https://www.google.com/maps/search/?api=1&query=Assemblies+of+God+Church+16+Obohia+Road+Aba+Nigeria",
  receptionVenue:   "",   /* e.g. "Golden Tulip Hotel"           */
  receptionAddress: "",   /* e.g. "1 Ikot Ekpene Road, Aba"      */
  receptionTime:    "",   /* e.g. "2:00 PM"                      */

  /* ── WHATSAPP ────────────────────────────────────────
     International format, no +.
     e.g. "2348012345678"
     Leave "" to show a local confirmation instead.      */
  whatsapp: "",

  /* ── COLOURS OF THE DAY ──────────────────────────────
     Array of [name, hexColour].
     Leave [] to show "To be announced".                */
  colors: [
    ["Emerald Green", "#1a3b2e"],
    ["Champagne Gold", "#c9a24a"],
    ["Ivory White",   "#f8f2e2"]
  ],

  /* ── LOVE STORY FRAMES ───────────────────────────────
     Each entry maps to one gold frame on the wall.
     photo : URL of the photo inside the frame
             (can be a screenshot, selfie, anything).
             Leave "" for the emoji placeholder.
     title : Frame title shown when zoomed in.
     body  : Story paragraph shown below the frame.      */
  story: [
    {
      photo: "img/photo1.jpg",
      title: "Hey Stranger",
      body:  "\"Hey, stranger.\" His first message — and she had no idea who he was. They had met at a youth camp years before, but life moved on and so did they. Then one quiet evening he reached out, and something about it felt different. They never really stopped talking after that."
    },
    {
      photo: "img/photo2.jpg",
      title: "No Good Pictures",
      body:  "Their first selfie was a disaster. The lighting was wrong, somebody blinked, and they both looked nothing like themselves. It's still my favourite picture of us — it's the realest one we have. We've tried to take good ones ever since and failed wonderfully every time."
    },
    {
      photo: "img/photo3.jpg",
      title: "One-Way",
      body:  "He had to move to a new job in another city. She helped him pack and acted very grown-up about it — until they reached the bus park. She told him 'I love you' for the first time standing in a crowd, trying not to say it. He said it back. He said it had taken him nine years to prepare."
    },
    {
      photo: "img/photo4.jpg",
      title: "The Sequel",
      body:  "One evening he came home and suggested they watch a film together. The credits rolled. He turned the television off. He got down on one knee before she finished her popcorn. She said yes before he finished the question. It had taken nine years to get here — it took two seconds to say yes."
    }
  ],

  /* ── GIFT REGISTRY ───────────────────────────────────
     Text displayed in the gift registry panel.
     Use \n for line breaks.                             */
  registry:
    "Peculiar & Kenneth are grateful for your love and presence.\n\n" +
    "If you would like to give a gift, bank transfers are warmly appreciated:\n\n" +
    "Account Name: Kenneth Alo\n" +
    "Bank: First Bank Nigeria\n" +
    "Account No: 0000 000 0000\n\n" +
    "Thank you for celebrating with us. 💛",

  /* ── HASHTAG ─────────────────────────────────────────  */
  hashtag: "#PeculiarAndKenneth2027",

  /* ── EXTRA GALLERY PHOTOS ────────────────────────────
     Additional photos shown only in the gallery section.  */
  galleryPhotos: [
    "img/photo5.jpg"
  ]
};
