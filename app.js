/* =========================================================
   Aulia's Desk
   Everything you'll want to edit lives in the two blocks
   below: DESK (what's on the desk, where) and CONTENT (words and pictures).
   ========================================================= */

/* ---------- DESK: objects on the desk ----------
   img      : the drawing. ratio: its width / height
   x, y, w  : position and width in % of the desk (16:10). The desk fills the window, so keep things
              about 5% clear of its edges: on a wider or taller window a thin strip is cut off there
   r        : rotation in degrees
   z        : what's on top of what. The pencil's doodles are at 3: things you can write on
              (the book, the polaroids; the ID card is 2 too, in styles.css) go under them, at 2
   panel    : which section this object opens (games | content | code | books | hobbies)
              leave it out for decoration
   screens  : where the live content sits on the drawing, in % of the drawing
              (x, y, w, h, optional radius). The drawing goes on top: its screen is a see-through
              hole, and the content sits behind it, reaching a little under the drawn edge.
              clip: a CSS clip-path for screens that aren't rectangles; inset: [left, right], how far
              (0–1 of the width) the slanted sides reach in at the bottom, so text keeps clear of them
   head     : once opened, the object becomes the page header. head is the part of the drawing
              the header frames, in fractions (x, y, w, h). The rest tucks under the paper.
              mhead does the same on phones. Leave both out to frame the whole drawing.
   buttons  : clickable spots on the drawing itself (the console's buttons)
   hint     : a handwritten note with an arrow, shown once the object is open, until you've used it.
              text, and pos: where it sits, as CSS in % of the drawing (the arrow is on its right,
              pointing up and right)
   label    : pencil label written next to the object; lx, ly move it, lr rotates it
   mobile   : order (2 = first, right after the ID card and the hint), span (true = full width),
              mw (drawing width). On a phone: laptop, console, book, then the phone and the polaroids side by side */
// (?v=2 on a drawing: it changed, so browsers fetch it again instead of using an old copy)
const DESK = [
  { id: "laptop", img: "assets/objects/laptop.webp?v=2", ratio: 1069 / 1062, alt: "Laptop", panel: "code",
    x: 33, y: 14, w: 36, r: -2, z: 4,
    // the drawn screen is a trapezoid (the lid leans back), so the live screen is clipped to match
    screens: [{ x: 2.6, y: 3.7, w: 95, h: 37.6, clip: "polygon(0 0, 100% 0, 92% 100%, 3.8% 100%)", inset: [0.048, 0.085] }],
    head: { x: 0, y: 0, w: 1, h: 0.46 },
    label: "code & work", sub: "front-end dev since 2020", lx: 6, ly: -12, lr: -3,
    mobile: { order: 2, span: true, mw: "86%" } },

  { id: "phone", img: "assets/objects/phone.webp?v=2", ratio: 402 / 766, alt: "Phone", panel: "content",
    x: 71.5, y: 37, w: 9.5, r: -6, z: 4,
    screens: [{ x: 7.1, y: 2.6, w: 86, h: 95.3, radius: "9% / 4.5%" }],
    head: { x: 0, y: 0, w: 1, h: 0.58 },
    label: "content", sub: "3.7M views", lx: -10, ly: 104, lr: -4,
    mobile: { order: 5, mw: "56%" } },

  { id: "notebook", img: "assets/objects/book.webp", ratio: 1127 / 661, alt: "Open book", panel: "books",
    x: 4, y: 47, w: 25, r: 3, z: 2, // moved down if the ID card is taller (fitDesk)
    screens: [{ x: 10.2, y: 8.32, w: 40.37, h: 72.62 }, { x: 54.57, y: 8.32, w: 37.27, h: 72.62 }],
    label: "books", sub: "2 stories in print", lx: 30, ly: 101, lr: -2,
    mobile: { order: 4, span: true, mw: "94%" } },

  { id: "console", img: "assets/objects/console.webp?v=2", ratio: 873 / 333, alt: "Handheld console", panel: "games",
    x: 70.5, y: 7, w: 26, r: 4, z: 5,
    screens: [{ x: 24.8, y: 11.6, w: 52, h: 73.8, radius: "1%" }],
    mhead: { x: 0.17, y: 0, w: 0.66, h: 1 },
    // left joy-con: the four buttons work as a d-pad. Right joy-con: A (right) and B (bottom).
    // Every button just flips through the screenshots: up, left and B back, down, right and A on
    buttons: [
      { act: "up", x: 7.7, y: 45.8, w: 3.8, h: 10 }, { act: "down", x: 7.9, y: 60, w: 3.8, h: 10 },
      { act: "left", x: 4.6, y: 53.3, w: 3.8, h: 10 }, { act: "right", x: 10.8, y: 53.1, w: 3.8, h: 10 },
      { act: "a", x: 92.3, y: 22.5, w: 3.8, h: 10 }, { act: "b", x: 89.4, y: 30.1, w: 3.8, h: 10 },
    ],
    hint: { text: "press the buttons", pos: "right: 7%; top: 101%" },
    label: "games", sub: "4 made this year", lx: 30, ly: 108, lr: 3,
    mobile: { order: 3, span: true, mw: "96%" } },

  // a pile of polaroids, one per hobby (see polaroid() and POSES). The object is the one on top;
  // the screen covers it, and the rest of the pile spills out around it
  { id: "polaroid", img: "assets/objects/polaroid.webp?v=2", ratio: 247 / 364, alt: "Pile of polaroids", panel: "hobbies",
    x: 84.5, y: 39, w: 9.5, r: 7, z: 2, stack: true,
    screens: [{ x: 0, y: 0, w: 100, h: 100, cls: "stack" }],
    label: "hobbies", sub: "off the clock", lx: 12, ly: 114, lr: 4,
    mobile: { order: 6, mw: "62%" } },

  // the coffee: drag it and it tilts; let go and it spills on whatever is underneath. Click the empty glass to refill
  { id: "coffee", img: "assets/objects/mug-full.webp", empty: "assets/objects/mug-empty.webp", swirl: "assets/objects/coffee.webp",
    ratio: 336 / 252, alt: "Cup of coffee", coffee: true,
    liquid: { x: 6.25, y: 11.9, w: 61, h: 79.4 }, // where Coffee.jpg sits on the cup
    x: 80, y: 75, w: 8.5, r: -10, z: 7 },

  // one pencil, two ends: grab it by the tip to doodle, by the eraser to rub doodles out.
  // tip and tail: where each end touches the desk, in fractions of the drawing (eraser on the left)
  { id: "pencil", img: "assets/objects/pencil.webp", ratio: 719 / 120, alt: "Pencil", tool: true,
    tip: [0.992, 0.53], tail: [0.01, 0.5],
    x: 46, y: 81, w: 16, r: -6, z: 6 },
];

/* ---------- CONTENT ----------
   Each project is written like a case study: meta (role, team, tools), about, the challenge,
   what I did, what I learned, pictures. Leave a field out and its block disappears. */
const CONTENT = {
  email: "auliaguss@gmail.com",
  tiktok: "https://www.tiktok.com/@agussyapp",     // personal account (edu-tech)
  ugcTiktok: "https://www.tiktok.com/@liaa.memo",  // UGC account
  instagram: "https://www.instagram.com/auliaguss",

  games: [
    {
      id: "against-the-world",
      title: "Against the World",
      kind: "Solo project",
      pitch: "Make the sound, become the animal.",
      meta: { "Role": "Design, code, UI/UX, illustration, and the sound model", "Team": "Solo", "Platform": "iOS", "Built with": "SwiftUI, SpriteKit, Core ML, SoundAnalysis" },
      about: "An endless runner about a little mouse that can't swim, climb, or fly. Quack into the mic and it turns into a duck to cross the water. Make a monkey sound to climb a tree, or tweet to take off. Your voice is the controller.",
      challenge: "Can a voice work as a game controller? The game has to recognise each sound quickly and reliably enough that a quack always means duck, mid-run, while the speed keeps going up.",
      did: [
        "Trained a custom animal-sound classifier and connected it with Core ML, SoundAnalysis, and AVFoundation, so the player's voice controls the game in real time.",
        "Designed the UI/UX and illustrated every character, terrain, and obstacle.",
        "Built the game in SwiftUI and SpriteKit: distance-based scoring with rising speed, lives, a high score, and haptic feedback.",
      ],
      shots: [{ src: "assets/shots/atw-splash.jpg", alt: "Against the World title screen with the mouse, duck, monkey, and bird" }],
    },
    {
      id: "woohooland",
      title: "WoohooLand",
      kind: "Team of 6",
      pitch: "Possess the staff. Take the park down.",
      meta: { "Role": "Programmer", "Team": "6 people", "When": "November 2026", "Platform": "PC", "Built with": "Unity, C#, FMOD" },
      about: "A darkly whimsical isometric sandbox-puzzle game inspired by the Indonesian tumbal proyek, the belief that a big project needs a sacrifice to keep it standing. Ruckus, the construction worker sacrificed for the park, comes back as a spirit who can't touch anything. To get even, he possesses visitors and staff and uses their bodies, jobs, and tools to pull off bigger and bigger pranks.",
      challenge: "Possession is the only verb, so every character has to open a different door: the electrician carries the keys, the ride technician the screwdriver, and only the operator's fingerprint opens the control booth. The game gives objectives, not instructions. Players work out how by watching the park's routines.",
      did: [
        "Programmed the gameplay systems in Unity and C#: the possession mechanic, visitors and staff who react to what you do, and the objective system.",
        "Built save slots with autosave, rebindable controls, and closed captions for every sound.",
      ],
      shots: [
        { src: "assets/shots/woohooland-title.jpg", alt: "WoohooLand title screen with a hand-drawn park gate" },
        { src: "assets/shots/woohooland-possess.jpg", alt: "Possessing a visitor during the toilet prank objective" },
        { src: "assets/shots/woohooland-lockers.jpg", alt: "The staff locker room on fire after a prank" },
      ],
    },
    {
      id: "rawrrndry",
      title: "Rawrrndry",
      kind: "Team project, 14 days",
      pitch: "Blow on your phone to dry the laundry.",
      meta: { "Role": "Developer", "Time": "14 days", "Platform": "iPhone and iPad", "Built with": "SpriteKit, AVFoundation, haptics" },
      about: "A cozy laundry shop run by a raptor. Customers drop off their dirty clothes; you wash, dry, and fold them, then hand them back for coins.",
      challenge: "Make chores feel physical on a phone. Each step got its own gesture: rub the screen to scrub out stains, blow into the mic to dry clothes on the line (blow too hard and they fall), and swipe to fold them into a leaf parcel.",
      did: [
        "Built the game logic and interactions in SpriteKit and AVFoundation: blowing into the mic, rubbing and swipe gestures, haptics, and the scenes in between.",
        "Built the day-based levels, random customer orders, and 1 to 3 star scoring.",
        "Added a spotlight tutorial for new players, and English and Indonesian localisation.",
      ],
      shots: [
        { src: "assets/shots/rawrrndry-wash.jpg", alt: "Washing scene: rub the clothes to wash them clean" },
        { src: "assets/shots/rawrrndry-raptor.jpg", alt: "The raptor explaining the job in the onboarding" },
      ],
    },
    {
      id: "rantang-maze",
      title: "Rantang Maze",
      kind: "Very Disco Game Jam 2026",
      pitch: "Bring every dish home before dinner spoils.",
      meta: { "Role": "Developer and illustrator", "Event": "Very Disco Game Jam, September 2026", "Platform": "Web and mobile", "Built with": "Godot, GDScript" },
      about: "A small rantang, the stacked Indonesian food carrier, wanders a dark maze collecting the dishes for dinner. It follows the buzz of flies it can't see, dodges the ones on patrol, and has to get out before the food spoils.",
      challenge: "A game jam deadline. Three levels, one for each dish (nasi kucing, nasi campur, and nasi tumpeng), had to be designed, drawn, and shipped before the jam closed.",
      did: [
        "Built the maze, three levels, a 3-star rating, level select, and saved progress in Godot and GDScript.",
        "Added a virtual joystick so it plays on phones.",
        "Drew the pixel art and the backstory comic, and published the game on itch.io.",
      ],
      shots: [
        { src: "assets/shots/rantang-itch.jpg", alt: "Rantang Maze game page on itch.io" },
        { src: "assets/shots/rantang-icon.png", alt: "Pixel art rantang character", pixel: true },
      ],
      link: null, // paste the itch.io URL here: { href: "https://…", text: "Play on itch.io" }
    },
  ],

  content: {
    handle: "@agussyapp",
    ugcHandle: "@liaa.memo",
    // the phone screen and the page use these two screenshots (assets/content/)
    profileShot: { src: "assets/content/tiktok-profile.webp", alt: "TikTok profile of @agussyapp: 6,280 followers, 496.3K likes, and a grid of videos, three of them past 150K views" },
    analyticsShot: { src: "assets/content/tiktok-analytics.webp", alt: "TikTok analytics for the last 365 days: 3.7M post views, 88.3K profile views, 509.8K likes, 2.9K comments, 24.8K shares" },
    numbersFrom: "TikTok analytics, 6 December 2025 to 5 December 2026",
    numbers: [
      { value: "6,280", label: "followers" },
      { value: "3.7M", label: "post views" },
      { value: "509.8K", label: "likes" },
      { value: "88.3K", label: "profile views" },
      { value: "24.8K", label: "shares" },
      { value: "2.9K", label: "comments" },
    ],
    brands: [
      { name: "Biznet", what: "Internet and cloud provider" },
      { name: "Dicoding", what: "Tech education for developers" },
      { name: "MySkill", what: "Career-prep e-learning" },
    ],
  },

  work: [
    {
      id: "academy", file: "academy.swift", color: "#FFD95A",
      title: "Apple Developer Academy", org: "Apple Developer Academy, Bali", role: "Learner", when: "Feb 2026 to Dec 2026",
      meta: { "Role": "Learner", "Where": "Bali, Indonesia", "When": "February to December 2026", "Tools": "Swift, SwiftUI, SpriteKit, Unity, Godot, Sketch" },
      about: "A year of designing and building iOS apps, games, and interactive prototypes in diverse, cross-cultural teams.",
      did: [
        "Made 4 games across a game jam, team challenges, and a solo project, each from concept and core mechanics to a playable build.",
        "Explored unusual player input: voice and microphone controls, possession puzzles, and stories from Indonesian culture.",
        "Ran user research and synthesis to define problems, write user stories, and prioritise features.",
      ],
      more: { panel: "games", text: "See the four games" },
    },
    {
      id: "big-ads", file: "big-ads.tsx", color: "#8EC5FF",
      title: "Buddy, at Big Ads", org: "Big Ads, Australia", role: "Front-end developer", when: "Feb 2022 to now",
      meta: { "Role": "Front-end developer, full time", "Company": "Big Ads, Australia", "When": "February 2022 to now", "Built with": "React, TypeScript, Node sockets, Playwright" },
      about: "Buddy is an Australian ad-tech platform for managing ads on mobile and desktop. Its optimisation cuts the budget lost on ads that nobody sees.",
      did: [
        "Build and maintain internal and client-facing web apps, turning UI/UX designs into responsive front-end code.",
        "Built real-time notifications with Node sockets in TypeScript.",
        "Started automated testing with Playwright.",
        "Style pro-skin ads so they sit well on sites like news.com.au and gumtree.com.au, on mobile and desktop.",
        "Demo new features to tech and non-tech teams, and support colleagues and clients.",
      ],
      learned: [
        "A product has to be maintained, not just built. Upgrading a library can break the app, and handling that has taught me a lot.",
        "Writing documentation and flowcharts has become a habit.",
        "Front-end work taught me to start from what users need, so that people who aren't into tech still understand every feature.",
      ],
      shots: [
        { src: "assets/work/buddy-deals.jpg", alt: "Buddy dashboard: a grid of ad deals with thumbnails and status" },
        { src: "assets/work/buddy-notifications.jpg", alt: "Real-time notifications panel" },
        { src: "assets/work/buddy-savings.jpg", alt: "Volume discount savings statements" },
        { src: "assets/work/buddy-proskin.jpg", alt: "Pro-skin ad preview wrapped around a news site" },
      ],
    },
    {
      id: "jala", file: "jala-translate.cs", color: "#F7A6C1",
      title: "Jala Translate", org: "Jala Translate, Singapore", role: "Junior full-stack developer (contract)", when: "Jun 2021 to Dec 2021",
      meta: { "Role": "Junior full-stack developer, contract", "Company": "Jala Translate, Singapore", "When": "June to December 2021", "Built with": "Angular, TypeScript, C#, Entity Framework, Azure" },
      about: "Jala Translate, under Potato Productions in Singapore, connects clients with professional translators. The Google Translate API writes a first draft, and translators review it line by line.",
      did: [
        "Built the admin and client web apps, including the CRUD APIs, database schemas, and relationships behind them.",
        "Planned how the front end, back end, and database work together.",
        "Added email and real-time in-app notifications.",
        "Tested across devices and browsers with BrowserStack.",
        "Cut the bug backlog by 55% in four months.",
      ],
      challenge: "Four months in, the lead developer resigned and I took over the front end, the back end, and the servers. The hardest moment was a server-side bug that took production down for up to 3,000 users. I had never used this stack before. I learned it in under a month while shipping, then ran the product alone for two more months and met the deadline.",
      learned: ["Nothing is impossible, as long as you have the grit and discipline."],
      story: {
        title: "How I got this job",
        text: [
          "Jala was my first remote job, straight out of high school. I had applied to hundreds of companies abroad and only a few replied, so when the coding test came, I gave it everything.",
          "The photo is my setup before the job. I walked for hours to save 5,000 rupiah, sometimes couldn't afford internet, and once slept in my school's extracurricular room, in secret, just to download Visual Studio and Unity.",
          "The job meant an English-speaking, fast-paced team, with new features and bugs every day. It taught me time management, thinking a few steps ahead, and solving problems efficiently, in code and outside it.",
        ],
        img: "assets/work/jala-setup.jpg", cap: "My setup, 2018 to 2021",
      },
      quote: { text: "You learn and code fast. I've never seen a junior dev like you!", by: "Deric, project lead" },
      shots: [
        { src: "assets/work/jala-mobile.jpg", alt: "Jala Translate client site on a phone: Translate your contract" },
        { src: "assets/work/jala-offer.jpg", alt: "Email: a translator's offer for your project" },
        { src: "assets/work/jala-review.jpg", alt: "Review and download: rating a translator" },
        { src: "assets/work/jala-admin.jpg", alt: "Admin portal: rewards table" },
        { src: "assets/work/jala-terms.jpg", alt: "Admin portal: adding dictionary terms in Chinese and English" },
      ],
    },
    {
      id: "webhade", file: "webhade.jsx", color: "#7FD6A8",
      title: "Webhade Creative", org: "Webhade Creative", role: "React Native developer intern", when: "Sep 2020 to Dec 2020",
      meta: { "Role": "React Native developer, intern", "When": "September to December 2020", "Built with": "React Native, Laravel, Mailgun, BuilderX" },
      about: "An app that lets small businesses manage their products and billing.",
      did: [
        "Prototyped the app in BuilderX, including the logic inside it.",
        "Built the React Native front end and a Laravel REST API back end.",
        "Added transactional email with Mailgun and one-tap WhatsApp messages to customers.",
        "Worked with the other developers through GitLab and Trello.",
      ],
      shots: [{ src: "assets/archive/webhade.jpg", alt: "Screens from the small-business app", fit: "contain" }],
    },
  ],

  side: [
    {
      id: "rev-it", file: "rev-it.js", color: "#C9B8FF",
      title: "Rev! It", kind: "Personal group project",
      meta: { "Role": "Built the whole site and redesigned its components", "Time": "1 week", "Built with": "HTML, CSS, JavaScript, AOS, GSAP" },
      about: "A movie review site for talking about films. Its features behave like a real API but run on local storage and dummy data. I made it to learn more about data structures and to try GSAP.",
      did: [
        "Built the site from scratch and redesigned most of the key parts of the original concept.",
        "Designed the whole user flow, the required fields, and every interactive element.",
        "Built watch lists, likes, favourites, spoiler filters, and threaded forum replies.",
      ],
      learned: [
        "Data structure: modelling movies, users, and forums so every create, read, update, and delete stays clean and easy to work with.",
        "Animation: scroll and motion with AOS and GSAP.",
        "Speed: one week meant prioritising features and taking a working product from concept to completion.",
      ],
      link: { href: "https://revit-site.vercel.app/pages/login.html", text: "Open Rev! It" },
      shots: [
        { src: "assets/work/revit-trending.jpg", alt: "Rev! It home: trending movies and popular forums" },
        { src: "assets/work/revit-film.jpg", alt: "A film page with forums and a spoiler filter" },
        { src: "assets/work/revit-watched.jpg", alt: "Films grid with add to watched buttons" },
        { src: "assets/work/revit-thread.jpg", alt: "A forum thread with replies" },
      ],
    },
    {
      id: "sepia", file: "sepia.jsx", color: "#9ED9C3",
      title: "SEPIA landing page", kind: "Group project for Kemendikbud",
      meta: { "Role": "Front-end developer and designer", "Time": "2 weeks", "Built with": "Figma, React", "For": "Kemendikbud" },
      about: "SEPIA (Sistem Elektronik Pengajuan Infrastruktur dan Aplikasi) lets Indonesian teachers submit funding requests, such as Dana BOS school operational funds, to the government.",
      did: [
        "Designed the landing page in Figma from scratch, on a tight deadline.",
        "Built it in React, with light animation to keep the UI clean.",
      ],
      learned: ["Designing in Figma: choosing a colour scheme and collecting inspiration from other sites."],
      shots: [{ src: "assets/work/sepia.jpg", alt: "SEPIA landing page with the Kupas SPBE carousel" }],
    },
  ],

  archive: [
    { img: "assets/archive/webresep.jpg", title: "Recipe website", meta: "2020, CodeIgniter" },
    { img: "assets/archive/sekolah.jpg", title: "School management", meta: "2021, Laravel" },
    { img: "assets/archive/bola.jpg", title: "Football schedule PWA", meta: "2020, REST API" },
    { img: "assets/archive/noteapp.jpg", title: "To-do app", meta: "2021, Android, Java" },
    { img: "assets/archive/polisi.jpg", title: "Police task manager", meta: "2019, PHP" },
    { img: "assets/archive/gogreen.jpg", title: "Go Green website", meta: "2020, pure CSS" },
  ],

  books: {
    // the two published books (children's short stories)
    written: [
      { title: "Sahabat Penghafal Al Quran", cover: "assets/books/peci-sahabat-penghafal.webp" },
      { title: "Bisakah Aku Sepertimu?", cover: "assets/books/peci-bisakah-aku.webp" },
    ],
  },


  // snapshots from instagram.com/auliaguss (posts and highlights), cropped to 4:5.
  // Each note describes that one photo; keep it under ~23 characters so it fits the polaroid
  hobbies: [
    { img: "assets/hobbies/drawing.webp", title: "Drawing", note: "Ice cream in watercolor" },
    { img: "assets/hobbies/photoshop-elephant.webp", title: "Photoshop", note: "An elephant on a phone" },
    { img: "assets/hobbies/violin.webp", title: "Violin", note: "Learning a new song" },
    { img: "assets/hobbies/digital-drawing.webp", title: "Digital drawing", note: "Done in three days" },
    { img: "assets/hobbies/cake.webp", title: "Cake decorating", note: "From a workshop" },
    { img: "assets/hobbies/guitar.webp", title: "Guitar", note: "Week 3 of learning" },
    { img: "assets/hobbies/photoshop-space.webp", title: "Photoshop", note: "Added the night sky" },
    { img: "assets/hobbies/piano.webp", title: "Piano", note: "Just playing around" },
  ],
};

/* =========================================================
   Below this line: behaviour. You shouldn't need to edit it.
   ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = () => matchMedia("(max-width: 760px)").matches;
const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));
const root = document.documentElement;

const ARROW = '<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M38 4C26 2 12 6 6 18M6 18l-1-8M6 18l8-2"/></svg>';
const SECTION_NAMES = { card: "About me", games: "Games", content: "Content", code: "Code and work", books: "Books", hobbies: "Hobbies" };
const ORDER = ["code", "games", "content", "books", "hobbies"]; // the sections, in the order of the list on the left
// scrolling through the desk: the ID card first (only zoomed in on, it has no page), then every section
const TOUR = ["card", ...ORDER];
const ALIASES = { stories: "books" }; // old links keep working
const sectionFrom = (hash) => { const h0 = hash.replace(/^#/, ""), h = ALIASES[h0] || h0; return SCREENS[h] || h === "card" ? h : null; };

/* every game's screenshots, in order: the console screen cycles through them */
const SHOTS = CONTENT.games.flatMap((g, gi) => g.shots.map((s) => ({ ...s, gi })));

/* ---------- What's shown on each object's screen(s) ----------
   One string per screen. Once you open an object it becomes the page header,
   so its screen is a title card; the details are on the paper below. */
const SCREENS = {
  games() {
    return [`
    <div class="gs" data-game-screen>
      <h2 class="sr" id="title-games">Games</h2>
      ${SHOTS.map((s, k) => `<img class="gs-shot${s.pixel ? " pixel" : ""}${k ? "" : " on"}" src="${s.src}" alt="${esc(s.alt)}">`).join("")}
    </div>`];
  },

  content() {
    const c = CONTENT.content;
    return [`
    <h2 class="sr" id="title-content">Content</h2>
    <a class="tt" href="${CONTENT.tiktok}" target="_blank" rel="noopener" aria-label="Open ${esc(c.handle)} on TikTok"><img src="${c.profileShot.src}" alt="${esc(c.profileShot.alt)}"></a>`];
  },

  code() {
    const files = [...CONTENT.work, ...CONTENT.side].map((w) => `<button class="file" style="--c:${w.color}" data-jump="code-${w.id}">${esc(w.file)}</button>`).join("")
      + `<button class="file" style="--c:#D9D9D3" data-jump="code-archive">archive/</button>`;
    return [`
    <div class="window">
      <div class="window-bar"><i></i><i></i><i></i><span>~/aulia/work</span></div>
      <nav class="files" aria-label="Jump to a project">${files}</nav>
      <div class="editor">
        <h2 id="title-code">Code and work</h2>
        <p class="where">Front-end developer since 2020<span class="caret" aria-hidden="true"></span></p>
        <p class="files-hint" aria-hidden="true">${ARROW}<span>click a file to jump to its project</span></p>
      </div>
    </div>`];
  },

  books() {
    return CONTENT.books.written.map((w, i) => `
    ${i ? "" : '<h2 class="sr" id="title-books">Books</h2>'}
    <div class="page-cover">
      <button class="cover" data-jump="books-covers" style="--t:${i ? 3 : -3}deg" aria-label="${esc(w.title)}"><img src="${w.cover}" alt=""></button>
    </div>`);
  },

  // a pile of polaroids, one per hobby. Opened, drag the top one away (or click it) to see the next
  hobbies() {
    return [`
    <div class="pile" data-pile>
      <h2 class="sr" id="title-hobbies">Hobbies</h2>
      <p class="sr" aria-live="polite" data-pile-live></p>
      ${CONTENT.hobbies.map((h, i) => polaroid(h, `data-card="${i}"`)).join("")}
      <p class="pile-hint" aria-hidden="true">${ARROW}<span>drag the top one away</span></p>
    </div>`];
  },
};

/* one polaroid: the photo sits behind the drawn frame (polaroid.webp has a see-through hole),
   and the caption is written on the frame's strip */
function polaroid(h, attrs = "") {
  return `<figure class="pol" ${attrs}>
    <img class="pol-photo" src="${esc(h.img)}" alt="" decoding="async" draggable="false">
    <img class="pol-frame" src="assets/objects/polaroid.webp?v=2" alt="" draggable="false">
    <figcaption class="pol-cap"><b>${esc(h.title)}</b><span>${esc(h.note)}</span></figcaption>
  </figure>`;
}

/* ---------- The paper: one page per section ---------- */
const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

function paperHead(title, lede, note) {
  return `
  <header class="paper-head">
    <h1 id="paper-title">${esc(title)}</h1>
    ${note ? `<p class="paper-note" aria-hidden="true">${esc(note)}</p>` : ""}
    <p class="paper-lede">${lede}</p>
  </header>`;
}

function gallery(shots) {
  if (!shots || !shots.length) return "";
  const rest = shots.length - 1;
  return `<div class="gallery" data-rest="${rest}">${shots.map((s) => `
    <figure${s.fit === "contain" || s.pixel ? ' class="contain"' : ""}><img src="${s.src}" alt="${esc(s.alt)}" decoding="async"${s.pixel ? ' style="image-rendering: pixelated"' : ""}></figure>`).join("")}
  </div>`;
}

function caseStudy(c, section) {
  const meta = c.meta ? `<dl class="case-meta">${Object.entries(c.meta).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : "";
  const cols = [
    c.challenge ? `<div><h4>The challenge</h4><p>${esc(c.challenge)}</p></div>` : "",
    c.did ? `<div><h4>What I did</h4>${list(c.did)}</div>` : "",
  ].filter(Boolean);
  const link = c.link ? `<a class="btn" href="${esc(c.link.href)}" target="_blank" rel="noopener">${esc(c.link.text)}</a>` : "";
  const more = c.more ? `<a class="btn" href="#${c.more.panel}" data-panel="${c.more.panel}">${esc(c.more.text)}</a>` : "";
  return `
  <section class="case" id="${section}-${c.id}" data-sub="${esc(c.title)}" aria-labelledby="${section}-${c.id}-t">
    <header class="case-head">
      <h3 id="${section}-${c.id}-t">${esc(c.title)}</h3>
      ${c.pitch || c.kind ? `<p class="case-pitch">${esc(c.pitch || c.kind)}</p>` : ""}
    </header>
    ${meta}
    ${gallery(c.shots)}
    <p class="case-about">${esc(c.about)}</p>
    ${cols.length ? `<div class="case-cols${cols.length === 1 ? " one" : ""}">${cols.join("")}</div>` : ""}
    ${c.learned ? `<div class="case-learned"><h4>What I learned</h4>${c.learned.length > 1 ? list(c.learned) : `<p>${esc(c.learned[0])}</p>`}</div>` : ""}
    ${c.story ? `
    <div class="story">
      <div><h4>${esc(c.story.title)}</h4>${c.story.text.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      <figure><img src="${c.story.img}" alt="" decoding="async"><figcaption>${esc(c.story.cap)}</figcaption></figure>
    </div>` : ""}
    ${c.quote ? `<blockquote class="quote"><p>“${esc(c.quote.text)}”</p><footer>${esc(c.quote.by)}</footer></blockquote>` : ""}
    ${link || more ? `<p class="case-actions">${link}${more}</p>` : ""}
  </section>`;
}

const PAGES = {
  games() {
    return paperHead("Games",
      "Four games made in 2026, from a game jam entry to a solo build. Most of them try an unusual way to play: your voice, your breath, or somebody else's body.",
      "made at the Apple Developer Academy")
      + CONTENT.games.map((g) => caseStudy(g, "games")).join("");
  },

  content() {
    const c = CONTENT.content;
    return paperHead("Content",
      `I explain technology in plain words on TikTok as <a href="${CONTENT.tiktok}" target="_blank" rel="noopener">${esc(c.handle)}</a>. I started in February 2026 and grew the account to 6,000 followers in four months.`,
      "60 posts, around 60K views each")
      + `
      <section class="case" id="content-numbers" data-sub="The numbers" aria-labelledby="content-numbers-t">
        <h3 id="content-numbers-t">The numbers</h3>
        <p class="case-pitch">${esc(c.numbersFrom)}</p>
        <div class="numbers">${c.numbers.map((n) => `<div><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join("")}</div>
        <div class="screenshots">${[c.profileShot, c.analyticsShot].map((x) => `<figure><img src="${x.src}" alt="${esc(x.alt)}" decoding="async"></figure>`).join("")}</div>
        <p class="case-actions"><a class="btn btn-ink" href="${CONTENT.tiktok}" target="_blank" rel="noopener">Watch ${esc(c.handle)} on TikTok</a></p>
      </section>
      <section class="case" id="content-brands" data-sub="Brand work" aria-labelledby="content-brands-t">
        <h3 id="content-brands-t">Brand work</h3>
        <p class="case-about">I've made videos with three brands, tailored to an edu-tech audience, to raise awareness of their products and e-learning programmes.</p>
        <ul class="brands">${c.brands.map((b) => `<li><b>${esc(b.name)}</b><span>${esc(b.what)}</span></li>`).join("")}</ul>
      </section>
      <section class="case" id="content-ugc" data-sub="UGC creator" aria-labelledby="content-ugc-t">
        <h3 id="content-ugc-t">UGC creator</h3>
        <dl class="case-meta"><div><dt>Where</dt><dd>Find Me Creator</dd></div><div><dt>When</dt><dd>July 2026</dd></div><div><dt>Output</dt><dd>2 videos a day</dd></div><div><dt>Account</dt><dd>${esc(c.ugcHandle)}</dd></div></dl>
        <p class="case-about">Produced and uploaded two user-generated videos every day, on a consistent daily schedule.</p>
        <p class="case-actions"><a class="btn btn-ink" href="${CONTENT.ugcTiktok}" target="_blank" rel="noopener">Watch ${esc(c.ugcHandle)} on TikTok</a></p>
      </section>`;
  },

  code() {
    return paperHead("Code and work",
      "I've been writing front-end code professionally since 2020: four years at an ad-tech company in Australia, a contract in Singapore, and a React Native internship before that.",
      "started coding at 15")
      + CONTENT.work.map((w) => caseStudy(w, "code")).join("")
      + `<h2 class="paper-part">Side projects</h2>`
      + CONTENT.side.map((w) => caseStudy(w, "code")).join("")
      + `
      <section class="case" id="code-archive" data-sub="Archive" aria-labelledby="code-archive-t">
        <h3 id="code-archive-t">Archive</h3>
        <p class="case-pitch">School and early freelance projects, 2019 to 2021</p>
        <div class="archive">${CONTENT.archive.map((a) => `<figure><img src="${a.img}" alt="" decoding="async"><figcaption><b>${esc(a.title)}</b><span>${esc(a.meta)}</span></figcaption></figure>`).join("")}</div>
      </section>`;
  },

  books() {
    return paperHead("Books",
      "I wrote and published two children's short stories (cerpen) about kindness, generosity, and helping others. Writing them taught me to shape a meaningful message for children in an engaging way, and reader feedback showed me how a story can inspire others and bring them something of value.")
      + `<div class="covers" id="books-covers">${CONTENT.books.written.map((w, i) => `<figure style="--t:${i ? 2 : -2}deg"><img src="${w.cover}" alt="Cover of ${esc(w.title)}" decoding="async"></figure>`).join("")}</div>`;
  },

  hobbies() {
    return paperHead("Hobbies", "A few snapshots of what I do away from the desk.")
      + `<div class="polaroids">${CONTENT.hobbies.map((h, i) => polaroid(h, `style="--t:${[-3, 2, -1.5, 3][i % 4]}deg"`)).join("")}
      </div>`;
  },
};

function nextUp(name) {
  const next = ORDER[(ORDER.indexOf(name) + 1) % ORDER.length];
  const o = DESK.find((d) => d.panel === next && d.screens);
  // scrolling on past the end of the page moves on by itself (see "Scroll through the desk")
  const last = ORDER.indexOf(name) === ORDER.length - 1;
  return `
  <nav class="paper-next" aria-label="Keep reading">
    <button class="btn" data-close>Back to the desk</button>
    <a href="#${next}" data-panel="${next}"><span><small>Next up</small>${SECTION_NAMES[next]}</span><img src="${o.img}" alt=""></a>
  </nav>
  <p class="paper-pull" aria-hidden="true"><span>${last ? "keep scrolling to go back to the desk" : `keep scrolling for ${SECTION_NAMES[next].toLowerCase()}`}</span></p>`;
}

/* ---------- Render desk ---------- */
const desk = $("#desk");
const stage = $("#stage");
const sheet = $("#sheet");
const paper = $("#paper");
const rail = $("#rail");
const HERO = {}; // section name -> the object that opens it
const def = (obj) => DESK.find((d) => d.id === obj.dataset.obj);

function renderDesk() {
  DESK.forEach((o, i) => {
    const el = document.createElement(o.coffee ? "button" : "div");
    el.className = "obj" + (o.screens ? " live" : "") + (o.panel || o.coffee || o.tool ? "" : " is-deco") + (o.mobileHide ? " m-hide" : "");
    el.dataset.obj = o.id;
    el.style.cssText = `--x:${o.x}%;--y:${o.y}%;--w:${o.w}%;--r:${o.r}deg;--z:${o.z || 2};--delay:${0.15 + i * 0.07}s;--ratio:${o.ratio};`
      + (o.mobile ? `--order:${o.mobile.order};--mw:${o.mobile.mw || "80%"};${o.mobile.span ? "--mcol:1 / -1;" : ""}` : "");
    if (o.coffee) { el.type = "button"; el.dataset.coffee = ""; el.setAttribute("aria-label", "Cup of coffee. Drag it, then let go to spill it"); }
    if (o.tool) el.dataset.tool = "";

    const html = o.screens ? SCREENS[o.panel]() : [];
    // the screens come first and the drawing goes over them: whatever is drawn is always on top
    el.innerHTML = `
      <div class="art">
        ${(o.screens || []).map((s, n) => `<div class="screen${s.cls ? " " + s.cls : ""}" data-screen="${n}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%;${s.radius ? `border-radius:${s.radius};` : ""}${s.clip ? `clip-path:${s.clip};` : ""}"${s.inset ? ` data-inset="${s.inset}"` : ""}><div class="screen-in" inert>${html[n] || ""}</div></div>`).join("")}
        ${o.stack ? "" : `<img class="frame" src="${o.img}" alt="" draggable="false">`}
        ${o.liquid ? `<img class="swirl" src="${o.swirl}" alt="" draggable="false" style="left:${o.liquid.x}%;top:${o.liquid.y}%;width:${o.liquid.w}%;height:${o.liquid.h}%">` : ""}
        ${(o.buttons || []).map((b) => `<button class="ctl" data-ctl="${b.act}" aria-label="${{ up: "Previous screenshot", down: "Next screenshot", left: "Previous screenshot", right: "Next screenshot", a: "Next screenshot", b: "Previous screenshot" }[b.act]}" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%" inert></button>`).join("")}
      </div>
      ${o.hint ? `<p class="obj-hint" style="${o.hint.pos}" aria-hidden="true"><span>${esc(o.hint.text)}</span>${ARROW}</p>` : ""}
      ${o.panel ? `<button class="obj-hit" data-panel="${o.panel}" aria-label="Open the ${o.alt.toLowerCase()}: ${SECTION_NAMES[o.panel]}"></button>` : ""}
      ${o.tool ? `
        <button class="tool-end" type="button" data-end="erase" aria-label="Eraser end of the pencil. Drag it over a doodle to rub it out"></button>
        <button class="tool-end" type="button" data-end="draw" aria-label="Pencil tip. Drag it to doodle on the desk"></button>` : ""}
      ${o.label ? `<span class="label${o.flip ? " flip" : ""}" style="--lx:${o.lx}%;--ly:${o.ly}%;--lr:${o.lr || 0}deg">${o.flip ? ARROW : ""}<span>${esc(o.label)}${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</span></span>` : ""}`;
    stage.appendChild(el);
    if (o.panel && o.screens && !HERO[o.panel]) HERO[o.panel] = el;
  });
  showShot(0);
}

/* the section list on the left (a bar along the bottom on phones): the ID card first, then every section */
function renderRail() {
  rail.innerHTML = `
    <button class="rail-back" data-close><span class="long">Back to desk</span><span class="short">Desk</span></button>
    <ul class="rail-list" role="list">
      ${TOUR.map((p) => {
        const img = p === "card" ? "assets/id-photo.webp?v=2" : DESK.find((d) => d.panel === p && d.screens).img;
        return `<li data-rail="${p}"><a class="rail-link" href="#${p}" data-panel="${p}"><img src="${img}" alt=""><span>${SECTION_NAMES[p]}</span></a><ul class="rail-sub" role="list"></ul></li>`;
      }).join("")}
    </ul>`;
}
function renderRailSubs(name) {
  $$(".rail-sub", rail).forEach((u) => { u.innerHTML = ""; });
  const ul = rail.querySelector(`[data-rail="${name}"] .rail-sub`);
  ul.innerHTML = $$("[data-sub]", paper).map((s) => `<li><a href="#${name}" data-jump="${s.id}" aria-current="false">${esc(s.dataset.sub)}</a></li>`).join("");
}
function syncRail() {
  $$(".rail-link", rail).forEach((a) => {
    if (a.dataset.panel === current) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}

/* ---------- Geometry ----------
   Everything is measured in the desk's own, un-zoomed coordinates (offsetLeft/Top),
   so it doesn't matter where the camera is when we measure. */
function deskOffset(el) {
  let x = 0, y = 0;
  for (let n = el; n && n !== desk; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
  return { x, y };
}
function objAngle(obj) {
  const m = getComputedStyle(obj).transform;
  if (!m || m === "none") return 0;
  const [a, b] = m.slice(7, -1).split(",").map(parseFloat);
  return Math.atan2(b, a);
}
/* centre (desk coords) and size of the part of the drawing the header frames */
function region(obj) {
  const o = def(obj), art = obj.querySelector(".art");
  const f = (isMobile() && o.mhead) || o.head || { x: 0, y: 0, w: 1, h: 1 };
  const d = deskOffset(obj);
  const cx0 = d.x + obj.offsetWidth / 2, cy0 = d.y + obj.offsetHeight / 2;
  const vx = art.offsetLeft + (f.x + f.w / 2) * art.offsetWidth - obj.offsetWidth / 2;
  const vy = art.offsetTop + (f.y + f.h / 2) * art.offsetHeight - obj.offsetHeight / 2;
  const t = objAngle(obj);
  return {
    cx: cx0 + vx * Math.cos(t) - vy * Math.sin(t),
    cy: cy0 + vx * Math.sin(t) + vy * Math.cos(t),
    w: art.offsetWidth * f.w, h: art.offsetHeight * f.h, deg: (t * 180) / Math.PI,
  };
}
const railWidth = () => (isMobile() ? 0 : innerWidth >= 1100 ? 248 : 96);
const headHeight = () => (isMobile() ? Math.round(innerHeight * 0.42) : Math.round(Math.min(Math.max(innerHeight * 0.56, 330), 640)));
/* the box the opened object is framed in: the top of the screen, above the paper */
function viewport() {
  const m = isMobile(), side = railWidth(), top = m ? 14 : 30, gap = m ? 20 : 30;
  const w = Math.min(innerWidth - side - (m ? 24 : 96), 900);
  return { x: side + (innerWidth - side - w) / 2, y: top, w, h: headHeight() - top - gap };
}
const zoomFor = (r) => { const v = viewport(); return Math.min(v.w / r.w, v.h / r.h); };

/* The ID card is laid out in real pixels, so on smaller screens it takes up more of the desk.
   Keep the book that sits under it just clear of it. */
function fitDesk() {
  const card = $(".idcard"), book = stage.querySelector('[data-obj="notebook"]');
  if (!card || !book || isMobile()) return;
  const y = DESK.find((o) => o.id === "notebook").y;
  const cardBottom = ((card.offsetTop + card.offsetHeight) / stage.offsetHeight) * 100;
  book.style.setProperty("--y", Math.max(y, cardBottom + 4.5).toFixed(2) + "%");
}

/* Lay each screen's content out at exactly the size it will have once the object is the header,
   then shrink it onto the drawing. Opened, it's back at 1:1: sharp and readable. */
function layoutScreens() {
  root.style.setProperty("--head", headHeight() + "px");
  root.style.setProperty("--rail", railWidth() + "px");
  $$(".obj.live", stage).forEach((obj) => {
    const z = zoomFor(region(obj));
    obj.style.setProperty("--k", (1 / z).toFixed(4)); // a note beside it (.obj-hint) is sized by this
    obj.querySelectorAll(".screen").forEach((s) => {
      const inner = s.firstElementChild, w = s.offsetWidth, h = s.offsetHeight;
      inner.style.width = w * z + "px";
      inner.style.height = h * z + "px";
      inner.style.transform = `scale(${1 / z})`;
      // a slanted screen: keep the content clear of the clipped sides
      // a slanted screen: the content fills it, and CSS keeps text clear of the slanted sides
      const [l = 0, r = 0] = (s.dataset.inset || "").split(",").map(Number);
      inner.style.setProperty("--inset-l", l * w * z + "px");
      inner.style.setProperty("--inset-r", r * w * z + "px");
    });
  });
}

/* ---------- Camera ----------
   The whole desk is one big layer. The camera is a transform on it:
   move the framed part to the header, undo the object's tilt, and scale up. */
let cam = { ox: 0, oy: 0, dx: 0, dy: 0, r: 0, z: 1 };
const camCSS = (c) => `translate(${c.dx}px, ${c.dy}px) rotate(${c.r}deg) scale(${c.z})`;

/* same picture, expressed around a different pivot (so switching pivots doesn't jump) */
function repivot(c, ox, oy) {
  const t = (c.r * Math.PI) / 180, vx = ox - c.ox, vy = oy - c.oy;
  return {
    ox, oy, r: c.r, z: c.z,
    dx: c.ox - ox + c.dx + c.z * (vx * Math.cos(t) - vy * Math.sin(t)),
    dy: c.oy - oy + c.dy + c.z * (vx * Math.sin(t) + vy * Math.cos(t)),
  };
}
function shotFor(obj) {
  const r = region(obj), v = viewport();
  const ox = desk.offsetLeft - scrollX, oy = desk.offsetTop - scrollY;
  return { ox: r.cx, oy: r.cy, dx: v.x + v.w / 2 - ox - r.cx, dy: v.y + v.h / 2 - oy - r.cy, r: -r.deg, z: zoomFor(r) };
}
/* the ID card has no page, so it isn't framed above the paper: it's zoomed into the middle of the
   space to the right of the section list */
function cardShot() {
  const card = HERO.card, d = deskOffset(card), w = card.offsetWidth, h = card.offsetHeight;
  const cx = d.x + w / 2, cy = d.y + h / 2, side = railWidth();
  const z = Math.min((innerWidth - side - 160) / w, (innerHeight - 128) / h, 2.2);
  const ox = desk.offsetLeft - scrollX, oy = desk.offsetTop - scrollY;
  return { ox: cx, oy: cy, dx: side + (innerWidth - side) / 2 - ox - cx, dy: innerHeight * 0.5 - oy - cy, r: -(objAngle(card) * 180) / Math.PI, z };
}
const shotOf = (name) => (name === "card" ? cardShot() : shotFor(HERO[name]));

async function moveCamera(next, kind) {
  const from = repivot(cam, next.ox, next.oy);
  desk.style.transformOrigin = `${next.ox}px ${next.oy}px`;
  desk.style.transform = camCSS(next);
  cam = next;
  if (reduceMotion || kind === "jump") return;
  const frames = [{ transform: camCSS(from) }];
  if (kind === "pan") { // pull back a little mid-way, like a camera moving across the desk
    frames.push({ offset: 0.5, transform: camCSS({ dx: (from.dx + next.dx) / 2, dy: (from.dy + next.dy) / 2, r: (from.r + next.r) / 2, z: Math.min(from.z, next.z) * 0.62 }) });
  }
  frames.push({ transform: camCSS(next) });
  const dur = { in: 900, out: 750, pan: 1100 }[kind] || 800;
  const anim = desk.animate(frames, { duration: dur, easing: "cubic-bezier(.65,0,.25,1)" });
  // a hidden tab can hold an animation back; don't let that lock the page
  await Promise.race([anim.finished.catch(() => {}), new Promise((r) => setTimeout(r, dur + 250))]);
}

/* ---------- Open / close ---------- */
let current = null, opener = null, busy = false;

function setFocus(obj) {
  stage.querySelectorAll(":scope > *").forEach((el) => {
    const on = el === obj;
    el.classList.toggle("is-focus", on);
    if (obj) el.toggleAttribute("inert", !on); else el.removeAttribute("inert");
  });
  stage.querySelectorAll(".screen-in, .ctl").forEach((el) => el.toggleAttribute("inert", !obj || !obj.contains(el)));
}

function renderPaper(name) {
  paper.innerHTML = PAGES[name]() + nextUp(name);
  paper.dataset.section = name;
  sheet.scrollTop = 0;
  renderRailSubs(name);
  spy();
}

/* Put the page away before the camera moves on. It may be scrolled far down, so sliding it down
   wouldn't clear the screen (a scrolled page still covers it all): it fades out where it is, then,
   unseen, drops back below the screen and to the top, ready to slide up with the next page. */
async function hidePaper() {
  root.classList.add("is-leaving");
  await wait(260);
  paper.style.transition = "none";
  root.classList.remove("is-reading", "is-leaving");
  sheet.scrollTop = 0;
  void paper.offsetWidth; // apply the drop now, without a transition
  paper.style.transition = "";
}

async function openPanel(name, { from, instant } = {}) {
  const obj = HERO[name], card = name === "card";
  if (!obj || busy || name === current) return;
  if (card && isMobile()) return; // on a phone the card is already full width
  busy = true;
  const switching = !!current;
  const kind = instant ? "jump" : switching ? "pan" : "in";
  if (!switching) opener = from || null;
  if (switching && !instant && root.classList.contains("is-reading")) await hidePaper();
  current = name;
  root.classList.add("is-zoomed");
  root.classList.toggle("is-card", card);
  setFocus(obj);
  syncRail();
  if (card) { // just the zoom: no page (the list on the left has nothing under it)
    $$(".rail-sub", rail).forEach((u) => { u.innerHTML = ""; });
    document.title = "Aulia Agustina, Aulia's Desk";
    await moveCamera(cardShot(), kind);
    obj.focus({ preventScroll: true });
    busy = false;
    return;
  }
  renderPaper(name);
  document.title = `${SECTION_NAMES[name]}, Aulia's Desk`;
  const moving = moveCamera(shotFor(obj), kind);
  if (kind !== "jump") await wait(kind === "in" ? 420 : 560);
  root.classList.add("is-reading"); // the paper slides up
  await moving;
  paper.focus({ preventScroll: true });
  busy = false;
}

async function closePanel() {
  if (!current || busy) return;
  busy = true;
  const obj = HERO[current];
  current = null;
  if (root.classList.contains("is-reading")) hidePaper(); // fades while the camera pulls back
  syncRail();
  setFocus(null);
  root.classList.remove("is-zoomed", "is-card");
  document.title = "Aulia's Desk";
  await moveCamera({ ox: cam.ox, oy: cam.oy, dx: 0, dy: 0, r: 0, z: 1 }, "out");
  desk.style.transform = "";
  busy = false;
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  const back = opener && document.contains(opener) && !opener.closest("[inert]") ? opener : obj.querySelector(".obj-hit");
  back && back.focus({ preventScroll: true });
  opener = null;
}

/* open from a click: a new history entry from the desk, a replaced one when moving between sections */
function go(name, from) {
  if (busy) return;
  if (name === current) { sheet.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); return; }
  history[current ? "replaceState" : "pushState"](null, "", "#" + name);
  openPanel(name, { from });
}

/* ---------- Reading: scroll the paper, follow along on the left ---------- */
function jumpTo(id) {
  const el = document.getElementById(id);
  if (!el || !current) return;
  const top = el.getBoundingClientRect().top + sheet.scrollTop - (isMobile() ? 18 : 36);
  sheet.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
}

let spyId = null;
function spy() {
  const subs = $$("[data-sub]", paper);
  let cur = null;
  const line = innerHeight * 0.45;
  for (const s of subs) if (s.getBoundingClientRect().top <= line) cur = s;
  if (subs.length && sheet.scrollTop > 40 && sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 4) cur = subs[subs.length - 1];
  const id = cur ? cur.id : null;
  if (id === spyId) return;
  spyId = id;
  $$(".rail-sub a", rail).forEach((a) => a.setAttribute("aria-current", String(a.dataset.jump === id)));
  if (current === "games" && id) {
    const i = CONTENT.games.findIndex((g) => "games-" + g.id === id);
    if (i >= 0 && SHOTS[shotIndex].gi !== i) showShot(SHOTS.findIndex((x) => x.gi === i));
  }
}

let scrollRaf = 0;
sheet.addEventListener("scroll", () => {
  if (!current || scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0;
    if (!current) return;
    spy();
  });
}, { passive: true });

/* the header is see-through to clicks (so its screen and buttons work),
   so a wheel or swipe over it is passed on to the paper */
addEventListener("wheel", (e) => {
  if (!current || current === "card" || contact.open || e.ctrlKey || e.target.closest(".paper, .rail")) return;
  sheet.scrollBy({ top: e.deltaY * (e.deltaMode === 1 ? 16 : 1) });
}, { passive: true });
let touchY = null;
addEventListener("touchstart", (e) => { touchY = current && current !== "card" && !contact.open && !e.target.closest(".paper, .rail, .pile .is-top") ? e.touches[0].clientY : null; }, { passive: true });
addEventListener("touchmove", (e) => {
  if (touchY === null) return;
  const y = e.touches[0].clientY;
  sheet.scrollTop += touchY - y;
  touchY = y;
}, { passive: true });
addEventListener("touchend", () => { touchY = null; });

/* ---------- Scroll through the desk (desktop) ----------
   For anyone who'd rather not click: on the desk, scroll down and the camera zooms in on the ID card,
   then on to each section in TOUR order. At the end of a page, keep scrolling and the camera moves on
   to the next one (after the last, back to the desk); at the top of a page, keep scrolling up to go
   back one. The card has no page, so a short scroll is enough to leave it either way.
   It only counts once the scroll that brought you to the edge has stopped (armed), so a fast fling
   to the bottom of a page never skips past the next one by accident. */
const PULL = 320; // how far to keep scrolling past the end of a page, in wheel pixels
let pullDown = 0, pullUp = 0, armed = { down: true, up: false }, armTimer = 0;
function atEdges() {
  if (current === "card") return { top: true, bottom: true };
  if (!current) return { top: true, bottom: true }; // the desk itself never scrolls (on a computer)
  return { top: sheet.scrollTop < 2, bottom: sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 2 };
}
function setPull(down, up = 0) {
  pullDown = down; pullUp = up;
  const cue = $(".paper-pull", paper);
  if (cue) cue.style.setProperty("--pull", Math.min(1, down / PULL).toFixed(3));
}
function stepSection(dir) {
  armed = { down: false, up: false };
  setPull(0);
  const n = (current ? TOUR.indexOf(current) : -1) + dir;
  if (n < 0 || n >= TOUR.length) closePanel(); else go(TOUR[n]);
}
addEventListener("wheel", (e) => {
  if (isMobile() || contact.open || e.ctrlKey || e.target.closest(".rail")) return;
  clearTimeout(armTimer);
  armTimer = setTimeout(() => { // the scroll has stopped: whichever edge we're resting at can be pulled past
    const ed = atEdges();
    armed = { down: ed.bottom, up: ed.top && !!current };
    if (!busy) setPull(0);
  }, 220);
  if (busy) { setPull(0); return; }
  const dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1), ed = atEdges();
  const need = !current ? 40 : current === "card" ? 60 : PULL; // no page to read: a short scroll moves on
  if (dy > 0 && ed.bottom && armed.down) {
    setPull(pullDown + dy);
    if (pullDown >= need) stepSection(1);
  } else if (dy < 0 && ed.top && armed.up) {
    setPull(0, pullUp - dy);
    if (pullUp >= need) stepSection(-1);
  } else if (dy) setPull(0);
}, { passive: true });

/* ---------- Games (the console screen) ----------
   A slideshow of every game's screenshots. It moves on by itself (not with reduced motion);
   the d-pad and arrow keys flip through it, A or a click on the screen reads about that game. */
let shotIndex = 0, shotTimer = 0;
function showShot(n) {
  const screen = HERO.games && HERO.games.querySelector("[data-game-screen]");
  if (!screen) return;
  shotIndex = (n + SHOTS.length) % SHOTS.length;
  screen.querySelectorAll(".gs-shot").forEach((img, k) => img.classList.toggle("on", k === shotIndex));
  clearTimeout(shotTimer);
  if (!reduceMotion) shotTimer = setTimeout(() => showShot(shotIndex + 1), 3500);
}
const readShownGame = () => jumpTo("games-" + CONTENT.games[SHOTS[shotIndex].gi].id);

/* ---------- Hobbies (the pile of polaroids) ----------
   pileOrder[0] is the card on top. Opened, drag the top card off the pile and it slides back in
   underneath; a click, Enter or the right arrow does the same. The left arrow brings the last one back.
   POSES: where each card lies, from the top of the pile down: x and y in % of a card, then degrees */
const POSES = [[0, 0, 0], [-23, 6, -10], [23, 9, 9], [-7, -8, -5], [13, -6, 6], [-4, 4, 3], [5, 2, -3], [0, 3, 2]];
let pileOrder = CONTENT.hobbies.map((_, i) => i), pileDrag = null, pileBusy = false;
const pile = () => HERO.hobbies && HERO.hobbies.querySelector("[data-pile]");
const pileCards = () => $$("[data-card]", pile());

function layPile(instant) {
  const cards = pileCards(), n = cards.length;
  pileOrder.forEach((ci, k) => {
    const c = cards[ci], [x, y, r] = POSES[Math.min(k, POSES.length - 1)], h = CONTENT.hobbies[ci];
    c.style.transition = instant ? "none" : "";
    c.style.zIndex = n - k;
    c.style.transform = `translate(${x}%, ${y}%) rotate(${r}deg)`;
    c.classList.toggle("is-top", !k);
    if (k) { c.removeAttribute("tabindex"); c.removeAttribute("role"); c.removeAttribute("aria-label"); }
    else {
      c.tabIndex = 0; c.setAttribute("role", "button");
      c.setAttribute("aria-label", `${h.title}: ${h.note}. Photo ${ci + 1} of ${n}. Press Enter for the next one`);
    }
  });
}

async function pileStep(dir, drag) {
  if (pileBusy) return;
  pileBusy = true;
  play("slide", { volume: 0.7, rate: rand(0.94, 1.08) }); // paper sliding over paper
  const cards = pileCards();
  if (dir > 0) { // off the top, then back in at the bottom
    const top = cards[pileOrder[0]], side = drag && drag.dx < 0 ? -1 : 1;
    top.style.transition = "transform .26s cubic-bezier(.4, 0, 1, 1)";
    top.style.transform = `translate(${side * 120}%, ${drag ? drag.dy : 0}px) rotate(${side * 16}deg)`;
    await wait(240);
    pileOrder.push(pileOrder.shift());
  } else { // the bottom one comes back from the side, onto the top
    pileOrder.unshift(pileOrder.pop());
    const c = cards[pileOrder[0]];
    c.style.transition = "none";
    c.style.zIndex = cards.length + 1;
    c.style.transform = "translate(-120%, 0) rotate(-16deg)";
    void c.offsetWidth;
  }
  layPile();
  pile().classList.add("is-used");
  const h = CONTENT.hobbies[pileOrder[0]];
  $("[data-pile-live]", pile()).textContent = `${h.title}: ${h.note}`;
  await wait(200);
  pileBusy = false;
}

function initPile() {
  const p = pile();
  if (!p) return;
  layPile(true);
  p.addEventListener("pointerdown", (e) => {
    const card = e.target.closest(".pol.is-top");
    if (!card || current !== "hobbies" || pileBusy || e.button !== 0) return;
    e.preventDefault();
    card.setPointerCapture(e.pointerId);
    // the pile is laid out at its opened size, so this is ~1; it keeps the card under the pointer if not
    const inner = p.parentElement, k = inner.offsetWidth / inner.getBoundingClientRect().width;
    pileDrag = { card, x: e.clientX, y: e.clientY, k, dx: 0, dy: 0, vx: 0, t: performance.now() };
    card.style.transition = "none";
    card.classList.add("is-dragged");
  });
  p.addEventListener("pointermove", (e) => {
    const d = pileDrag;
    if (!d) return;
    const now = performance.now(), dx = (e.clientX - d.x) * d.k, dy = (e.clientY - d.y) * d.k;
    d.vx = (dx - d.dx) / Math.max(1, now - d.t); d.t = now; d.dx = dx; d.dy = dy;
    d.card.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 0.05}deg)`;
  });
  const up = (e) => {
    const d = pileDrag;
    if (!d) return;
    pileDrag = null;
    d.card.classList.remove("is-dragged");
    if (e.type === "pointercancel") { layPile(); return; }
    const far = Math.abs(d.dx) > d.card.offsetWidth * 0.3 || Math.abs(d.vx) > 0.6;
    if (Math.hypot(d.dx, d.dy) < 6) pileStep(1); // a click
    else if (far) pileStep(1, d);
    else layPile(); // not far enough: it goes back on the pile
  };
  p.addEventListener("pointerup", up);
  p.addEventListener("pointercancel", up);
  p.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest(".pol.is-top")) { e.preventDefault(); pileStep(1); }
  });
}

/* ---------- Sounds ----------
   Short sounds in assets/sounds (from New assets/*.wav): the coffee hitting something, the pencil
   scratching (and its eraser rubbing), electronics shorting out, a polaroid sliding off the pile, and the console's buttons. They're played with Web Audio, so they start at once and
   can overlap. Browsers only allow sound after a click or a key press, so the player starts on the
   first one; the files are fetched right away so they're ready by then. */
const SOUNDS = {
  spill: "assets/sounds/spill.mp3", glitch: "assets/sounds/glitch.mp3", pencil: "assets/sounds/pencil.wav",
  slide: "assets/sounds/slide.mp3", click: "assets/sounds/click.mp3", eraser: "assets/sounds/eraser.wav",
};
const AudioCtx = window.AudioContext || window.webkitAudioContext;
const sfxData = {}, sfx = {};
let actx = null;
if (AudioCtx) Object.entries(SOUNDS).forEach(([k, url]) => { sfxData[k] = fetch(url).then((r) => r.arrayBuffer()).catch(() => null); });
function startAudio() {
  if (actx || !AudioCtx) return;
  actx = new AudioCtx();
  Object.entries(sfxData).forEach(([k, data]) => data.then((b) => b && actx.decodeAudioData(b)).then((buf) => { if (buf) sfx[k] = buf; }).catch(() => {}));
}
addEventListener("pointerdown", startAudio, true);
addEventListener("keydown", startAudio, true);
/* play a sound; returns its gain (volume) so it can be changed or faded while it plays */
function play(name, { volume = 1, rate = 1, delay = 0 } = {}) {
  if (!actx || !sfx[name]) return null;
  if (actx.state === "suspended") actx.resume();
  const src = actx.createBufferSource(), gain = actx.createGain();
  src.buffer = sfx[name];
  src.playbackRate.value = rate;
  gain.gain.value = volume;
  src.connect(gain).connect(actx.destination);
  src.start(actx.currentTime + delay);
  gain.src = src;
  return gain;
}
function fadeOut(gain, s = 0.06) {
  if (!gain) return;
  gain.gain.setTargetAtTime(0, actx.currentTime, s / 3);
  gain.src.stop(actx.currentTime + s);
}

/* ---------- Coffee ----------
   Drag the cup and it tilts the way you move it. Let go and it spills on whatever is underneath:
   electronics glitch, the phone (water-resistant) just gets coffee on its screen, paper gets a stain,
   the bare desk gets a puddle. Click the empty glass for a refill. */
/* Things on the desk talk back: a speech bubble pops up right by the thing that's speaking (above it,
   or below it if it's at the top of the window), its tail pointing at it, and goes after a moment.
   who: the element that's talking (the object, the ID card, or the cup).
   It's also read out (role="status"), so the words say who's talking. */
let bubble, bubbleTimer;
function say(who, text) {
  if (!bubble) {
    bubble = document.createElement("p");
    bubble.className = "bubble";
    bubble.setAttribute("role", "status");
    document.body.appendChild(bubble);
  }
  bubble.textContent = text;
  bubble.classList.remove("is-on");
  const r = who.getBoundingClientRect(), w = bubble.offsetWidth, h = bubble.offsetHeight, gap = 16;
  const ax = Math.max(12, Math.min(innerWidth - 12, r.left + r.width / 2));
  const left = Math.max(12, Math.min(innerWidth - w - 12, ax - w / 2));
  // the tail reaches a little onto the thing, like a comic; no room above it: the bubble goes below
  const top = r.top + Math.min(40, r.height * 0.12), bottom = r.bottom - Math.min(40, r.height * 0.12);
  const below = top - h - gap < 12;
  bubble.classList.toggle("below", below);
  bubble.style.left = left + "px";
  bubble.style.top = (below ? Math.min(bottom + gap, innerHeight - h - 12) : top - h - gap) + "px";
  bubble.style.setProperty("--tail", Math.max(22, Math.min(w - 22, ax - left)) + "px");
  void bubble.offsetWidth; // so it pops again when one thing says something right after another
  bubble.classList.add("is-on");
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => bubble.classList.remove("is-on"), 2600);
}
const rand = (a, b) => a + Math.random() * (b - a);
let cup, cupDef, cupFull = true, cupPos, held = null, justDragged = false, pouring = false;
let cupDir = { x: 0.55, y: 0.83 }; // the way it last moved: it tips (and spills) that way

function initCoffee() {
  cup = stage.querySelector("[data-coffee]");
  if (!cup) return;
  cupDef = DESK.find((d) => d.coffee);
  cupPos = { x: cupDef.x, y: cupDef.y };
  new Image().src = cupDef.empty; // preload so the swap is instant

  cup.addEventListener("pointerdown", (e) => {
    if (current || isMobile() || e.button !== 0 || pouring) return;
    const r = stage.getBoundingClientRect();
    held = { sx: e.clientX, sy: e.clientY, x0: cupPos.x, y0: cupPos.y, sw: r.width, sh: r.height, moved: false, vx: 0, vy: 0, t: e.timeStamp, lx: e.clientX, ly: e.clientY };
    cup.setPointerCapture(e.pointerId);
  });
  cup.addEventListener("pointermove", (e) => {
    if (!held) return;
    const dx = e.clientX - held.sx, dy = e.clientY - held.sy;
    if (!held.moved && Math.hypot(dx, dy) < 4) return;
    if (!held.moved) { held.moved = true; cup.classList.add("is-held"); tiltLoop(); }
    const hPct = (cupDef.w * 1.6) / cupDef.ratio; // cup height in % of the 16:10 stage
    cupPos.x = Math.max(-2, Math.min(100 - cupDef.w + 2, held.x0 + (dx / held.sw) * 100));
    cupPos.y = Math.max(-2, Math.min(100 - hPct + 2, held.y0 + (dy / held.sh) * 100));
    cup.style.setProperty("--x", cupPos.x + "%");
    cup.style.setProperty("--y", cupPos.y + "%");
    // smoothed speed, px per ms
    const dt = Math.max(8, e.timeStamp - held.t);
    held.vx = held.vx * 0.6 + ((e.clientX - held.lx) / dt) * 0.4;
    held.vy = held.vy * 0.6 + ((e.clientY - held.ly) / dt) * 0.4;
    held.t = e.timeStamp; held.lx = e.clientX; held.ly = e.clientY;
    const sp = Math.hypot(held.vx, held.vy);
    if (sp > 0.08) cupDir = { x: held.vx / sp, y: held.vy / sp };
  });
  const drop = (e) => {
    if (!held) return;
    const moved = held.moved;
    justDragged = moved;
    held = null;
    cup.classList.remove("is-held");
    if (moved && cupFull && e.type === "pointerup") pour();
    else setTilt(0, 0);
  };
  cup.addEventListener("pointerup", drop);
  cup.addEventListener("pointercancel", drop);
  cup.addEventListener("click", (e) => {
    if (justDragged) { justDragged = false; return; }
    if (pouring) return;
    if (!cupFull) { refill(); return; }
    if (e.detail === 0) { pour(); return; } // keyboard: Enter tips it over where it stands
    wobble(cup);
    say(cup, "I'm hot! Careful where you put me down.");
  });
}
function wobble(el) { el.classList.remove("wobble"); void el.offsetWidth; el.classList.add("wobble"); }

/* tilt: rotate the cup towards a direction on screen (the cup itself is turned by its r) */
function setTilt(deg, sx = 0, sy = 0) {
  const a = (-cupDef.r * Math.PI) / 180;
  const ux = cupDir.x * Math.cos(a) - cupDir.y * Math.sin(a), uy = cupDir.x * Math.sin(a) + cupDir.y * Math.cos(a);
  cup.style.setProperty("--tilt-x", (-uy * deg).toFixed(2) + "deg");
  cup.style.setProperty("--tilt-y", (ux * deg).toFixed(2) + "deg");
  cup.style.setProperty("--slosh-x", sx.toFixed(2) + "%");
  cup.style.setProperty("--slosh-y", sy.toFixed(2) + "%");
}
function tiltLoop() {
  if (!held) return;
  held.vx *= 0.88; held.vy *= 0.88; // ease back when the hand stops
  const sp = Math.min(1.6, Math.hypot(held.vx, held.vy));
  // always a little tipped while carried, more the faster it goes; the coffee sloshes back
  setTilt(9 + sp * 17, Math.max(-9, Math.min(9, -held.vx * 7)), Math.max(-9, Math.min(9, -held.vy * 7)));
  requestAnimationFrame(tiltLoop);
}

/* The cup tips over downwards (towards the bottom of the screen), leaning a little the way it last
   moved, and the coffee lands just below it, at its bottom rim. Measured from the cup itself, not from
   where the pointer holds it (grab it by the edge and that's half a cup away). */
function pour() {
  pouring = true;
  cup.classList.add("is-pouring");
  const lean = cupDir.x * 0.35, n = Math.hypot(lean, 1);
  cupDir = { x: lean / n, y: 1 / n };
  setTilt(52, cupDir.x * 10, cupDir.y * 10);
  const r = cup.getBoundingClientRect();
  const c = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
  const lip = { x: c.x + cupDir.x * c.w * 0.45, y: c.y + cupDir.y * c.h * 0.45 };
  setTimeout(() => {
    play("spill", { volume: 0.8, rate: rand(0.95, 1.05) });
    spillAt(lip, c);
    cupFull = false;
    cup.classList.add("is-empty");
    cup.querySelector(".frame").src = cupDef.empty;
    cup.setAttribute("aria-label", "Empty coffee glass. Click for a refill");
    setTimeout(() => { cup.classList.remove("is-pouring"); setTilt(0); pouring = false; }, reduceMotion ? 0 : 320);
  }, reduceMotion ? 0 : 260);
}
function refill() {
  cupFull = true;
  cup.classList.remove("is-empty");
  cup.querySelector(".frame").src = cupDef.img;
  cup.setAttribute("aria-label", "Cup of coffee. Drag it, then let go to spill it");
  wobble(cup);
  say(cup, "Refilled. Please don't spill me this time.");
}

/* the topmost thing on the desk at a point on the screen (the pencil and the labels don't count:
   the coffee runs past them onto what's underneath) */
function objAt(x, y) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (cup.contains(el) || el.closest(".label, [data-tool]")) continue;
    const o = el.closest(".stage > .obj, .stage > .idcard");
    if (o) return o;
  }
  return null;
}
/* What's under the spill. Not one point: the rim (where it pours, counts most), the middle of the
   cup and four points around it each vote for what they're over. Anything the rim alone, or the
   middle and one more point, lands on gets the coffee; the bare desk only when nothing does. */
function spillAt(lip, c) {
  const pts = [[lip.x, lip.y, 3], [c.x, c.y, 2]];
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => pts.push([c.x + a * c.w * 0.28, c.y + b * c.h * 0.28, 1]));
  const votes = new Map();
  pts.forEach((p) => { const o = objAt(p[0], p[1]); p.push(o); if (o) votes.set(o, (votes.get(o) || 0) + p[2]); });
  let target = null, best = 0;
  votes.forEach((v, o) => { if (v > best) { best = v; target = o; } });
  if (best < 3) target = null;
  // where it lands: the rim if that's on the target, else the middle of the points that are
  let x = lip.x, y = lip.y;
  if (target && pts[0][3] !== target) {
    const on = pts.filter((p) => p[3] === target);
    x = on.reduce((t, p) => t + p[0], 0) / on.length;
    y = on.reduce((t, p) => t + p[1], 0) / on.length;
  }
  const id = target ? (target.classList.contains("idcard") ? "idcard" : target.dataset.obj) : null;
  if (!target) { puddle(x, y); return; }
  if (id === "phone") { splashPhone(target, x, y); say(target, "I'm water-resistant. Just sticky now."); return; }
  stain(target, x, y);
  if (id === "laptop" || id === "console") { // the coffee lands first; a moment later, as it soaks in, the screen goes
    setTimeout(() => { short(target); say(target, id === "laptop" ? "Bzzt. I did not like that." : "Game over. For me."); }, reduceMotion ? 0 : 650);
    return;
  }
  say(target, { notebook: "My pages will never be the same.", polaroid: "Great, I'm vintage now.", idcard: "Well, now I have character." }[id] || "Oops.");
}

/* a point on the screen, in % of an element's own (unrotated) box */
function localPoint(el, x, y) {
  const r = el.getBoundingClientRect(), t = -objAngle(el);
  const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
  return {
    x: ((dx * Math.cos(t) - dy * Math.sin(t)) / el.offsetWidth + 0.5) * 100,
    y: ((dx * Math.sin(t) + dy * Math.cos(t)) / el.offsetHeight + 0.5) * 100,
  };
}
function keepLast(box, sel, n) { const all = box.querySelectorAll(sel); if (all.length > n) all[0].remove(); }

/* a puddle on the bare desk */
function puddle(x, y) {
  const r = stage.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = "spill";
  el.setAttribute("aria-hidden", "true");
  el.style.cssText = `left:${((x - r.left) / r.width) * 100}%;top:${((y - r.top) / r.height) * 100}%;--rot:${Math.round((Math.atan2(cupDir.y, cupDir.x) * 180) / Math.PI)}deg`;
  el.innerHTML = "<i></i>";
  stage.appendChild(el);
  keepLast(stage, ":scope > .spill", 5);
  const n = stage.querySelectorAll(":scope > .spill").length;
  // the cup owns up to it
  say(cup, ["Oops.", "Nobody saw that.", "I was cup number three anyway.", "The desk is fine. Mostly."][n - 1] || "Oops.");
}

/* a coffee stain soaked into paper (or the case of a laptop or console) */
function stain(target, x, y) {
  const host = target.classList.contains("idcard") ? target : target.querySelector(".art");
  let box = host.querySelector(":scope > .stains");
  if (!box) { box = document.createElement("div"); box.className = "stains"; box.setAttribute("aria-hidden", "true"); host.appendChild(box); }
  // kept a little inside the object, so a stain near its edge isn't cut off by the edge of its box
  const p = localPoint(target, x, y), keep = (v) => Math.max(14, Math.min(86, v));
  p.x = keep(p.x); p.y = keep(p.y);
  const s = document.createElement("span");
  s.className = "stain";
  s.style.cssText = `left:${p.x}%;top:${p.y}%;--rot:${Math.round(rand(0, 360))}deg;--s:${rand(0.85, 1.25).toFixed(2)}`;
  box.appendChild(s);
  keepLast(box, ".stain", 4);
}

/* the phone: wet coffee splashes (the coffee drawing) running down the screen, but it keeps working */
function splashPhone(phone, x, y) {
  const o = def(phone), sc = o.screens[0], screen = phone.querySelector(".screen");
  const p = localPoint(phone, x, y);
  const cx = Math.max(0.2, Math.min(0.8, (p.x - sc.x) / sc.w)) * 100, cy = Math.max(0.12, Math.min(0.7, (p.y - sc.y) / sc.h)) * 100;
  const el = document.createElement("div");
  el.className = "wet";
  el.setAttribute("aria-hidden", "true");
  // one big splash with drips where it landed, plus a smaller one or two thrown off to the side
  const parts = [{ drip: true, dx: 0, dy: 0, w: rand(62, 74), rot: rand(-8, 8) }];
  parts.push({ drip: Math.random() < 0.5, dx: rand(-30, 30), dy: rand(-12, 16), w: rand(30, 40), rot: rand(-15, 15) });
  if (Math.random() < 0.6) parts.push({ drip: false, dx: rand(-34, 34), dy: rand(-16, 20), w: rand(16, 24), rot: rand(0, 360) });
  el.innerHTML = parts.map((s, i) =>
    `<i class="${s.drip ? "drip" : ""}" style="left:${cx + s.dx}%;top:${cy + s.dy}%;--w:${s.w}%;--rot:${s.rot.toFixed(1)}deg;animation-delay:${i * 0.06}s${s.drip ? `, ${0.4 + i * 0.06}s` : ""}"></i>`).join("");
  screen.appendChild(el);
  keepLast(screen, ".wet", 3);
}

/* electronics: the screen shorts out for a moment, then stays a bit broken */
function short(obj) {
  if (!obj.classList.contains("is-broken")) play("glitch", { volume: 0.6 }); // only the first time it breaks
  obj.querySelectorAll(".screen").forEach((s) => {
    if (!s.querySelector(".glitch")) { const g = document.createElement("div"); g.className = "glitch"; g.setAttribute("aria-hidden", "true"); s.appendChild(g); }
  });
  obj.classList.add("is-broken", "is-shorting");
  setTimeout(() => obj.classList.remove("is-shorting"), reduceMotion ? 0 : 1400);
}

/* ---------- Pencil ----------
   Grab the pencil by its tip to doodle anywhere on the page, or by its eraser to rub doodles out.
   Each half of the pencil is its own button (.tool-end); the half you press picks the mode.
   The canvas covers the whole window (the .desk), but it sits inside the stage, so it moves with the
   camera and goes between the objects: over the paper things you can write on, under the rest.
   Points are kept in stage widths/heights from the stage's corner (they can go past its edges),
   so the doodles stay put next to the objects when the window is resized. */
let doodles, dctx, strokes = [], tool = null, dOrigin = [0, 0];
function initDoodles() {
  doodles = document.createElement("canvas");
  doodles.className = "doodles";
  doodles.setAttribute("aria-hidden", "true");
  stage.prepend(doodles);
  sizeDoodles();
  stage.querySelectorAll("[data-tool]").forEach((el) => {
    el.addEventListener("pointerdown", (e) => {
      if (current || isMobile() || e.button !== 0) return;
      e.preventDefault();
      const d = def(el), end = e.target.closest(".tool-end");
      const erase = end ? end.dataset.end === "erase" : localPoint(el, e.clientX, e.clientY).x < 50;
      tool = { el, d, anchor: erase ? d.tail : d.tip, stroke: { erase, pts: [] } };
      strokes.push(tool.stroke);
      el.setPointerCapture(e.pointerId);
      el.style.animation = "none"; // so its rotation follows --r
      el.classList.add("is-held");
      el.dataset.mode = erase ? "erase" : "draw";
      // held like a pen, the end you grabbed pointing down to the left
      el.style.setProperty("--r", erase ? "-45deg" : "135deg");
      moveTool(e);
    });
    el.addEventListener("pointermove", (e) => { if (tool && tool.el === el) moveTool(e); });
    const up = () => {
      if (!tool || tool.el !== el) return;
      el.classList.remove("is-held");
      delete el.dataset.mode;
      el.style.setProperty("--r", tool.d.r + "deg"); // put down where you let go, lying the usual way
      if (tool.stroke.pts.length < 2) strokes.pop();
      tool = null;
      stopScratch();
    };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  });
}
function sizeDoodles() {
  if (!doodles) return;
  const dpr = Math.min(2, devicePixelRatio || 1), w = desk.offsetWidth, h = desk.offsetHeight;
  // where the stage's corner sits on the desk (offsets ignore the camera); the canvas is pulled back by
  // that much, so it lines up with the desk, and points on it are measured from that corner
  dOrigin = [0, 0];
  for (let n = stage; n && n !== desk; n = n.offsetParent) { dOrigin[0] += n.offsetLeft; dOrigin[1] += n.offsetTop; }
  Object.assign(doodles.style, { left: -dOrigin[0] + "px", top: -dOrigin[1] + "px", width: w + "px", height: h + "px" });
  doodles.width = Math.round(w * dpr); doodles.height = Math.round(h * dpr);
  dctx = doodles.getContext("2d");
  dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  dctx.clearRect(0, 0, w, h);
  strokes.forEach((s) => { for (let i = 1; i < s.pts.length; i++) drawSegment(s, i); });
}
function drawSegment(s, i) {
  const w = stage.offsetWidth, h = stage.offsetHeight, a = s.pts[i - 1], b = s.pts[i];
  dctx.globalCompositeOperation = s.erase ? "destination-out" : "source-over";
  dctx.strokeStyle = s.erase ? "#000" : "rgba(31, 35, 64, .78)";
  dctx.lineWidth = s.erase ? Math.max(14, w * 0.024) : Math.max(1.4, w * 0.0017);
  dctx.lineCap = dctx.lineJoin = "round";
  dctx.beginPath();
  dctx.moveTo(dOrigin[0] + a[0] * w, dOrigin[1] + a[1] * h);
  dctx.lineTo(dOrigin[0] + b[0] * w, dOrigin[1] + b[1] * h);
  dctx.stroke();
}
/* the scratch of the pencil (or the rub of its eraser): a very short sound (0.1 s) plays again and
   again while you keep moving, a little higher or lower each time, louder the faster you go. It fades
   out as soon as you stop moving, even if you're still holding it, and when you let go.
   The two are WAV, not MP3: MP3 adds a little silence at both ends, which a sound this short can't spare */
let scratching = null, lastScratch = 0, scratchLevel = 0.3, scratchSound = "pencil", scratchIdle = 0;
function scratch(speed, sound) {
  lastScratch = performance.now();
  clearTimeout(scratchIdle);
  scratchIdle = setTimeout(stopScratch, 70); // no movement for a moment: quiet now
  scratchSound = sound;
  scratchLevel = Math.min(0.55, 0.14 + speed * 0.35);
  if (scratching) scratching.gain.setTargetAtTime(scratchLevel, actx.currentTime, 0.03);
  else scratchAgain();
}
function scratchAgain() {
  const g = scratching = play(scratchSound, { volume: scratchLevel, rate: rand(0.9, 1.12) });
  if (g) g.src.onended = () => {
    if (scratching !== g) return; // already faded out (let go), or replaced
    scratching = null;
    if (tool && performance.now() - lastScratch < 70) scratchAgain(); // still moving: once more
  };
}
function stopScratch() { clearTimeout(scratchIdle); if (scratching) { fadeOut(scratching, 0.04); scratching = null; } }

/* put the pencil under the pointer by the end you're holding */
function moveTool(e) {
  const { el, d, anchor, stroke } = tool;
  const r = stage.getBoundingClientRect(), k = stage.offsetWidth / r.width;
  const px = (e.clientX - r.left) * k, py = (e.clientY - r.top) * k;
  const W = el.offsetWidth, H = el.offsetHeight;
  const a = (parseFloat(el.style.getPropertyValue("--r")) || d.r) * (Math.PI / 180);
  const tx = (anchor[0] - 0.5) * W, ty = (anchor[1] - 0.5) * H;
  const cx = px - (tx * Math.cos(a) - ty * Math.sin(a)), cy = py - (tx * Math.sin(a) + ty * Math.cos(a));
  el.style.setProperty("--x", ((cx - W / 2) / stage.offsetWidth) * 100 + "%");
  el.style.setProperty("--y", ((cy - H / 2) / stage.offsetHeight) * 100 + "%");
  // the line goes exactly under the pointer, measured on the canvas itself
  const c = doodles.getBoundingClientRect(), kc = doodles.offsetWidth / c.width;
  const pt = [((e.clientX - c.left) * kc - dOrigin[0]) / stage.offsetWidth, ((e.clientY - c.top) * kc - dOrigin[1]) / stage.offsetHeight];
  const last = stroke.pts[stroke.pts.length - 1];
  const dist = last ? Math.hypot((pt[0] - last[0]) * stage.offsetWidth, (pt[1] - last[1]) * stage.offsetHeight) : 0;
  if (last && dist < 1.5) return;
  stroke.pts.push(pt);
  if (stroke.pts.length > 1) drawSegment(stroke, stroke.pts.length - 1);
  if (last) { // px per ms
    const dt = Math.max(8, e.timeStamp - (tool.t || e.timeStamp - 16));
    scratch(dist / dt, stroke.erase ? "eraser" : "pencil");
  }
  tool.t = e.timeStamp;
}

/* ---------- Contact me ----------
   The sticker in the corner opens a card (a <dialog>) with every way to reach me, over a dimmed page.
   Escape, the close button or a click on the dimmed page closes it. While it's open, the desk
   behind it ignores keys and scrolling. */
const contact = $("#contact");
function copyEmail(btn) {
  const done = (text) => { btn.textContent = text; clearTimeout(btn.t); btn.t = setTimeout(() => { btn.textContent = "Copy"; }, 1800); };
  if (!navigator.clipboard) { done("Select it"); return; }
  navigator.clipboard.writeText(btn.dataset.copy).then(() => done("Copied"), () => done("Select it"));
}

/* ---------- Events ---------- */
document.addEventListener("click", (e) => {
  if (e.target.closest(".contact-open")) { contact.showModal(); return; }
  if (contact.open) { // inside the card, or on the dimmed page around it
    if (e.target === contact) contact.close();
    const copy = e.target.closest("[data-copy]");
    if (copy) copyEmail(copy);
    return;
  }
  const open = e.target.closest("[data-panel]");
  if (open) { e.preventDefault(); go(open.dataset.panel, open); return; }
  if (e.target.closest("[data-close]")) { closePanel(); return; }
  if (current === "games" && e.target.closest("[data-game-screen]")) { readShownGame(); return; }
  const jump = e.target.closest("[data-jump]");
  if (jump) {
    e.preventDefault();
    if (jump.closest(".window")) HERO.code.classList.add("is-used"); // a file: the note pointing at them can go
    jumpTo(jump.dataset.jump);
    return;
  }
  const ctl = e.target.closest("[data-ctl]");
  if (ctl) { // every button just flips the screenshot; the page stays where it is
    const a = ctl.dataset.ctl;
    play("click", { volume: 0.8, rate: rand(0.96, 1.06) });
    showShot(shotIndex + (a === "left" || a === "up" || a === "b" ? -1 : 1));
    ctl.classList.remove("pressed"); void ctl.offsetWidth; ctl.classList.add("pressed");
    HERO.games.classList.add("is-used");
    return;
  }
  const a = e.target.closest('a[href^="#"]');
  if (a && sectionFrom(a.getAttribute("href"))) { e.preventDefault(); go(sectionFrom(a.getAttribute("href")), a); return; }
  // opened, and clicked the blurry desk around the header: step back
  if (current && !e.target.closest(".is-focus, .rail, .paper, a, button")) closePanel();
});

document.addEventListener("keydown", (e) => {
  if (!current || contact.open) return;
  if (e.key === "Escape") { closePanel(); return; }
  if (e.target.closest("input, textarea")) return;
  if (current === "games" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    e.preventDefault();
    showShot(shotIndex + (e.key === "ArrowLeft" ? -1 : 1));
    // the arrow keys are the console's d-pad: press it, click and all
    const ctl = HERO.games.querySelector(`[data-ctl="${e.key === "ArrowLeft" ? "left" : "right"}"]`);
    if (ctl) { ctl.classList.remove("pressed"); void ctl.offsetWidth; ctl.classList.add("pressed"); }
    play("click", { volume: 0.8, rate: rand(0.96, 1.06) });
    HERO.games.classList.add("is-used");
  }
  if (current === "hobbies" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    e.preventDefault();
    pileStep(e.key === "ArrowLeft" ? -1 : 1);
  }
});

window.addEventListener("popstate", () => {
  const s = sectionFrom(location.hash);
  if (s) openPanel(s); else closePanel();
});

let resizeT;
addEventListener("resize", () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    fitDesk();
    layoutScreens();
    sizeDoodles();
    if (current === "card" && isMobile()) closePanel();
    else if (current) moveCamera(shotOf(current), "jump");
  }, 120);
});

renderDesk();
HERO.card = $(".idcard"); // the ID card zooms in too, but has no page
renderRail();
initCoffee();
initDoodles();
initPile();
fitDesk();
document.fonts && document.fonts.ready.then(() => { fitDesk(); layoutScreens(); });
layoutScreens();
{
  const s = sectionFrom(location.hash);
  if (s) setTimeout(() => openPanel(s), reduceMotion ? 0 : 900); // let the objects land first
}
