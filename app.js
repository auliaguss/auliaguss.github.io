/* =========================================================
   Aulia's Desk
   Everything you'll want to edit lives in the two blocks
   below: DESK (what's on the desk, where) and CONTENT (words).
   ========================================================= */

/* ---------- DESK: objects on the mat ----------
   img      : the drawing. ratio: its width / height
   x, y, w  : position and width in % of the desk (16:10)
   r        : rotation in degrees
   panel    : which section this object holds (games | content | code | stories | cv)
              leave it out for decoration
   screens  : where the live content sits on the drawing, in % of the drawing
              (x, y, w, h, optional radius). Move these if your drawing's screen is elsewhere.
   phoneFit : on phones, zoom to "screen" (just the screen) or "pages" (one page at a time)
              instead of the whole object
   phoneTurn: on phones, turn the camera 90° so a wide screen fills the tall phone
              (the content inside stays upright)
   buttons  : clickable spots on the drawing itself (the console's d-pad)
   label    : pencil label written next to the object; lx, ly move it, lr rotates it
   mobile   : order (1 = first), span (true = full width), mw (drawing width) */
const DESK = [
  { id: "laptop", img: "assets/objects/laptop.svg", ratio: 540 / 460, alt: "Laptop", panel: "code",
    x: 40, y: 6, w: 30, r: -3, z: 2,
    screens: [{ x: 9.26, y: 4.78, w: 81.48, h: 50, radius: "1.4%" }],
    phoneFit: "screen", phoneTurn: true,
    label: "code & work", sub: "front-end dev since 2020", lx: 2, ly: -15, lr: -3,
    mobile: { order: 5, span: true, mw: "92%" } },

  { id: "phone", img: "assets/objects/phone.svg", ratio: 160 / 320, alt: "Phone", panel: "content",
    x: 75.5, y: 6, w: 9.5, r: 10, z: 3,
    screens: [{ x: 8.125, y: 4.06, w: 83.75, h: 91.88, radius: "14% / 6.4%" }],
    label: "content", sub: "3.6M views", lx: -6, ly: 103, lr: -4,
    mobile: { order: 3, mw: "56%" } },

  { id: "ringlight", img: "assets/objects/ringlight.svg", ratio: 220 / 230, alt: "Ring light", panel: "content",
    x: 85.5, y: 3, w: 12, r: 0, z: 2, mobileHide: true },

  { id: "notebook", img: "assets/objects/notebook.svg", ratio: 440 / 310, alt: "Open notebook", panel: "stories",
    x: 4, y: 58, w: 25, r: 5, z: 2,
    screens: [{ x: 8.18, y: 14.19, w: 37.27, h: 76.13 }, { x: 54.55, y: 14.19, w: 37.27, h: 76.13 }],
    phoneFit: "pages",
    label: "stories", sub: "2 children's books", lx: 82, ly: 92, lr: -2,
    mobile: { order: 6, span: true, mw: "92%" } },

  { id: "console", img: "assets/objects/console.svg", ratio: 600 / 280, alt: "Handheld console", panel: "games",
    x: 34, y: 66, w: 24, r: -6, z: 4,
    screens: [{ x: 26, y: 17.86, w: 48, h: 64.29, radius: "1.2%" }],
    phoneFit: "screen", phoneTurn: true,
    buttons: [
      { act: "up", x: 10.2, y: 38.2, w: 3.7, h: 7.9 }, { act: "down", x: 10.2, y: 54, w: 3.7, h: 7.9 },
      { act: "left", x: 6.5, y: 46.1, w: 3.7, h: 7.9 }, { act: "right", x: 13.8, y: 46.1, w: 3.7, h: 7.9 },
      { act: "a", x: 87, y: 35.7, w: 6, h: 12.9 }, { act: "b", x: 81, y: 50, w: 6, h: 12.9 },
    ],
    label: "games", sub: "4 made this year", lx: 20, ly: 104, lr: 3,
    mobile: { order: 2, span: true, mw: "96%" } },

  { id: "resume", img: "assets/objects/resume.svg", ratio: 250 / 330, alt: "Résumé on paper", panel: "cv",
    x: 63, y: 57, w: 12.5, r: 5, z: 3,
    screens: [{ x: 5.6, y: 4.24, w: 84, h: 89.7 }],
    label: "résumé", sub: "the quick version", lx: 20, ly: 104, lr: 2,
    mobile: { order: 4, mw: "74%" } },

  { id: "mug", img: "assets/objects/mug.svg", ratio: 220 / 180, alt: "Coffee mug", poke: true,
    x: 80, y: 47, w: 10, r: 0, z: 2 },

  { id: "pencils", img: "assets/objects/pencils.svg", ratio: 280 / 130, alt: "", x: 84, y: 77, w: 13, r: 24, z: 1 },
];

/* ---------- CONTENT ---------- */
const CONTENT = {
  email: "auliaguss@gmail.com",
  tiktok: "https://tiktok.com/@agussyapp",
  resumePdf: "assets/AuliaAgustina_Resume.pdf",

  games: [
    {
      title: "Against the World",
      kind: "Solo project",
      pitch: "Make the sound, become the animal.",
      about: "An endless runner where a little mouse can't swim, climb, or fly on its own. Quack into the mic and it becomes a duck to cross the water; make a monkey sound to climb trees, tweet to fly. Your voice is the controller.",
      facts: { "My role": "Everything: design, code, UI/UX, illustration, and training the sound model", "Platform": "iOS", "Built with": "SwiftUI, SpriteKit, Core ML, SoundAnalysis" },
      shots: [{ src: "assets/shots/atw-splash.jpg", alt: "Against the World title screen with the mouse, duck, monkey, and bird" }],
    },
    {
      title: "WoohooLand",
      kind: "Team of 6",
      pitch: "Possess the staff. Take the park down.",
      about: "A darkly whimsical isometric sandbox-puzzle game inspired by the Indonesian tumbal proyek. Ruckus, a construction worker sacrificed to keep the park standing, comes back as a spirit who can only act by possessing visitors and staff, chaining their jobs and tools into ever bigger pranks.",
      facts: { "My role": "Programmer", "Platform": "PC", "Built with": "Unity, C#, FMOD" },
      shots: [
        { src: "assets/shots/woohooland-title.jpg", alt: "WoohooLand title screen with a hand-drawn park gate" },
        { src: "assets/shots/woohooland-possess.jpg", alt: "Possessing a visitor during the toilet prank objective" },
        { src: "assets/shots/woohooland-lockers.jpg", alt: "The staff locker room on fire after a prank" },
      ],
    },
    {
      title: "Rawrrndry",
      kind: "Team project, 14 days",
      pitch: "Blow on your phone to dry the laundry.",
      about: "A cozy laundry shop run by a raptor. Scrub stains off by rubbing the screen, blow into the mic to dry clothes on the line (blow too hard and they fall), then swipe to fold them into a leaf parcel for the customer.",
      facts: { "My role": "Developer", "Platform": "iPhone and iPad", "Built with": "SpriteKit, AVFoundation, haptics" },
      shots: [
        { src: "assets/shots/rawrrndry-wash.jpg", alt: "Washing scene: rub the clothes to wash them clean" },
        { src: "assets/shots/rawrrndry-raptor.jpg", alt: "The raptor explaining the job in the onboarding" },
      ],
    },
    {
      title: "Rantang Maze",
      kind: "Very Disco Game Jam 2026",
      pitch: "Bring every dish home before dinner spoils.",
      about: "A small rantang wanders a dark maze, following the buzz of flies it can't see, collecting the ingredients of a classic Indonesian dish: nasi kucing, nasi campur, then nasi tumpeng.",
      facts: { "My role": "Developer and illustrator", "Platform": "Web and mobile", "Built with": "Godot, GDScript" },
      shots: [
        { src: "assets/shots/rantang-icon.png", alt: "Pixel art rantang character", pixel: true },
        { src: "assets/shots/rantang-itch.jpg", alt: "Rantang Maze game page on itch.io" },
      ],
      link: null, // paste the itch.io URL here
    },
  ],

  content: {
    handle: "@agussyapp",
    stats: [
      { value: 6000, label: "followers in 4 months", format: "k" },
      { value: 3600000, label: "post views", format: "m" },
      { value: 500700, label: "likes", format: "k" },
      { value: 14.7, label: "engagement rate", format: "pct" },
    ],
    feed: [], // optional: [{ thumb: "assets/feed/1.jpg", url: "https://..." }]
  },

  work: [
    { file: "academy.swift", color: "#FFD95A", title: "Apple Developer Academy", where: "Learner, Bali. Feb 2026 to Dec 2026",
      points: [
        "Made 4 games across a game jam, team challenges, and a solo project, from game concept and core mechanics to a playable build.",
        "Explored unusual player input: voice and microphone controls, possession puzzles, stories from Indonesian culture.",
        "Ran user research and synthesis to define problems, write user stories, and prioritize features.",
        "Worked in diverse, cross-cultural teams.",
      ],
      tags: ["Swift", "SwiftUI", "SpriteKit", "Unity", "Godot", "Sketch"] },
    { file: "big-ads.tsx", color: "#8EC5FF", title: "Big Ads, Australia", where: "Front-end developer, full time. Feb 2022 to now",
      points: [
        "Maintain and speed up a React app, keeping the code short, documented, and consistent for the team.",
        "Started automated testing with Playwright.",
        "Built real-time notifications with Node sockets in TypeScript.",
        "Demo new features to tech and non-tech teams.",
        "Style pro-skin ads and website previews for mobile and desktop.",
      ],
      tags: ["React", "TypeScript", "Playwright", "Node"] },
    { file: "jala-translate.cs", color: "#F7A6C1", title: "Jala Translate, Singapore", where: "Junior full-stack developer, contract. Jun 2021 to Dec 2021",
      points: [
        "Learned Angular and Entity Framework on the job and cut the bug backlog by 55% in 4 months.",
        "Fixed a server-side bug that had taken the server down for up to 3,000 users.",
        "Kept the product alive as the solo developer for 2 months and shipped on deadline.",
      ],
      tags: ["Angular", "C#", "ASP.NET Core", "Azure"] },
    { file: "webhade.jsx", color: "#7FD6A8", title: "Webhade Creative", where: "React Native developer intern. Sep 2020 to Dec 2020",
      points: [
        "Built a React Native app with a Laravel REST API so small businesses could manage products and billing.",
        "Added transactional email with Mailgun and one-tap WhatsApp messages to customers.",
      ],
      tags: ["React Native", "Laravel", "Mailgun"] },
  ],

  archive: [
    { img: "assets/archive/webresep.jpg", title: "Recipe website", meta: "2020, CodeIgniter" },
    { img: "assets/archive/sekolah.jpg", title: "School management", meta: "2021, Laravel" },
    { img: "assets/archive/bola.jpg", title: "Football schedule PWA", meta: "2020, REST API" },
    { img: "assets/archive/noteapp.jpg", title: "To-do app", meta: "2021, Android, Java" },
    { img: "assets/archive/polisi.jpg", title: "Police task manager", meta: "2019, PHP" },
    { img: "assets/archive/webhade.jpg", title: "Business app", meta: "2020, React Native, team" },
    { img: "assets/archive/gogreen.jpg", title: "Go Green website", meta: "2020, pure CSS" },
  ],
};

/* =========================================================
   Below this line: behaviour. You shouldn't need to edit it.
   ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = () => matchMedia("(max-width: 760px)").matches;

const ARROW = '<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M38 4C26 2 12 6 6 18M6 18l-1-8M6 18l8-2"/></svg>';
const PANEL_NAMES = { games: "games", content: "content", code: "code and work", stories: "stories", cv: "résumé" };
const TRAY = ["games", "content", "code", "stories", "cv"];

/* ---------- What's shown on each object's screen(s) ----------
   One string per screen. These are always on the desk (small and out of focus);
   zooming in makes them readable and clickable. */
const SCREENS = {
  games() {
    const g = CONTENT.games;
    return [`
    <div class="gs">
      <div class="gs-list">
        <h2 class="gs-title" id="title-games">Games</h2>
        <ul role="list">
          ${g.map((x, i) => `<li><button class="cart" data-game="${i}" aria-pressed="${i === 0}"><b>${esc(x.title)}</b><span>${esc(x.kind)}</span></button></li>`).join("")}
        </ul>
        <p class="gs-hint">arrow keys or the d-pad. B goes back to the desk</p>
      </div>
      <div class="gs-main" data-game-screen aria-live="polite"></div>
    </div>`];
  },

  content() {
    const c = CONTENT.content;
    const tiles = c.feed.length
      ? c.feed.map((f) => `<a href="${esc(f.url)}" target="_blank" rel="noopener"><img src="${esc(f.thumb)}" alt=""></a>`).join("")
      : Array.from({ length: 9 }, () => `<div aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 2l9 5-9 5z" fill="currentColor"/></svg></div>`).join("");
    return [`
    <div class="tt">
      <div class="tt-notch" aria-hidden="true"></div>
      <div class="profile"><div class="avatar" aria-hidden="true">A</div><div><h2 id="title-content">${esc(c.handle)}</h2><span>edu-tech, explained simply</span></div></div>
      <p class="tt-bio">Short videos that explain technology in plain words. 60 posts, around 60K views each.</p>
      <div class="stats">${c.stats.map((s) => `<div class="stat"><b data-count="${s.value}" data-format="${s.format}">${fmt(s.value, s.format)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>
      <div class="tt-card"><h3>Brands I've made videos with</h3><ul><li><b>Biznet</b> internet and cloud</li><li><b>Dicoding</b> tech education for developers</li><li><b>MySkill</b> career-prep e-learning</li></ul></div>
      <div class="tt-card pink"><h3>UGC creator</h3><p>Find Me Creator, July 2026. Two videos a day, every day.</p></div>
      <div class="feed">${tiles}</div>
      <a class="tt-cta" href="${CONTENT.tiktok}" target="_blank" rel="noopener">Watch on TikTok</a>
    </div>`];
  },

  code() {
    return [`
    <div class="window">
      <div class="window-bar"><i></i><i></i><i></i><span>~/aulia/work</span></div>
      <nav class="files" aria-label="Work history">
        <h2 class="sr" id="title-code">Code and work</h2>
        <p>experience</p>
        ${CONTENT.work.map((w, i) => `<button class="file" style="--c:${w.color}" data-file="${i}" aria-pressed="${i === 1}">${esc(w.file)}</button>`).join("")}
        <p>older projects</p>
        <button class="file" style="--c:#C9B8FF" data-file="archive" aria-pressed="false">archive/ 2019–2021</button>
      </nav>
      <div class="editor" data-editor aria-live="polite"></div>
    </div>`];
  },

  stories() {
    return [`
    <div class="page">
      <h2 id="title-stories">Stories</h2>
      <p class="scribble">before games, I wrote for kids</p>
      <div class="story"><h3>Janji Waktu</h3><span class="pub">Indiva Media Kreasi, 2016–2018</span><p>My first published story. It ended up as the blurb on the back of the book.</p></div>
      <div class="story"><h3>Aku atau Mereka?</h3><span class="pub">Indiva Media Kreasi</span><p>A short story about an orphan living with a disability.</p></div>
      <p class="margin-note">what I learned: say something meaningful without lecturing</p>
      <button class="btn pager" data-page="1">Turn the page</button>
    </div>`, `
    <div class="page">
      <div class="story"><h3>Two children's books</h3><span class="pub">PT Mizan Publika, 2017</span><p>One about the Go Green movement, one about generosity, for one of Indonesia's best-known publishers.</p></div>
      <p class="margin-note">written in 8th grade, three weeks each</p>
      <div class="story"><h3>Now</h3><p>The stories live inside games. WoohooLand is built on Indonesian folklore, and Rantang Maze on the food at our dinner table.</p></div>
      <div class="page-actions"><button class="btn pager" data-page="0">Back a page</button><button class="btn" data-panel="games">Play the games</button></div>
    </div>`];
  },

  cv() { return [cvHTML("title-cv")]; },
};

function cvHTML(titleId) {
  const row = (when, title, text) => `<div class="cv-row"><div class="when">${when}</div><div><b>${title}</b>${text ? `<p>${text}</p>` : ""}</div></div>`;
  return `
  <article class="cv">
    <header class="cv-head">
      <div><h2 id="${titleId}">Aulia Agustina</h2><p>Game designer and developer. Bandung, Indonesia. <a href="mailto:${CONTENT.email}">${CONTENT.email}</a></p></div>
      <div class="cv-actions"><a class="btn btn-ink" href="${CONTENT.resumePdf}" download>Download PDF</a><button class="btn" data-print>Print</button></div>
    </header>
    <h3>Games</h3>
    ${CONTENT.games.map((g) => row(esc(g.kind), esc(g.title), `${esc(g.facts["My role"])}. ${esc(g.facts["Built with"])}.`)).join("")}
    <h3>Experience</h3>
    ${CONTENT.work.map((w) => row(esc(w.where.split(". ").slice(1).join(". ")), `${esc(w.title)}, ${esc(w.where.split(".")[0])}`, esc(w.points[0]))).join("")}
    <h3>Content and writing</h3>
    ${row("Feb 2026 to now", "Edu-tech creator on TikTok", "6,000 followers in 4 months, 3.6M views, 14.7% engagement. Videos with Biznet, Dicoding, and MySkill.")}
    ${row("Jul 2026", "UGC creator, Find Me Creator", "Two videos a day.")}
    ${row("2016 to 2018", "Children's author, Indiva and Mizan", "Two short stories and two children's books.")}
    <h3>Education</h3>
    ${row("2025 to now", "Universitas Terbuka, data science", "GPA 3.5")}
    ${row("2018 to 2021", "SMK Negeri 4 Bandung, software engineering", "C#, C++, Java, PHP, OOP, Laravel.")}
    <h3>Tools</h3>
    <div class="cv-skills">${["Unity", "Godot", "SpriteKit", "SwiftUI", "C#", "Swift", "GDScript", "React", "TypeScript", "Core ML", "FMOD", "Sketch"].map((t) => `<span>${t}</span>`).join("")}</div>
  </article>`;
}

/* ---------- Render desk ---------- */
const desk = $("#desk");
const stage = $("#stage");
const HERO = {}; // section name -> the object that holds it

function renderDesk() {
  DESK.forEach((o, i) => {
    const el = document.createElement(o.poke ? "button" : "div");
    el.className = "obj" + (o.screens ? " live" : "") + (o.panel || o.poke ? "" : " is-deco") + (o.mobileHide ? " m-hide" : "");
    el.dataset.obj = o.id;
    el.style.cssText = `--x:${o.x}%;--y:${o.y}%;--w:${o.w}%;--r:${o.r}deg;--z:${o.z || 2};--delay:${0.15 + i * 0.07}s;--ratio:${o.ratio};--depth:${4 + (o.z || 2) * 3};`
      + (o.mobile ? `--order:${o.mobile.order};--mw:${o.mobile.mw || "80%"};${o.mobile.span ? "--mcol:1 / -1;" : ""}` : "");
    if (o.poke) { el.type = "button"; el.dataset.poke = ""; el.setAttribute("aria-label", o.alt); }

    const html = o.screens ? SCREENS[o.panel]() : [];
    el.innerHTML = `
      <div class="art">
        <img class="frame" src="${o.img}" alt="" draggable="false">
        ${(o.screens || []).map((s, n) => `<div class="screen" data-screen="${n}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%;${s.radius ? `border-radius:${s.radius};` : ""}"><div class="screen-in" tabindex="-1" inert>${html[n] || ""}</div></div>`).join("")}
        ${(o.buttons || []).map((b) => `<button class="ctl" data-ctl="${b.act}" aria-label="${{ up: "Previous game", down: "Next game", left: "Previous screenshot", right: "Next screenshot", a: "Next screenshot", b: "Back to the desk" }[b.act]}" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%" inert></button>`).join("")}
      </div>
      ${o.panel ? `<button class="obj-hit" data-panel="${o.panel}" aria-label="Zoom in on the ${o.alt.toLowerCase()}: ${PANEL_NAMES[o.panel]}"></button>` : ""}
      ${o.label ? `<span class="label${o.flip ? " flip" : ""}" style="--lx:${o.lx}%;--ly:${o.ly}%;--lr:${o.lr || 0}deg">${o.flip ? ARROW : ""}<span>${esc(o.label)}${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</span></span>` : ""}`;
    stage.appendChild(el);
    if (o.panel && o.screens && !HERO[o.panel]) HERO[o.panel] = el;
  });
  selectGame(0);
  openFile(1);
}

function renderTray() {
  $("#tray").innerHTML = `<button class="tray-back" data-close aria-label="Back to desk"><span class="long">Back to desk</span><span class="short">Desk</span></button>`
    + TRAY.map((p) => {
      const o = DESK.find((d) => d.panel === p && d.screens);
      return `<button class="tray-item" data-panel="${p}" aria-label="Zoom in on the ${o.alt.toLowerCase()}: ${PANEL_NAMES[p]}"><img src="${o.img}" alt=""><span>${esc(o.label)}</span></button>`;
    }).join("");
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
/* centre (desk coords) and size of a region (the whole drawing, a screen, a page) */
function region(obj, el) {
  const o = deskOffset(obj);
  const cx0 = o.x + obj.offsetWidth / 2, cy0 = o.y + obj.offsetHeight / 2;
  let vx = 0, vy = 0;
  if (el !== obj) {
    let x = 0, y = 0;
    for (let n = el; n && n !== obj; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    vx = x + el.offsetWidth / 2 - obj.offsetWidth / 2;
    vy = y + el.offsetHeight / 2 - obj.offsetHeight / 2;
  }
  const t = objAngle(obj);
  return {
    cx: cx0 + vx * Math.cos(t) - vy * Math.sin(t),
    cy: cy0 + vx * Math.sin(t) + vy * Math.cos(t),
    w: el.offsetWidth, h: el.offsetHeight, deg: (t * 180) / Math.PI,
  };
}
function viewport() {
  const m = isMobile(), pad = m ? 10 : 28, tray = m ? 74 : 96;
  return { x: pad, y: pad, w: innerWidth - pad * 2, h: innerHeight - tray - pad * 2 };
}
/* which part of the object the camera frames */
function focusEl(obj, page = 0) {
  const o = DESK.find((d) => d.id === obj.dataset.obj);
  if (isMobile() && o.phoneFit === "screen") return obj.querySelector(".screen");
  if (isMobile() && o.phoneFit === "pages") return obj.querySelectorAll(".screen")[page];
  return obj.querySelector(".art");
}
const turned = (obj) => isMobile() && !!DESK.find((d) => d.id === obj.dataset.obj).phoneTurn;
const zoomFor = (r, turn) => {
  const v = viewport(), w = turn ? r.h : r.w, h = turn ? r.w : r.h;
  return Math.min(v.w / w, v.h / h);
};

/* Lay each screen's content out at exactly the size it will have on screen when zoomed in,
   then shrink it onto the drawing. Zoomed in, it's back at 1:1: sharp and readable. */
function layoutScreens() {
  stage.querySelectorAll(".obj.live").forEach((obj) => {
    const turn = turned(obj);
    const z = zoomFor(region(obj, focusEl(obj)), turn);
    obj.querySelectorAll(".screen").forEach((s) => {
      const inner = s.firstElementChild, w = s.offsetWidth, h = s.offsetHeight;
      // turned: lay the content out tall, and stand it on its side so it reads upright once the camera turns
      inner.style.width = (turn ? h : w) * z + "px";
      inner.style.height = (turn ? w : h) * z + "px";
      inner.style.transform = turn ? `translate(0, ${h}px) rotate(-90deg) scale(${1 / z})` : `scale(${1 / z})`;
    });
  });
}

/* ---------- Camera ----------
   The whole desk is one big layer. The camera is a transform on it:
   move the focused point to the middle of the screen, undo the object's tilt, and scale up. */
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
function shotFor(obj, page) {
  const r = region(obj, focusEl(obj, page));
  const v = viewport();
  const ox = desk.offsetLeft - scrollX, oy = desk.offsetTop - scrollY;
  const turn = turned(obj);
  return { ox: r.cx, oy: r.cy, dx: v.x + v.w / 2 - ox - r.cx, dy: v.y + v.h / 2 - oy - r.cy, r: -r.deg + (turn ? 90 : 0), z: zoomFor(r, turn) };
}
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
  const dur = { in: 900, out: 750, pan: 1100, page: 600 }[kind] || 800;
  await desk.animate(frames, { duration: dur, easing: "cubic-bezier(.65,0,.25,1)" }).finished.catch(() => {});
}

/* ---------- Zoom in / out ---------- */
let current = null, page = 0, opener = null, busy = false;

function setFocus(obj) {
  stage.querySelectorAll(":scope > *").forEach((el) => {
    const on = el === obj;
    el.classList.toggle("is-focus", on);
    if (obj) el.toggleAttribute("inert", !on); else el.removeAttribute("inert");
  });
  stage.querySelectorAll(".screen-in, .ctl").forEach((el) => el.toggleAttribute("inert", !obj || !obj.contains(el)));
}
function syncTray() {
  document.querySelectorAll(".tray-item").forEach((b) => b.setAttribute("aria-current", String(b.dataset.panel === current)));
}

async function openPanel(name, { from, instant } = {}) {
  const obj = HERO[name];
  if (!obj || busy || name === current) return;
  busy = true;
  const kind = instant ? "jump" : current ? "pan" : "in";
  if (!current) opener = from || null;
  current = name; page = 0;
  document.documentElement.classList.add("is-zoomed");
  desk.style.setProperty("--mx", 0); desk.style.setProperty("--my", 0);
  setFocus(obj);
  syncTray();
  if (name === "content") countUp(obj);
  await moveCamera(shotFor(obj, 0), kind);
  const first = obj.querySelector(".screen-in");
  first && first.focus({ preventScroll: true });
  busy = false;
}

async function closePanel() {
  if (!current || busy) return;
  busy = true;
  const obj = HERO[current];
  current = null;
  syncTray();
  setFocus(null);
  document.documentElement.classList.remove("is-zoomed");
  await moveCamera({ ox: cam.ox, oy: cam.oy, dx: 0, dy: 0, r: 0, z: 1 }, "out");
  desk.style.transform = "";
  busy = false;
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  const back = opener && document.contains(opener) && !opener.closest("[inert]") ? opener : obj.querySelector(".obj-hit");
  back && back.focus({ preventScroll: true });
  opener = null;
}

async function turnPage(n) {
  if (!current || busy || !isMobile()) return;
  busy = true; page = n;
  await moveCamera(shotFor(HERO[current], n), "page");
  busy = false;
}

/* open from a click: a new history entry from the desk, a replaced one when moving between objects */
function go(name, from) {
  if (busy || name === current) return;
  history[current ? "replaceState" : "pushState"](null, "", "#" + name);
  openPanel(name, { from });
}

/* ---------- Games ---------- */
let gameIndex = 0, shotIndex = 0;
function selectGame(i) {
  const root = HERO.games;
  if (!root) return;
  const g = CONTENT.games;
  gameIndex = (i + g.length) % g.length;
  shotIndex = 0;
  const x = g[gameIndex];
  root.querySelectorAll(".cart").forEach((b, n) => b.setAttribute("aria-pressed", n === gameIndex));
  root.querySelector("[data-game-screen]").innerHTML = `
    <div class="shots" data-shots>${x.shots.map((s) => `<img src="${s.src}" alt="${esc(s.alt)}"${s.pixel ? ' class="pixel"' : ""}>`).join("")}</div>
    <div class="screen-info">
      <div class="info-head"><h3>${esc(x.title)}</h3>
      ${x.shots.length > 1 ? `<div class="shot-dots">${x.shots.map((_, n) => `<button data-shot="${n}" aria-label="Screenshot ${n + 1}" aria-current="${n === 0}"></button>`).join("")}</div>` : ""}</div>
      <p class="pitch">${esc(x.pitch)}</p>
      <p>${esc(x.about)}${x.link ? ` <a class="screen-link" href="${esc(x.link)}" target="_blank" rel="noopener">Play it</a>` : ""}</p>
      <dl class="facts">${Object.entries(x.facts).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </div>`;
  const shots = root.querySelector("[data-shots]");
  shots.addEventListener("scroll", () => {
    const n = Math.round(shots.scrollLeft / shots.clientWidth);
    if (n !== shotIndex) { shotIndex = n; syncDots(); }
  }, { passive: true });
}
function showShot(n) {
  const shots = HERO.games.querySelector("[data-shots]");
  const count = shots.children.length;
  shotIndex = (n + count) % count;
  shots.scrollTo({ left: shotIndex * shots.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
  syncDots();
}
function syncDots() {
  HERO.games.querySelectorAll("[data-shot]").forEach((d, n) => d.setAttribute("aria-current", n === shotIndex));
}

/* ---------- Code ---------- */
function openFile(key) {
  const root = HERO.code;
  root.querySelectorAll(".file").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.file) === String(key)));
  const ed = root.querySelector("[data-editor]");
  ed.scrollTop = 0;
  if (key === "archive") {
    ed.innerHTML = `<h3>Archive</h3><p class="where">School and early freelance projects, 2019 to 2021</p>
      <div class="archive">${CONTENT.archive.map((a) => `<figure><img src="${a.img}" alt="" loading="lazy"><figcaption><b>${esc(a.title)}</b><span>${esc(a.meta)}</span></figcaption></figure>`).join("")}</div>`;
    return;
  }
  const w = CONTENT.work[key];
  ed.innerHTML = `<h3>${esc(w.title)}</h3><p class="where">${esc(w.where)}</p>
    <ul>${w.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    <div class="tags">${w.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`;
}

/* ---------- Content ---------- */
function fmt(v, f) {
  if (f === "m") return (v / 1e6).toFixed(1) + "M";
  if (f === "pct") return v.toFixed(1) + "%";
  if (v >= 1000) return (v / 1000).toFixed(v >= 100000 ? 1 : 0).replace(/\.0$/, "") + "K";
  return Math.round(v).toString();
}
function countUp(root) {
  if (reduceMotion) return;
  root.querySelectorAll("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count), f = el.dataset.format;
    const t0 = performance.now() + 500, dur = 1100;
    const step = (t) => {
      const p = Math.max(0, Math.min(1, (t - t0) / dur)), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(end * e, f);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* ---------- Mug ---------- */
const MUG_LINES = ["Coffee topped up. Back to the build.", "Careful, it's hot.", "That's cup number three.", "Spilled a little. Nobody saw."];
let mugN = 0, toastTimer;
function pokeMug(el) {
  el.classList.remove("wobble"); void el.offsetWidth; el.classList.add("wobble");
  let t = $(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = MUG_LINES[mugN++ % MUG_LINES.length];
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.remove(), 2200);
}

/* ---------- Events ---------- */
document.addEventListener("click", (e) => {
  const open = e.target.closest("[data-panel]");
  if (open) { e.preventDefault(); go(open.dataset.panel, open); return; }
  if (e.target.closest("[data-close]")) { closePanel(); return; }
  const poke = e.target.closest("[data-poke]");
  if (poke) { pokeMug(poke); return; }
  const cart = e.target.closest("[data-game]");
  if (cart) { selectGame(+cart.dataset.game); return; }
  const dot = e.target.closest("[data-shot]");
  if (dot) { showShot(+dot.dataset.shot); return; }
  const ctl = e.target.closest("[data-ctl]");
  if (ctl) {
    const a = ctl.dataset.ctl;
    if (a === "b") closePanel();
    else if (a === "up" || a === "down") selectGame(gameIndex + (a === "up" ? -1 : 1));
    else showShot(shotIndex + (a === "left" ? -1 : 1));
    ctl.classList.remove("pressed"); void ctl.offsetWidth; ctl.classList.add("pressed");
    return;
  }
  const file = e.target.closest("[data-file]");
  if (file) { openFile(file.dataset.file === "archive" ? "archive" : +file.dataset.file); return; }
  const pg = e.target.closest("[data-page]");
  if (pg) { turnPage(+pg.dataset.page); return; }
  if (e.target.closest("[data-print]")) { window.print(); return; }
  const a = e.target.closest('a[href^="#"]');
  if (a && SCREENS[a.getAttribute("href").slice(1)]) { e.preventDefault(); go(a.getAttribute("href").slice(1), a); return; }
  // zoomed in, and clicked the blurry desk around the object: step back
  if (current && !e.target.closest(".is-focus, .tray, .toast, a, button")) closePanel();
});

document.addEventListener("keydown", (e) => {
  if (!current) return;
  if (e.key === "Escape") { closePanel(); return; }
  if (current === "games" && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
    e.preventDefault();
    if (e.key === "ArrowLeft") showShot(shotIndex - 1);
    if (e.key === "ArrowRight") showShot(shotIndex + 1);
    if (e.key === "ArrowUp") selectGame(gameIndex - 1);
    if (e.key === "ArrowDown") selectGame(gameIndex + 1);
  }
});

window.addEventListener("popstate", () => {
  const h = location.hash.slice(1);
  if (SCREENS[h]) openPanel(h); else closePanel();
});

/* parallax: on the desk, objects drift a little with the pointer; taller things drift more */
if (!reduceMotion && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let raf = 0;
  addEventListener("pointermove", (e) => {
    if (current || raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      if (current) return;
      desk.style.setProperty("--mx", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
      desk.style.setProperty("--my", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
    });
  });
  document.addEventListener("pointerleave", () => { desk.style.setProperty("--mx", 0); desk.style.setProperty("--my", 0); });
}

let resizeT;
addEventListener("resize", () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    layoutScreens();
    if (current) moveCamera(shotFor(HERO[current], page), "jump");
  }, 120);
});

renderDesk();
renderTray();
$("#print-cv").innerHTML = cvHTML("print-cv-title");
layoutScreens();
if (SCREENS[location.hash.slice(1)]) {
  const h = location.hash.slice(1);
  setTimeout(() => openPanel(h), reduceMotion ? 0 : 900); // let the objects land first
}
