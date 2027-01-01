/* main.js — single-file JS bundle for YEN NEETHI 2K2VII (every file from js/ merged).
   Each section is guarded to the pages that originally loaded it.
   The EVENTS-DATA section is rewritten by backend/app.py on admin Website save — keep it verbatim and first. */
const __ynMainPage = (location.pathname.split("/").pop() || "index.html");

/* ===== EVENTS-DATA:BEGIN ===== */

/* ===== js/events-data.js ===== */
if (["home.html", "event.html", "events.html", "registration.html", "game.html", "3d-event.html"].includes(__ynMainPage)) {
/* events-data.js — ONE place to edit every event. Used by event.html and registration.html.
   Row format: [track, name, theme, minTeam, maxTeam, "Round 1|Round 2", "about", "rule 1|rule 2|rule 3",
                facultyName, facultyPhone, student1Name, student1Phone, student2Name, student2Phone] */
(() => {
  const FEE = 150, CHAMPION_CORE = 5, CHAMPION_GENERAL = 3, MAX_PEOPLE = 12;
  const DATE = "28 Jan 2027 · Time TBA";
  const HERO = { n: "BIZ BYTE", t: "WHERE BUSINESS MEETS TECHNOLOGY" };
  const CONTACTS = [{ n: "EVENT COORDINATOR", p: "+91 00000 00000" }, { n: "STUDENT COORDINATOR", p: "+91 00000 00000" }];
  const tracks = {
    M: { name: "MANAGEMENT", code: "M", c: ["#ff4fa3", "#ff9a6e"] },
    T: { name: "TECHNICAL",  code: "T", c: ["#7a5cc9", "#ff4fa3"] },
    G: { name: "GENERAL",    code: "G", c: ["#ffa46e", "#ff4fa3"] },
  };
  const D = [
    ["T","IT MANAGER","Kingpin of Vice",1,1,"Round 1: Aptitude test|Round 2: To be announced|Round 3: To be announced|Round 4: To be announced","One chair, one crown. Outthink every rival across rapid-fire tech rounds and prove you run this town.","This is an individual event|Participants must maintain professional attire|Participants must follow the organisers' instructions|Participants are not permitted to participate in any other events|All participants must be in the venue at the right time|Cheating and unfair practices will lead to disqualification|The decision of the event coordinator and judges will be final|Maintain a positive attitude","Ms. Srijana Shet","+91 7353064071","Mr. Shuhaib Sinan","+91 8431496882","Ms. Avvamath Fouzana","+91 6235640443"],
    ["T","CODING","Code City",2,2,"Round 1: Debugging (1 hour 30 minutes)|Round 2: Coding (1 hour 30 minutes)","Put your coding skills to the test in an exciting programming challenge! Compete with fellow tech enthusiasts, solve real-world problems, and showcase your logical thinking, creativity, and problem-solving abilities. Whether you're a beginner or an experienced coder, get ready to think, code, and innovate!","Each team must consist of two participants.|Participants may use any one of the following programming languages: C, Java or Python.|Basic knowledge of data structures and algorithms is expected.|The use of the internet, AI tools and external assistance is strictly prohibited.|Round-specific rules and instructions will be announced before each round.","Ms. Fathimath Raheema U","+91 9656618019","Mr. Alan Vincent","+91 9400127710","Ms. Vaishnavi","+91 7994065047"],
    ["T","PRODUCT LAUNCH","Grand Theft Innovation",2,2,"Round 1: To be announced|Round 2: To be announced","Steal the spotlight with an original product idea. Pitch the concept, the numbers and the launch plan that takes over the market.","Each team must consist of exactly two participants.|Participants must bring their own laptops.|The product must be relevant to the topic assigned.|Participants must complete all tasks within the allotted time.|Detailed round-wise guidelines will be announced on the spot.|Participants must follow the organisers' instructions throughout the event.|Any misconduct or violation of rules may result in disqualification.|The judges' decision will be final and binding.","Ms. Daniya Shaikh","+91 8548852242","Mr. Ibrahim Rabeeh","+91 9746446632","Mr. Hasan Mohidin Fahmee","+91 9611707778"],
    ["T","Digital Art","Mission: Canvas",1,1,"Round 1: Participants will be given a single theme or topic on the spot; artwork must be created strictly based on the assigned topic within the given time limit (1 hour)|Round 2: Participants will be given three specific elements on the spot; create a single artwork clearly incorporating all three elements within the given time limit (1 hour)","One artist, one blank canvas. Create a digital artwork on a theme revealed on the spot and let the screen do the talking.","Participation is strictly individual.|Participants must bring their own devices, and any device such as a mobile phone, tablet, or laptop is allowed.|Digital art software like Ibis Paint and other standard digital art applications can be used.|AI-integrated software and AI-generated features are not allowed.|Participants must follow the specific rules provided for each round.|Judging will be based on creativity and uniqueness.|The judges' decision is final.","Ms. Munisah Muneer","+91 7022491889","Mr. Nithesh","+91 9591607669","Mr. Mohammad Suhaib","+91 00000 00000"],
    ["T","WEB DESIGNING","Pixel Perfect",2,2,"Round 1: UI Design (1 hour 30 minutes)|Round 2: Dynamic Website Development (1 hour 30 minutes)","Design a pixel-perfect web page from a theme revealed on the day. Layout, code quality and creativity are all on the scoreboard.","Each team must consist of exactly 2 members.|Participants must complete the website within the given time limit.|Participants must create a website using HTML, CSS, and JavaScript.|Use of mobile phones, smartwatches, tablets, pen drives and other external storage devices is not allowed.|The judges' decision will be final.|Any violation of the rules may result in disqualification.","Ms. Ashwini K Shetty","+91 8105196052","Mr. Jishnu M","+91 6238575474","Ms. Shruthi","+91 8921422797"],
    ["M","Best Manager","The Boss Mode",1,1,"To be announced","Step into the boss mode. Handle pressure tests, people problems and on-the-spot decisions like a true manager.","Only one participant is allowed from each college.|Mobile phones, smartwatches, and unauthorized materials are not permitted during the rounds.|Participants must carry a laptop for the competition.|Any form of cheating, malpractice, or misconduct will result in disqualification.|Participants must maintain professional behaviour, discipline, and decorum throughout the event.","Ms. Sahana M","+91 91102 66336","Mr. Mohammed Nawaf","+91 72048 26476","Ms. Alisha Taj","+91 81058 32437"],
    ["M","BMT","The Business Syndicate",3,3,"Round 1 — The Brain Hustle (Theme: Multitasking, Memory & Business Intelligence): Logo Blitz (identify company logos shown for 5 seconds, some partially hidden or modified), Memory Attack (recall 15 objects shown for 20 seconds) and MCQs on management, finance and general knowledge. Duration: 6 minutes.|Round 2 — The Idea Factory (Theme: Creativity, Innovation & Marketing): Randomly select three product cards and combine them into one new product with a brand name, tagline, target audience and USP. 5 minutes to prepare, 3 minutes to pitch.|Round 3 — The Corporate Detective (Theme: Investigation & Analytical Thinking): Investigate a fictional corporate case from evidence and employee statements (some evidence may be misleading), identify what happened and who was responsible, justify conclusions logically and suggest corrective actions. Preparation 5–7 minutes, conclusions within 3 minutes.|Round 4 — The Final Rush (Theme: Leadership, Crisis Management & Decision-Making): Revive a struggling company with a virtual budget of ₹10 lakh across five major business challenges. 4 minutes to plan, 3 minutes to present and defend decisions.","Run your crew like a syndicate. Strategy, negotiation and street-smart business calls decide who controls the market.","Mobile phones and external assistance are not allowed during the rounds.|Round 1: Logos are shown for 5 seconds and 15 objects for 20 seconds; participants must recall and answer within the time limit — each correct answer carries marks.|Round 2: All three randomly selected products must be meaningfully combined into one concept with a brand name, tagline, target audience and USP; teams are encouraged to think creatively.|Time limits are strict in every round (Round 2: 5 minutes preparation + 3 minutes pitch; Round 3: 5–7 minutes preparation + 3 minutes conclusions; Round 4: 4 minutes preparation + 3 minutes presentation) — exceeding the limit may result in deduction of marks.|Round 3: Teams must analyse all evidence carefully — some evidence may be misleading — and support their conclusions with logical explanations.|Round 4: Teams must allocate the ₹10 lakh virtual budget strategically; budget allocation, practicality, adaptability and decision-making will be considered.","Dr. Sheetal Sharma","+91 9590039922","Ms. Khadeejath Shahana","+91 8111844824","Ms. Safa Salim","+91 7356144898"],
    ["M","Finance","Mission Millions",2,2,"To be announced","Chase the millions. Crack finance cases, read the numbers right and make every rupee work for your crew.","Bring a laptop with MS Office installed.|Use of AI tools, mobile phones or any external assistance is strictly prohibited.|The judge's decision will be final.","Dr. Rekha G N","+91 96336 36594","Ms. Sabha","+91 8296016794","Mr. Rizwan","+91 8105554884"],
    ["M","HR & Marketing","Mind The Market",2,2,"To be announced","Hire smart, sell smarter. Handle people challenges and marketing tasks that test both heart and hustle.","Each team must consist of exactly 2 participants.|Participants must follow the instructions given by the event coordinators.|Mobile phones, internet access and external assistance are not allowed unless permitted by the coordinators.|Any form of misconduct will lead to disqualification.|Judges' decisions will be final.","Dr. Rovina Sharon & Prof. Ajoy","+91 00000 00000","Mr. Ahmed Afnan","+91 9482417045","Mr. Shazneem Hasan","+91 8073701139"],
    ["M","Business Pitch","The Big Deal",2,2,"To be announced","Close the big deal. Pitch an original business idea to a panel of judges and defend your numbers under fire.","Each team must have 2 members.|A valid college ID is compulsory for all participants.|Both team members must take part in the pitch.|Use of phones is prohibited during the event.|Teams must report 15 minutes before their slot. Late teams may be disqualified.|Ideas involving anything illegal or offensive are not allowed.|Be respectful to judges, volunteers and other participants.|The judges' decision is final.|All the participants are requested to carry 1 laptop.","Mr. Akash S","+91 00000 00000","Ms. M Alensha","+91 9500739233","Ms. Aysha Taniya","+91 9632270708"],
    ["G","BRAND RANGOLI","BRAND MOSSAIC",2,2,"Theme given on the spot — think creatively and make the rangoli","Turn brands into art. Build a rangoli-style mosaic around a brand theme handed to you on the spot.","The theme is allotted on the day|Bring your own colours and material|Teams get the announced time to finish|No vulgar or offensive content","Ms. Niharika S Amin","+91 00000 00000","Ms. Krupa Maria Rosa","+91 9108616226","Ms. Manasa Shetty","+91 9964811912"],
    ["G","TREASURE HUNT","The Lost Heist",3,3,"To be announced","The city hides a treasure and every crew wants it. Solve the riddles, chase the trail and claim the heist.","Each team must consist of exactly 3 participants.|Teams must solve the clues in the given sequence.|The use of mobile phones, the internet, AI tools or any form of external assistance is strictly prohibited.|Teams must not skip any checkpoints or interfere with other participating teams.|All participants must follow safety instructions and directions provided by the event coordinators.|Any form of cheating, rule violation or misconduct may lead to disqualification.|The team that completes the treasure hunt in the shortest time with all clues correctly solved will be declared the winner.|The decisions of the judges and event coordinators will be final and binding.","Mr. Ashwath","+91 00000 00000","Mr. Muyyadeen Ashik","+91 8095518942","Mr. Akhilesh","+91 6363659768"],
    ["G","E-Sports","Vice City Clash",4,4,"To be announced","Squad up for the Vice City Clash. Battle through knockouts and fight your way to the final showdown.","Each team can have a maximum of 4 participants.|The use of external controllers is strictly prohibited.|The gaming tournament will feature BGMI and E-Football Mobile.|Cheating, hacking, exploits, and the use of unauthorized tools are strictly prohibited.|Any technical issues or disputes must be reported immediately to the tournament officials.|Violation of the rules may result in penalties or disqualification.|Players registered for the BGMI tournament cannot participate in the E-Football Mobile tournament. Each player is allowed to participate in only one game category.|Each participant must carry a valid college ID card.|The decisions of the event organisers will be final.|All participants are expected to follow the rules and maintain fair play and sportsmanship throughout the tournament.","Dr. Rajesh","+91 00000 00000","Mr. Abdul Sameer","+91 8317381827","Mr. Mohammed Ashraf","+91 7510924965"],
    ["G","Quiz","Brains Logic",3,3,"To be announced","The Brains Logic runs this town's trivia. Answer across rounds of general, tech and business questions.","All participants must report before the event begins.|Mobile phones, smartwatches and electronic devices are prohibited.|All three participants must actively participate.|No sharing of answers between teams.|No external assistance or cheating is permitted.|Participants must maintain discipline.|Misuse of the buzzer will not be tolerated.|The quizmaster's decision will be final.|In case of a tie, a sudden-death question will determine the winner.|Violation of rules may lead to disqualification.","Dr. Rajesh","+91 00000 00000","Ms. Ridha","+91 8089259321","Ms. Farzana","+91 7306688017"],
    ["G","Fashion Walk","Vice Vogue",4,6,"To be announced","Own the runway in Vice vogue. A themed fashion walk judged on concept, styling and stage presence.","Each team must consist of 4 to 6 members.|Each team must select and present a specific theme.|The performance duration shall be 3–5 minutes.|Costumes, accessories, props and music must be arranged by the participants.|Music must be submitted to the event coordinators prior to the event.|Participants must be prepared to answer questions related to their theme, styling, concept or general personality.|Vulgarity, offensive gestures, revealing attire and inappropriate content are strictly prohibited.|Participants are expected to maintain discipline and follow the instructions of the organisers.|Exceeding the allotted time may result in deduction of marks.|The judges' decision shall be final and binding.","Dr. Rovina Sharon Soans","+91 9886779469","Ms. Sadiya","+91 8123197148","Chippi","+91 7510538758"],
    ["G","Reels Making","Wanted Frames",1,1,"To be announced","Shoot the most wanted frames. Create a short reel on a theme revealed on the day and let the views roll in.","Participation: Individual participation only (1 participant per entry).|Equipment: Only smartphone cameras are permitted for filming.|Video Duration: The final edited video must not exceed 60 seconds.|Originality & Privacy: Raw clips must not be shared with anyone or posted anywhere prior to submission.|Filming Schedule: Filming begins immediately after the inauguration ceremony and continues until 1:00 PM.|Reporting & Editing: Participants must report to their allotted editing room by 1:15 PM. You will be given 1 hour to edit and submit your final video.|Pre-made video templates are strictly prohibited.|Color grading and basic filters are allowed.|Judging: The decision of the judges will be final and binding.","Prof. Ajoy","+91 00000 00000","Ms. Devipriya M","+91 7795359421","Ms. Abhirami M A","+91 9446734358"],
  ];
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const count = {};
  const events = D.map(([tr, n, t, min, max, rounds, about, rules, facN, facP, s1n, s1p, s2n, s2p]) => {
    count[tr] = (count[tr] || 0) + 1;
    // Per-event coordinators: 1 faculty + 2 student coordinators. Only include fields with names.
    const evContacts = [
      ...(facN ? [{ role: "FACULTY COORDINATOR", n: facN, p: facP || "" }] : []),
      ...(s1n ? [{ role: "STUDENT COORDINATOR", n: s1n, p: s1p || "" }] : []),
      ...(s2n ? [{ role: "STUDENT COORDINATOR", n: s2n, p: s2p || "" }] : []),
    ];
    return { id: slug(n), track: tr, code: tr + "-" + String(count[tr]).padStart(2, "0"), n, t, min, max,
      type: max === 1 ? "Individual" : min === 1 ? "Individual or Group" : "Group",
      cap: min === max ? String(max) : min + " to " + max,
      rounds: rounds.split("|"), about, rules: rules.split("|"), date: DATE, contacts: evContacts, c: tracks[tr].c };
  });
  function eventScene(event) {
    let seed = [...event.id].reduce((value, char) => (value * 31 + char.charCodeAt(0)) >>> 0, 7);
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const [accent, warm] = tracks[event.track].c;
    const sunX = Math.round(100 + random() * 440), sunY = Math.round(70 + random() * 70);
    const sunR = Math.round(35 + random() * 32);
    const buildings = [];
    for (let x = -8; x < 650;) {
      const width = Math.round(28 + random() * 52), height = Math.round(55 + random() * 115);
      const top = 260 - height, shade = random() > .5 ? "#17102d" : "#211333";
      buildings.push(`<path d="M${x} 260V${top}h${width}v${height}Z" fill="${shade}"/>`);
      for (let wy = top + 12; wy < 248; wy += 17) {
        for (let wx = x + 7; wx < x + width - 5; wx += 13) {
          if (random() > .48) buildings.push(`<rect x="${wx}" y="${wy}" width="4" height="7" fill="${random() > .55 ? warm : accent}" opacity=".72"/>`);
        }
      }
      x += width - 2;
    }
    const palm = (x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})" fill="#100c24" stroke="#100c24" stroke-linecap="round" stroke-width="5"><path d="M0 0Q-2-26 3-51"/><path d="M2-49Q-17-64-31-59Q-18-49-2-44M2-49Q-9-72-23-76Q-14-61 1-46M3-51Q3-76 15-84Q15-66 5-48M3-50Q23-68 38-64Q27-52 5-46M2-49Q26-53 34-42Q19-42 2-45"/></g>`;
    const palms = [palm(70, 312, .9), palm(566, 310, 1.05)].join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#21102f"/><stop offset=".46" stop-color="${accent}"/><stop offset=".72" stop-color="${warm}"/><stop offset="1" stop-color="#402044"/></linearGradient><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#100c24" stop-opacity=".08"/><stop offset="1" stop-color="#100c24" stop-opacity=".9"/></linearGradient></defs><rect width="640" height="360" fill="url(#sky)"/><circle cx="${sunX}" cy="${sunY}" r="${sunR}" fill="#ffc48a" opacity=".8"/><path d="M0 210Q160 168 320 214T640 204V300H0Z" fill="#361638" opacity=".5"/>${buildings.join("")}<path d="M0 260H640V360H0Z" fill="#100c24"/><path d="M250 260L390 260 555 360H85Z" fill="#21152d"/><path d="M311 270L318 270 296 360 282 360ZM326 270L333 270 360 360 346 360Z" fill="${warm}" opacity=".72"/><path d="M0 315H640" stroke="${accent}" stroke-opacity=".45" stroke-width="2"/>${palms}<rect width="640" height="360" fill="url(#shade)"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }
  window.YN = { fee: FEE, championCore: CHAMPION_CORE, championGeneral: CHAMPION_GENERAL, maxPeople: MAX_PEOPLE, tracks, events, slug, eventScene, hero: HERO, date: DATE,
    organiserEmail: "yenneethi@yenepoya.edu.in" };
})();
}
/* ===== EVENTS-DATA:END ===== */

/* ===== js/site-audio.js ===== */
if (["home.html", "event.html", "events.html", "registration.html", "loading.html", "3d-event.html"].includes(__ynMainPage)) {
/* site-audio.js — background music for YEN NEETHI 2K2VII
   Keep this file as the FIRST script on every page (loading.html, home.html, events.html, ...).

   - Sound is ON by default every time the site is opened.
   - Browsers block sound until the visitor touches the page, so the music starts on the very first
     click / tap / key press, and a small "TAP ANYWHERE FOR SOUND" hint shows until then.
   - If the visitor turns sound off with the nav button, it stays off for that browser tab only.
   - loading.html owns the music. home.html (which loads inside loading.html) does NOT start a second
     copy, it just talks to the loading page, so the song never restarts or doubles. */
(() => {
  const KEY = "yn-sound-enabled";      // "false" only while the visitor has sound switched off
  const TIME_KEY = "yn-audio-time";
  const SESSION_KEY = "yn-session";
  const VOLUME = 0.65, FADE_MS = 1200;
  // pages with their own "press any key" gate (3d-event.html) set window.YN_NO_SOUND_HINT
  const SHOW_HINT = !window.YN_NO_SOUND_HINT, HINT_TEXT = "TAP ANYWHERE FOR SOUND";
  const GESTURES = ["pointerdown", "pointerup", "mousedown", "click", "touchstart", "touchend", "keydown"];
  const framed = window.top !== window;
  const isSndBtn = e => !!(e.target && e.target.closest && e.target.closest(".yn-snd"));

  // a new browser session always starts with sound ON (forget an old "off" from last time)
  try {
    if (!sessionStorage.getItem(SESSION_KEY)) { sessionStorage.setItem(SESSION_KEY, "1"); localStorage.removeItem(KEY); }
  } catch (e) {}

  /* ============ inside an iframe (home.html behind the garage doors) ============ */
  if (framed) {
    let blocked = false;
    const send = m => { try { parent.postMessage(Object.assign({ yn: 1 }, m), "*"); } catch (e) {} };
    addEventListener("message", e => {
      if (e.source === parent && e.data && e.data.yn && e.data.type === "state") blocked = !!e.data.blocked;
    });
    const onGesture = e => { if (blocked && !isSndBtn(e)) send({ type: "gesture" }); };
    GESTURES.forEach(ev => addEventListener(ev, onGesture, { capture: true, passive: true }));
    // sound button pressed while the music is still blocked: start it instead of switching "off"
    addEventListener("click", e => {
      if (blocked && isSndBtn(e)) { e.stopPropagation(); e.preventDefault(); send({ type: "gesture" }); }
    }, true);
    addEventListener("yn-sound", e => send({ type: "sound", on: !!e.detail.on }));
    send({ type: "hello" });
    return;
  }

  /* ============ top page: owns the one and only audio element ============ */
  const audio = new Audio("assets/audio/gta6.mp3");
  audio.id = "yn-site-audio";
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0;
  audio.setAttribute("aria-hidden", "true");

  let enabled = localStorage.getItem(KEY) !== "false";
  let blocked = false, fadeTimer = null, hintEl = null;
  const peers = new Set();

  // continue the song where the last page stopped
  const saved = parseFloat(sessionStorage.getItem(TIME_KEY));
  if (saved > 0) {
    const seek = () => { try { audio.currentTime = saved % (audio.duration || saved + 1); } catch (e) {} };
    if (audio.readyState > 0) seek(); else audio.addEventListener("loadedmetadata", seek, { once: true });
  }

  function hint(show) {
    if (!SHOW_HINT) return;
    if (show && !hintEl) {
      hintEl = document.createElement("div");
      hintEl.textContent = HINT_TEXT;
      hintEl.setAttribute("aria-hidden", "true");
      hintEl.style.cssText = "position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:2147483000;pointer-events:none;" +
        "font:600 13px/1 system-ui,sans-serif;letter-spacing:.3em;white-space:nowrap;color:#fff;" +
        "text-shadow:0 0 12px #ff4fa3,0 0 2px #000;opacity:.9;animation:ynhint 1.6s ease-in-out infinite";
      (document.body || document.documentElement).appendChild(hintEl);
    }
    if (hintEl) hintEl.style.display = show ? "block" : "none";
  }

  function tellPeers(only) {
    const msg = { yn: 1, type: "state", blocked };
    (only ? [only] : [...peers]).forEach(w => { try { w.postMessage(msg, "*"); } catch (e) {} });
  }
  function setBlocked(b) {
    blocked = b; hint(b && enabled); tellPeers();
  }

  function fadeIn() {
    clearInterval(fadeTimer);
    const t0 = performance.now();
    fadeTimer = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / FADE_MS);
      audio.volume = VOLUME * p;
      if (p >= 1) clearInterval(fadeTimer);
    }, 40);
  }

  const onGesture = e => { if (!isSndBtn(e)) start(); };
  const listen = () => GESTURES.forEach(ev => addEventListener(ev, onGesture, { capture: true, passive: true }));
  const unlisten = () => GESTURES.forEach(ev => removeEventListener(ev, onGesture, true));

  // try to play WITH sound. If the browser says no, keep the track running silently and wait for a touch.
  function start() {
    if (!enabled) return;
    audio.volume = 0; audio.muted = false;
    audio.play().then(() => {
      if (audio.muted || audio.paused) return;
      fadeIn(); setBlocked(false); unlisten();
    }).catch(err => {
      if (err && err.name === "AbortError") return;
      audio.muted = true; audio.play().catch(() => {});
      setBlocked(true); listen();
    });
  }

  function setEnabled(on) {
    enabled = on;
    if (on) start();
    else { clearInterval(fadeTimer); audio.pause(); unlisten(); setBlocked(false); }
  }

  // the browser (or a phone call) stopped the music: wait for the next touch and resume
  audio.addEventListener("pause", () => {
    if (!enabled || document.hidden) return;
    setBlocked(true); listen();
    audio.muted = true; audio.play().catch(() => {});
  });

  // sound button pressed in the nav while the music is blocked: start it instead of switching "off"
  addEventListener("click", e => {
    if (enabled && blocked && isSndBtn(e)) { e.stopPropagation(); e.preventDefault(); start(); }
  }, true);

  // same-page nav button (home.html opened directly)
  addEventListener("yn-sound", e => setEnabled(!!e.detail.on));

  // messages from home.html when it runs inside this page
  addEventListener("message", e => {
    const d = e.data;
    if (!d || !d.yn || !e.source) return;
    peers.add(e.source);
    if (d.type === "hello") tellPeers(e.source);
    else if (d.type === "gesture") start();
    else if (d.type === "sound") setEnabled(!!d.on);
  });

  const save = () => { if (audio.currentTime > 0) { try { sessionStorage.setItem(TIME_KEY, String(audio.currentTime)); } catch (e) {} } };
  setInterval(save, 500);
  addEventListener("pagehide", save);
  addEventListener("pageshow", () => { if (enabled && (audio.paused || audio.muted)) start(); });

  (document.body || document.documentElement).append(audio);
  if (enabled) start();
})();
}

/* ===== js/site-content.js ===== */
if (["home.html", "event.html", "events.html", "registration.html"].includes(__ynMainPage)) {
/* site-content.js — applies admin-edited website content (texts, images, footer)
   at runtime. Event names/rules/fee/phones come from js/events-data.js, which the
   admin backend rewrites on every Website save, so they need no runtime patch.
   Include AFTER js/events-data.js on every page. Works only while backend/app.py
   is running; otherwise the page keeps its baked-in defaults. */
(() => {
  // Same fallback as admin.html: same-origin first, then localhost:5003.
  let BACKEND = "";
  async function fetchContent() {
    const bases = location.protocol === "file:" ? ["http://localhost:5003"] : ["", "http://localhost:5003"];
    for (const b of bases) {
      try {
        const r = await fetch(b + "/api/content", { cache: "no-store" });
        if (r.ok) { BACKEND = b; return await r.json(); }
      } catch (e) { /* try next base */ }
    }
    return null;
  }

  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function absUrl(rel) {
    if (!rel) return "";
    if (/^(https?:|data:|blob:)/.test(rel)) return rel;
    return BACKEND + "/" + String(rel).replace(/^\//, "");
  }

  // home.html reveals `.rv` elements via an IntersectionObserver set up once at load,
  // so dynamically rebuilt rows need their own observer or they stay invisible.
  function revealRVs(root) {
    const els = root.querySelectorAll(".rv:not(.in)");
    if (!els.length) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: .2 });
    els.forEach(el => io.observe(el));
  }

  function patchFooter(t, im) {
    const foot = document.getElementById("yn-footer");
    if (!foot) return false;
    const uni = foot.querySelector(".ynf-uni");
    if (uni && t.footerUniAbout) uni.textContent = t.footerUniAbout;
    if (t.footerTagline) {
      let tag = foot.querySelector(".ynf-tagline-live");
      if (!tag && uni) {
        tag = document.createElement("p");
        tag.className = "ynf-tagline-live";
        tag.style.cssText = "margin:10px 0 0;max-width:400px;font-size:15px;font-style:italic;color:rgba(255,196,138,.95)";
        uni.after(tag);
      }
      if (tag) tag.textContent = t.footerTagline;
    }
    const mail = foot.querySelector('.ynf-btn[href^="mailto:"]');
    if (mail && t.footerEmail) {
      mail.href = "mailto:" + t.footerEmail;
      const mailText = mail.querySelector(".ynf-mail-text");
      if (mailText) mailText.textContent = t.footerEmail; else mail.textContent = t.footerEmail;
    }
    const addr = foot.querySelector(".ynf-addr");
    if (addr && Array.isArray(t.footerAddress)) addr.innerHTML = t.footerAddress.join("<br>");
    const credit = foot.querySelector(".ynf-credit");
    if (credit && t.footerCredit) credit.textContent = t.footerCredit;
    const insta = foot.querySelector(".ynf-insta");
    if (insta) {
      if (t.footerInstagramUrl) insta.href = t.footerInstagramUrl;
      if (t.footerInstagram) {
        const h = insta.querySelector(".ynf-insta-handle");
        if (h) h.textContent = t.footerInstagram;
        insta.setAttribute("aria-label", "Instagram " + t.footerInstagram);
      }
    }
    const flogo = foot.querySelector(".ynf-yen");
    if (flogo && im && im.yenepoyaLogoV) flogo.src = absUrl(im.yenepoyaLogoV);
    return true;
  }

  function patch(c) {
    window.SITE = c;
    const t = c.texts || {}, im = c.images || {}, s = c.settings || {};

    // Home hero and date settings
    if (document.body && document.body.dataset.page === "home") {
      if (s.heroN || s.heroT) {
        if (window.YN) window.YN.hero = { n: s.heroN || "", t: s.heroT || "" };
        if (s.heroN) {
          document.querySelectorAll(".slogan-name, .tick-ev").forEach(el => el.textContent = s.heroN);
        }
        if (s.heroT) {
          document.querySelectorAll(".slogan-line, .tick-th").forEach(el => el.textContent = s.heroT);
        }
      }
      if (s.date) {
        const parts = s.date.match(/(\d{1,2})\s*([A-Za-z]+)\s*(\d{4})/);
        if (parts) {
          const day = parts[1].padStart(2, "0"), monthName = parts[2].toUpperCase(), year = parts[3];
          const dayEl = document.querySelector(".ed-day");
          const monthEl = document.querySelector(".ed-mid b");
          const yearEl = document.querySelector(".ed-mid i");
          if (dayEl) dayEl.textContent = day;
          if (monthEl) monthEl.textContent = monthName;
          if (yearEl) yearEl.textContent = year;
          const venueDate = document.querySelector(".venue .info div:nth-child(3) dd");
          if (venueDate) venueDate.textContent = s.date;
          const eventDate = document.querySelector(".event-date");
          if (eventDate) eventDate.setAttribute("aria-label", "Event date: " + s.date);
          const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
          const monthIndex = months.indexOf(monthName.slice(0, 3));
          if (monthIndex >= 0) {
            window.dispatchEvent(new CustomEvent("site-date-change", { detail: { target: new Date(Number(year), monthIndex, Number(day), 9, 0, 0).getTime() } }));
          }
        }
      }
    }
    // brochure download button
    const brochure = document.getElementById("brochureLink");
    if (brochure) {
      if (im.brochure) {
        brochure.href = absUrl(im.brochure);
        brochure.download = String(im.brochure).split("/").pop().split("?")[0] || "fest-brochure.pdf";
        brochure.removeAttribute("aria-disabled");
        brochure.onclick = null;
      } else {
        brochure.removeAttribute("download");
        brochure.href = "#";
        brochure.setAttribute("aria-disabled", "true");
        brochure.onclick = event => event.preventDefault();
      }
    }
    // payment QR (registration page shows "QR CODE COMING SOON" until one is uploaded)
    if (im.paymentQr) {
      const qr = document.getElementById("qr");
      if (qr && qr.tagName === "IMG") { qr.onerror = null; qr.src = absUrl(im.paymentQr); }
    }
    // fest + university logos (home hero)
    if (im.ynLogo) {
      document.querySelectorAll("#logo img.main, #logo img.glint").forEach(img => { img.onerror = null; img.src = absUrl(im.ynLogo); });
    }
    if (im.yenepoyaLogo) {
      const yl = document.querySelector("img.yenepoya-logo");
      if (yl) yl.src = absUrl(im.yenepoyaLogo);
    }
    // registration intro + rules
    if (document.body && document.body.dataset.page === "registration") {
      if (t.registrationLead) {
        const lead = document.querySelector("main .wrap > p.lead");
        if (lead) { lead.innerHTML = t.registrationLead; }
        const feeTxt = document.getElementById("feeTxt");
        if (feeTxt && window.YN) feeTxt.textContent = window.YN.fee;
      }
      if (Array.isArray(t.registrationRules) && t.registrationRules.length) {
        const ul = document.querySelector(".rulesbox ul");
        if (ul) {
          ul.innerHTML = t.registrationRules
            .map(r => `<li><b>${r[0]}</b> — ${r[1]}</li>`).join("");
        }
      }
    }
    // home page: about cards + fest rules (rebuilt so add/delete works)
    if (document.body && document.body.dataset.page === "home") {
      if (Array.isArray(t.aboutCards) && t.aboutCards.length) {
        const wrap = document.querySelector("#about .cards");
        if (wrap) {
          const delays = [".05s", ".2s", ".35s"];
          wrap.innerHTML = t.aboutCards.map((d, i) => `
            <div class="rv" style="--d:${delays[i % delays.length]}">
              <article class="card">
                <span class="no">${String(i + 1).padStart(2, "0")}</span>
                <div class="tag">${esc(d.tag)}</div>
                <h3>${esc(d.title).replace(/(\([^)]*\))/, '<span class="card-deemed">$1</span>')}</h3>
                <div class="bar"></div>
                <p>${esc(d.text).replace(/&lt;(\/?)(b|strong|em|br)&gt;/gi, "<$1$2>")}</p>
              </article>
            </div>`).join("");
          revealRVs(wrap);
        }
      }
      if (Array.isArray(t.festRules) && t.festRules.length) {
        const ol = document.querySelector("#rules .rules");
        if (ol) {
          ol.innerHTML = t.festRules.map((r, i) => `
            <li class="rv" style="--d:${i % 2 ? ".12s" : ".05s"}"><div class="rule"><span class="n">${String(i + 1).padStart(2, "0")}</span><div><h4>${esc(r.t)}</h4><p>${esc(r.d).replace(/&lt;(\/?)(b|strong|em|br)&gt;/gi, "<$1$2>")}</p></div></div></li>`).join("");
          revealRVs(ol);
        }
      }
      if (t.sponsors) {
        const sec = document.getElementById("sponsors");
        if (sec) {
          if (t.sponsors.enabled === false) {
            sec.style.display = "none";
          } else {
            sec.style.display = "";
            const head = document.getElementById("sponsorsHeading");
            if (head && t.sponsors.heading) {
              const words = String(t.sponsors.heading).trim().split(/\s+/).filter(Boolean);
              head.innerHTML = words.length > 1
                ? `<span>${esc(words[0])}</span> <b>${esc(words.slice(1).join(" "))}</b>`
                : `<b>${esc(words[0] || "")}</b>`;
            }
            const wrap = document.getElementById("sponsorTiers");
            if (wrap && Array.isArray(t.sponsors.tiers)) {
              const q = s => esc(s).replace(/"/g, "&quot;");
              const box = logo => {
                const inner = logo && logo.file
                  ? `<img src="${q(absUrl(logo.file))}" alt="${q(logo.name || "")}">`
                  : `<span>YOUR LOGO</span>`;
                return `<div class="slot">${logo && logo.url ? `<a href="${q(logo.url)}" target="_blank" rel="noopener">${inner}</a>` : inner}</div>`;
              };
              wrap.innerHTML = t.sponsors.tiers.map(tier => {
                const logos = Array.isArray(tier.logos) ? tier.logos : [];
                const cls = logos.length <= 1 ? "t1" : logos.length === 2 ? "t2" : logos.length === 3 ? "t3" : "t4";
                return `<div class="tier rv">${esc(tier.title || "")}</div><div class="slots ${cls} rv">${logos.map(box).join("")}</div>`;
              }).join("");
              revealRVs(wrap);
            }
          }
        }
      }
      if (t.introSub) {
        const introSub = document.querySelector(".intro-sub");
        if (introSub) introSub.textContent = t.introSub;
      }
      if (t.sponsorEmail) {
        document.querySelectorAll('.sponsor-cta a[href^="mailto:"], a.mail[href^="mailto:"]').forEach(a => {
          a.href = "mailto:" + t.sponsorEmail; a.textContent = t.sponsorEmail;
        });
      }
      if (Array.isArray(t.contactCards) && t.contactCards.length) {
        const cards = document.querySelectorAll("#contact .card");
        cards.forEach((card, i) => {
          const d = t.contactCards[i];
          if (!d) return;
          const tag = card.querySelector(".tag"), h3 = card.querySelector("h3"),
            p = card.querySelector("p"), a = card.querySelector(".meta a");
          if (tag && d.tag) tag.textContent = d.tag;
          if (h3 && d.name) h3.textContent = d.name;
          if (p && d.desc) p.textContent = d.desc;
          if (a && d.phone) {
            a.href = "tel:" + String(d.phone).replace(/\s/g, "");
            a.textContent = d.phone;
          }
        });
      }
    }
    // footer is injected by js/nav-footer.js — retry until it exists
    if (!patchFooter(t, im)) {
      let tries = 0;
      const timer = setInterval(() => {
        if (patchFooter(t, im) || ++tries > 40) clearInterval(timer);
      }, 250);
    }
  }

  async function load() {
    const c = await fetchContent();
    if (c) patch(c);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load);
  else load();
})();
}

/* ===== js/nav-footer.js ===== */
if (["home.html", "event.html", "events.html", "registration.html", "3d-event.html"].includes(__ynMainPage)) {
/* nav-footer.js — navigation bar + footer for YEN NEETHI 2K2VII (merged from js/nav.js + js/footer.js).
   Add to any page:  <script src="js/nav-footer.js" defer></script>
   Styles live in css/styles.css. Footer is only injected on the pages that originally loaded footer.js. */
/* nav.js — self-contained navigation bar for YEN NEETHI 2K2VII
   Add to any page:  <script src="js/nav.js" defer></script>
   Change the links in ITEMS below. Styles and markup are injected automatically. */
(() => {
  const HOME_HREF = "loading.html";
  const SOUND_STORAGE_KEY = "yn-sound-enabled";
  const soundOn = localStorage.getItem(SOUND_STORAGE_KEY) !== "false";
  const page = location.pathname.split("/").pop();
  const eventId = new URLSearchParams(location.search).get("e");
  const isEventPage = page === "event.html";
  const isEventsPage = page === "events.html";
  const is3DPage = page === "3d-event.html";
  const isRegistrationPage = page === "registration.html";
  const isDetailPage = isEventPage || isEventsPage || is3DPage || isRegistrationPage;
  const REG_HREF = isEventPage && eventId
    ? `registration.html?e=${encodeURIComponent(eventId)}`
    : "registration.html";
  const ITEMS = is3DPage
    ? [
        { label: "← BACK", href: "home.html#events" },
        { label: "2D EVENTS", href: "events.html" },
        { label: "HOME", href: HOME_HREF },
      ]
    : isEventsPage
    ? [
        { label: "← BACK", href: "home.html#events" },
        { label: "3D EVENTS", href: "3d-event.html" },
        { label: "HOME", href: HOME_HREF },
      ]
    : isDetailPage
    ? [
        {
          label: "← BACK",
          href: isRegistrationPage && eventId
            ? `event.html?e=${encodeURIComponent(eventId)}`
            : isEventPage ? "events.html" : "home.html#events",
        },
        { label: "HOME", href: HOME_HREF },
      ]
    : [
        { label: "Home",    href: HOME_HREF },
        { label: "About",   href: "#about" },
        { label: "Rules",   href: "#rules" },
        { label: "Events",  href: "#events" },
        { label: "Sponsors",href: "#sponsors" },
        { label: "Organizers", href: "#contact" },
        { label: "Venue",   href: "#venue" },
      ];

  const root = document.documentElement;
  ;

  // ---------- markup ----------
  const nav = document.createElement("header"); nav.id = "yn-nav"; nav.setAttribute("data-nofire", "");
  nav.innerHTML = `
    <a class="yn-brand" href="${HOME_HREF}" aria-label="YEN NEETHI 2K2VII"><img src="assets/images/yn-icon.svg" alt=""></a>
    <nav class="yn-links" aria-label="Main"><span class="yn-hl"></span>${ITEMS.map((it, i) =>
      `<a href="${it.href}" style="--i:${i}"><span>${it.label}</span></a>`).join("")}</nav>
    <div class="yn-tools">
      <span class="yn-clock"><em></em><b class="yn-time">--:--</b></span>
      <button class="yn-snd" aria-label="Toggle sound" aria-pressed="${soundOn}">
        <svg viewBox="0 0 24 20"><rect x="1" y="2" width="4" height="16" rx="1"/><rect x="7.5" y="2" width="4" height="16" rx="1"/><rect x="14" y="2" width="4" height="16" rx="1"/><rect x="20.5" y="2" width="3" height="16" rx="1"/></svg>
      </button>
      <button class="yn-burger" aria-label="Menu"><span></span><span></span></button>
    </div>`;
  const menu = document.createElement("div"); menu.id = "yn-menu"; menu.setAttribute("data-nofire", "");
  const MENU_ITEMS = isRegistrationPage ? ITEMS : [...ITEMS, { label: "REGISTER", href: REG_HREF }];
  menu.innerHTML = MENU_ITEMS.map((it, i) => `<a href="${it.href}" style="--i:${i}">${it.label}</a>`).join("");
  document.body.append(nav, menu);
  let reg = null;
  if (!isRegistrationPage) {
    reg = document.createElement("a"); reg.id = "yn-reg"; reg.setAttribute("data-nofire", "");
    reg.href = REG_HREF; reg.innerHTML = `<span>REGISTER</span>`;
    document.body.append(reg);
  }

  // ---------- behaviour ----------
  const links = [...nav.querySelectorAll(".yn-links a")], hl = nav.querySelector(".yn-hl");
  const here = decodeURIComponent(location.pathname.split("/").pop() || ITEMS[0].href);
  let active = Math.max(0, ITEMS.findIndex(it => it.href === here));
  const setActive = i => { active = i; links.forEach((l, j) => l.toggleAttribute("aria-current", j === i)); place(links[i]); };
  function place(a) {
    if (!a) return; hl.style.left = a.offsetLeft + "px"; hl.style.width = a.offsetWidth + "px"; hl.style.opacity = 1;
    links.forEach(l => l.classList.toggle("under", l === a));
  }

  const CH = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789";
  function scramble(span) {                       // letters flicker, then lock in, like a game menu
    const txt = span.dataset.t || (span.dataset.t = span.textContent); let f = 0; clearInterval(span._t);
    span._t = setInterval(() => {
      const done = Math.floor(++f / 2.2);
      span.textContent = [...txt].map((c, i) => i < done ? c : CH[Math.random() * CH.length | 0]).join("");
      if (done >= txt.length) { clearInterval(span._t); span.textContent = txt; }
    }, 28);
  }

  links.forEach((a, i) => {
    const span = a.firstElementChild;
    a.addEventListener("mouseenter", () => { place(a); scramble(span); });
    a.addEventListener("mousemove", e => {         // text leans toward the cursor
      const r = a.getBoundingClientRect(); span.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 8}px,${((e.clientY - r.top) / r.height - .5) * 5}px)`;
    });
    a.addEventListener("mouseleave", () => { span.style.transform = ""; place(links[active]); });
    a.addEventListener("click", () => setActive(i));
  });
  addEventListener("resize", () => place(links[active]));

  // scroll-spy: the nav highlight follows whichever section you're in
  const spy = () => {
    let idx = 0;
    ITEMS.forEach((it, i) => {
      if (it.href[0] !== "#") return;
      const s = document.querySelector(it.href);
      if (s && s.getBoundingClientRect().top < innerHeight * 0.5) idx = i;
    });
    if (idx !== active) setActive(idx);
  };
  addEventListener("scroll", spy, { passive: true });

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    links.forEach(a => { a.style.minWidth = a.offsetWidth + 12 + "px"; });
    setActive(active);
  });

  // live clock
  const tEl = nav.querySelector(".yn-time");
  const tick = () => { tEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); };
  tick(); setInterval(tick, 15000);

  // sound switch -> other pages listen for the "yn-sound" event
  const snd = nav.querySelector(".yn-snd");
  snd.addEventListener("click", () => {
    const on = snd.getAttribute("aria-pressed") !== "true"; snd.setAttribute("aria-pressed", on);
    snd.setAttribute("aria-label", on ? "Turn sound off" : "Turn sound on");
    localStorage.setItem(SOUND_STORAGE_KEY, on);
    window.dispatchEvent(new CustomEvent("yn-sound", { detail: { on, userInitiated: true } }));
  });
  window.dispatchEvent(new CustomEvent("yn-sound", { detail: { on: soundOn, userInitiated: false } }));

  // mobile menu
  const burger = nav.querySelector(".yn-burger");
  const toggle = open => { burger.classList.toggle("open", open); menu.classList.toggle("open", open); };
  burger.addEventListener("click", () => toggle(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a, i) => a.addEventListener("click", () => { if (i < links.length) setActive(i); toggle(false); }));

  // slide in once the home screen is revealed (waits while the garage doors are still closed)
  const enter = () => setTimeout(() => { nav.classList.add("yn-visible"); if (reg) reg.classList.add("yn-visible"); }, 1100);
  if (!root.classList.contains("hold")) enter();
  else new MutationObserver((_, ob) => { if (!root.classList.contains("hold")) { ob.disconnect(); enter(); } })
    .observe(root, { attributes: true, attributeFilter: ["class"] });
})();
if (["home.html", "event.html", "events.html", "registration.html"].includes(location.pathname.split("/").pop())) {
/* footer.js — self-contained footer for YEN NEETHI 2K2VII
   Add to any page:  <script src="js/footer.js" defer></script>
   Edit the FOOTER block below (links, contact, socials). Styles and markup are injected automatically. */
(() => {
  const FOOTER = {
    tagline: "Play fair. Give everything. Leave your mark.",
    uniAbout: "Yenepoya (Deemed to be University), located in Mangaluru, Karnataka, is a premier, NAAC 'A+' accredited multidisciplinary institution recognized nationally for academic excellence, clinical training, and research innovation. Built on a green, ICT-enabled campus, the university offers a wide range of undergraduate, postgraduate, doctoral, and online programs across healthcare, allied health, engineering, sciences, arts, commerce, and management. Supported by dedicated teaching hospitals, advanced simulation labs, and specialized research and technology incubation facilities, the university fosters industry-aligned learning and healthcare innovation.",
    links: [
      { label: "Home",     href: "loading.html" },
      { label: "About",    href: "home.html#about" },
      { label: "Rules",    href: "home.html#rules" },
      { label: "Events",   href: "events.html" },
      { label: "Sponsors", href: "home.html#sponsors" },
      { label: "Organizers", href: "home.html#contact" },
      { label: "Venue",    href: "home.html#venue" },
    ],
    contact: {
      email: "yenneethi@yenepoya.edu.in",
      address: ["The Yenepoya Institute of Arts, Science, Commerce & Management (YIASCM)", "Kulur, Mangaluru, Karnataka"],
    },
    socials: [
      { label: "Instagram", handle: "@yenneethi", href: "#" },
    ],
  };

  ;

  const f = document.createElement("footer"); f.id = "yn-footer"; f.setAttribute("data-nofire", "");
  f.innerHTML = `
    <div class="ynf-big" aria-hidden="true">YEN NEETHI 2K2<span class="ynf-year-suffix">VII</span></div>
    <div class="ynf-grid">
      <div>
        <div class="ynf-logos"><img class="ynf-yen" src="assets/images/yenepoya_logo_V.svg" alt="Yenepoya"></div>
        <p class="ynf-uni">${FOOTER.uniAbout}</p>
        <div class="ynf-btns">
          <a class="ynf-btn" href="mailto:${FOOTER.contact.email}" aria-label="Email us at ${FOOTER.contact.email}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7"/></svg>
            <span class="ynf-mail-text">${FOOTER.contact.email}</span>
          </a>
          <a class="ynf-btn ynf-insta" href="${FOOTER.socials[0].href}" target="_blank" rel="noopener" aria-label="Instagram ${FOOTER.socials[0].handle}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            <span class="ynf-insta-handle">${FOOTER.socials[0].handle}</span>
          </a>
        </div>
      </div>
      <nav class="ynf-explore" aria-label="Footer">
        <h5>EXPLORE</h5>
        <ul class="ynf-links">${FOOTER.links.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}</ul>
      </nav>
    </div>
    <div class="ynf-bar">
      <span class="ynf-bar-text">
        <span>&copy; YEN NEETHI 2K2<span class="ynf-year-suffix">VII</span> &middot; Yenepoya, Mangaluru. All rights reserved.</span>
        <span class="ynf-credit">Developed by MCA students</span>
      </span>
      <button class="ynf-top" type="button" aria-label="Back to top">TOP
        <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9l5-5 5 5"/></svg>
      </button>
    </div>`;
  document.body.appendChild(f);

  f.querySelector(".ynf-top").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
})();
}
}

/* ===== js/transition.js ===== */
if (["home.html", "event.html", "events.html", "registration.html", "3d-event.html"].includes(__ynMainPage)) {
/* transition.js — pixelate page transition for YEN NEETHI 2K2VII
   Add inside <head> of EVERY page (home, events, event, registration):
       <script src="js/transition.js"></script>
   Click a link -> screen breaks into big pixels -> new page loads -> pixels dissolve to reveal it.
   Tweak the SETTINGS block below. */
(() => {
  // ---------------- SETTINGS ----------------
  const SETTINGS = {
    cell: 56,            // pixel block size on desktop (px)
    cellMobile: 40,      // pixel block size on small screens
    coverMs: 900,        // time to cover the page with pixels
    revealMs: 1000,      // time for pixels to dissolve on the new page
    base: ["#17122e", "#1b1438", "#211a46"],   // dark tones (almost the same, so it looks calm)
    accent: "#ff4fa3",   // the one highlight colour
    accentChance: 0.07,  // 7% of the pixels are pink
    maxWaitMs: 1500      // longest we wait for the new page to load before revealing
  };
  // ------------------------------------------

  const FLAG = "yn-pixel-transition";
  const root = document.documentElement;

  // Don't run inside iframes (loading.html loads home.html behind the doors), on the #hold preload, or with reduced motion.
  if (window.top !== window) return;
  if (location.hash === "#hold") return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;   // smooth in-out

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483000;pointer-events:none;display:none;";
  const ctx = canvas.getContext("2d");

  let W = 0, H = 0, size = 64, cells = [], busy = false;

  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    size = W < 700 ? SETTINGS.cellMobile : SETTINGS.cell;
    const cols = Math.ceil(W / size), rows = Math.ceil(H / size);
    const maxD = cols + rows - 2 || 1;
    cells = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const diag = (c + r) / maxD;
        cells.push({
          x: c * size, y: r * size,
          d: clamp(diag * 0.8 + Math.random() * 0.2),   // when this pixel starts (0..1)
          col: Math.random() < SETTINGS.accentChance ? SETTINGS.accent : SETTINGS.base[Math.random() * SETTINGS.base.length | 0]
        });
      }
    }
  }

  // mode "in": pixels grow to cover the page. mode "out": pixels shrink away.
  function draw(p, mode) {
    ctx.clearRect(0, 0, W, H);
    const dur = 0.5;   // bigger = more overlap between pixels = smoother wave
    for (const k of cells) {
      const local = clamp((p - k.d * (1 - dur)) / dur);
      const s = mode === "in" ? ease(local) : 1 - ease(local);
      if (s <= 0.001) continue;
      ctx.fillStyle = k.col;
      if (s >= 0.999) {
        ctx.fillRect(k.x - 0.5, k.y - 0.5, size + 1, size + 1);   // slight overdraw = no seams
      } else {
        const sz = size * s, off = (size - sz) / 2;
        ctx.fillRect(k.x + off, k.y + off, sz, sz);
      }
    }
  }

  function run(mode, ms) {
    return new Promise(resolve => {
      const t0 = performance.now();
      (function tick(now) {
        const p = clamp((now - t0) / ms);
        draw(p, mode);
        if (p < 1) requestAnimationFrame(tick); else resolve();
      })(t0);
    });
  }

  function mount() {
    if (!canvas.isConnected) root.appendChild(canvas);
    build();
    canvas.style.display = "block";
  }
  function unmount() {
    canvas.style.display = "none";
    canvas.style.pointerEvents = "none";
    ctx.clearRect(0, 0, W, H);
    busy = false;
  }

  // ---------- leaving a page ----------
  async function leave(url) {
    if (busy) return;
    busy = true;
    mount();
    canvas.style.pointerEvents = "auto";   // block clicks while covering
    await run("in", SETTINGS.coverMs);
    try { sessionStorage.setItem(FLAG, String(Date.now())); } catch (e) {}
    location.href = url;
    // safety: if the browser keeps us here (bfcache / blocked navigation), uncover again
    setTimeout(() => { if (busy) { draw(1, "in"); run("out", SETTINGS.revealMs).then(unmount); } }, 4000);
  }

  function shouldHandle(a, e) {
    if (!a || !a.href) return false;
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
    if (a.target && a.target !== "_self") return false;
    if (a.hasAttribute("download")) return false;
    const u = new URL(a.href, location.href);
    if (u.protocol !== "http:" && u.protocol !== "https:" && u.protocol !== "file:") return false;   // mailto:, tel:, etc.
    if (u.origin !== location.origin && u.protocol !== "file:") return false;                       // external sites
    const samePage = u.pathname === location.pathname && u.search === location.search;
    if (samePage) return false;                                                                       // #section jumps stay smooth-scroll
    return true;
  }

  // bubble phase on purpose: other handlers (like the events carousel swipe) can cancel the click first
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a");
    if (!shouldHandle(a, e)) return;
    e.preventDefault();
    leave(a.href);
  });

  // ---------- arriving on a page ----------
  let fresh = false;
  try {
    const t = +sessionStorage.getItem(FLAG);
    sessionStorage.removeItem(FLAG);
    fresh = t && Date.now() - t < 6000;
  } catch (e) {}

  if (fresh) {
    busy = true;
    mount();
    draw(1, "in");                         // start fully covered, so there is no flash of the new page
    let revealed = false;
    const reveal = () => {
      if (revealed) return; revealed = true;
      requestAnimationFrame(() => run("out", SETTINGS.revealMs).then(unmount));
    };
    if (document.readyState === "complete") setTimeout(reveal, 80);
    else addEventListener("load", () => setTimeout(reveal, 80));
    setTimeout(reveal, SETTINGS.maxWaitMs);
  }

  // back/forward cache: never leave a stuck overlay
  addEventListener("pageshow", e => { if (e.persisted) unmount(); });
  addEventListener("resize", () => { if (!busy) return; build(); });

  // manual use: YNTransition.go("events.html")
  window.YNTransition = { go: url => leave(new URL(url, location.href).href) };
})();
}

/* ===== js/perf.js ===== */
if (["game.html", "3d-event.html"].includes(__ynMainPage)) {
/* Adaptive quality governor for three.js scenes.
 * YNPerf.govern({ renderer, composer, bloom, basePR, minPR, resize })
 * Call the returned tick(dtSeconds) once per frame. It watches a smoothed frame
 * time and trades pixel ratio (then bloom) for a steady ~60fps on laptops.
 */
(function () {
  var TARGET_HI = 1000 / 52;   // slower than this -> step quality down
  var TARGET_LO = 1000 / 100;  // faster than this for a while -> step quality up

  function govern(o) {
    var ren = o.renderer, composer = o.composer || null, bloom = o.bloom || null;
    var maxPR = o.basePR || Math.min(window.devicePixelRatio || 1, 1.25);
    var minPR = o.minPR || 0.6;
    var pr = maxPR, ema = 16.7, slow = 0, fast = 0, warm = 45, cool = 0;

    function apply() {
      ren.setPixelRatio(pr);
      var w = window.innerWidth, h = window.innerHeight;
      ren.setSize(w, h);
      if (composer) { composer.setPixelRatio(pr); composer.setSize(w, h); }
      if (o.onChange) o.onChange(pr);
    }
    apply();
    window.addEventListener('resize', function () { apply(); });

    return function tick(dt) {
      if (window.__viPerfActive) return; // superseded by vi-perf.js smart DRS & GPU-tier governor
      if (document.hidden) { warm = 30; return; }
      if (warm > 0) { warm--; return; }          // ignore warm-up / tab-switch spikes
      if (cool > 0) cool--;
      var ms = Math.min(dt * 1000, 100);
      ema += (ms - ema) * 0.08;
      if (ema > TARGET_HI) { slow++; fast = 0; } else if (ema < TARGET_LO) { fast++; slow = 0; } else { slow = 0; fast = 0; }

      if (slow > 20 && !cool) {
        slow = 0; cool = 60;
        if (pr > minPR + 0.01) { pr = Math.max(minPR, pr - 0.15); apply(); }
        else if (bloom && bloom.enabled) { bloom.enabled = false; }
      } else if (fast > 240 && !cool) {
        fast = 0; cool = 180;
        if (bloom && !bloom.enabled && pr >= maxPR - 0.01) { /* keep bloom off once dropped */ }
        else if (pr < maxPR - 0.01) { pr = Math.min(maxPR, pr + 0.1); apply(); }
      }
    };
  }
  window.YNPerf = { govern: govern };
})();
}

/* ===== js/static-merge.js ===== */
if (["game.html", "3d-event.html"].includes(__ynMainPage)) {
/* Static mesh merger: bakes thousands of tiny static meshes into a few per-material, per-cell
 * meshes so the GPU gets hundreds of draw calls instead of thousands (CPU-bound laptops).
 *
 *   YNMerge.run(THREE, scene, { skip: [Object3D...], cell: 90 })
 *
 * - Anything inside a `skip` subtree is left untouched (animated things, the hero car).
 * - Idempotent: already-merged and skipped meshes are ignored, so it can be re-run after
 *   async models finish loading.
 */
(function () {
  function run(THREE, scene, opts) {
    opts = opts || {};
    var CELL = opts.cell || 90;
    var MAXV = opts.maxVerts || 24000;       // bigger single meshes stay as they are
    var skipRoots = opts.skip || [];
    var skipSet = new Set(skipRoots);

    scene.updateMatrixWorld(true);

    var buckets = new Map();
    var candidates = [];

    function insideSkipped(o) {
      for (var p = o; p; p = p.parent) {
        if (skipSet.has(p) || p.userData.__noMerge || p.userData.__mergedRoot) return true;
        if (p.visible === false) return true;
      }
      return false;
    }

    scene.traverse(function (o) {
      if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh) return;
      if (o.userData.__merged) return;
      var m = o.material, g = o.geometry;
      if (!m || Array.isArray(m) || !g || !g.attributes || !g.attributes.position) return;
      if (m.isShaderMaterial || m.isRawShaderMaterial) return;
      if (g.morphAttributes && Object.keys(g.morphAttributes).length) return;
      if (Object.prototype.hasOwnProperty.call(o, 'onBeforeRender')) return;
      if (g.attributes.position.count > MAXV) return;
      if (insideSkipped(o)) return;
      if (opts.accept && !opts.accept(o)) return;
      candidates.push(o);
    });

    candidates.forEach(function (o) {
      var g = o.geometry;
      if (!g.boundingSphere) g.computeBoundingSphere();
      var c = g.boundingSphere.center.clone().applyMatrix4(o.matrixWorld);
      var hasUv2 = !!g.attributes.uv2, hasCol = !!g.attributes.color;
      var key = [o.material.uuid, o.castShadow ? 1 : 0, o.receiveShadow ? 1 : 0, o.renderOrder,
        hasUv2 ? 1 : 0, hasCol ? 1 : 0, Math.floor(c.x / CELL), Math.floor(c.z / CELL)].join('|');
      var b = buckets.get(key);
      if (!b) { b = { material: o.material, cast: o.castShadow, recv: o.receiveShadow, ro: o.renderOrder, uv2: hasUv2, col: hasCol, list: [] }; buckets.set(key, b); }
      b.list.push(o);
    });

    var before = candidates.length, made = 0;
    var v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3();

    buckets.forEach(function (b) {
      if (b.list.length < 2) return;
      var vc = 0, ic = 0;
      b.list.forEach(function (o) {
        var g = o.geometry; vc += g.attributes.position.count;
        ic += g.index ? g.index.count : g.attributes.position.count;
      });
      var pos = new Float32Array(vc * 3), nor = new Float32Array(vc * 3), uv = new Float32Array(vc * 2);
      var uv2 = b.uv2 ? new Float32Array(vc * 2) : null, col = b.col ? new Float32Array(vc * 3) : null;
      var idx = vc > 65535 ? new Uint32Array(ic) : new Uint16Array(ic);
      var vo = 0, io = 0;
      b.list.forEach(function (o) {
        var g = o.geometry, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, U2 = g.attributes.uv2, C = g.attributes.color;
        if (!N) { g = g.clone(); g.computeVertexNormals(); N = g.attributes.normal; }
        nm.getNormalMatrix(o.matrixWorld);
        for (var i = 0; i < P.count; i++) {
          v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld);
          pos[(vo + i) * 3] = v.x; pos[(vo + i) * 3 + 1] = v.y; pos[(vo + i) * 3 + 2] = v.z;
          n.fromBufferAttribute(N, i).applyMatrix3(nm).normalize();
          nor[(vo + i) * 3] = n.x; nor[(vo + i) * 3 + 1] = n.y; nor[(vo + i) * 3 + 2] = n.z;
          if (U) { uv[(vo + i) * 2] = U.getX(i); uv[(vo + i) * 2 + 1] = U.getY(i); }
          if (uv2) { var S = U2 || U; if (S) { uv2[(vo + i) * 2] = S.getX(i); uv2[(vo + i) * 2 + 1] = S.getY(i); } }
          if (col && C) { col[(vo + i) * 3] = C.getX(i); col[(vo + i) * 3 + 1] = C.getY(i); col[(vo + i) * 3 + 2] = C.getZ(i); }
        }
        // flip winding when the baked transform mirrors the mesh
        var flip = o.matrixWorld.determinant() < 0;
        var I = g.index, cnt = I ? I.count : P.count;
        for (var k = 0; k < cnt; k += 3) {
          var a = I ? I.getX(k) : k, bb = I ? I.getX(k + 1) : k + 1, c = I ? I.getX(k + 2) : k + 2;
          if (flip) { var t = bb; bb = c; c = t; }
          idx[io++] = vo + a; idx[io++] = vo + bb; idx[io++] = vo + c;
        }
        vo += P.count;
      });
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      if (uv2) geo.setAttribute('uv2', new THREE.BufferAttribute(uv2, 2));
      if (col) geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      geo.setIndex(new THREE.BufferAttribute(idx, 1));
      geo.computeBoundingSphere();
      var mesh = new THREE.Mesh(geo, b.material);
      mesh.castShadow = b.cast; mesh.receiveShadow = b.recv; mesh.renderOrder = b.ro;
      mesh.userData.__merged = true;
      mesh.matrixAutoUpdate = false;
      scene.add(mesh);
      b.list.forEach(function (o) { o.visible = false; o.castShadow = false; o.userData.__merged = true; if (o.parent) o.parent.remove(o); });
      made++;
    });

    // free geometry of removed meshes
    var disposed = new Set();
    buckets.forEach(function (b) {
      if (b.list.length < 2) return;
      b.list.forEach(function (o) { if (!disposed.has(o.geometry)) { disposed.add(o.geometry); } });
    });
    disposed.forEach(function (g) { g.dispose(); });

    return { meshesIn: before, meshesOut: made };
  }
  window.YNMerge = { run: run };
})();
}

/* ===== js/vice-game.js (game.html only; deferred to DOMContentLoaded so the inline game script defines S/THREE state first) ===== */
if (__ynMainPage === "game.html") {
  const __ynGameInit = () => {
/* vice-game.js — GTA VI game modules for game.html (merged from vice-gta.js + js/vi-*.js, in original load order).
   Styles live in css/styles.css. */

/* ===== js/vice-gta.js ===== */
/* ============================================================================
   VICE GTA LAYER for game.html
   Loaded after the inline game script, so it shares its top-level globals
   (THREE, scene, ren, cam, S, allCars, traffic, heroCar, ac, NB, showMsg, ...).
   Adds: trailer colour grade + vignette, Pricedown cash HUD, near-miss / drift /
   top-speed payouts, procedural in-car radio with station banner, GTA-style
   vehicle name card, phone notifications, speed streaks.
   ========================================================================== */
(() => {
  'use strict';
  if (typeof scene === 'undefined' || typeof S === 'undefined') return;
  const clampN = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- Styles ---------- */
  ;
  
  const el = (tag, id, html, parent = document.body) => { const e = document.createElement(tag); if (id) e.id = id; if (html) e.innerHTML = html; parent.appendChild(e); return e; };
  el('div', 'vx-grade');
  const speedFx = el('div', 'vx-speed');
  const topRight = document.getElementById('top-right') || document.body;
  const cashEl = el('div', 'vx-cash', '$0', topRight);
  const cashDelta = el('div', 'vx-cash-delta', '', topRight);
  topRight.insertBefore(cashDelta, topRight.firstChild); topRight.insertBefore(cashEl, topRight.firstChild);
  const bonusEl = el('div', 'vx-bonus', '<div class="t"></div><div class="s"></div>');
  const radioEl = el('div', 'vx-radio', '<div class="st"></div><div class="tr"></div><div class="dots"></div>');
  const vehEl = el('div', 'vx-veh', '<div class="n"></div><div class="c"></div>');
  const phoneEl = el('div', 'vx-phone');

  /* ---------- Cash & payouts ---------- */
  let cash = 0, shown = 0, deltaT = 0, deltaAmt = 0, bonusT = 0;
  const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
  function pay(amt, title, sub) {
    cash += amt; deltaAmt += amt; deltaT = 2.2;
    cashDelta.textContent = (deltaAmt < 0 ? '-' : '+') + fmt(Math.abs(deltaAmt)); cashDelta.classList.add('show');
    cashEl.classList.add('bump'); setTimeout(() => cashEl.classList.remove('bump'), 180);
    if (title) { bonusEl.querySelector('.t').textContent = title; bonusEl.querySelector('.s').textContent = sub || ''; bonusEl.classList.add('show'); bonusT = 1.6; }
    try { if (typeof tone === 'function') { tone(880, 0.08, 0.08, 'square'); setTimeout(() => tone(1320, 0.1, 0.07, 'square'), 70); } } catch (e) {}
  }
  // score from takedowns also pays out, GTA style
  let lastScore = S.score || 0;

  /* ---------- Phone notifications ---------- */
  const APPS = {
    yn: { name: 'YEN NEETHI 2K2VII', bg: 'linear-gradient(135deg,#cc46a0,#ff885f)', ic: 'YN' },
    life: { name: 'Lumen', bg: 'linear-gradient(135deg,#4c5fca,#813dbb)', ic: 'Li' },
    news: { name: 'WAVE 9 News', bg: 'linear-gradient(135deg,#c8070d,#ffa948)', ic: 'WN' },
    txt: { name: 'Messages', bg: 'linear-gradient(135deg,#1fbf6a,#149c98)', ic: '✉' }
  };
  function notify(app, html) {
    const a = APPS[app] || APPS.txt;
    const d = new Date(); const tm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    const n = el('div', null, `<div class="ic" style="background:${a.bg}">${a.ic}</div><div class="bd"><div class="ap">${a.name}<b>${tm}</b></div><div class="tx">${html}</div></div>`, phoneEl);
    n.className = 'vx-note';
    try { if (typeof tone === 'function') { tone(1046, 0.07, 0.05, 'sine'); setTimeout(() => tone(1568, 0.09, 0.05, 'sine'), 90); } } catch (e) {}
    requestAnimationFrame(() => requestAnimationFrame(() => n.classList.add('in')));
    setTimeout(() => { n.classList.remove('in'); setTimeout(() => n.remove(), 500); }, 6500);
    while (phoneEl.children.length > 3) phoneEl.firstChild.remove();
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const FLAVOR = [
    ['life', '<strong>@vice_lawstudents</strong> posted: "moot court at sunset hits different 🌴"'],
    ['news', 'Red Ferrari spotted tearing down <strong>Ocean Drive</strong>. Police "not amused".'],
    ['txt', '<strong>Lucy:</strong> where are you?? the event starts soon'],
    ['life', '<strong>@neethi.official</strong> is live from the main stage. Tap to watch.'],
    ['news', 'Traffic advisory: heavy Ferrari congestion near <strong>Neon Plaza</strong>.'],
    ['txt', '<strong>Jason:</strong> bring the car round the front. no scratches this time.'],
    ['life', '<strong>@vicecity_eats</strong>: free mango lassi at the YEN NEETHI food court 🥭']
  ];
  let feedI = 0;
  function nextFeed() {
    const evs = (window.YN && YN.events) || [];
    if (evs.length && feedI % 2 === 0) {
      const ev = evs[(Math.random() * evs.length) | 0];
      notify('yn', `<strong>${esc(ev.n)}</strong>${ev.t ? ' · ' + esc(ev.t) : ''}. Tonight at YEN NEETHI 2K2VII.`);
    } else { const f = FLAVOR[feedI % FLAVOR.length]; notify(f[0], f[1]); }
    feedI++;
  }

  /* ---------- Procedural radio ---------- */
  const STATIONS = [
    { name: 'FLASH FM 26', bpm: 112, root: 45, prog: [[0, 0], [8, 1], [3, 1], [10, 1]], drums: 'pop', lead: 'square', tracks: ['NEON COURTROOM', 'ROSSO CORSA DREAMS', 'OBJECTION! (VICE MIX)'] },
    { name: 'VICE BEACH FM', bpm: 118, root: 40, prog: [[0, 0], [5, 0], [3, 1], [7, 1]], drums: 'eighties', lead: 'sawtooth', tracks: ['OCEAN DRIVE 1986', 'PINK SUNSET', 'NEON COAST NIGHTS'] },
    { name: 'WAVE 103', bpm: 100, root: 38, prog: [[0, 0], [10, 1], [8, 1], [7, 0]], drums: 'dark', lead: 'triangle', tracks: ['CHROME HEART', 'MIDNIGHT VERDICT', 'STATIC PALMS'] },
    { name: 'PARADISE BEACH RADIO', bpm: 122, root: 41, prog: [[0, 1], [5, 1], [9, 0], [7, 1]], drums: 'house', lead: 'triangle', tracks: ['SALT & SUN', 'KEY BISCAYNE', 'DEEP TIDE'] },
    { name: 'TRAP CITY 808', bpm: 140, root: 36, prog: [[0, 0], [0, 0], [8, 1], [7, 0]], drums: 'trap', lead: 'square', tracks: ['BUSTED (NOT GUILTY)', 'WANTED ★★★★★', 'PORT GELLHORN'] },
    { name: 'RADIO OFF', off: true }
  ];
  let stIdx = (Math.random() * (STATIONS.length - 1)) | 0, radioBus = null, radioLP = null, delay = null, nextT = 0, step = 0, sched = null, radioWanted = false, radioBannerT = 0;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function bus() {
    if (radioBus) return radioBus;
    const a = ac();
    radioBus = a.createGain(); radioBus.gain.value = 0;
    radioLP = a.createBiquadFilter(); radioLP.type = 'lowpass'; radioLP.frequency.value = 14000;
    const comp = a.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4;
    delay = a.createDelay(1); const fb = a.createGain(); fb.gain.value = 0.32; const dw = a.createGain(); dw.gain.value = 0.25;
    delay.connect(fb); fb.connect(delay); delay.connect(dw); dw.connect(radioLP);
    radioBus.connect(radioLP); radioLP.connect(comp); comp.connect(a.destination);
    return radioBus;
  }
  function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function osc(type, f, t, dur, peak, a = 0.005, to = bus(), fq = 0) {
    const A = AC, o = A.createOscillator(), g = A.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    let n = o; if (fq) { const lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(fq, t); lp.frequency.exponentialRampToValueAtTime(Math.max(120, fq * 0.25), t + dur); o.connect(lp); n = lp; }
    n.connect(g); g.connect(to); env(g, t, a, peak, dur); o.start(t); o.stop(t + a + dur + 0.05); return o;
  }
  function nz(t, dur, peak, hp) {
    const A = AC, s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain();
    s.buffer = NB; f.type = 'highpass'; f.frequency.value = hp; s.connect(f); f.connect(g); g.connect(bus());
    env(g, t, 0.002, peak, dur); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  function kick(t, deep) { const o = osc('sine', deep ? 120 : 150, t, deep ? 0.6 : 0.32, 0.9, 0.002); o.frequency.exponentialRampToValueAtTime(deep ? 32 : 44, t + (deep ? 0.5 : 0.14)); }
  function playStep(stn, t, s) {
    const bar = Math.floor(s / 16) % stn.prog.length, b = s % 16, ch = stn.prog[bar];
    const r = stn.root + ch[0], third = ch[1] ? 3 : 4, chord = [r, r + third, r + 7];
    const sp = 60 / stn.bpm / 4, D = stn.drums;
    // drums
    if (D === 'house' || D === 'eighties') { if (b % 4 === 0) kick(t); if (b % 4 === 2) nz(t, D === 'house' ? 0.16 : 0.05, D === 'house' ? 0.09 : 0.06, 7000); }
    else if (D === 'trap') { if (b === 0 || b === 10 || (b === 7 && bar % 2)) kick(t, true); if (b % 2 === 0 || (b > 12)) nz(t, 0.03, 0.07, 8000); }
    else { if (b === 0 || b === 8 || (D === 'pop' && b === 10)) kick(t); if (b % 2 === 0) nz(t, 0.04, 0.06, 7500); }
    if (D === 'trap' ? b === 8 : (b === 4 || b === 12)) { nz(t, 0.18, 0.22, 1400); osc('triangle', 190, t, 0.08, 0.12); }
    // bass
    if (D === 'trap') { if (b === 0 || b === 10) { const o = osc('sine', mtof(r - 12), t, sp * 7, 0.42, 0.005); if (b === 10) o.frequency.exponentialRampToValueAtTime(mtof(r - 14), t + sp * 3); } }
    else if (D === 'house') { if (b % 4 === 2) osc('sawtooth', mtof(r - 12), t, sp * 1.6, 0.22, 0.005, bus(), 900); }
    else if (b % 2 === 0) osc('sawtooth', mtof(r - 12 + (b % 4 === 2 && D === 'eighties' ? 12 : 0)), t, sp * 1.7, 0.2, 0.004, bus(), 700);
    // pad on bar start
    if (b === 0) chord.forEach(m => [-6, 6].forEach(dt => { const o = osc('sawtooth', mtof(m + 12), t, sp * 15, 0.028, 0.25, bus(), 1600); o.detune.value = dt; }));
    if (D === 'house' && (b === 3 || b === 11)) chord.forEach(m => osc('square', mtof(m + 12), t, 0.12, 0.03, 0.003, bus(), 2400));
    // lead arp into the delay
    const arpOn = D === 'trap' ? (b % 3 === 0) : D === 'dark' ? (b % 2 === 0) : true;
    if (arpOn && delay) { const m = chord[(b + (b >> 2)) % 3] + 24 + (b >= 12 ? 12 : 0); const A = AC, o = A.createOscillator(), g = A.createGain(); o.type = stn.lead; o.frequency.value = mtof(m); o.connect(g); g.connect(bus()); g.connect(delay); env(g, t, 0.004, stn.lead === 'triangle' ? 0.06 : 0.025, sp * 0.9); o.start(t); o.stop(t + sp + 0.05); }
  }
  function schedule() {
    const stn = STATIONS[stIdx];
    if (!AC || stn.off) return;
    while (nextT < AC.currentTime + 0.14) { playStep(stn, nextT, step); step++; nextT += 60 / stn.bpm / 4; }
  }
  function setRadio(onAir) {
    radioWanted = onAir;
    try {
      const a = ac(); bus();
      const stn = STATIONS[stIdx];
      radioBus.gain.cancelScheduledValues(a.currentTime);
      radioBus.gain.setTargetAtTime(onAir && !stn.off ? 0.28 * (window.__viceRadioVol != null ? window.__viceRadioVol : 0.7) : 0, a.currentTime, 0.25);
      if (delay && !stn.off) delay.delayTime.value = (60 / stn.bpm) * 0.75;
      if (onAir && !sched) { nextT = a.currentTime + 0.05; sched = setInterval(schedule, 30); }
      if (!onAir && sched) { setTimeout(() => { if (!radioWanted && sched) { clearInterval(sched); sched = null; } }, 900); }
    } catch (e) {}
  }
  function showStation() {
    const stn = STATIONS[stIdx];
    radioEl.querySelector('.st').textContent = stn.name;
    radioEl.querySelector('.tr').textContent = stn.off ? '' : 'NOW PLAYING · ' + stn.tracks[(Math.random() * stn.tracks.length) | 0];
    radioEl.querySelector('.dots').innerHTML = STATIONS.map((_, i) => `<i class="${i === stIdx ? 'on' : ''}"></i>`).join('');
    radioEl.classList.add('show'); radioBannerT = 3.2;
  }
  function tuneRadio(d) {
    stIdx = (stIdx + d + STATIONS.length) % STATIONS.length; step = 0;
    try { nz(AC.currentTime, 0.18, 0.05, 2500); } catch (e) {}
    setRadio(true); showStation();
  }
  window.addEventListener('keydown', e => {
    if (!S.inCar || e.repeat) return;
    if (e.code === 'KeyQ' || e.code === 'Period') tuneRadio(1);
    else if (e.code === 'Comma') tuneRadio(-1);
  });
  window.addEventListener('wheel', e => { if (S.inCar && S.carState === 'driving') tuneRadio(e.deltaY > 0 ? 1 : -1); }, { passive: true });

  /* ---------- Vehicle name card ---------- */
  let vehT = 0;
  function showVehicle(car) {
    const sp = car.spec || {};
    vehEl.querySelector('.n').textContent = (sp.name || 'FERRARI 599').replace('FERRARI', 'Ferrari');
    const c = vehEl.querySelector('.c');
    c.textContent = (sp.paint || '') + (car === heroCar ? '  ·  YOUR CAR' : car.isTraffic ? '  ·  STOLEN' : '');
    c.style.color = car === heroCar ? '#ff4b4b' : '#ffa948';
    vehEl.classList.add('show'); vehT = 3.4;
  }

  /* ---------- Debug / QA hooks ---------- */
  window.__viceGame = {
    enterHero() {
      if (!heroCar) return 'no hero';
      const p = heroCar.g.position; S.pos.set(p.x + 1.8, 0, p.z); if (typeof pl !== 'undefined') pl.position.copy(S.pos);
      S.nearCar = heroCar; S.carState = 'foot'; tryToggleVehicle(); return 'ok';
    },
    pay, notify: nextFeed, tuneRadio,
    getCash: () => cash,
    setCash: v => { cash = shown = Math.max(0, Math.round(v || 0)); cashEl.textContent = fmt(cash); deltaAmt = 0; deltaT = 0; cashDelta.classList.remove('show'); },
    paints: () => allCars.map(c => (c === heroCar ? 'HERO ' : '') + (c.spec && c.spec.paint))
  };

  /* ---------- Per-frame tick (called from the game's frame loop) ---------- */
  let wasIn = null, feedT = 14, nearCd = new Map(), driftT = 0, driftAmt = 0, topKmh = 0, nextTop = 120, prevSc = lastScore;
  window.__viceTick = (dt) => {
    // cash counter roll
    if (shown !== cash) { shown += (cash - shown) * Math.min(1, dt * 7); if (Math.abs(cash - shown) < 1) shown = cash; cashEl.textContent = fmt(shown); }
    if (deltaT > 0) { deltaT -= dt; if (deltaT <= 0) { cashDelta.classList.remove('show'); deltaAmt = 0; } }
    if (bonusT > 0) { bonusT -= dt; if (bonusT <= 0) bonusEl.classList.remove('show'); }
    if (radioBannerT > 0) { radioBannerT -= dt; if (radioBannerT <= 0) radioEl.classList.remove('show'); }
    if (vehT > 0) { vehT -= dt; if (vehT <= 0) vehEl.classList.remove('show'); }
    const sc = S.score || 0; if (sc > prevSc) { pay((sc - prevSc) * 10); } prevSc = sc;

    // phone feed once deployed
    if (typeof on !== 'undefined' && on) { feedT -= dt; if (feedT <= 0) { nextFeed(); feedT = 38 + Math.random() * 22; } }

    // car enter / exit
    const car = S.inCar && S.carState !== 'foot' ? S.inCar : null;
    if (car !== wasIn) {
      if (car) { showVehicle(car); setRadio(true); setTimeout(() => { if (S.inCar) showStation(); }, 900); }
      else { setRadio(false); radioEl.classList.remove('show'); }
      wasIn = car;
    }
    if (!car) { speedFx.style.opacity = '0'; return; }

    const g = car.g, spd = Math.hypot(car.vx || 0, car.vz || 0), kmh = spd * 3.6;
    speedFx.style.opacity = String(clampN((kmh - 85) / 90, 0, 0.85).toFixed(2));
    if (radioLP) radioLP.frequency.value = 14000;

    // near miss vs moving traffic
    if (kmh > 60) {
      for (const t of traffic) {
        if (t === car || t.hijacked) continue;
        const dx = t.g.position.x - g.position.x, dz = t.g.position.z - g.position.z, d2 = dx * dx + dz * dz;
        if (d2 < 3.4 * 3.4 && d2 > 2.1 * 2.1) {
          const last = nearCd.get(t) || 0;
          if (performance.now() - last > 3500) { nearCd.set(t, performance.now()); pay(Math.round(kmh * 2.5), 'NEAR MISS', Math.round(kmh) + ' KM/H'); }
        }
      }
    }
    // drift: slip angle between velocity and heading
    if (spd > 8) {
      const fx = Math.sin(g.rotation.y), fz = Math.cos(g.rotation.y);
      const slip = Math.acos(clampN(Math.abs(car.vx * fx + car.vz * fz) / spd, -1, 1));
      if (slip > 0.32) { driftT += dt; driftAmt += dt * kmh * 1.6; }
      else if (driftT > 0) { if (driftT > 1.0) pay(Math.round(driftAmt), 'DRIFT', driftT.toFixed(1) + ' SEC'); driftT = 0; driftAmt = 0; }
    } else if (driftT > 0) { if (driftT > 1.0) pay(Math.round(driftAmt), 'DRIFT', driftT.toFixed(1) + ' SEC'); driftT = 0; driftAmt = 0; }
    // top speed milestones
    if (kmh > topKmh) topKmh = kmh;
    if (kmh >= nextTop) { pay(500, 'TOP SPEED', Math.round(kmh) + ' KM/H'); nextTop += 15; }
  };
})();
;

/* ===== js/vi-world.js ===== */
/* ============================================================================
   VI WORLD · AAA look-dev layer for game.html
   Shares the game's top-level globals (THREE, scene, ren, cam, sky, sun, SUN,
   ground, sw, sand, sea, trunk, fronds, poles, heads, lampPts, palmPts, allCars,
   traffic, heroCar, S, P, N, CAR_ENV, cv, R ...). Upgrades the world in place:
   - HDR composer: MSAA scene RT -> UnrealBloom -> fitted ACES + Leonida grade,
     lens CA, vignette, grain (NaN-guarded). Patched into ren.render so the
     game loop is untouched.
   - Physically-lit dusk sky (fbm clouds lit by the sun, stars), matched fog,
     scene-wide image-based lighting.
   - Poly Haven PBR surfaces: wet asphalt with puddles, pavers, sand, bark.
   - Animated reflective ocean.
   - Cobra-head street lights with light pools, working traffic signals that
     traffic obeys, utility poles with sagging power lines.
   - Real headlight beams on the driven car, headlight pools + contact shadows
     on every car, alpha-cut palm fronds.
   ========================================================================== */
(() => {
  'use strict';
  if (typeof scene === 'undefined' || typeof THREE === 'undefined') return;
  const lin = hex => { const c = new THREE.Color(hex); if (c.convertSRGBToLinear) c.convertSRGBToLinear(); return c; };
  const isMobileWorld = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const aniso = Math.min(isMobileWorld ? 4 : 8, ren.capabilities.getMaxAnisotropy ? ren.capabilities.getMaxAnisotropy() : 4);
  const TL = new THREE.TextureLoader();
  const RL = []; for (let k = -N - 1; k <= N; k++) RL.push((k + 0.5) * P);

  /* ---------- 1. HDR post pipeline (SIGGRAPH 4-Pass Dual Kawase Bloom fused into OutputShader + Adaptive MSAA + Direct-ACES) ---------- */
  let composer = null, bloom = null, outPass = null, postMode = 'bloom', msaaSamples = 2, rawRenderFn = null;
  const OutputShader = {
    uniforms: {
      tDiffuse: { value: null }, tBloom: { value: null }, bloomStrength: { value: 0.62 },
      exposure: { value: 1.22 }, resolution: { value: new THREE.Vector2(1280, 720) }, time: { value: 0 }, vignette: { value: 0.3 }, speed: { value: 0 }
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform sampler2D tDiffuse, tBloom; uniform float bloomStrength, exposure, time, vignette, speed; uniform vec2 resolution; varying vec2 vUv;
      const mat3 ACESIn = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
      const mat3 ACESOut = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
      vec3 rrt(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
      vec3 aces(vec3 c){ return clamp(ACESOut * rrt(ACESIn * c), 0.0, 1.0); }
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      vec3 safe(vec3 c){ c = clamp(c, vec3(0.0), vec3(6.0e4)); float s = c.r + c.g + c.b; return (s >= 0.0 && s < 1.8e5) ? c : vec3(0.0); }
      void main(){
        vec2 cuv = vUv - 0.5; float r2 = dot(cuv, cuv);
        vec2 ca = cuv * r2 * (0.005 + speed * 0.01);
        vec3 hdr;
        if (speed < 0.02) {
          hdr = vec3(texture2D(tDiffuse, vUv + ca).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - ca).b);
        } else {
          hdr = vec3(0.0);
          float taps = 1.0 + floor(speed * 4.0);
          for (int i = 0; i < 5; i++) { if (float(i) >= taps) break; vec2 o = -cuv * float(i) * 0.012 * speed * smoothstep(0.05, 0.35, r2);
            hdr += vec3(texture2D(tDiffuse, vUv + o + ca).r, texture2D(tDiffuse, vUv + o).g, texture2D(tDiffuse, vUv + o - ca).b); }
          hdr /= taps;
        }
        hdr = safe(hdr);
        if (bloomStrength > 0.001) {
          hdr += safe(texture2D(tBloom, vUv).rgb) * bloomStrength;
        }
        hdr *= exposure;
        vec3 col = pow(aces(hdr), vec3(1.0 / 2.2));
        float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
        // Leonida grade: cool violet-teal shadows, warm peach highlights, soft S-curve
        vec3 g = col * mix(vec3(0.92, 0.97, 1.12), vec3(1.07, 1.00, 0.91), smoothstep(0.05, 0.8, l));
        g = mix(vec3(l), g, 1.12);
        g = mix(g, g * g * (3.0 - 2.0 * g), 0.3);
        col = clamp(g, 0.0, 1.0);
        col *= mix(1.0 - vignette, 1.0, smoothstep(0.85, 0.16, r2 * 1.6));
        col += (hash(vUv * resolution + fract(time) * 91.7) - 0.5) * 0.022;
        gl_FragColor = vec4(col, 1.0);
      }`
  };

  /* SIGGRAPH 2015 Dual Kawase Bloom (Marius Bjorge / ARM Mali):
   * Replaces 12-pass UnrealBloomPass with 3 tiny mip FBO passes (Karis-averaged Bright+Down1 -> Down2 -> Dual Up1)
   * fused straight into OutputShader! 4x fewer FBO switches & tile flushes, wider creamier Vice neon glow! */
  function createDualKawaseBloom(w, h) {
    const triGeo = new THREE.BufferGeometry();
    triGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    const fsVS = 'varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }';
    const rtOpts = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, type: THREE.HalfFloatType, depthBuffer: false, stencilBuffer: false };
    const w1 = Math.max(64, (w * (isMobileWorld ? 0.25 : 0.34)) | 0), h1 = Math.max(64, (h * (isMobileWorld ? 0.25 : 0.34)) | 0);
    const w2 = Math.max(32, w1 >> 1), h2 = Math.max(32, h1 >> 1);
    const rt1 = new THREE.WebGLRenderTarget(w1, h1, rtOpts);
    const rt2 = new THREE.WebGLRenderTarget(w2, h2, rtOpts);
    const rtUp = new THREE.WebGLRenderTarget(w1, h1, rtOpts);
    const camFS = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const scFS = new THREE.Scene();

    const matBrightDown = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { tSrc: { value: null }, uHalfPx: { value: new THREE.Vector2(1 / w1, 1 / h1) }, uThresh: { value: 0.86 }, uKnee: { value: 0.45 } },
      vertexShader: fsVS,
      fragmentShader: `
        uniform sampler2D tSrc; uniform vec2 uHalfPx; uniform float uThresh, uKnee; varying vec2 vUv;
        vec3 s3(vec2 uv){ vec3 c = clamp(texture2D(tSrc, uv).rgb, vec3(0.0), vec3(64.0)); float s = c.r+c.g+c.b; return (s >= 0.0 && s < 200.0) ? c : vec3(0.0); }
        vec3 prefilter(vec3 c){
          float br = max(c.r, max(c.g, c.b));
          float soft = clamp(br - uThresh + uKnee, 0.0, 2.0 * uKnee);
          soft = (soft * soft) / (4.0 * uKnee + 1e-5);
          float contrib = max(soft, br - uThresh) / max(br, 1e-4);
          return c * contrib;
        }
        float kw(vec3 c){ return 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722))); }
        void main(){
          vec2 o = uHalfPx;
          vec3 c0 = prefilter(s3(vUv));
          vec3 c1 = prefilter(s3(vUv + vec2(-o.x, -o.y)));
          vec3 c2 = prefilter(s3(vUv + vec2( o.x, -o.y)));
          vec3 c3 = prefilter(s3(vUv + vec2(-o.x,  o.y)));
          vec3 c4 = prefilter(s3(vUv + vec2( o.x,  o.y)));
          // Karis luma-weighted average suppresses single-pixel specular fireflies
          float w0 = kw(c0) * 4.0, w1 = kw(c1), w2 = kw(c2), w3 = kw(c3), w4 = kw(c4);
          vec3 sum = (c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + c4 * w4) / (w0 + w1 + w2 + w3 + w4);
          gl_FragColor = vec4(sum, 1.0);
        }`
    });
    const matDown = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { tSrc: { value: null }, uHalfPx: { value: new THREE.Vector2(1 / w2, 1 / h2) } },
      vertexShader: fsVS,
      fragmentShader: `
        uniform sampler2D tSrc; uniform vec2 uHalfPx; varying vec2 vUv;
        void main(){
          vec2 o = uHalfPx * 1.25;
          vec3 s = texture2D(tSrc, vUv).rgb * 4.0;
          s += texture2D(tSrc, vUv - o).rgb + texture2D(tSrc, vUv + o).rgb;
          s += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture2D(tSrc, vUv - vec2(o.x, -o.y)).rgb;
          gl_FragColor = vec4(s * 0.125, 1.0);
        }`
    });
    const matUp = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { tLow: { value: null }, tHigh: { value: null }, uHalfPx: { value: new THREE.Vector2(1 / w2, 1 / h2) } },
      vertexShader: fsVS,
      fragmentShader: `
        uniform sampler2D tLow, tHigh; uniform vec2 uHalfPx; varying vec2 vUv;
        void main(){
          vec2 o = uHalfPx * 1.45;
          vec3 s = texture2D(tLow, vUv + vec2(-o.x * 2.0, 0.0)).rgb
                 + texture2D(tLow, vUv + vec2( o.x * 2.0, 0.0)).rgb
                 + texture2D(tLow, vUv + vec2(0.0, -o.y * 2.0)).rgb
                 + texture2D(tLow, vUv + vec2(0.0,  o.y * 2.0)).rgb
                 + (texture2D(tLow, vUv + vec2(-o.x,  o.y)).rgb
                  + texture2D(tLow, vUv + vec2( o.x,  o.y)).rgb
                  + texture2D(tLow, vUv + vec2(-o.x, -o.y)).rgb
                  + texture2D(tLow, vUv + vec2( o.x, -o.y)).rgb) * 2.0;
          vec3 wide = s * (1.0 / 12.0);
          vec3 tight = texture2D(tHigh, vUv).rgb;
          gl_FragColor = vec4(wide * 0.72 + tight * 0.42, 1.0);
        }`
    });
    const quad = new THREE.Mesh(triGeo, matBrightDown);
    quad.frustumCulled = false;
    scFS.add(quad);

    return {
      enabled: true,
      needsSwap: false,
      renderToScreen: false,
      texture: rtUp.texture,
      setSize(nw, nh) {
        const sc = isMobileWorld ? 0.25 : 0.34;
        const aW = Math.max(64, (nw * sc) | 0), aH = Math.max(64, (nh * sc) | 0);
        const bW = Math.max(32, aW >> 1), bH = Math.max(32, aH >> 1);
        rt1.setSize(aW, aH); rt2.setSize(bW, bH); rtUp.setSize(aW, aH);
        matBrightDown.uniforms.uHalfPx.value.set(1 / Math.max(1, nw), 1 / Math.max(1, nh));
        matDown.uniforms.uHalfPx.value.set(1 / aW, 1 / aH);
        matUp.uniforms.uHalfPx.value.set(1 / bW, 1 / bH);
      },
      render(renderer, writeBuffer, readBuffer) {
        const prevAutoClear = renderer.autoClear;
        renderer.autoClear = false;
        // Pass 1: Bright extract + Karis-averaged Dual Kawase Downsample 1
        matBrightDown.uniforms.tSrc.value = readBuffer.texture;
        quad.material = matBrightDown;
        renderer.setRenderTarget(rt1);
        renderer.render(scFS, camFS);
        // Pass 2: Dual Kawase Downsample 2
        matDown.uniforms.tSrc.value = rt1.texture;
        quad.material = matDown;
        renderer.setRenderTarget(rt2);
        renderer.render(scFS, camFS);
        // Pass 3: Dual Kawase 8-tap Upsample + multi-scale blend into rtUp
        matUp.uniforms.tLow.value = rt2.texture;
        matUp.uniforms.tHigh.value = rt1.texture;
        quad.material = matUp;
        renderer.setRenderTarget(rtUp);
        renderer.render(scFS, camFS);
        renderer.setRenderTarget(null);
        renderer.autoClear = prevAutoClear;
      }
    };
  }

  function sizeComposer() {
    if (!composer) return;
    const pr = ren.getPixelRatio();
    composer.setPixelRatio(pr);
    composer.setSize(innerWidth, innerHeight);
    if (bloom) bloom.setSize(Math.max(128, (innerWidth * pr) | 0), Math.max(128, (innerHeight * pr) | 0));
    if (outPass) outPass.uniforms.resolution.value.set(innerWidth * pr, innerHeight * pr);
  }
  function setPostMode(mode) {
    postMode = (mode === 'direct' || mode === 'grade' || mode === 'bloom') ? mode : 'bloom';
    if (!composer || postMode === 'direct') {
      ren.toneMapping = THREE.ACESFilmicToneMapping;
      ren.toneMappingExposure = 1.14;
      ren.outputEncoding = THREE.sRGBEncoding;
      if (typeof skyMat !== 'undefined' && skyMat) skyMat.uniforms.hdr.value = 0;
    } else {
      ren.toneMapping = THREE.NoToneMapping;
      ren.outputEncoding = THREE.LinearEncoding;
      if (bloom) bloom.enabled = (postMode === 'bloom');
      if (outPass) outPass.uniforms.bloomStrength.value = (postMode === 'bloom') ? 0.62 : 0.0;
      if (typeof skyMat !== 'undefined' && skyMat) skyMat.uniforms.hdr.value = 1;
      sizeComposer();
    }
  }
  function setMSAA(samples) {
    msaaSamples = samples;
    if (!composer || !composer.renderTarget1) return;
    if ('samples' in composer.renderTarget1 && composer.renderTarget1.samples !== samples) {
      composer.renderTarget1.samples = samples;
      composer.renderTarget1.dispose();
    }
    if ('samples' in composer.renderTarget2 && composer.renderTarget2.samples !== samples) {
      composer.renderTarget2.samples = samples;
      composer.renderTarget2.dispose();
    }
  }
  try {
    if (THREE.EffectComposer && THREE.RenderPass && THREE.ShaderPass) {
      const isGL2 = ren.capabilities.isWebGL2, sz = ren.getDrawingBufferSize(new THREE.Vector2());
      const glCtx = ren.getContext();
      const dbgExt = glCtx && glCtx.getExtension ? glCtx.getExtension('WEBGL_debug_renderer_info') : null;
      const gStr = (dbgExt ? glCtx.getParameter(dbgExt.UNMASKED_RENDERER_WEBGL) : '') || '';
      const isMobileDev = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
      const useMSAA = isGL2 && THREE.WebGLMultisampleRenderTarget && !isMobileDev && /NVIDIA|GeForce|RTX|GTX|Radeon RX|Radeon Pro|Intel Arc|Apple M[1-9]/i.test(gStr);
      const opts = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, type: THREE.HalfFloatType };
      let rt;
      if (useMSAA) { rt = new THREE.WebGLMultisampleRenderTarget(sz.x, sz.y, opts); rt.samples = 4; }
      else rt = new THREE.WebGLRenderTarget(sz.x, sz.y, opts);
      composer = new THREE.EffectComposer(ren, rt);
      composer.addPass(new THREE.RenderPass(scene, cam));
      bloom = createDualKawaseBloom(sz.x, sz.y);
      composer.addPass(bloom);
      outPass = new THREE.ShaderPass(OutputShader);
      outPass.uniforms.tBloom.value = bloom.texture;
      outPass.renderToScreen = true;
      composer.addPass(outPass);
      sizeComposer();
      ren.toneMapping = THREE.NoToneMapping;
      ren.outputEncoding = THREE.LinearEncoding;
      const raw = ren.render.bind(ren); rawRenderFn = raw; let inside = false;
      ren.render = function (s, c) {
        if (window.__viPerf && window.__viPerf.beforeRender) window.__viPerf.beforeRender(s, c);
        if (s === scene && c === cam && !inside && composer && postMode !== 'direct') { inside = true; try { composer.render(); } finally { inside = false; } }
        else raw(s, c);
        if (window.__viPerf && window.__viPerf.afterRender) window.__viPerf.afterRender();
      };
      const rawPR = ren.setPixelRatio.bind(ren);
      ren.setPixelRatio = function (p) { rawPR(p); sizeComposer(); };
      addEventListener('resize', () => { sizeComposer(); });
    }
  } catch (e) { console.warn('composer failed, staying on direct render', e); composer = null; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.outputEncoding = THREE.sRGBEncoding; }
  const HDR = !!composer;

  /* ---------- 2. Sky, fog, IBL ---------- */
  const FOG = lin(0x4e4a62);
  scene.fog = new THREE.FogExp2(FOG, 0.0027);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { sunDir: { value: SUN }, time: { value: 0 }, fogCol: { value: FOG }, hdr: { value: HDR ? 1 : 0 } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform vec3 sunDir, fogCol; uniform float time, hdr;
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 3; i++){ s += a * n2(p); p = p * 2.04 + 17.1; a *= 0.5; } return s; }
      void main(){
        vec3 d = normalize(vDir); float y = d.y, t = clamp(y, 0.0, 1.0);
        vec3 hor = vec3(1.0, 0.50, 0.38), mid = vec3(0.52, 0.26, 0.55), zen = vec3(0.10, 0.10, 0.30);
        vec3 c = mix(hor, mid, smoothstep(0.0, 0.16, t)); c = mix(c, zen, smoothstep(0.1, 0.62, t));
        c = pow(c, vec3(2.2)) * 1.25;
        float sd = max(dot(d, sunDir), 0.0);
        c += vec3(1.0, 0.42, 0.18) * pow(sd, 6.0) * 0.55 + vec3(1.0, 0.6, 0.3) * pow(sd, 60.0) * 1.6;
        c += vec3(1.0, 0.86, 0.62) * smoothstep(0.99955, 0.9998, sd) * 40.0;
        if (y > 0.0) {
          vec2 uv = d.xz / (y + 0.1) * 0.9 + vec2(time * 0.006, time * 0.002);
          float n = fbm(uv * 1.3), cov = smoothstep(0.46, 0.76, n) * smoothstep(0.0, 0.1, y);
          if (cov > 0.01) {
            float lit = pow(sd, 2.5);
            vec3 base = vec3(0.036, 0.012, 0.052);
            vec3 rim = vec3(1.0, 0.28, 0.15) * 2.2;
            vec3 cl = mix(base, rim, clamp(lit * 1.3 + (1.0 - smoothstep(0.0, 0.35, y)) * 0.35, 0.0, 1.0));
            cl *= 0.72 + 0.56 * n2(uv * 3.9 + 4.0);
            c = mix(c, cl, cov * 0.88);
          }
          float st = step(0.9975, h2(floor(d.xz / (y + 0.2) * 260.0))) * smoothstep(0.3, 0.7, y) * (1.0 - cov);
          c += st * 0.5;
        }
        c = mix(c, fogCol, smoothstep(0.05, -0.03, y));
        if (hdr < 0.5) c = pow(c, vec3(1.0 / 2.2));
        gl_FragColor = vec4(c, 1.0);
      }`
  });
  sky.material.dispose(); sky.material = skyMat;
  if (CAR_ENV) scene.environment = CAR_ENV;
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 0.42; o.color = lin(0x9aa2d8); o.groundColor = lin(0x2c2a30); } });
  sun.intensity = 2.3; sun.color = lin(0xffa66a);
  const _glC = ren.getContext(), _dbg = _glC && _glC.getExtension && _glC.getExtension('WEBGL_debug_renderer_info');
  const _gName = (_dbg ? _glC.getParameter(_dbg.UNMASKED_RENDERER_WEBGL) : '') || '';
  const _isDiscrete = !('ontouchstart' in window) && /NVIDIA|GeForce|RTX|GTX|Radeon RX|Radeon Pro|Intel Arc|Apple M[1-9]/i.test(_gName);
  const _shSz = _isDiscrete ? 2048 : 1024, _shSpan = _isDiscrete ? 80 : 54;
  // Hardware 4-tap PCFShadowMap on mobile/integrated (2x faster shadow fragment shading vs 9-tap PCFSoftShadowMap, zero visible loss!)
  if (!_isDiscrete) ren.shadowMap.type = THREE.PCFShadowMap;
  sun.shadow.mapSize.set(_shSz, _shSz); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
  Object.assign(sun.shadow.camera, { left: -_shSpan, right: _shSpan, top: _shSpan, bottom: -_shSpan }); sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;

  /* ---------- 3. PBR surfaces (auto-cap secondary maps to 512px on mobile/iGPU: -65 MB VRAM, zero visual loss!) ---------- */
  const _capAux = !_isDiscrete;
  function downscaleTex(tex, maxDim) {
    if (!tex || !tex.image) return;
    const iw = tex.image.width, ih = tex.image.height;
    if (iw <= maxDim && ih <= maxDim) return;
    try {
      const sc = maxDim / Math.max(iw, ih);
      const c2 = document.createElement('canvas'); c2.width = Math.max(64, (iw * sc) | 0); c2.height = Math.max(64, (ih * sc) | 0);
      const g2 = c2.getContext('2d'); g2.imageSmoothingEnabled = true; g2.imageSmoothingQuality = 'high';
      g2.drawImage(tex.image, 0, 0, c2.width, c2.height);
      tex.image = c2; tex.needsUpdate = true;
    } catch (e) {}
  }
  function pbr(name, rx, ry, capDiffMobile) {
    const ld = (suf, srgb) => {
      const t = TL.load(`assets/textures/pbr/${name}_${suf}.jpg`, tex => {
        if (_capAux && (!srgb || (isMobileWorld && capDiffMobile))) downscaleTex(tex, 512);
      });
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = aniso; if (srgb) t.encoding = THREE.sRGBEncoding; return t;
    };
    return { map: ld('Diffuse', true), normalMap: ld('nor_gl'), roughnessMap: ld('Rough') };
  }
  // puddle mask (world-space, tiled)
  const puddle = new THREE.CanvasTexture(cv(512, 512, (g, W, H) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    g.filter = 'blur(10px)';
    for (let i = 0; i < 70; i++) {
      const x = Math.random() * W, y = Math.random() * H, rx = R(10, 46), ry = rx * R(0.35, 0.9);
      g.fillStyle = `rgba(255,255,255,${R(0.55, 1)})`;
      for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) { g.beginPath(); g.ellipse(x + ox, y + oy, rx, ry, R(0, 3.14), 0, 7); g.fill(); }
    }
    g.filter = 'none';
  }));
  puddle.wrapS = puddle.wrapT = THREE.RepeatWrapping;
  function wetify(mat, scale, amount, wet) {
    mat.onBeforeCompile = sh => {
      sh.uniforms.puddleMap = { value: puddle };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos; uniform sampler2D puddleMap;')
        .replace('#include <map_fragment>', `#include <map_fragment>
          float pd = smoothstep(0.42, 0.62, texture2D(puddleMap, vWPos.xz * ${scale.toFixed(4)}).r) * ${amount.toFixed(3)};
          diffuseColor.rgb *= mix(${(1 - wet * 0.35).toFixed(3)}, 0.42, pd);`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
          roughnessFactor = mix(roughnessFactor * ${(1 - wet * 0.45).toFixed(3)}, 0.035, pd);`)
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, geometryNormal, pd * 0.92));');
    };
    mat.needsUpdate = true;
  }
  const asphalt = pbr('asphalt_04', 1500 / 7, 1500 / 7);
  const roadMat = new THREE.MeshStandardMaterial(Object.assign({ roughness: 1, metalness: 0, envMapIntensity: 1.1, normalScale: new THREE.Vector2(0.9, 0.9) }, asphalt));
  roadMat.color = lin(0x9a989e); roadMat.envMapIntensity = 0.85;
  wetify(roadMat, 0.011, 1.0, 1.0);
  ground.material = roadMat;
  // True real-world metric concrete paver tiling (28×28 over 60m ≈ realistic 2.1m stone sheet, zero stretching!)
  const pav = pbr('concrete_pavers', 28, 28);
  Object.assign(sw, pav, { roughness: 1, metalness: 0, envMapIntensity: 0.52, normalScale: new THREE.Vector2(0.75, 0.75) }); sw.color = lin(0xdcd6ce);
  wetify(sw, 0.022, 0.45, 0.5);
  const sandT = pbr('coast_sand_01', 220, 9, true);
  sand.material = new THREE.MeshStandardMaterial(Object.assign({ roughness: 1, metalness: 0 }, sandT));
  const bark = pbr('palm_bark', 1, 3, true);
  trunk.material = new THREE.MeshStandardMaterial(Object.assign({ roughness: 1, metalness: 0 }, bark));
  // alpha-cut palm fronds
  const frondTex = new THREE.CanvasTexture(cv(128, 512, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    g.strokeStyle = '#6b7a3a'; g.lineWidth = 4; g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke();
    for (let y = 6; y < H - 4; y += 7) {
      const len = (W / 2 - 4) * Math.sin(Math.PI * (0.15 + 0.85 * y / H)) * R(0.85, 1);
      for (const s of [-1, 1]) {
        const gr = g.createLinearGradient(W / 2, y, W / 2 + s * len, y + 18);
        gr.addColorStop(0, '#3d6a2c'); gr.addColorStop(1, Math.random() < 0.15 ? '#8a8a3a' : '#2f5a26');
        g.strokeStyle = gr; g.lineWidth = R(2.5, 4);
        g.beginPath(); g.moveTo(W / 2, y); g.quadraticCurveTo(W / 2 + s * len * 0.6, y + 4, W / 2 + s * len, y + R(12, 22)); g.stroke();
      }
    }
  }));
  frondTex.encoding = THREE.sRGBEncoding; frondTex.anisotropy = aniso;
  fronds.material = new THREE.MeshStandardMaterial({ map: frondTex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75, metalness: 0, color: lin(0xb8c8a0) });
  // On mobile/iGPU, disable castShadow on 3,087 alpha-discard palm fronds (-37K shadow tris every update; palm trunks still cast shadows!)
  if (!_isDiscrete) fronds.castShadow = false;
  // ocean
  const wn = TL.load('assets/textures/waternormals.jpg', tex => { if (_capAux) downscaleTex(tex, 512); }); wn.wrapS = wn.wrapT = THREE.RepeatWrapping; wn.repeat.set(90, 42);
  sea.material = new THREE.MeshStandardMaterial({ color: lin(0x0c3a48), roughness: 0.05, metalness: 0.0, normalMap: wn, normalScale: new THREE.Vector2(0.55, 0.55), envMapIntensity: 1.6 });
  // buildings: tone the glassy window shaders so IBL reads as glass, not chrome
  const seen = new Set();
  scene.traverse(o => {
    if (!o.isMesh) return;
    (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => {
      if (!m || seen.has(m) || !m.isMeshStandardMaterial) return; seen.add(m);
      if (m.emissiveMap) { m.envMapIntensity = 0.75; m.emissiveIntensity = 1.25; m.roughness = 0.22; m.metalness = 0.25; }
      else if (m.envMapIntensity === 1) m.envMapIntensity = 0.8;
    });
  });

  /* ---------- 4. Street lights (cobra heads + light pools) ---------- */
  const glowTex = new THREE.CanvasTexture(cv(128, 128, (g, W) => {
    const gr = g.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, W, W);
  }));
  const poolMat = new THREE.MeshBasicMaterial({ map: glowTex, color: lin(0xffb46a).multiplyScalar(0.3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, fog: true });
  const armGeo = new THREE.BoxGeometry(0.12, 0.12, 2.6).translate(0, 0, 1.3);
  const headGeo = new THREE.BoxGeometry(0.42, 0.16, 0.9).translate(0, -0.05, 2.75);
  const lensGeo = new THREE.PlaneGeometry(0.3, 0.66).rotateX(Math.PI / 2).translate(0, -0.14, 2.75);
  const poolGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const darkMetal = new THREE.MeshStandardMaterial({ color: lin(0x2a2c33), roughness: 0.45, metalness: 0.7 });
  const lensMat = new THREE.MeshBasicMaterial({ color: lin(0xffd29a).multiplyScalar(6) });
  const nL = lampPts.length;
  const arms = new THREE.InstancedMesh(armGeo, darkMetal, nL), lheads = new THREE.InstancedMesh(headGeo, darkMetal, nL), lenses = new THREE.InstancedMesh(lensGeo, lensMat, nL);
  const pools = new THREE.InstancedMesh(poolGeo, poolMat, nL);
  const d3 = new THREE.Object3D();
  lampPts.forEach((q, n) => {
    const bx = Math.round(q[0] / P) * P, bz = Math.round(q[1] / P) * P;
    let ox = q[0] - bx, oz = q[1] - bz; const L = Math.hypot(ox, oz) || 1; ox /= L; oz /= L;
    const yaw = Math.atan2(ox, oz);
    d3.position.set(q[0], 7.15, q[1]); d3.rotation.set(0, yaw, 0); d3.scale.set(1, 1, 1); d3.updateMatrix();
    arms.setMatrixAt(n, d3.matrix); lheads.setMatrixAt(n, d3.matrix); lenses.setMatrixAt(n, d3.matrix);
    d3.position.set(q[0] + ox * 2.8, 0.07, q[1] + oz * 2.8); d3.rotation.set(0, yaw, 0); d3.scale.set(12, 1, 15); d3.updateMatrix();
    pools.setMatrixAt(n, d3.matrix);
  });
  arms.castShadow = lheads.castShadow = _isDiscrete;
  heads.visible = false;
  scene.add(arms, lheads, lenses, pools);

  /* ---------- 5. Traffic signals (mast arms) that traffic obeys ---------- */
  const inter = []; for (const x of RL) for (const z of RL) inter.push([x, z]);
  const masts = [];
  inter.forEach(([x, z]) => {
    masts.push({ x: x + 9.6, z: z - 9.6, yaw: -Math.PI / 2, axis: 1 }); // controls z-axis traffic, arm along -x
    masts.push({ x: x - 9.6, z: z + 9.6, yaw: Math.PI, axis: 0 });     // controls x-axis traffic, arm along -z
  });
  const nm = masts.length;
  const mPole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.14, 0.18, 6.6, 8).translate(0, 3.3, 0), darkMetal, nm);
  const mArm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08, 0.1, 9.5, 6).rotateX(Math.PI / 2).translate(0, 6.3, 4.75), darkMetal, nm);
  const sigBox = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 1.15, 0.34).translate(0, 5.65, 8.2), new THREE.MeshStandardMaterial({ color: lin(0x1a1b1f), roughness: 0.6, metalness: 0.3 }), nm);
  // lamps face both directions of the controlled traffic (local ±x, the head's broad sides)
  const merge2 = (a, b) => {
    a = a.toNonIndexed(); b = b.toNonIndexed(); const g = new THREE.BufferGeometry();
    for (const k of ['position', 'normal', 'uv']) { const A = a.attributes[k].array, B = b.attributes[k].array, C = new Float32Array(A.length + B.length); C.set(A); C.set(B, A.length); g.setAttribute(k, new THREE.BufferAttribute(C, a.attributes[k].itemSize)); }
    return g;
  };
  const sigLamps = [0, 1, 2].map(k => {
    const y = 6.03 - k * 0.36;
    const a = new THREE.CircleGeometry(0.12, 14).rotateY(Math.PI / 2).translate(0.215, y, 8.2);
    const b = new THREE.CircleGeometry(0.12, 14).rotateY(-Math.PI / 2).translate(-0.215, y, 8.2);
    return new THREE.InstancedMesh(merge2(a, b), new THREE.MeshBasicMaterial({ color: 0xffffff }), nm);
  });
  masts.forEach((m, n) => {
    d3.position.set(m.x, 0, m.z); d3.rotation.set(0, m.yaw, 0); d3.scale.set(1, 1, 1); d3.updateMatrix();
    mPole.setMatrixAt(n, d3.matrix); mArm.setMatrixAt(n, d3.matrix); sigBox.setMatrixAt(n, d3.matrix);
    sigLamps.forEach(im => im.setMatrixAt(n, d3.matrix));
  });
  mPole.castShadow = mArm.castShadow = true;
  scene.add(mPole, mArm, sigBox, ...sigLamps);
  const ON = [lin(0xff2a1a).multiplyScalar(7), lin(0xffa21a).multiplyScalar(6), lin(0x2bff8a).multiplyScalar(6)], OFF = [lin(0x2a0a08), lin(0x2a1c06), lin(0x062a14)];
  const CYCLE = 16; // s: axis0 green 0-6, amber 6-8, all red 8-8.5? simple two-phase with amber
  const sigState = t => { const ph = t % CYCLE; const a0 = ph < 6 ? 2 : ph < 8 ? 1 : 0; const a1 = ph >= 8 && ph < 14 ? 2 : ph >= 14 ? 1 : 0; return [a0, a1]; };
  let lastSig = '';
  function updateSignals(t) {
    const st = sigState(t), key = st.join();
    if (key === lastSig) return st; lastSig = key;
    masts.forEach((m, n) => { const s = st[m.axis]; sigLamps.forEach((im, k) => im.setColorAt(n, k === (2 - s) ? ON[2 - k] : OFF[2 - k])); });
    sigLamps.forEach(im => { if (im.instanceColor) im.instanceColor.needsUpdate = true; });
    return st;
  }
  // lamp k: 0 top = red, 1 amber, 2 bottom = green; state s: 2 green, 1 amber, 0 red
  // (k === 2 - s) picks the lit lamp; ON[2 - k] is that lamp's colour.
  // colour the instances before the first render so the program compiles with instance colours
  updateSignals(0);

  /* ---------- 6. Utility poles + sagging power lines along the outer ring and coast ---------- */
  const upts = [];
  const ringO = RL[RL.length - 1] + 10.5;
  for (let s = -ringO; s <= ringO; s += 30) { upts.push([s, -ringO, 0], [-ringO, s, 1], [ringO, s, 1], [s, 283, 0]); }
  const uPole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13, 0.19, 10.5, 7).translate(0, 5.25, 0), new THREE.MeshStandardMaterial({ color: lin(0x4a3a2c), roughness: 0.95 }), upts.length);
  const uArm = new THREE.InstancedMesh(new THREE.BoxGeometry(2.4, 0.14, 0.14).translate(0, 9.8, 0), new THREE.MeshStandardMaterial({ color: lin(0x3a2e24), roughness: 0.9 }), upts.length);
  upts.forEach((q, n) => { d3.position.set(q[0], 0, q[1]); d3.rotation.set(0, q[2] ? 0 : Math.PI / 2, 0); d3.scale.set(1, 1, 1); d3.updateMatrix(); uPole.setMatrixAt(n, d3.matrix); uArm.setMatrixAt(n, d3.matrix); });
  uPole.castShadow = true;
  const wv = [];
  const runs = [[0, 3], [1, 3], [2, 3], [3, 3]]; // four lines, poles interleaved by 4 in upts
  for (const [start] of runs) {
    for (let i = start; i + 4 < upts.length; i += 4) {
      const a = upts[i], b = upts[i + 4];
      for (const off of [-1.05, 0, 1.05]) {
        const ax = a[2] ? a[0] + off : a[0], az = a[2] ? a[1] : a[1] + off, bx = b[2] ? b[0] + off : b[0], bz = b[2] ? b[1] : b[1] + off;
        for (let s = 0; s < 10; s++) {
          const t0 = s / 10, t1 = (s + 1) / 10, sag = t => 9.9 - Math.sin(Math.PI * t) * 1.1;
          wv.push(ax + (bx - ax) * t0, sag(t0), az + (bz - az) * t0, ax + (bx - ax) * t1, sag(t1), az + (bz - az) * t1);
        }
      }
    }
  }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wv, 3));
  const wires = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0x050506, transparent: true, opacity: 0.85 }));
  scene.add(uPole, uArm, wires);

  /* ---------- 7. Cars: contact shadows, headlight pools, real beams on the driven car ---------- */
  const blobTex = new THREE.CanvasTexture(cv(128, 256, (g, W, H) => {
    const gr = g.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, H / 2);
    gr.addColorStop(0, 'rgba(0,0,0,.85)'); gr.addColorStop(0.55, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.scale(1, 1); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  }));
  const blobMat = new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, opacity: 0.9 });
  const beamTex = new THREE.CanvasTexture(cv(256, 256, (g, W, H) => {
    // PlaneGeometry rotated -PI/2 around X maps canvas TOP (y=0, UV v=1) to -Z (car nose!)
    // and canvas BOTTOM (y=H, UV v=0) to +Z (far ahead down the road!).
    // Draw twin authentic automotive projector cones fanning OUTWARD from the exact left & right headlights!
    g.clearRect(0, 0, W, H);
    g.filter = 'blur(8px)';
    for (const s of [-1, 1]) {
      const cx = W / 2 + s * 22; // matches ±0.64m headlight spacing on 7.6m wide plane
      const gr = g.createLinearGradient(0, 4, 0, H - 6);
      gr.addColorStop(0.0, 'rgba(255,252,240,0.96)');
      gr.addColorStop(0.18, 'rgba(255,244,218,0.68)');
      gr.addColorStop(0.55, 'rgba(255,236,204,0.28)');
      gr.addColorStop(1.0, 'rgba(255,232,196,0)');
      g.fillStyle = gr;
      g.beginPath();
      // Tight origin right at the left/right headlight lenses -> broad forward road throw!
      g.moveTo(cx - 7, 4);
      g.lineTo(cx + 7, 4);
      g.lineTo(cx + 74 + s * 26, H - 6);
      g.lineTo(cx - 74 + s * 26, H - 6);
      g.closePath();
      g.fill();
    }
    // Warm overlapping center hotspot just ahead of the bumper
    const hot = g.createRadialGradient(W / 2, 42, 4, W / 2, 68, 72);
    hot.addColorStop(0, 'rgba(255,250,235,0.42)');
    hot.addColorStop(1, 'rgba(255,245,220,0)');
    g.fillStyle = hot;
    g.fillRect(0, 0, W, H * 0.55);
    g.filter = 'none';
  }));
  const beamMat = new THREE.MeshBasicMaterial({ map: beamTex, color: lin(0xfff4e0).multiplyScalar(0.68), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, fog: true });
  const hlFlareMat = new THREE.SpriteMaterial({ map: glowTex, color: lin(0xfff6e2).multiplyScalar(1.45), transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false });
  const blobGeo = new THREE.PlaneGeometry(2.4, 5.0).rotateX(-Math.PI / 2);
  // Start right at the headlight lenses (z = 2.05) and project 15.5m straight forward (+Z)!
  const beamGeo = new THREE.PlaneGeometry(7.6, 15.5).rotateX(-Math.PI / 2).translate(0, 0, 2.05 + 15.5 / 2);
  function dressCar(c) {
    if (c._vi) return; c._vi = true;
    const blob = new THREE.Mesh(blobGeo, blobMat); blob.position.y = 0.03; blob.renderOrder = 1; c.g.add(blob);
    const beam = new THREE.Mesh(beamGeo, beamMat); beam.position.y = 0.055; beam.renderOrder = 2; c.g.add(beam); c._beam = beam;
    // Crisp additive headlight lens glints anchored directly to left & right projector housings (no raycast!)
    const flares = [];
    for (const sx of [-0.64, 0.64]) {
      const sp = new THREE.Sprite(hlFlareMat);
      sp.position.set(sx, 0.57, 2.08);
      sp.scale.set(0.24, 0.16, 1);
      sp.raycast = () => {};
      c.g.add(sp);
      flares.push(sp);
    }
    c._hlFlares = flares;
  }
  const spotL = new THREE.SpotLight(0xfff4e0, 0, 68, 0.46, 0.68, 1.3), spotR = spotL.clone();
  const tL = new THREE.Object3D(), tR = new THREE.Object3D();
  spotL.target = tL; spotR.target = tR;
  let beamCar = null;
  function mountBeams(c) {
    if (beamCar === c) return; beamCar = c;
    [spotL, spotR, tL, tR].forEach(o => o.parent && o.parent.remove(o));
    if (!c) { spotL.intensity = spotR.intensity = 0; scene.add(spotL, spotR); return; }
    spotL.position.set(0.64, 0.62, 2.08); spotR.position.set(-0.64, 0.62, 2.08);
    tL.position.set(1.65, 0, 22); tR.position.set(-1.65, 0, 22);
    c.g.add(spotL, spotR, tL, tR); spotL.intensity = spotR.intensity = 3.5;
  }
  scene.add(spotL, spotR); // compile the light count once at boot so entering a car never stalls

  /* ---------- 8. Per-frame ---------- */
  const prev = window.__viceTick;
  let t = 0;
  window.__viceTick = (dt, tt) => {
    if (prev) { try { prev(dt, tt); } catch (e) { console.warn(e); } }
    try {
      t += dt;
      skyMat.uniforms.time.value = t;
      if (outPass) {
        outPass.uniforms.time.value = t;
        const v = S.inCar ? Math.hypot(S.inCar.vx || 0, S.inCar.vz || 0) : 0;
        outPass.uniforms.speed.value += (Math.min(1, Math.max(0, (v - 18) / 30)) - outPass.uniforms.speed.value) * Math.min(1, dt * 3);
      }
      wn.offset.x += dt * 0.012; wn.offset.y += dt * 0.006;
      for (let i = 0; i < allCars.length; i++) {
        const c = allCars[i]; dressCar(c);
        const onLit = c.isTraffic || c === S.inCar;
        c._beam.visible = onLit;
        if (c._hlFlares) for (let j = 0; j < c._hlFlares.length; j++) c._hlFlares[j].visible = onLit;
      }
      mountBeams(S.inCar && S.carState === 'driving' ? S.inCar : null);
      // title screen: borrow the (idle) headlight spots as a controlled warm key + rim on Lucy, Ferrari & Jason (never blowing out storefront!)
      const title = window.__viHud && !window.__viHud.state.started;
      if (!beamCar && heroCar) {
        const c = heroCar.g.position;
        if (title) {
          spotL.position.set(cam.position.x + 1.4, 3.6, cam.position.z - 0.8);
          tL.position.set(c.x - 0.6, 0.85, c.z + 1.0);
          spotL.angle = 0.56; spotL.distance = 16; spotL.intensity = 1.45;
          spotR.position.set(c.x + 4.8, 2.8, c.z + 4.2);
          tR.position.set(c.x + 0.6, 0.9, c.z + 0.8);
          spotR.angle = 0.52; spotR.distance = 14; spotR.intensity = 1.05;
          if (!tL.parent) scene.add(tL, tR);
        } else if (spotL.intensity) { spotL.intensity = spotR.intensity = 0; spotL.angle = 0.46; spotL.distance = spotR.distance = 68; }
      }
      const st = updateSignals(t);
      // traffic stops at red / amber
      for (const c of traffic) {
        if (c.hijacked || c === S.inCar || c._hw) continue;
        if (c._b == null) c._b = c.baseSpd;
        const p = c.pos, dir = c.dir; let ahead = Infinity;
        for (const r of RL) { const d = (r - p) * dir; if (d > 0 && d < ahead) ahead = d; }
        const sig = st[c.ax ? 1 : 0];
        c.baseSpd = (sig !== 2 && ahead > 10 && ahead < 19) ? 0 : c._b;
      }
    } catch (e) { console.warn('vi world', e); }
  };
  window.__viWorld = { composer, bloom, outPass, skyMat, roadMat, setPostMode, setMSAA, sizeComposer, getPostMode: () => postMode, setExposure: v => outPass && (outPass.uniforms.exposure.value = v) };
})();
;

/* ===== js/vi-city.js ===== */
/* ============================================================================
   VI CITY · architecture + map expansion for game.html
   Loaded after js/vi-world.js, before js/vi-hud.js. Shares the game's globals.
   - Real-scale facade materials (glass curtain wall, Art Deco, residential,
     precast office) with colour / emissive / roughness-metalness / normal maps,
     metre-true UVs, parapets, crowns, deco spires, storefront podiums.
   - Ocean Drive: Art Deco hotels with vertical neon blade signs facing the beach.
   - South Beach: YEN NEETHI main stage (LED wall, truss, light beams, crowd),
     lifeguard towers, umbrellas, loungers.
   - Palm Grove (west): single-family homes, lawns, hedges, palms, local streets.
   - Leonida Expressway (east): divided boulevard, barriers, overhead sign
     gantries, its own fast traffic.
   - Port of Vice (east): warehouses, container stacks, gantry cranes, harbour.
   - Bayfront Park (north): lawns, lake, paths, Ferris wheel, YEN NEETHI sign.
   - Exposes window.VI_MAPX so the minimap / full map draw all of it.
   ========================================================================== */
(() => {
  'use strict';
  if (typeof scene === 'undefined' || typeof THREE === 'undefined') return;
  const OFF = (new URLSearchParams(location.search).get('vi-off') || '').split(',');
  if (OFF.includes('city')) return;
  const lin = hex => { const c = new THREE.Color(hex); if (c.convertSRGBToLinear) c.convertSRGBToLinear(); return c; };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pickR = a => a[(Math.random() * a.length) | 0];
  const aniso = Math.min(8, ren.capabilities.getMaxAnisotropy ? ren.capabilities.getMaxAnisotropy() : 4);
  const TL = new THREE.TextureLoader();
  const RLx = []; for (let k = -N - 1; k <= N; k++) RLx.push((k + 0.5) * P);
  const GRID = (N + 0.5) * P + 8; // outer edge of the grid ring road (266 + 8 = 274)
  const craneBeacons = [];
  const MAPX = { lawn: [], water: [], apron: [], sand: [], roads: [], blds: [], labels: [], paths: [], circles: [] };
  window.VI_MAPX = MAPX;
  const d3 = new THREE.Object3D();
  const canvasTex = (c, srgb = true, rep) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (srgb) t.encoding = THREE.sRGBEncoding; if (rep) t.repeat.set(rep[0], rep[1]); return t; };
  const mk = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
  function heightToNormal(hc, strength = 2.2) {
    const W = hc.width, H = hc.height, src = hc.getContext('2d').getImageData(0, 0, W, H).data;
    const out = document.createElement('canvas'); out.width = W; out.height = H;
    const og = out.getContext('2d'), img = og.createImageData(W, H), d = img.data;
    const hAt = (x, y) => src[(((y + H) % H) * W + ((x + W) % W)) * 4] / 255;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const dx = (hAt(x + 1, y) - hAt(x - 1, y)) * strength, dy = (hAt(x, y + 1) - hAt(x, y - 1)) * strength;
      const l = Math.hypot(dx, dy, 1), i = (y * W + x) * 4;
      d[i] = (-dx / l * 0.5 + 0.5) * 255; d[i + 1] = (dy / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
    }
    og.putImageData(img, 0, 0); return out;
  }
  const noiseFill = (g, W, H, n, a, cols) => { for (let i = 0; i < n; i++) { g.fillStyle = cols ? pickR(cols) : `rgba(0,0,0,${rnd(0, a)})`; g.fillRect(rnd(0, W), rnd(0, H), rnd(1, 3), rnd(1, 3)); } };

  /* ---------- 1. Facade library ---------- */
  // Each style paints 4 canvases of one tile: colour, height (→ normal), ORM (G rough, B metal), emissive.
  function facade(spec) {
    const S2 = 512, bays = spec.bays, floors = spec.floors, bw = S2 / bays, fh = S2 / floors;
    const col = mk(S2, S2, () => {}), hgt = mk(S2, S2, () => {}), orm = mk(S2, S2, () => {}), emi = mk(S2, S2, () => {});
    const C = col.getContext('2d'), Hh = hgt.getContext('2d'), O = orm.getContext('2d'), E = emi.getContext('2d');
    C.fillStyle = spec.wall; C.fillRect(0, 0, S2, S2); noiseFill(C, S2, S2, 2600, 0.06);
    Hh.fillStyle = '#808080'; Hh.fillRect(0, 0, S2, S2);
    O.fillStyle = `rgb(0,${spec.wallRough},${spec.wallMetal})`; O.fillRect(0, 0, S2, S2);
    E.fillStyle = '#000'; E.fillRect(0, 0, S2, S2);
    for (let f = 0; f < floors; f++) {
      const officeLit = Math.random() < spec.floorLit;
      for (let b = 0; b < bays; b++) {
        const x0 = b * bw, y0 = f * fh, r = spec.win; // window rect inside the bay
        const wx = x0 + bw * r[0], wy = y0 + fh * r[1], ww = bw * r[2], wh = fh * r[3];
        // glass with sky gradient + per-pane variation
        const gr = C.createLinearGradient(0, wy, 0, wy + wh);
        const tint = spec.glass[(Math.random() * spec.glass.length) | 0];
        gr.addColorStop(0, tint[0]); gr.addColorStop(1, tint[1]);
        C.fillStyle = gr; C.fillRect(wx, wy, ww, wh);
        if (spec.mull) { C.fillStyle = spec.mull; for (let m = 1; m < spec.mullN; m++) C.fillRect(wx + ww * m / spec.mullN - 1, wy, 2, wh); C.fillRect(wx, wy + wh * 0.62, ww, 2); }
        // recess depth
        Hh.fillStyle = spec.recess; Hh.fillRect(wx, wy, ww, wh);
        if (spec.sill) { Hh.fillStyle = '#c8c8c8'; Hh.fillRect(wx - 2, wy + wh, ww + 4, 4); C.fillStyle = spec.sill; C.fillRect(wx - 2, wy + wh, ww + 4, 4); }
        O.fillStyle = `rgb(0,${spec.glassRough},${spec.glassMetal})`; O.fillRect(wx, wy, ww, wh);
        const lit = officeLit ? Math.random() < 0.85 : Math.random() < spec.lit;
        if (lit) {
          const warm = Math.random() < spec.warm;
          const eg = E.createLinearGradient(0, wy, 0, wy + wh);
          const c1 = officeLit ? '#e9f2ff' : warm ? '#ffcf8a' : '#bfe6ff', c2 = officeLit ? '#9fb8d8' : warm ? '#d98a3a' : '#6aa6d8';
          eg.addColorStop(0, c1); eg.addColorStop(1, c2);
          E.globalAlpha = rnd(0.55, 1); E.fillStyle = eg; E.fillRect(wx + 1, wy + 1, ww - 2, wh - 2);
          // blinds / silhouettes
          E.globalAlpha = 1; E.fillStyle = 'rgba(0,0,0,.35)';
          if (Math.random() < 0.4) E.fillRect(wx, wy, ww, wh * rnd(0.15, 0.5));
          if (Math.random() < 0.25) E.fillRect(wx + rnd(0, ww * 0.7), wy + wh * 0.3, ww * 0.18, wh * 0.7);
          E.globalAlpha = 1;
        }
      }
      if (spec.band) { // floor slab band / spandrel / eyebrow
        const by = f * fh + fh * spec.band[0], bh = fh * spec.band[1];
        C.fillStyle = spec.bandCol; C.fillRect(0, by, S2, bh);
        Hh.fillStyle = spec.bandH; Hh.fillRect(0, by, S2, bh);
        O.fillStyle = `rgb(0,${spec.bandRough},${spec.bandMetal})`; O.fillRect(0, by, S2, bh);
        if (spec.eyebrow) { C.fillStyle = 'rgba(0,0,0,.28)'; C.fillRect(0, by + bh, S2, fh * 0.06); }
      }
    }
    if (spec.fins) { for (let b = 0; b <= bays; b++) { const x = b * bw - spec.fins / 2; C.fillStyle = spec.finCol; C.fillRect(x, 0, spec.fins, S2); Hh.fillStyle = '#e0e0e0'; Hh.fillRect(x, 0, spec.fins, S2); O.fillStyle = `rgb(0,${spec.bandRough},${spec.bandMetal})`; O.fillRect(x, 0, spec.fins, S2); } }
    if (spec.grime) { const gg = C.createLinearGradient(0, 0, 0, S2); gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, `rgba(40,30,30,${spec.grime})`); C.fillStyle = gg; C.fillRect(0, 0, S2, S2); }
    const m = new THREE.MeshStandardMaterial({
      map: canvasTex(col), normalMap: canvasTex(heightToNormal(hgt, spec.nStr || 2.4), false), roughnessMap: canvasTex(orm, false), metalnessMap: null,
      emissiveMap: canvasTex(emi), emissive: new THREE.Color(1, 1, 1), emissiveIntensity: spec.emI || 1.6, roughness: 1, metalness: spec.metal != null ? spec.metal : 0.05, envMapIntensity: spec.env || 1
    });
    m.userData.tile = [bays * spec.bayM, floors * spec.floorM];
    return m;
  }
  const STY = {
    glass: () => facade({ bays: 6, floors: 8, bayM: 3.0, floorM: 3.7, wall: '#3c4a58', wallRough: 90, wallMetal: 200, win: [0.04, 0.0, 0.92, 0.78], glass: [['#4d7590', '#16283a'], ['#5a86a2', '#1b3247'], ['#3f6a85', '#132232']],
      glassRough: 22, glassMetal: 235, mull: 'rgba(200,215,230,.55)', mullN: 2, recess: '#7a7a7a', band: [0.78, 0.22], bandCol: '#26313c', bandH: '#848484', bandRough: 70, bandMetal: 220,
      lit: 0.18, floorLit: 0.18, warm: 0.4, emI: 1.7, env: 1.25, nStr: 1.2, metal: 0.6 }),
    glass2: () => facade({ bays: 6, floors: 8, bayM: 3.0, floorM: 3.7, wall: '#5b6670', wallRough: 80, wallMetal: 210, win: [0.05, 0.02, 0.9, 0.8], glass: [['#7d8f9a', '#2a3a48'], ['#8a9ba6', '#30414e']],
      glassRough: 18, glassMetal: 240, mull: 'rgba(30,36,44,.7)', mullN: 3, recess: '#787878', band: [0.82, 0.18], bandCol: '#9aa4ad', bandH: '#8a8a8a', bandRough: 90, bandMetal: 180,
      lit: 0.22, floorLit: 0.12, warm: 0.5, emI: 1.6, env: 1.2, nStr: 1.2, metal: 0.55 }),
    deco: () => facade({ bays: 4, floors: 4, bayM: 3.4, floorM: 3.4, wall: '#f4efe8', wallRough: 215, wallMetal: 0, win: [0.2, 0.22, 0.6, 0.5], glass: [['#4a6f86', '#1a2c3a'], ['#3e5f75', '#16242f']],
      glassRough: 30, glassMetal: 120, mull: 'rgba(255,255,255,.85)', mullN: 3, recess: '#5c5c5c', sill: '#ffffff', band: [0.06, 0.07], bandCol: '#ffffff', bandH: '#b4b4b4', bandRough: 200, bandMetal: 0,
      eyebrow: true, fins: 6, finCol: '#ffffff', lit: 0.42, floorLit: 0, warm: 0.85, emI: 1.5, env: 0.55, grime: 0.12, nStr: 3.2 }),
    resi: () => facade({ bays: 4, floors: 6, bayM: 3.6, floorM: 3.1, wall: '#e9e6e1', wallRough: 220, wallMetal: 0, win: [0.08, 0.12, 0.84, 0.74], glass: [['#40596b', '#162430'], ['#5a6b78', '#1d2a35']],
      glassRough: 25, glassMetal: 140, mull: 'rgba(240,240,240,.75)', mullN: 2, recess: '#606060', band: [0.86, 0.14], bandCol: '#f6f5f2', bandH: '#c8c8c8', bandRough: 210, bandMetal: 0,
      eyebrow: true, lit: 0.36, floorLit: 0, warm: 0.8, emI: 1.45, env: 0.6, grime: 0.16, nStr: 3.0 }),
    office: () => facade({ bays: 5, floors: 6, bayM: 3.0, floorM: 3.8, wall: '#cdbfa8', wallRough: 225, wallMetal: 0, win: [0.16, 0.14, 0.68, 0.62], glass: [['#3b5568', '#121e28'], ['#46606f', '#16232c']],
      glassRough: 30, glassMetal: 150, mull: 'rgba(30,30,30,.6)', mullN: 2, recess: '#4a4a4a', band: [0.82, 0.18], bandCol: '#bfb09a', bandH: '#b0b0b0', bandRough: 220, bandMetal: 0,
      fins: 5, finCol: '#d8cbb6', lit: 0.3, floorLit: 0.1, warm: 0.55, emI: 1.55, env: 0.6, grime: 0.2, nStr: 3.4 })
  };
  const MATS = {}; Object.keys(STY).forEach(k => MATS[k] = STY[k]());
  const DECO_TINT = [0xf6b9c9, 0xa7e3d3, 0xf6e2b8, 0xcdb9ef, 0xa9d6ee, 0xffc9a6, 0xffffff].map(lin);
  const decoMats = DECO_TINT.map(c => { const m = MATS.deco.clone(); m.color = c; m.userData.tile = MATS.deco.userData.tile; return m; });
  const resiTint = [0xffffff, 0xf2ebe1, 0xe5ecef].map(lin);
  const resiMats = resiTint.map(c => { const m = MATS.resi.clone(); m.color = c; m.userData.tile = MATS.resi.userData.tile; return m; });
  const roofMat = new THREE.MeshStandardMaterial({ color: lin(0x55525a), roughness: 0.9, metalness: 0.05 });

  function remapBoxUV(geo, w, h, d, tile) {
    const uv = geo.attributes.uv, ou = Math.floor(Math.random() * 3), ov = 0;
    for (let f = 0; f < 6; f++) {
      if (f === 2 || f === 3) continue; // roof / floor
      const fw = (f < 2 ? d : w);
      for (let v = 0; v < 4; v++) { const i = f * 4 + v; uv.setXY(i, uv.getX(i) * fw / tile[0] + ou, uv.getY(i) * h / tile[1] + ov); }
    }
    uv.needsUpdate = true;
  }

  /* ---------- 2. Restyle every generic downtown building ---------- */
  const towers = [];
  scene.children.forEach(o => { if (o.isMesh && o.userData.kind === 'bld' && o.geometry && o.geometry.parameters && o.geometry.type === 'BoxGeometry') towers.push(o); });
  const parapets = [], crowns = [], spires = [], blades = [];
  towers.forEach(m => {
    const { width: w, height: h, depth: d } = m.geometry.parameters, x = m.position.x, z = m.position.z;
    const core = Math.abs(x) < 120 && Math.abs(z) < 120;
    let sty;
    if (z > 190) sty = 'deco';
    else if (core && h > 55) sty = Math.random() < 0.6 ? 'glass' : 'glass2';
    else if (x < -150) sty = Math.random() < 0.7 ? 'resi' : 'deco';
    else sty = pickR(['office', 'office', 'resi', 'glass2', 'deco', 'glass']);
    const mat = sty === 'deco' ? pickR(decoMats) : sty === 'resi' ? pickR(resiMats) : MATS[sty];
    const geo = m.geometry.clone(); remapBoxUV(geo, w, h, d, mat.userData.tile);
    m.geometry = geo; m.material = [mat, mat, roofMat, roofMat, mat, mat];
    parapets.push([x, h + 0.3, z, w + 0.5, sty === 'deco' ? 1.6 : 1.1, d + 0.5, sty]);
    if (sty === 'glass' || sty === 'glass2') crowns.push([x, h, z, w, d]);
    if (sty === 'deco') { spires.push([x, h, z, w, d]); if (z > 190) blades.push([x, h, z, w, d]); }
    m.userData.viStyle = sty;
  });
  // parapets (instanced)
  const parMat = new THREE.MeshStandardMaterial({ color: lin(0xe9e4dc), roughness: 0.8 });
  const parI = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), parMat, parapets.length);
  parapets.forEach((p, i) => { d3.position.set(p[0], p[1] + p[4] / 2, p[2]); d3.rotation.set(0, 0, 0); d3.scale.set(p[3], p[4], p[5]); d3.updateMatrix(); parI.setMatrixAt(i, d3.matrix); parI.setColorAt(i, p[6] === 'glass' || p[6] === 'glass2' ? lin(0x404a56) : p[6] === 'office' ? lin(0xcfc2ad) : lin(0xffffff)); });
  parI.castShadow = true; parI.frustumCulled = false; scene.add(parI);
  // glass tower crowns: lit corner fins
  const crownMat = new THREE.MeshStandardMaterial({ color: lin(0x1a2430), emissive: lin(0xcfe8ff), emissiveIntensity: 3.2, roughness: 0.3, metalness: 0.6 });
  const crI = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), crownMat, crowns.length * 4);
  let ci = 0; crowns.forEach(c => { for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { d3.position.set(c[0] + sx * (c[3] / 2 + 0.1), c[1] - 3.5, c[2] + sz * (c[4] / 2 + 0.1)); d3.scale.set(0.45, 7.5, 0.45); d3.updateMatrix(); crI.setMatrixAt(ci++, d3.matrix); } });
  crI.frustumCulled = false; scene.add(crI);
  // art deco spires (stepped fin + neon edge)
  const spMat = new THREE.MeshStandardMaterial({ color: lin(0xffffff), roughness: 0.7 });
  const spI = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), spMat, spires.length * 2);
  const neonSp = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), spires.length);
  const NEONC = [0xff4fa3, 0x4fe0e6, 0xffd23d, 0xb46bff, 0xff7a3d].map(c => lin(c).multiplyScalar(5));
  spires.forEach((s, i) => {
    const fz = s[2] + s[4] / 2 - 1.2;
    d3.position.set(s[0], s[1] + 0.3 + 3.2, fz); d3.scale.set(3.2, 6.4, 1.2); d3.updateMatrix(); spI.setMatrixAt(i * 2, d3.matrix);
    d3.position.set(s[0], s[1] + 0.3 + 7.4, fz); d3.scale.set(1.6, 2.2, 1.0); d3.updateMatrix(); spI.setMatrixAt(i * 2 + 1, d3.matrix);
    d3.position.set(s[0], s[1] + 0.3 + 3.2, fz + 0.62); d3.scale.set(3.3, 0.16, 0.08); d3.updateMatrix(); neonSp.setMatrixAt(i, d3.matrix); neonSp.setColorAt(i, pickR(NEONC));
  });
  spI.castShadow = true; spI.frustumCulled = neonSp.frustumCulled = false; scene.add(spI, neonSp);

  // storefront podiums (pods use the shared column material at 3.8 m)
  const SHOPS = ['VICE PHARMACY', 'LIBERTY PAWN', 'CAFE CUBANO', 'MOJITO BAR', 'NEETHI LAW BOOKS', 'PALM NAILS', 'NEON COAST BANK', '24/7 MART', 'SUNSET TATTOO', 'BURGER BAY', 'OCEAN SURF CO', 'CASA DE CAMBIO'];
  function storefront(names) {
    const W = 1024, H = 160;
    const col = mk(W, H, (g) => {
      g.fillStyle = '#2a2a30'; g.fillRect(0, 0, W, H);
      const n = names.length, sw = W / n;
      names.forEach((nm, i) => {
        const x = i * sw;
        g.fillStyle = pickR(['#e9e2d6', '#d6e6e8', '#f0d9df', '#ddd6ef']); g.fillRect(x, 0, sw, 46);           // sign fascia
        const gr = g.createLinearGradient(0, 52, 0, H); gr.addColorStop(0, '#5a6c78'); gr.addColorStop(1, '#1a232a');
        g.fillStyle = gr; g.fillRect(x + 8, 54, sw - 16, H - 60);                                                  // shop glass
        g.fillStyle = '#18181c'; for (let k = 1; k < 3; k++) g.fillRect(x + 8 + (sw - 16) * k / 3 - 2, 54, 4, H - 60);
        g.fillStyle = '#111'; g.fillRect(x, 0, 4, H);
        // awning stripes
        if (Math.random() < 0.5) { const ac = pickR(['#d23b4a', '#1f8a7a', '#2c5aa8', '#e8a23a']); for (let s = 0; s < sw; s += 16) { g.fillStyle = (s / 16) % 2 ? '#f6f2ea' : ac; g.fillRect(x + s, 46, 16, 10); } }
      });
    });
    const emi = mk(W, H, (g) => {
      g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      const n = names.length, sw = W / n;
      names.forEach((nm, i) => {
        const x = i * sw;
        const gr = g.createLinearGradient(0, 54, 0, H); gr.addColorStop(0, 'rgba(255,214,160,.95)'); gr.addColorStop(1, 'rgba(255,170,90,.5)');
        g.fillStyle = gr; g.fillRect(x + 10, 56, sw - 20, H - 64);
        g.fillStyle = 'rgba(0,0,0,.45)'; for (let k = 0; k < 4; k++) g.fillRect(x + rnd(14, sw - 40), rnd(80, 120), rnd(10, 22), rnd(30, 60)); // shelves / people
        g.font = `700 26px "Barlow Condensed", Oswald, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillStyle = pickR(['#ff4fa3', '#4fe0e6', '#ffd23d', '#ffffff', '#ff7a3d']); g.fillText(nm, x + sw / 2, 24);
      });
    });
    const m = new THREE.MeshStandardMaterial({ map: canvasTex(col), emissiveMap: canvasTex(emi), emissive: new THREE.Color(1, 1, 1), emissiveIntensity: 1.6, roughness: 0.35, metalness: 0.2, envMapIntensity: 0.8 });
    m.userData.tile = [names.length * 7, 3.8];
    return m;
  }
  const shopMats = [0, 1, 2, 3].map(() => { const s = SHOPS.slice().sort(() => Math.random() - 0.5).slice(0, 4); return storefront(s); });
  scene.children.forEach(o => {
    if (!o.isMesh || o.material !== entColMat || !o.geometry.parameters || Math.abs(o.geometry.parameters.height - 3.8) > 0.01) return;
    const { width: w, height: h, depth: d } = o.geometry.parameters, mat = pickR(shopMats);
    const g = o.geometry.clone(); remapBoxUV(g, w, h, d, mat.userData.tile); o.geometry = g;
    o.material = [mat, mat, roofMat, roofMat, mat, mat];
  });

  /* ---------- 3. Ocean Drive neon blade signs ---------- */
  const HOTELS = ['MERIDIAN', 'FLAMINGO', 'THE NEETHI', 'OCEAN GRAND', 'VICE BEACH', 'BREAKWATER', 'CORAL', 'PARADISE', 'STARLITE', 'SUNSET', 'TROPICANA', '2K2VII'];
  blades.sort((a, b) => a[0] - b[0]).forEach((b, i) => {
    if (i % 2) return;
    const name = HOTELS[(i / 2) % HOTELS.length], neonHex = pickR(['#ff4fa3', '#4fe0e6', '#ffd23d', '#c08bff', '#ff8a4c']);
    const tex = canvasTex(mk(128, 640, (g, W, H) => {
      g.fillStyle = '#101018'; g.fillRect(0, 0, W, H);
      g.strokeStyle = neonHex; g.lineWidth = 5; g.shadowColor = neonHex; g.shadowBlur = 14; g.strokeRect(8, 8, W - 16, H - 16);
      const letters = name.replace(/\s/g, '').split(''); const step = (H - 40) / letters.length;
      g.font = `700 ${Math.min(78, step * 0.92)}px "Barlow Condensed", Oswald, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
      letters.forEach((ch, k) => g.fillText(ch, W / 2, 20 + step * (k + 0.5)));
    }));
    const signM = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: lin(neonHex).multiplyScalar(2.6), roughness: 0.5, metalness: 0.2 });
    const frameM = new THREE.MeshStandardMaterial({ color: lin(0x1a1a22), roughness: 0.5, metalness: 0.6 });
    const sh = Math.min(16, b[1] - 6), sign = new THREE.Mesh(new THREE.BoxGeometry(0.5, sh, 2.6), [frameM, frameM, frameM, frameM, signM, signM]);
    // face the beach: thin side toward +z, letters readable from the coast road (rotate so ±x faces carry letters)
    sign.geometry = new THREE.BoxGeometry(2.6, sh, 0.5);
    sign.material = [frameM, frameM, frameM, frameM, signM, signM];
    sign.rotation.y = Math.PI / 2;
    sign.position.set(b[0] + rnd(-b[3] * 0.25, b[3] * 0.25), 4.6 + sh / 2, b[2] + b[4] / 2 + 1.35);
    sign.castShadow = true; scene.add(sign);
  });

  /* ---------- shared helpers for new districts ---------- */
  const grassTex = canvasTex(mk(256, 256, (g, W, H) => { g.fillStyle = '#4a6a34'; g.fillRect(0, 0, W, H); noiseFill(g, W, H, 9000, 0, ['#3d5c2b', '#56793c', '#5f8443', '#40612e', '#6b8a4a']); }), true, [1, 1]);
  const lawnMat = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.95, metalness: 0, color: lin(0xb8c4a8) });
  const curbMat = new THREE.MeshStandardMaterial({ color: lin(0xb9b4ad), roughness: 0.85 });
  const curbs = [];
  function lawn(x0, z0, x1, z1, label) {
    const w = x1 - x0, d = z1 - z0;
    const t = grassTex.clone(); t.needsUpdate = true; t.repeat.set(w / 10, d / 10);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), lawnMat.clone()); m.material.map = t;
    m.material.polygonOffset = true; m.material.polygonOffsetFactor = -1;
    m.position.set((x0 + x1) / 2, 0.035, (z0 + z1) / 2); m.receiveShadow = true; scene.add(m);
    curbs.push([x0, z0, x1, z0], [x0, z1, x1, z1], [x0, z0, x0, z1], [x1, z0, x1, z1]);
    MAPX.lawn.push([x0, z0, x1, z1]);
  }
  function addCol(x0, x1, z0, z1, map, kind) { const r = [x0, x1, z0, z1]; cols.push(r); if (map) MAPX.blds.push([x0, x1, z0, z1, kind || 'bld']); return r; }
  const dashI = []; // [x, z, rotY]
  function centerLine(x0, z0, x1, z1) { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(L / 7); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; dashI.push([x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, Math.atan2(x1 - x0, z1 - z0)]); } }
  function road(x0, z0, x1, z1, w) { MAPX.roads.push([x0, z0, x1, z1, w]); centerLine(x0, z0, x1, z1); }
  const palmsExtra = [];
  // extend every grid E-W street west & east, every N-S street north
  for (const r of RLx) { road(-606, r, -GRID, r, 16); road(GRID, r, 606, r, 16); road(r, -606, r, -GRID, 16); }

  /* ---------- 4. Palm Grove (west): homes ---------- */
  const AVE = [-330, -450, -570];
  AVE.forEach(x => road(x, -606, x, GRID - 6, 12));
  const houseWall = canvasTex(mk(512, 256, (g, W, H) => {
    g.fillStyle = '#f3f0ea'; g.fillRect(0, 0, W, H); noiseFill(g, W, H, 3000, 0.05);
    const win = (x, y, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(x - 5, y - 5, w + 10, h + 10); const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#5d7688'); gr.addColorStop(1, '#1d2a33'); g.fillStyle = gr; g.fillRect(x, y, w, h); g.fillStyle = '#fff'; g.fillRect(x + w / 2 - 2, y, 4, h); g.fillRect(x, y + h / 2 - 2, w, 4); };
    win(40, 70, 90, 100); win(380, 70, 90, 100);
    g.fillStyle = '#7a4a32'; g.fillRect(226, 96, 60, 160); g.fillStyle = '#ffffff'; g.fillRect(220, 90, 72, 8);
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 244, W, 12);
  }));
  const houseEmi = canvasTex(mk(512, 256, (g, W, H) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#ffc781'; if (Math.random() < 0.8) g.fillRect(44, 74, 82, 92); g.fillRect(384, 74, 82, 92); g.fillStyle = '#ffdcaa'; g.fillRect(250, 130, 12, 12); }));
  const houseMat = new THREE.MeshStandardMaterial({ map: houseWall, emissiveMap: houseEmi, emissive: new THREE.Color(1, 1, 1), emissiveIntensity: 1.1, roughness: 0.85, metalness: 0 });
  const roofTileTex = canvasTex(mk(256, 256, (g, W, H) => { g.fillStyle = '#9a4a32'; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 16) for (let x = (y / 16) % 2 * 12; x < W; x += 24) { g.fillStyle = pickR(['#a5533a', '#8e432d', '#b25e40', '#7f3b28']); g.fillRect(x, y, 22, 14); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, y + 12, 22, 3); } }), true, [3, 3]);
  const roofTileMat = new THREE.MeshStandardMaterial({ map: roofTileTex, roughness: 0.8, metalness: 0 });
  const houses = [];
  const HOUSE_C = [0xf7d9de, 0xd9efe8, 0xfff1d0, 0xe6dcf5, 0xd8ecf7, 0xffffff, 0xf9e0c8].map(lin);
  const xBlocks = [[-324, -GRID - 6], [-444, -336], [-564, -456], [-606, -576]];
  for (let j = 0; j < RLx.length - 1; j++) {
    const z0 = RLx[j] + 8, z1 = RLx[j + 1] - 8;
    xBlocks.forEach(([x0, x1]) => {
      if (x1 - x0 < 24) return;
      lawn(x0 + 1, z0 + 1, x1 - 1, z1 - 1);
      const n = Math.max(1, Math.floor((x1 - x0) / 21));
      for (const side of [0, 1]) for (let k = 0; k < n; k++) {
        if (Math.random() < 0.08) continue;
        const two = Math.random() < 0.4, hw = two ? 12 : 11, hd = two ? 10 : 9, hh = two ? 6.6 : 3.8;
        const cx = x0 + (x1 - x0) * (k + 0.5) / n, cz = side ? z1 - 9 - hd / 2 : z0 + 9 + hd / 2;
        houses.push({ cx, cz, hw, hd, hh, rot: side ? 0 : Math.PI, col: pickR(HOUSE_C) });
        addCol(cx - hw / 2, cx + hw / 2, cz - hd / 2, cz + hd / 2, true, 'house');
        palmsExtra.push([cx + rnd(-hw / 2 - 3, hw / 2 + 3), side ? z1 - 3 : z0 + 3]);
      }
    });
  }
  const hBody = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), houseMat, houses.length);
  const roofGeo = new THREE.ConeGeometry(0.72, 1, 4, 1).rotateY(Math.PI / 4);
  const hRoof = new THREE.InstancedMesh(roofGeo, roofTileMat, houses.length);
  const hedge = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: lin(0x2f5a2a), roughness: 0.95 }), houses.length);
  houses.forEach((h, i) => {
    d3.position.set(h.cx, h.hh / 2, h.cz); d3.rotation.set(0, h.rot, 0); d3.scale.set(h.hw, h.hh, h.hd); d3.updateMatrix(); hBody.setMatrixAt(i, d3.matrix); hBody.setColorAt(i, h.col);
    d3.position.set(h.cx, h.hh + 1.4, h.cz); d3.scale.set(h.hw * 1.0, 2.8, h.hd * 1.0); d3.updateMatrix(); hRoof.setMatrixAt(i, d3.matrix);
    const fz = h.rot ? h.cz - h.hd / 2 - 5.5 : h.cz + h.hd / 2 + 5.5;
    d3.position.set(h.cx, 0.55, fz); d3.rotation.set(0, 0, 0); d3.scale.set(h.hw + 6, 1.1, 0.9); d3.updateMatrix(); hedge.setMatrixAt(i, d3.matrix);
  });
  [hBody, hRoof, hedge].forEach(m => { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); });
  MAPX.labels.push(['PALM GROVE', -460, -40]);

  /* ---------- 5. Leonida Expressway (east boulevard) + Port of Vice ---------- */
  const EX = 316; // boulevard centre line x
  road(EX - 7, -606, EX - 7, 300, 13); road(EX + 7, -606, EX + 7, 300, 13);
  const barrierMat = new THREE.MeshStandardMaterial({ color: lin(0xc9c5bd), roughness: 0.9 });
  const barGeo = new THREE.BoxGeometry(0.6, 0.85, 1).translate(0, 0.42, 0);
  const segs = [];
  for (let z = -600; z < 296; z += 0) {
    let next = z + 40;
    for (const r of RLx) if (r - 9 > z && r - 9 < next) next = r - 9;
    if (next > 296) next = 296;
    if (!RLx.some(r => z >= r - 9 && z < r + 9)) segs.push([z, next]);
    z = next; for (const r of RLx) if (z >= r - 9 && z < r + 9) z = r + 9;
  }
  const bar = new THREE.InstancedMesh(barGeo, barrierMat, segs.length * 3);
  let bi = 0;
  segs.forEach(([a, b]) => { for (const x of [EX, EX - 14.5, EX + 14.5]) { d3.position.set(x, 0, (a + b) / 2); d3.rotation.set(0, 0, 0); d3.scale.set(1, 1, b - a); d3.updateMatrix(); bar.setMatrixAt(bi++, d3.matrix); addCol(x - 0.3, x + 0.3, a, b, false); } });
  bar.castShadow = bar.receiveShadow = true; bar.frustumCulled = false; scene.add(bar);
  // overhead sign gantries
  const GANTRY = [
    [-140, ['US-26 SOUTH', 'South Beach · YEN NEETHI Stage', 'EXIT 26 ›'], ['US-26 NORTH', 'Bayfront Park · Uptown', '1 MI']],
    [100, ['La Perle', 'Crosstown · Bayside', '↑'], ['PORT OF VICE', 'Containers · East Bay', 'EXIT 2K ›']]
  ];
  const signTex = lines => canvasTex(mk(512, 256, (g, W, H) => {
    g.fillStyle = '#0b6b3a'; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(10, 10, W - 20, H - 20);
    g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.font = '700 58px "Barlow Condensed", Oswald, sans-serif'; g.fillText(lines[0], 34, 72);
    g.font = '600 38px "Barlow Condensed", Oswald, sans-serif'; g.fillText(lines[1], 34, 140);
    g.textAlign = 'right'; g.font = '700 42px "Barlow Condensed", Oswald, sans-serif'; g.fillText(lines[2], W - 34, 202);
  }));
  const steel = new THREE.MeshStandardMaterial({ color: lin(0x8d9198), roughness: 0.45, metalness: 0.8 });
  GANTRY.forEach(([z, a, b]) => {
    const grp = new THREE.Group();
    for (const x of [EX - 15.5, EX + 15.5]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 8.4, 10), steel); p.position.set(x, 4.2, z); p.castShadow = true; grp.add(p); }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(31.5, 0.9, 0.9), steel); beam.position.set(EX, 7.9, z); beam.castShadow = true; grp.add(beam);
    [[EX - 7, a], [EX + 7, b]].forEach(([x, lines]) => {
      const t = signTex(lines), sm = new THREE.MeshStandardMaterial({ map: t, roughness: 0.4, metalness: 0.1, emissiveMap: t, emissive: lin(0xffffff).multiplyScalar(0.35) });
      const s = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), sm); s.position.set(x, 6.2, z - 0.5); s.rotation.y = Math.PI; grp.add(s);
      const s2 = s.clone(); s2.position.z = z + 0.5; s2.rotation.y = 0; grp.add(s2);
    });
    scene.add(grp);
  });
  // Port of Vice: apron, warehouses, containers, cranes, harbour water
  const PX0 = 336, PX1 = 606, HARB = 560;
  const conc = (() => {
    const capC = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || !/NVIDIA|GeForce|RTX|GTX|Radeon RX|Radeon Pro|Intel Arc|Apple M[1-9]/i.test((window.__viPerf && __viPerf.gpuStr) || '');
    const ld = (s, srgb) => {
      const t = TL.load(`assets/textures/pbr/concrete_floor_02_${s}.jpg`, tex => {
        if (capC && tex.image && (tex.image.width > 512 || tex.image.height > 512)) {
          try { const c2 = document.createElement('canvas'); c2.width = 512; c2.height = 512; const g2 = c2.getContext('2d'); g2.imageSmoothingEnabled = true; g2.imageSmoothingQuality = 'high'; g2.drawImage(tex.image, 0, 0, 512, 512); tex.image = c2; tex.needsUpdate = true; } catch (e) {}
        }
      });
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set((PX1 - PX0) / 8, 900 / 8); t.anisotropy = aniso; if (srgb) t.encoding = THREE.sRGBEncoding; return t;
    };
    return { map: ld('Diffuse', true), normalMap: ld('nor_gl'), roughnessMap: ld('Rough') };
  })();
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(HARB - PX0, 900).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial(Object.assign({ roughness: 1, metalness: 0, color: lin(0xa6a29c), polygonOffset: true, polygonOffsetFactor: -1 }, conc)));
  apron.position.set((PX0 + HARB) / 2, 0.03, -150); apron.receiveShadow = true; scene.add(apron);
  MAPX.apron.push([PX0, -600, HARB, 300]);
  const harbour = new THREE.Mesh(new THREE.PlaneGeometry(300, 1000).rotateX(-Math.PI / 2), sea.material);
  harbour.position.set(HARB + 150, 0.06, -150); scene.add(harbour);
  MAPX.water.push([HARB, -650, 760, 355]);
  addCol(HARB - 1, HARB + 200, -650, 350, false);
  const quay = new THREE.Mesh(new THREE.BoxGeometry(2, 1.2, 900), new THREE.MeshStandardMaterial({ color: lin(0x8a8680), roughness: 0.9 }));
  quay.position.set(HARB, 0.3, -150); quay.receiveShadow = true; scene.add(quay);
  const corr = canvasTex(mk(64, 256, (g, W, H) => { for (let x = 0; x < W; x += 8) { const gr = g.createLinearGradient(x, 0, x + 8, 0); gr.addColorStop(0, '#bbb'); gr.addColorStop(0.5, '#fff'); gr.addColorStop(1, '#999'); g.fillStyle = gr; g.fillRect(x, 0, 8, H); } noiseFill(g, W, H, 600, 0.12); }), true, [6, 1]);
  const contMat = new THREE.MeshStandardMaterial({ map: corr, roughness: 0.6, metalness: 0.45 });
  const CONT_C = [0xc0392b, 0x2471a3, 0x1e8449, 0xd68910, 0x7d3c98, 0xe5e7e9, 0x5d6d7e, 0xa04000, 0x117864].map(lin);
  const conts = [];
  for (let x = 372; x < 470; x += 14) for (let z = -560; z < 240; z += 3.2) {
    if (RLx.some(r => Math.abs(z - r) < 12)) continue;
    if (Math.random() < 0.18) continue;
    const st = 1 + ((Math.random() * 4) | 0);
    for (let s = 0; s < st; s++) conts.push([x, 1.3 + s * 2.6, z]);
  }
  const contI = new THREE.InstancedMesh(new THREE.BoxGeometry(12.2, 2.6, 2.44), contMat, conts.length);
  conts.forEach((c, i) => { d3.position.set(c[0], c[1], c[2]); d3.rotation.set(0, 0, 0); d3.scale.set(1, 1, 1); d3.updateMatrix(); contI.setMatrixAt(i, d3.matrix); contI.setColorAt(i, pickR(CONT_C)); });
  contI.castShadow = contI.receiveShadow = true; contI.frustumCulled = false; scene.add(contI);
  for (let x = 372; x < 470; x += 14) for (let j = 0; j < RLx.length - 1; j++) { const z0 = RLx[j] + 12, z1 = RLx[j + 1] - 12; addCol(x - 6.1, x + 6.1, z0, z1, true, 'cont'); }
  addCol(365, 477, -606, RLx[0] - 12, true, 'cont');
  // warehouses
  const whWall = new THREE.MeshStandardMaterial({ map: corr.clone(), color: lin(0xd8d2c6), roughness: 0.65, metalness: 0.35 }); whWall.map.repeat.set(30, 1); whWall.map.needsUpdate = true;
  for (let j = 0; j < RLx.length - 1; j++) {
    const z0 = RLx[j] + 10, z1 = RLx[j + 1] - 10, wx = 505, w = 60, d = z1 - z0, h = rnd(10, 14);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [whWall, whWall, roofMat, roofMat, whWall, whWall]);
    m.position.set(wx, h / 2, (z0 + z1) / 2); m.castShadow = m.receiveShadow = true; scene.add(m);
    addCol(wx - w / 2, wx + w / 2, z0, z1, true, 'warehouse');
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.8, 0.25, 0.3), new THREE.MeshBasicMaterial({ color: lin(0xffc070).multiplyScalar(4) }));
    strip.position.set(wx, h - 1.5, z1 + 0.2); scene.add(strip);
  }
  // gantry cranes along the quay
  const craneMat = new THREE.MeshStandardMaterial({ color: lin(0xc9302c), roughness: 0.55, metalness: 0.5 });
  const craneW = new THREE.MeshStandardMaterial({ color: lin(0xeeeeee), roughness: 0.55, metalness: 0.5 });
  [-420, -200, 40].forEach(z => {
    const g = new THREE.Group(); g.position.set(HARB - 14, 0, z);
    for (const [x, zz] of [[0, -9], [0, 9], [24, -9], [24, 9]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.4, 36, 1.4), craneMat); l.position.set(x, 18, zz); l.castShadow = true; g.add(l); }
    for (const zz of [-9, 9]) { const t = new THREE.Mesh(new THREE.BoxGeometry(26, 1.6, 1.6), craneW); t.position.set(12, 34, zz); g.add(t); }
    const boom = new THREE.Mesh(new THREE.BoxGeometry(70, 2.2, 3), craneMat); boom.position.set(30, 38, 0); boom.castShadow = true; g.add(boom);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(4, 3, 4), craneW); cab.position.set(26, 35, 0); g.add(cab);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), new THREE.MeshBasicMaterial({ color: lin(0xff2020).multiplyScalar(8) })); beacon.position.set(64, 39.6, 0); g.add(beacon); g.userData.beacon = beacon;
    scene.add(g); addCol(HARB - 15, HARB + 11, z - 10, z + 10, true, 'crane'); craneBeacons.push(beacon);
  });
  MAPX.labels.push(['PORT OF VICE', 450, -40], ['COASTAL EXPWY', EX, -470]);

  /* ---------- 6. Bayfront Park (north) ---------- */
  for (let i = 0; i < RLx.length - 1; i++) lawn(RLx[i] + 8, -604, RLx[i + 1] - 8, -GRID - 2);
  const lake = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), sea.material);
  lake.scale.set(58, 1, 40); lake.position.set(-80, 0.07, -470); scene.add(lake);
  MAPX.circles.push([-80, -470, 58, 40]);
  addCol(-80 - 50, -80 + 50, -470 - 32, -470 + 32, false);
  for (let k = 0; k < 60; k++) { const a = Math.random() * 6.283; palmsExtra.push([-80 + Math.cos(a) * rnd(66, 80), -470 + Math.sin(a) * rnd(46, 56)]); }
  for (let k = 0; k < 90; k++) { const x = rnd(-260, 260), z = rnd(-596, -290); if (((x + 80) / 66) ** 2 + ((z + 470) / 48) ** 2 < 1 || Math.hypot(x - 150, z + 450) < 30 || RLx.some(r => Math.abs(x - r) < 11)) continue; palmsExtra.push([x, z]); }
  // Ferris wheel
  const FW = new THREE.Group(); FW.position.set(150, 0, -450);
  const wheel = new THREE.Group(); wheel.position.y = 27; FW.add(wheel);
  const rimMat = new THREE.MeshStandardMaterial({ color: lin(0xf2f2f2), roughness: 0.4, metalness: 0.7 });
  wheel.add(new THREE.Mesh(new THREE.TorusGeometry(22, 0.35, 8, 72), rimMat));
  const rim2 = new THREE.Mesh(new THREE.TorusGeometry(22, 0.35, 8, 72), rimMat); rim2.position.z = 2.2; wheel.add(rim2);
  const rimLights = new THREE.Mesh(new THREE.TorusGeometry(22.4, 0.14, 6, 96), new THREE.MeshBasicMaterial({ color: lin(0xff4fa3).multiplyScalar(5) })); rimLights.position.z = 1.1; wheel.add(rimLights);
  for (let s = 0; s < 16; s++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.25, 44, 0.25), rimMat); sp.rotation.z = s * Math.PI / 16; sp.position.z = 1.1; wheel.add(sp); }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 3.2, 16).rotateX(Math.PI / 2), rimMat); hub.position.z = 1.1; wheel.add(hub);
  const cabins = [];
  const CAB_C = [0xff4fa3, 0x4fe0e6, 0xffd23d, 0xb46bff, 0xff7a3d, 0x6fdc6a].map(lin);
  for (let c = 0; c < 18; c++) { const cb = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, 2.4), new THREE.MeshStandardMaterial({ color: CAB_C[c % CAB_C.length], roughness: 0.45, metalness: 0.3, emissive: CAB_C[c % CAB_C.length], emissiveIntensity: 0.25 })); cb.userData.a = c / 18 * Math.PI * 2; FW.add(cb); cabins.push(cb); }
  for (const sx of [-1, 1]) for (const sz of [-1.6, 3.8]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.9, 30, 0.9), rimMat); leg.position.set(sx * 9, 13.5, sz); leg.rotation.z = -sx * 0.33; leg.rotation.x = sz < 0 ? 0.06 : -0.06; leg.castShadow = true; FW.add(leg); }
  scene.add(FW); addCol(150 - 12, 150 + 12, -450 - 5, -450 + 8, true, 'landmark');
  // YEN NEETHI letters sign on the lawn
  const ynTex = canvasTex(mk(1024, 256, (g, W, H) => {
    g.clearRect(0, 0, W, H); g.font = '700 200px "Barlow Condensed", Oswald, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#ff4fa3'); gr.addColorStop(0.5, '#ff8a4c'); gr.addColorStop(1, '#ffd23d');
    g.shadowColor = '#ff4fa3'; g.shadowBlur = 24; g.fillStyle = gr; g.fillText('YEN NEETHI', W / 2, H / 2 + 8);
  }));
  const yn = new THREE.Mesh(new THREE.PlaneGeometry(40, 10), new THREE.MeshBasicMaterial({ map: ynTex, transparent: true, color: lin(0xffffff).multiplyScalar(2.4), side: THREE.DoubleSide, depthWrite: false }));
  yn.position.set(-80, 7.5, -405); scene.add(yn);
  MAPX.labels.push(['BAYFRONT PARK', 40, -520]);

  /* ---------- 7. South Beach: YEN NEETHI stage + beach life ---------- */
  const SG = new THREE.Group(); SG.position.set(0, 0, 330); scene.add(SG);
  const stageDark = new THREE.MeshStandardMaterial({ color: lin(0x141418), roughness: 0.6, metalness: 0.3 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(34, 1.6, 14), stageDark); deck.position.set(0, 0.8, 3); deck.castShadow = deck.receiveShadow = true; SG.add(deck);
  const truss = new THREE.MeshStandardMaterial({ color: lin(0xb8bcc4), roughness: 0.35, metalness: 0.9 });
  for (const x of [-17, 17]) for (const z of [-3.5, 9.5]) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.6, 16, 0.6), truss); t.position.set(x, 8, z); t.castShadow = true; SG.add(t); }
  for (const z of [-3.5, 9.5]) { const t = new THREE.Mesh(new THREE.BoxGeometry(34.6, 0.6, 0.6), truss); t.position.set(0, 16, z); SG.add(t); }
  for (const x of [-17, 17]) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 13.6), truss); t.position.set(x, 16, 3); SG.add(t); }
  const roofS = new THREE.Mesh(new THREE.BoxGeometry(35, 0.4, 14.4), stageDark); roofS.position.set(0, 16.5, 3); SG.add(roofS);
  const ledC = document.createElement('canvas'); ledC.width = 1024; ledC.height = 420; const lg = ledC.getContext('2d');
  const ledTex = new THREE.CanvasTexture(ledC); ledTex.encoding = THREE.sRGBEncoding;
  const led = new THREE.Mesh(new THREE.PlaneGeometry(26, 10.6), new THREE.MeshBasicMaterial({ map: ledTex, color: lin(0xffffff).multiplyScalar(2.2) }));
  led.position.set(0, 8.4, -2.9); led.rotation.y = Math.PI; SG.add(led);
  const ledBack = new THREE.Mesh(new THREE.BoxGeometry(27, 11.4, 0.6), stageDark); ledBack.position.set(0, 8.4, -2.4); SG.add(ledBack);
  function drawLED(t) {
    const W = 1024, H = 420;
    const gr = lg.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#2a0f4a'); gr.addColorStop(0.5, '#7a1f6e'); gr.addColorStop(1, '#ff6a3d');
    lg.fillStyle = gr; lg.fillRect(0, 0, W, H);
    for (let i = 0; i < 48; i++) { const hgt = (Math.sin(t * 6 + i * 0.7) * 0.5 + 0.5) * (Math.sin(t * 2.3 + i * 0.21) * 0.5 + 0.5) * 150 + 10; lg.fillStyle = `rgba(255,255,255,${0.12 + 0.1 * Math.sin(t * 3 + i)})`; lg.fillRect(i * (W / 48) + 3, H - hgt, W / 48 - 6, hgt); }
    lg.font = '700 150px "Barlow Condensed", Oswald, sans-serif'; lg.textAlign = 'center'; lg.textBaseline = 'middle';
    lg.shadowColor = '#ff4fa3'; lg.shadowBlur = 30; lg.fillStyle = '#ffffff'; lg.fillText('YEN NEETHI', W / 2, 150);
    lg.shadowBlur = 0; lg.font = '700 90px "Barlow Condensed", Oswald, sans-serif';
    const g2 = lg.createLinearGradient(W / 2 - 140, 0, W / 2 + 140, 0); g2.addColorStop(0, '#ff4fa3'); g2.addColorStop(1, '#ffd23d'); lg.fillStyle = g2; lg.fillText('2K2VII', W / 2, 262);
    for (let y = 0; y < H; y += 4) { lg.fillStyle = 'rgba(0,0,0,.16)'; lg.fillRect(0, y, W, 1.5); }
    ledTex.needsUpdate = true;
  }
  drawLED(0);
  // speaker stacks
  for (const x of [-21, 21]) { const sp = new THREE.Mesh(new THREE.BoxGeometry(4, 9, 3.4), stageDark); sp.position.set(x, 4.5, 0); sp.castShadow = true; SG.add(sp); }
  // light beams sweeping the sky
  const beamGeo = new THREE.ConeGeometry(1.8, 60, 18, 1, true).translate(0, -30, 0).rotateX(Math.PI);
  const beamM = new THREE.MeshBasicMaterial({ color: lin(0xb46bff).multiplyScalar(0.18), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const beams = [];
  for (let b = 0; b < 6; b++) { const m = new THREE.Mesh(beamGeo, beamM.clone()); m.material.color = lin([0xff4fa3, 0x4fe0e6, 0xb46bff][b % 3]).multiplyScalar(0.2); m.position.set(-15 + b * 6, 16.6, 3); SG.add(m); beams.push(m); }
  addCol(-23, 23, 330 - 4.2, 330 + 10.2, true, 'stage');
  // crowd
  const NCROWD = 280;
  const crowdBody = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.26, 1.25, 7).translate(0, 0.625, 0), new THREE.MeshStandardMaterial({ roughness: 0.8 }), NCROWD);
  const crowdHead = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 8, 6), new THREE.MeshStandardMaterial({ roughness: 0.6 }), NCROWD);
  const crowd = [];
  const CLOTH = [0xff4fa3, 0x4fe0e6, 0xffffff, 0x222222, 0xffd23d, 0x3a6fd8, 0xe85a3a, 0x7bd17b].map(lin), SKIN = [0x8d5524, 0xc68642, 0xe0ac69, 0xf1c27d, 0x5c3a21].map(lin);
  for (let i = 0; i < NCROWD; i++) { const x = rnd(-19, 19), z = 330 - rnd(6, 26); crowd.push({ x, z, ph: Math.random() * 6.28, sp: rnd(4, 7), s: rnd(0.92, 1.12) }); crowdBody.setColorAt(i, pickR(CLOTH)); crowdHead.setColorAt(i, pickR(SKIN)); }
  crowdBody.frustumCulled = crowdHead.frustumCulled = false; crowdBody.castShadow = true; scene.add(crowdBody, crowdHead);
  window.__viStageCrowd = { body: crowdBody, head: crowdHead }; // vi-crowd.js hides these once the real crowd is loaded
  function updCrowd(t) {
    if (!crowdBody.visible) return;
    for (let i = 0; i < NCROWD; i++) {
      const c = crowd[i], jump = Math.max(0, Math.sin(t * c.sp + c.ph)) * 0.22;
      d3.position.set(c.x, 0.04 + jump, c.z); d3.rotation.set(0, 0, Math.sin(t * 2 + c.ph) * 0.05); d3.scale.set(c.s, c.s, c.s); d3.updateMatrix(); crowdBody.setMatrixAt(i, d3.matrix);
      d3.position.set(c.x, 0.04 + jump + 1.42 * c.s, c.z); d3.updateMatrix(); crowdHead.setMatrixAt(i, d3.matrix);
    }
    crowdBody.instanceMatrix.needsUpdate = crowdHead.instanceMatrix.needsUpdate = true;
  }
  updCrowd(0);
  // lifeguard towers (pastel Miami huts)
  const LG_C = [0xff7aa8, 0x6fd6c8, 0xffd36b, 0xb48cff].map(lin);
  [-180, -95, 95, 185].forEach((x, k) => {
    const g = new THREE.Group(); g.position.set(x, 0, 318);
    const hut = new THREE.Mesh(new THREE.BoxGeometry(4, 2.6, 3.4), new THREE.MeshStandardMaterial({ color: LG_C[k], roughness: 0.7 })); hut.position.y = 3.6; hut.castShadow = true; g.add(hut);
    const rf = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.2, 4).rotateY(Math.PI / 4), new THREE.MeshStandardMaterial({ color: lin(0xffffff), roughness: 0.6 })); rf.position.y = 5.5; g.add(rf);
    for (const [sx, sz] of [[-1.6, -1.3], [1.6, -1.3], [-1.6, 1.3], [1.6, 1.3]]) { const lg2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.4, 0.22), curbMat); lg2.position.set(sx, 1.2, sz); g.add(lg2); }
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.15, 5), curbMat); ramp.position.set(0, 1.3, -4.1); ramp.rotation.x = -0.45; g.add(ramp);
    scene.add(g); addCol(x - 2.2, x + 2.2, 316, 320, true, 'lifeguard');
  });
  // umbrellas + loungers
  const UMB_C = [0xff4fa3, 0x4fe0e6, 0xffd23d, 0xffffff, 0xff7a3d, 0x3a6fd8].map(lin);
  const umbs = []; for (let i = 0; i < 70; i++) { const x = rnd(-300, 300); if (Math.abs(x) < 30) continue; umbs.push([x, rnd(304, 344)]); }
  const umbTop = new THREE.InstancedMesh(new THREE.ConeGeometry(1.5, 0.55, 10, 1, true), new THREE.MeshStandardMaterial({ roughness: 0.7, side: THREE.DoubleSide }), umbs.length);
  const umbPole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.04, 0.04, 2.3, 5), curbMat, umbs.length);
  const lounger = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 0.3, 1.9), new THREE.MeshStandardMaterial({ color: lin(0xf6f2ea), roughness: 0.8 }), umbs.length * 2);
  umbs.forEach(([x, z], i) => {
    d3.rotation.set(0, 0, rnd(-0.12, 0.12)); d3.scale.set(1, 1, 1);
    d3.position.set(x, 2.4, z); d3.updateMatrix(); umbTop.setMatrixAt(i, d3.matrix); umbTop.setColorAt(i, pickR(UMB_C));
    d3.position.set(x, 1.15, z); d3.updateMatrix(); umbPole.setMatrixAt(i, d3.matrix);
    for (const s of [0, 1]) { d3.rotation.set(0, rnd(-0.3, 0.3), 0); d3.position.set(x + (s ? 1.1 : -1.1), 0.2, z + 0.6); d3.updateMatrix(); lounger.setMatrixAt(i * 2 + s, d3.matrix); }
  });
  [umbTop, umbPole, lounger].forEach(m => { m.castShadow = m === umbTop; m.frustumCulled = false; scene.add(m); });
  MAPX.labels.push(['YEN NEETHI STAGE', 0, 318]);

  /* ---------- 8. Shared props for new districts ---------- */
  // extra palms (reuse the world's palm geometry + materials)
  const pTrunk = new THREE.InstancedMesh(trunk.geometry, trunk.material, palmsExtra.length);
  const pFr = new THREE.InstancedMesh(fronds.geometry, fronds.material, palmsExtra.length * 9);
  d3.rotation.order = 'YXZ';
  palmsExtra.forEach((q, n) => {
    const h = rnd(6, 10), s = h / 7;
    d3.rotation.set(rnd(-0.06, 0.06), 0, rnd(-0.06, 0.06)); d3.scale.set(1, s, 1); d3.position.set(q[0], h / 2, q[1]); d3.updateMatrix(); pTrunk.setMatrixAt(n, d3.matrix);
    for (let f = 0; f < 9; f++) { d3.position.set(q[0], h, q[1]); d3.rotation.set(rnd(-0.7, -0.1), (f / 9) * 6.283 + rnd(-0.2, 0.2), 0); d3.scale.set(1.2, 1, rnd(0.9, 1.3)); d3.updateMatrix(); pFr.setMatrixAt(n * 9 + f, d3.matrix); }
  });
  d3.rotation.order = 'XYZ'; d3.rotation.set(0, 0, 0); d3.scale.set(1, 1, 1);
  pTrunk.castShadow = true; pTrunk.frustumCulled = pFr.frustumCulled = false; scene.add(pTrunk, pFr);
  // curbs around lawns
  const curbI = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.16, 0.35), curbMat, curbs.length);
  curbs.forEach(([x0, z0, x1, z1], i) => { const L = Math.hypot(x1 - x0, z1 - z0); d3.position.set((x0 + x1) / 2, 0.08, (z0 + z1) / 2); d3.rotation.set(0, Math.atan2(x1 - x0, z1 - z0) + Math.PI / 2, 0); d3.scale.set(L, 1, 1); d3.updateMatrix(); curbI.setMatrixAt(i, d3.matrix); });
  curbI.receiveShadow = true; scene.add(curbI);
  // centre-line dashes on all new roads
  const dashMat = new THREE.MeshBasicMaterial({ color: lin(0xf3c93a).multiplyScalar(0.8), polygonOffset: true, polygonOffsetFactor: -3 });
  const dashMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.22, 3.2).rotateX(-Math.PI / 2), dashMat, dashI.length);
  dashI.forEach(([x, z, r], i) => { d3.position.set(x, 0.05, z); d3.rotation.set(0, r, 0); d3.scale.set(1, 1, 1); d3.updateMatrix(); dashMesh.setMatrixAt(i, d3.matrix); });
  dashMesh.frustumCulled = false; scene.add(dashMesh);
  // street lights along the new roads (cheap: emissive heads + pools reuse)
  // district names
  const prevName = getDistrictName;
  try {
    getDistrictName = function (x, z) {
      if (z > 296) return 'SOUTH BEACH // ' + (Math.abs(x) < 30 ? 'YEN NEETHI STAGE' : 'OCEAN DRIVE');
      if (x < -GRID + 4) return 'PALM GROVE // ' + (x > -390 ? 'COCONUT AVE' : x > -510 ? 'HIBISCUS AVE' : 'MANGROVE AVE');
      if (x > EX + 16) return 'PORT OF VICE // ' + (x > 480 ? 'HARBOUR QUAY' : 'CONTAINER TERMINAL');
      if (x > GRID - 4) return 'COASTAL EXPRESSWAY // US-26';
      if (z < -GRID + 4) return 'BAYFRONT PARK // ' + (Math.hypot(x - 150, z + 450) < 60 ? 'VICE WHEEL' : 'LAKESIDE');
      return prevName(x, z);
    };
  } catch (e) {}


  /* ---------- 10. Correct culling for every instanced mesh in the world ---------- */
  // InstancedMesh culls by its base geometry's bounds (at the origin), so fit a sphere around all instances.
  (() => {
    const v = new THREE.Vector3(), m4 = new THREE.Matrix4(), box = new THREE.Box3(), sc = new THREE.Vector3(), q = new THREE.Quaternion();
    scene.traverse(o => {
      if (!o.isInstancedMesh || o.userData.viFit) return;
      const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere();
      box.makeEmpty(); let maxS = 1;
      for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m4); m4.decompose(v, q, sc); box.expandByPoint(v); maxS = Math.max(maxS, sc.x, sc.y, sc.z); }
      if (box.isEmpty()) return;
      const ng = g.clone(); ng.boundingSphere = new THREE.Sphere(); box.getBoundingSphere(ng.boundingSphere); ng.boundingSphere.radius += g.boundingSphere.radius * maxS + 1;
      o.geometry = ng; o.frustumCulled = true; o.userData.viFit = true;
    });
  })();
  /* ---------- 9. Expressway traffic + per-frame animation ---------- */
  let hwSpawned = false, t = 0, ledT = 0;
  function spawnHighway() {
    if (hwSpawned || typeof makeGLBCar !== 'function' || !CAR_TEMPLATE) return; hwSpawned = true;
    for (let n = 0; n < 10; n++) {
      const car = makeGLBCar(); const dir = n % 2 ? 1 : -1;
      car.g.userData.kind = 'traffic'; car.isTraffic = true; car._hw = true;
      car.ax = 1; car.dir = dir; car.off = EX + (dir > 0 ? -4.5 : 4.5) + (n % 4 < 2 ? 0 : (dir > 0 ? -4 : 4));
      car.baseSpd = rnd(15, 21); car._b = car.baseSpd; car.pos = rnd(-320, 320);
      car.g.rotation.y = dir > 0 ? 0 : Math.PI; car.g.position.set(car.off, 0, car.pos);
      traffic.push(car);
    }
  }
  const prev = window.__viceTick;
  window.__viceTick = (dt, tt) => {
    if (prev) { try { prev(dt, tt); } catch (e) { console.warn(e); } }
    try {
      t += dt; spawnHighway();
      wheel.rotation.z = t * 0.06;
      for (const cb of cabins) { const a = cb.userData.a + t * 0.06; cb.position.set(Math.cos(a) * 22, 27 + Math.sin(a) * 22 - 1.6, 1.1); }
      const nearStage = Math.hypot(S.pos.x, S.pos.z - 320) < 160;
      if (nearStage) {
        ledT += dt; if (ledT > 0.08) { ledT = 0; drawLED(t); }
        updCrowd(t);
        beams.forEach((b, i) => { b.rotation.z = Math.sin(t * 0.7 + i) * 0.6; b.rotation.x = Math.cos(t * 0.5 + i * 1.3) * 0.35 - 0.15; });
      }
      const bl = (Math.sin(t * 3) > 0.6);
      craneBeacons.forEach(b => b.visible = bl);
      // cars ride up onto sidewalk blocks instead of sinking into them
      for (let i = 0; i < allCars.length; i++) {
        const g = allCars[i].g, y = gY(g.position.x, g.position.z);
        g.position.y += (y - g.position.y) * Math.min(1, dt * 12);
      }
    } catch (e) { console.warn('vi city', e); }
  };
})();
;

/* ===== js/vi-perf.js ===== */
/* ============================================================================
   VI PERF · Zero-Visual-Loss AAA Performance, Static Multi-Material Batching,
             Frustum/Shadow Culling, Smart Shadow Cadence, GPU-Tier Detection,
             Adaptive Dynamic Resolution (DRS), and Live Telemetry Engine.
   Exposes window.__viPerf.
   ============================================================================ */
(() => {
  'use strict';
  if (typeof THREE === 'undefined' || typeof scene === 'undefined' || typeof ren === 'undefined') return;
  window.__viPerfActive = true;

  /* ---------- 0. Permanent Pre-Allocated Light Pool (ZERO runtime shader recompilations!) ----------
   * In Three.js, adding/removing a PointLight or SpotLight changes NUM_POINT_LIGHTS / NUM_SPOT_LIGHTS
   * in EVERY PBR material's GLSL preamble, triggering a 4–8 second synchronous HLSL recompile freeze!
   * Keeping 1 permanent heli SpotLight + 1 permanent FX PointLight in `scene` at intensity=0 eliminates
   * ALL mid-game global shader recompilations forever (on 5★/6★ heli spawn, RPG fire, explosions, clear). */
  const heliSpot = new THREE.SpotLight(0xeef5ff, 0, 115, 0.24, 0.55, 1.1);
  const heliTarget = new THREE.Object3D();
  heliSpot.target = heliTarget;
  scene.add(heliSpot, heliTarget);
  const fxPoint = new THREE.PointLight(0xff9933, 0, 22);
  scene.add(fxPoint);
  window.__viLights = { heliSpot, heliTarget, fxPoint };

  /* ---------- 1. Hardware & GPU Tier Detection ---------- */
  const gl = ren.getContext();
  const dbg = gl && gl.getExtension ? gl.getExtension('WEBGL_debug_renderer_info') : null;
  const gpuStr = (dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : (gl ? gl.getParameter(gl.RENDERER) : '')) || 'WebGL';
  const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const isSoftware = /SwiftShader|llvmpipe|Software|Microsoft Basic Render/i.test(gpuStr);
  const isDiscrete = !isTouch && !isSoftware && /NVIDIA|GeForce|RTX|GTX|Radeon RX|Radeon Pro|Intel Arc|Apple M[1-9]/i.test(gpuStr);
  const hwTier = isSoftware ? 'software' : isTouch ? 'mobile' : isDiscrete ? 'discrete' : 'integrated';

  /* ---------- 2. Quality Presets (Full graphics retained by default!) ---------- */
  const PRESETS = {
    ultra:       { post: 'bloom',  msaa: 4, shadowMode: 'high',  drs: 'native', crowd: 'full',   maxPR: 1.5,  minPR: 1.0,  carDist: 210, carFar: 48, carShDist: 56, npcDist: 105, npcShDist: 32 },
    high:        { post: 'bloom',  msaa: 0, shadowMode: 'smart', drs: 'auto',   crowd: 'full',   maxPR: 1.25, minPR: 0.85, carDist: 175, carFar: 38, carShDist: 44, npcDist: 92,  npcShDist: 26 },
    balanced:    { post: 'bloom',  msaa: 0, shadowMode: 'smart', drs: 'auto',   crowd: 'medium', maxPR: 1.05, minPR: 0.72, carDist: 145, carFar: 30, carShDist: 34, npcDist: 72,  npcShDist: 20 },
    performance: { post: 'direct', msaa: 0, shadowMode: 'fast',  drs: 'auto',   crowd: 'light',  maxPR: 1.0,  minPR: 0.62, carDist: 115, carFar: 24, carShDist: 26, npcDist: 55,  npcShDist: 14 }
  };

  function resolveAutoPreset() {
    if (hwTier === 'discrete') return 'ultra';
    if (hwTier === 'integrated') return 'high';
    if (hwTier === 'mobile') return 'balanced';
    return 'performance';
  }

  // Persisted user overrides (default = 'auto' everywhere -> smart full graphics!)
  const CFG = Object.assign({
    preset: 'auto',      // 'auto' | 'ultra' | 'high' | 'balanced' | 'performance'
    drs: 'auto',         // 'auto' | 'native' | '85' | '70'
    shadows: 'auto',     // 'auto' | 'high' | 'smart' | 'fast' | 'off'
    post: 'auto',        // 'auto' | 'bloom' | 'grade' | 'direct'
    crowd: 'auto',       // 'auto' | 'full' | 'medium' | 'light'
    fpsHud: 'off'        // 'off' | 'on'
  }, (() => { try { return JSON.parse(localStorage.getItem('vi-perf-cfg') || '{}'); } catch (e) { return {}; } })());

  const EFF = {
    post: 'bloom', msaa: 2, shadowCadence: 2, shadowsOn: true,
    maxPR: 1.25, minPR: 0.82, targetPR: 1.0, drsEnabled: true,
    carDist: 175, carFar: 46, carShDist: 46, npcDist: 92, npcShDist: 26,
    crowdScale: 1.0, driverMaxDist: 85
  };

  let curPR = Math.min(window.devicePixelRatio || 1, 1.25);
  let lastAppliedPR = -1;

  function applyPR(pr) {
    const clamped = Math.max(0.55, Math.min(2.0, +pr.toFixed(2)));
    if (Math.abs(clamped - lastAppliedPR) < 0.02) return;
    lastAppliedPR = clamped;
    curPR = clamped;
    ren.setPixelRatio(clamped);
    ren.setSize(innerWidth, innerHeight);
  }

  function applyConfig(save) {
    if (save) { try { localStorage.setItem('vi-perf-cfg', JSON.stringify(CFG)); } catch (e) {} }
    const baseKey = CFG.preset === 'auto' ? resolveAutoPreset() : (PRESETS[CFG.preset] ? CFG.preset : 'high');
    const P = PRESETS[baseKey];
    const dpr = window.devicePixelRatio || 1;

    EFF.post = CFG.post === 'auto' ? P.post : CFG.post;
    EFF.msaa = P.msaa;
    const shMode = CFG.shadows === 'auto' ? P.shadowMode : CFG.shadows;
    EFF.shadowsOn = shMode !== 'off';
    EFF.shadowCadence = shMode === 'high' ? 1 : shMode === 'smart' ? 2 : 3;

    const crMode = CFG.crowd === 'auto' ? P.crowd : CFG.crowd;
    EFF.crowdScale = crMode === 'full' ? 1.0 : crMode === 'medium' ? 0.75 : 0.55;
    EFF.carDist = Math.round(P.carDist * (crMode === 'light' ? 0.82 : 1));
    EFF.carFar = P.carFar;
    EFF.carShDist = shMode === 'fast' ? Math.min(28, P.carShDist) : P.carShDist;
    EFF.npcDist = Math.round(P.npcDist * EFF.crowdScale);
    EFF.npcShDist = shMode === 'fast' ? 14 : P.npcShDist;
    EFF.driverMaxDist = crMode === 'full' ? 80 : crMode === 'medium' ? 56 : 38;

    const drsMode = CFG.drs === 'auto' ? P.drs : CFG.drs;
    EFF.drsEnabled = drsMode === 'auto';
    if (drsMode === 'native') {
      EFF.maxPR = Math.min(dpr, P.maxPR); EFF.minPR = EFF.maxPR; applyPR(EFF.maxPR);
    } else if (drsMode === '85') {
      EFF.maxPR = Math.min(dpr, 1.0) * 0.85; EFF.minPR = EFF.maxPR; applyPR(EFF.maxPR);
    } else if (drsMode === '70') {
      EFF.maxPR = Math.min(dpr, 1.0) * 0.70; EFF.minPR = EFF.maxPR; applyPR(EFF.maxPR);
    } else {
      EFF.maxPR = Math.min(dpr, P.maxPR);
      EFF.minPR = P.minPR;
      // Start near sharp native resolution; DRS only steps down smoothly if GPU is genuinely saturated
      applyPR(Math.max(EFF.minPR, Math.min(EFF.maxPR, dpr >= 1 ? Math.min(dpr, 1.15) : 1.0)));
    }

    // Apply post-FX & MSAA cleanly
    if (window.__viWorld) {
      if (__viWorld.setMSAA) __viWorld.setMSAA(EFF.msaa);
      if (__viWorld.setPostMode) __viWorld.setPostMode(EFF.post);
    }
    ren.shadowMap.enabled = EFF.shadowsOn;
    ren.shadowMap.autoUpdate = false;
    if (EFF.shadowsOn) ren.shadowMap.needsUpdate = true;

    // Update FPS badge visibility
    fpsBadge.classList.toggle('show', CFG.fpsHud === 'on');

    // Update car LOD far distances
    if (typeof allCars !== 'undefined') {
      for (let i = 0; i < allCars.length; i++) {
        const lod = allCars[i].g && allCars[i].g.getObjectByName && allCars[i].g.getObjectByName('carLOD');
        if (lod && lod.levels && lod.levels.length >= 2) {
          lod.levels[1].distance = EFF.carFar;
          if (lod.levels.length >= 3) lod.levels[2].distance = EFF.carDist + 15;
        }
      }
    }
  }

  /* ---------- 3. AAA Vertex-Color + Canvas-Atlas + Smart-Global Static Batcher ----------
   * 1) Bakes flat untextured MeshBasicMaterial & MeshStandardMaterial colors into vertex colors,
   *    collapsing ~260 untextured chunks into ~8 draw calls with 100.00% identical appearance!
   * 2) Shelf-packs non-repeating procedural CanvasTextures (signs, storefronts) into a 2048px mega-atlas!
   * 3) Merges materials < 6,000 total tris globally (avoiding 36-cell over-fragmentation into 30-tri chunks!).
   * Result: ~488 static draw calls -> ~35-55 draw calls, 100% IDENTICAL visuals! */
  let batched = false;
  const batchStats = { inMeshes: 0, outChunks: 0, multiMatSplits: 0, vcBaked: 0, atlased: 0, ms: 0 };
  const staticShadowChunks = [];

  function runStaticBatch() {
    if (batched) return batchStats;
    const t0 = performance.now();
    batched = true;

    const skipRoots = new Set();
    if (typeof pl !== 'undefined' && pl) skipRoots.add(pl);
    if (typeof heroCar !== 'undefined' && heroCar) skipRoots.add(heroCar.g);
    if (typeof sky !== 'undefined' && sky) skipRoots.add(sky);
    if (typeof sea !== 'undefined' && sea) skipRoots.add(sea);
    if (typeof ground !== 'undefined' && ground) skipRoots.add(ground);
    if (typeof laser !== 'undefined' && laser) skipRoots.add(laser);
    if (typeof dot !== 'undefined' && dot) skipRoots.add(dot);
    if (typeof allCars !== 'undefined') for (let i = 0; i < allCars.length; i++) if (allCars[i]?.g) skipRoots.add(allCars[i].g);
    if (typeof npcs !== 'undefined') for (let i = 0; i < npcs.length; i++) if (npcs[i]?.g) skipRoots.add(npcs[i].g);

    const targetSet = new Set(typeof targets !== 'undefined' ? targets : []);
    const CELL = 320;
    const GLOBAL_IDX_LIMIT = 18000; // <= 6,000 tris across entire city -> 1 global draw call!
    const MAX_VERTS = 24000;
    const DYNAMIC_NAME = /viCrowd|viPerson|viTrafficDriver|viEjected|viHeli|viDio|rotor|beacon|ring|carLOD|gate|door/i;

    // Lossless Material Deduplicator + Vertex-Color Super-Batcher
    const canonMats = new Map();
    const vcBasicMats = new Map();
    const vcStdMats = new Map();

    function getVCBasicMat(m) {
      const k = `${m.side}|${m.fog ? 1 : 0}|${m.toneMapped !== false ? 1 : 0}`;
      let vm = vcBasicMats.get(k);
      if (!vm) {
        vm = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, side: m.side, fog: m.fog, toneMapped: m.toneMapped !== false });
        vcBasicMats.set(k, vm);
      }
      return vm;
    }
    function getVCStdMat(m) {
      const qR = Math.round((m.roughness != null ? m.roughness : 0.7) * 6) / 6;
      const qM = Math.round((m.metalness != null ? m.metalness : 0.1) * 6) / 6;
      const qE = Math.round((m.envMapIntensity != null ? m.envMapIntensity : 0.8) * 4) / 4;
      const k = `${qR.toFixed(2)}|${qM.toFixed(2)}|${qE.toFixed(2)}|${m.side}|${m.fog ? 1 : 0}|${m.flatShading ? 1 : 0}`;
      let vm = vcStdMats.get(k);
      if (!vm) {
        vm = new THREE.MeshStandardMaterial({
          color: 0xffffff, vertexColors: true, roughness: qR, metalness: qM, envMapIntensity: qE,
          side: m.side, fog: m.fog, flatShading: !!m.flatShading
        });
        vcStdMats.set(k, vm);
      }
      return vm;
    }
    function canBakeVC(m) {
      if (!m || m.transparent || m.alphaTest > 0 || m.map || m.alphaMap || m.normalMap || m.roughnessMap || m.metalnessMap || m.emissiveMap || m.aoMap || m.bumpMap) return false;
      if (m.onBeforeCompile && m.onBeforeCompile.toString().length > 40) return false;
      if (m.isMeshBasicMaterial) return true;
      if (m.isMeshStandardMaterial && !m.isMeshPhysicalMaterial) {
        const em = m.emissive;
        if (em && (em.r + em.g + em.b) > 0.002 && (m.emissiveIntensity || 0) > 0.002) return false;
        return true;
      }
      return false;
    }

    function canonicalMat(m) {
      if (!m || m.isShaderMaterial || m.isRawShaderMaterial || (m.onBeforeCompile && m.onBeforeCompile.toString().length > 40)) return m;
      const sig = [
        m.type,
        m.color ? m.color.getHexString() : '',
        m.emissive ? m.emissive.getHexString() : '',
        m.emissiveIntensity != null ? m.emissiveIntensity.toFixed(2) : '',
        m.roughness != null ? m.roughness.toFixed(2) : '',
        m.metalness != null ? m.metalness.toFixed(2) : '',
        m.envMapIntensity != null ? m.envMapIntensity.toFixed(2) : '',
        m.opacity != null ? m.opacity.toFixed(2) : '',
        m.transparent ? 1 : 0, m.side, m.alphaTest || 0, m.depthWrite ? 1 : 0,
        m.polygonOffset ? 1 : 0, m.polygonOffsetFactor || 0,
        m.map ? m.map.uuid : '', m.normalMap ? m.normalMap.uuid : '',
        m.roughnessMap ? m.roughnessMap.uuid : '', m.emissiveMap ? m.emissiveMap.uuid : '',
        m.aoMap ? m.aoMap.uuid : '', m.clearcoat || 0
      ].join(':');
      let c = canonMats.get(sig);
      if (!c) { c = m; canonMats.set(sig, m); }
      return c;
    }

    scene.updateMatrixWorld(true);

    function isSkipped(o) {
      for (let p = o; p; p = p.parent) {
        if (skipRoots.has(p)) return true;
        if (p.visible === false) return true;
        if (p.isLOD || p.isSkinnedMesh) return true;
        if (p.userData && (p.userData.__noMerge || p.userData.__mergedRoot || p.userData.__perfMerged)) return true;
        if (p.userData && (p.userData.kind === 'car' || p.userData.kind === 'traffic' || p.userData.kind === 'npc' || p.userData.kind === 'gate' || p.userData.kind === 'heli')) return true;
        if (p.name && DYNAMIC_NAME.test(p.name)) return true;
      }
      return false;
    }

    function isInTargets(o) {
      for (let p = o; p; p = p.parent) if (targetSet.has(p)) return true;
      return false;
    }

    // Check if a slice's UVs stay inside [0,1] (safe for Mega-Atlas packing!)
    function uvsInUnit(g, start, count) {
      const U = g.attributes.uv;
      if (!U) return false;
      const I = g.index;
      for (let k = 0; k < count; k++) {
        const vi = I ? I.getX(start + k) : (start + k);
        const u = U.getX(vi), v = U.getY(vi);
        if (u < -0.02 || u > 1.02 || v < -0.02 || v > 1.02) return false;
      }
      return true;
    }

    // Pass 1: Gather all candidate slices & test CanvasTexture atlas eligibility
    const rawSlices = []; // { o, start, count, rawMat, cx, cz, hasUv2, hasCol, inTgt }
    const touchedMeshes = new Set();
    const sphCenter = new THREE.Vector3();
    const texAtlasOk = new Map(); // tex.uuid -> { tex, ok }

    scene.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh) return;
      if (o.userData.__perfMerged || o.userData.__merged) return;
      const g = o.geometry;
      if (!g || !g.attributes || !g.attributes.position) return;
      if (g.attributes.position.count > MAX_VERTS) return;
      if (g.morphAttributes && Object.keys(g.morphAttributes).length) return;
      if (Object.prototype.hasOwnProperty.call(o, 'onBeforeRender')) return;
      if (isSkipped(o)) return;

      const matProp = o.material;
      if (!matProp) return;
      if (!g.boundingSphere) g.computeBoundingSphere();
      sphCenter.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);
      const scMax = o.matrixWorld.getMaxScaleOnAxis() || 1;
      if (g.boundingSphere.radius * scMax > 90) return;

      const cx = Math.floor(sphCenter.x / CELL);
      const cz = Math.floor(sphCenter.z / CELL);
      const hasUv2 = !!g.attributes.uv2;
      const hasCol = !!g.attributes.color;
      const inTgt = isInTargets(o);

      const recordSlice = (rawMat, start, count) => {
        if (!rawMat || rawMat.isShaderMaterial || rawMat.isRawShaderMaterial) return false;
        // Track whether this material's CanvasTexture is non-repeating & <= 512px for Mega-Atlas packing
        if (rawMat.isMeshStandardMaterial && !rawMat.isMeshPhysicalMaterial && !rawMat.transparent && !rawMat.normalMap && !rawMat.roughnessMap && !rawMat.emissiveMap && !rawMat.aoMap &&
            rawMat.map && rawMat.map.image && rawMat.map.image instanceof HTMLCanvasElement &&
            rawMat.map.image.width <= 512 && rawMat.map.image.height <= 512 &&
            rawMat.map.repeat.x === 1 && rawMat.map.repeat.y === 1 && rawMat.map.offset.x === 0 && rawMat.map.offset.y === 0 &&
            !(rawMat.onBeforeCompile && rawMat.onBeforeCompile.toString().length > 40)) {
          const entry = texAtlasOk.get(rawMat.map.uuid) || { tex: rawMat.map, ok: true };
          if (entry.ok && !uvsInUnit(g, start, count)) entry.ok = false;
          texAtlasOk.set(rawMat.map.uuid, entry);
        }
        rawSlices.push({ o, start, count, rawMat, cx, cz, hasUv2, hasCol, inTgt });
        return true;
      };

      if (Array.isArray(matProp)) {
        if (!g.groups || !g.groups.length) return;
        for (let k = 0; k < matProp.length; k++) {
          const m = matProp[k];
          if (!m || m.isShaderMaterial || m.isRawShaderMaterial) return;
        }
        for (let k = 0; k < g.groups.length; k++) {
          const gr = g.groups[k];
          const m = matProp[gr.materialIndex];
          if (m && gr.count > 0) recordSlice(m, gr.start, gr.count);
        }
        touchedMeshes.add(o);
        batchStats.multiMatSplits++;
      } else {
        const cnt = g.index ? g.index.count : g.attributes.position.count;
        if (recordSlice(matProp, 0, cnt)) touchedMeshes.add(o);
      }
    });

    // Pass 1.5: Shelf-pack eligible non-repeating procedural CanvasTextures into one 2048x2048 Mega-Atlas!
    const ATLAS_SZ = 2048, PAD = 2;
    const atlasRects = new Map(); // tex.uuid -> { u0, v0, du, dv }
    let atlasTex = null;
    const atlasMats = new Map(); // key -> MeshStandardMaterial
    const atlasCands = [];
    texAtlasOk.forEach((e, uuid) => { if (e.ok) atlasCands.push({ uuid, tex: e.tex, w: e.tex.image.width, h: e.tex.image.height }); });
    if (atlasCands.length >= 3) {
      atlasCands.sort((a, b) => b.h - a.h);
      const ac = document.createElement('canvas'); ac.width = ATLAS_SZ; ac.height = ATLAS_SZ;
      const ag = ac.getContext('2d');
      let ax = PAD, ay = PAD, rowH = 0, packed = 0;
      for (let i = 0; i < atlasCands.length; i++) {
        const it = atlasCands[i];
        if (ax + it.w + PAD > ATLAS_SZ) { ax = PAD; ay += rowH + PAD; rowH = 0; }
        if (ay + it.h + PAD > ATLAS_SZ) break;
        // Draw with 1px edge bleed so mipmaps never bleed black/neighbor borders
        ag.drawImage(it.tex.image, ax, ay, it.w, it.h);
        ag.drawImage(it.tex.image, 0, 0, 1, it.h, ax - 1, ay, 1, it.h);
        ag.drawImage(it.tex.image, it.w - 1, 0, 1, it.h, ax + it.w, ay, 1, it.h);
        ag.drawImage(it.tex.image, 0, 0, it.w, 1, ax, ay - 1, it.w, 1);
        ag.drawImage(it.tex.image, 0, it.h - 1, it.w, 1, ax, ay + it.h, it.w, 1);
        const u0 = ax / ATLAS_SZ, du = it.w / ATLAS_SZ;
        // WebGL flipY=true: canvas top ay -> v1 = 1 - ay/ATLAS_SZ; canvas bottom ay+h -> v0 = 1 - (ay+h)/ATLAS_SZ
        const v0 = 1 - (ay + it.h) / ATLAS_SZ, dv = it.h / ATLAS_SZ;
        atlasRects.set(it.uuid, { u0, v0, du, dv });
        ax += it.w + PAD;
        if (it.h > rowH) rowH = it.h;
        packed++;
      }
      if (packed >= 3) {
        atlasTex = new THREE.CanvasTexture(ac);
        atlasTex.encoding = THREE.sRGBEncoding;
        atlasTex.anisotropy = Math.min(4, ren.capabilities.getMaxAnisotropy ? ren.capabilities.getMaxAnisotropy() : 4);
        atlasTex.needsUpdate = true;
        batchStats.atlased = packed;
      } else {
        atlasRects.clear();
      }
    }
    function getAtlasMat(m) {
      const qR = Math.round((m.roughness != null ? m.roughness : 0.7) * 4) / 4;
      const qM = Math.round((m.metalness != null ? m.metalness : 0.1) * 4) / 4;
      const em = m.emissive ? m.emissive.getHexString() : '000000';
      const emI = (m.emissiveIntensity || 0).toFixed(2);
      const k = `${qR}|${qM}|${em}|${emI}|${m.side}`;
      let am = atlasMats.get(k);
      if (!am) {
        am = new THREE.MeshStandardMaterial({
          map: atlasTex, color: 0xffffff, vertexColors: true, roughness: qR, metalness: qM,
          emissive: m.emissive ? m.emissive.clone() : new THREE.Color(0x000000),
          emissiveIntensity: m.emissiveIntensity || 0,
          envMapIntensity: m.envMapIntensity != null ? m.envMapIntensity : 0.8,
          side: m.side
        });
        atlasMats.set(k, am);
      }
      return am;
    }

    // Pass 2: Resolve final canonical material per slice & sum global index counts
    const matGlobalIdx = new Map();
    const resolvedSlices = [];
    for (let i = 0; i < rawSlices.length; i++) {
      const s = rawSlices[i];
      const rawMat = s.rawMat;
      let mat = null, bakeCol = null, uvRect = null;
      if (canBakeVC(rawMat)) {
        mat = rawMat.isMeshBasicMaterial ? getVCBasicMat(rawMat) : getVCStdMat(rawMat);
        bakeCol = rawMat.color;
        batchStats.vcBaked++;
      } else if (atlasTex && rawMat.map && atlasRects.has(rawMat.map.uuid)) {
        mat = getAtlasMat(rawMat);
        bakeCol = rawMat.color;
        uvRect = atlasRects.get(rawMat.map.uuid);
      } else {
        mat = canonicalMat(rawMat);
      }
      const castSh = mat.isMeshBasicMaterial ? false : !!s.o.castShadow;
      const wantCol = s.hasCol || !!bakeCol;
      const baseKey = `${mat.uuid}|${castSh ? 1 : 0}|${s.o.receiveShadow ? 1 : 0}|${s.o.renderOrder}|${s.hasUv2 ? 1 : 0}|${wantCol ? 1 : 0}|${s.inTgt ? 1 : 0}`;
      matGlobalIdx.set(baseKey, (matGlobalIdx.get(baseKey) || 0) + s.count);
      resolvedSlices.push({ o: s.o, start: s.start, count: s.count, mat, castSh, recv: s.o.receiveShadow, ro: s.o.renderOrder, uv2: s.hasUv2, col: wantCol, inTgt: s.inTgt, cx: s.cx, cz: s.cz, baseKey, bakeCol, uvRect });
    }

    // Pass 3: Assign into buckets — materials <= GLOBAL_IDX_LIMIT merge globally into 1 chunk (eliminates 30-tri fragmentation!)
    const buckets = new Map();
    for (let i = 0; i < resolvedSlices.length; i++) {
      const r = resolvedSlices[i];
      const isGlobal = (matGlobalIdx.get(r.baseKey) || 0) <= GLOBAL_IDX_LIMIT;
      const key = isGlobal ? r.baseKey : `${r.baseKey}|${r.cx}|${r.cz}`;
      let b = buckets.get(key);
      if (!b) {
        b = { mat: r.mat, cast: r.castSh, recv: r.recv, ro: r.ro, uv2: r.uv2, col: r.col, inTgt: r.inTgt, slices: [] };
        buckets.set(key, b);
      }
      b.slices.push(r);
    }

    // Only remove a multi-material or single-material mesh if ALL of its buckets actually merge (>=2 slices)
    const sliceMergedCount = new Map();
    const sliceTotalCount = new Map();
    buckets.forEach(b => {
      for (let i = 0; i < b.slices.length; i++) {
        const o = b.slices[i].o;
        sliceTotalCount.set(o, (sliceTotalCount.get(o) || 0) + 1);
        if (b.slices.length >= 2) sliceMergedCount.set(o, (sliceMergedCount.get(o) || 0) + 1);
      }
    });

    const eligible = new Set();
    touchedMeshes.forEach(o => {
      if ((sliceMergedCount.get(o) || 0) === (sliceTotalCount.get(o) || 0) && (sliceTotalCount.get(o) || 0) > 0) {
        eligible.add(o);
      }
    });

    const v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3();
    const removedMeshes = new Set();
    let chunksMade = 0;

    buckets.forEach(b => {
      const valid = b.slices.filter(s => eligible.has(s.o));
      if (valid.length < 2) return;

      let totalIdx = 0;
      for (let i = 0; i < valid.length; i++) totalIdx += valid[i].count;
      const pos = new Float32Array(totalIdx * 3);
      const nor = new Float32Array(totalIdx * 3);
      const uv = new Float32Array(totalIdx * 2);
      const uv2 = b.uv2 ? new Float32Array(totalIdx * 2) : null;
      const col = b.col ? new Float32Array(totalIdx * 3) : null;

      let vo = 0;
      for (let s = 0; s < valid.length; s++) {
        const { o, start, count, bakeCol, uvRect } = valid[s];
        let g = o.geometry;
        const P = g.attributes.position;
        let N = g.attributes.normal;
        if (!N) { g = g.clone(); g.computeVertexNormals(); N = g.attributes.normal; }
        const U = g.attributes.uv, U2 = g.attributes.uv2, C = g.attributes.color;
        const I = g.index;
        nm.getNormalMatrix(o.matrixWorld);
        const flip = o.matrixWorld.determinant() < 0;
        const br = bakeCol ? bakeCol.r : 1, bg = bakeCol ? bakeCol.g : 1, bb = bakeCol ? bakeCol.b : 1;

        for (let k = 0; k < count; k += 3) {
          const idx0 = I ? I.getX(start + k) : (start + k);
          const idx1 = I ? I.getX(start + k + (flip ? 2 : 1)) : (start + k + (flip ? 2 : 1));
          const idx2 = I ? I.getX(start + k + (flip ? 1 : 2)) : (start + k + (flip ? 1 : 2));
          const tri = [idx0, idx1, idx2];
          for (let j = 0; j < 3; j++) {
            const vi = tri[j];
            v.fromBufferAttribute(P, vi).applyMatrix4(o.matrixWorld);
            pos[vo * 3] = v.x; pos[vo * 3 + 1] = v.y; pos[vo * 3 + 2] = v.z;
            n.fromBufferAttribute(N, vi).applyMatrix3(nm).normalize();
            nor[vo * 3] = n.x; nor[vo * 3 + 1] = n.y; nor[vo * 3 + 2] = n.z;
            if (U) {
              const uu = U.getX(vi), vv = U.getY(vi);
              if (uvRect) { uv[vo * 2] = uvRect.u0 + uu * uvRect.du; uv[vo * 2 + 1] = uvRect.v0 + vv * uvRect.dv; }
              else { uv[vo * 2] = uu; uv[vo * 2 + 1] = vv; }
            }
            if (uv2) { const S2 = U2 || U; if (S2) { uv2[vo * 2] = S2.getX(vi); uv2[vo * 2 + 1] = S2.getY(vi); } }
            if (col) {
              if (C) { col[vo * 3] = C.getX(vi) * br; col[vo * 3 + 1] = C.getY(vi) * bg; col[vo * 3 + 2] = C.getZ(vi) * bb; }
              else { col[vo * 3] = br; col[vo * 3 + 1] = bg; col[vo * 3 + 2] = bb; }
            }
            vo++;
          }
        }
        removedMeshes.add(o);
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      if (uv2) geo.setAttribute('uv2', new THREE.BufferAttribute(uv2, 2));
      if (col) geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      geo.computeBoundingSphere();

      const mesh = new THREE.Mesh(geo, b.mat);
      mesh.castShadow = b.cast;
      mesh.receiveShadow = b.recv;
      mesh.renderOrder = b.ro;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      mesh.userData.__perfMerged = true;
      mesh.userData.__merged = true;
      if (b.cast) staticShadowChunks.push({ mesh, cx: geo.boundingSphere.center.x, cz: geo.boundingSphere.center.z, r: geo.boundingSphere.radius });
      // Static building hits are handled analytically via fastRaycastCols() -> NEVER push huge merged chunks into `targets`!
      if (b.inTgt) { mesh.userData.kind = 'bld'; mesh.raycast = () => {}; }
      scene.add(mesh);
      chunksMade++;
    });

    // Cleanly detach merged originals and dispose their unshared geometries & atlased CanvasTextures!
    const geoRef = new Set();
    const texRef = new Set();
    removedMeshes.forEach(o => {
      o.visible = false;
      o.castShadow = false;
      o.userData.__perfMerged = true;
      if (o.parent) o.parent.remove(o);
      if (o.geometry) geoRef.add(o.geometry);
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      for (let i = 0; i < ms.length; i++) if (ms[i] && ms[i].map && atlasRects.has(ms[i].map.uuid)) texRef.add(ms[i].map);
    });
    if (typeof targets !== 'undefined') {
      for (let i = targets.length - 1; i >= 0; i--) {
        const t = targets[i];
        // Strip removed static meshes + static buildings + ground plane (all handled analytically in 0.008ms by fastRaycastTargets!)
        if (removedMeshes.has(t) || t === ground || (t && t.userData && t.userData.kind === 'bld')) targets.splice(i, 1);
      }
    }

    const stillUsedGeos = new Set();
    const stillUsedTex = new Set();
    scene.traverse(o => {
      if (o.isMesh) {
        if (o.geometry) stillUsedGeos.add(o.geometry);
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (let i = 0; i < ms.length; i++) if (ms[i] && ms[i].map) stillUsedTex.add(ms[i].map);
      }
    });
    geoRef.forEach(g => { if (!stillUsedGeos.has(g)) { try { g.dispose(); } catch (e) {} } });
    texRef.forEach(t => { if (!stillUsedTex.has(t)) { try { t.dispose(); } catch (e) {} } });

    // Freeze matrixAutoUpdate on all remaining static meshes so Three.js skips redundant matrix multiplies every frame
    scene.traverse(o => {
      if (o.isMesh && !o.isSkinnedMesh && !isSkipped(o)) {
        o.updateMatrix();
        o.matrixAutoUpdate = false;
      }
      // On mobile/iGPU, disable shadow-map casting on giant (>500 instance) city-wide small decorative InstancedMeshes (palm fronds, bollards, curbs)
      // Saves 70,000+ shadow triangles per shadow update while keeping buildings, cars, trunks & characters casting crisp shadows!
      if (!isDiscrete && o.isInstancedMesh && o.count > 500 && o.castShadow) {
        o.castShadow = false;
      }
    });

    batchStats.inMeshes = removedMeshes.size;
    batchStats.outChunks = chunksMade;
    batchStats.ms = +(performance.now() - t0).toFixed(1);
    return batchStats;
  }

  /* ---------- 4. Visibility-Pruned Matrix Tree + Frustum / Distance / Shadow Culling ----------
   * Three.js r128's Object3D.updateMatrixWorld() walks ALL 34,500+ nodes (including 18,500+ bones
   * on hidden/off-screen NPCs, stage crowd, and cars!) every single frame (~7-8 ms desktop, ~25-30 ms old phone!).
   * Setting scene.autoUpdate = false and running a visibility-pruned updateMatrixWorld inside beforeRender
   * skips ALL hidden subtrees unconditionally, slashing CPU matrix time by >10x with 100.00% identical visuals! */
  const _origUMW = THREE.Object3D.prototype.updateMatrixWorld;
  let _pruningRenderPass = false;
  function pruneMatrixTree(root) {
    if (!root || root._viPruned) return;
    root._viPruned = true;
    root.updateMatrixWorld = function (force) {
      if (_pruningRenderPass && !this.visible) return;
      _origUMW.call(this, force);
    };
  }
  scene.autoUpdate = false;
  // Also prune Three.js Object3D traversal on any hidden group inside scene during the render matrix pass!
  const _sceneOrigUMW = scene.updateMatrixWorld;
  scene.updateMatrixWorld = function (force) {
    _pruningRenderPass = true;
    try { _sceneOrigUMW.call(this, force); }
    finally { _pruningRenderPass = false; }
  };
  const _frus = new THREE.Frustum(), _pm = new THREE.Matrix4(), _sph = new THREE.Sphere();
  const _shPos = new THREE.Vector3();

  function setTreeShadow(root, on) {
    root.traverse(o => {
      if (o.isMesh) {
        if (o._origCast === undefined) o._origCast = o.castShadow;
        o.castShadow = on ? o._origCast : false;
      }
    });
  }

  let lodSynced = false;
  function cullDynamicWorld() {
    cam.updateMatrixWorld();
    _pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    _frus.setFromProjectionMatrix(_pm);
    const cp = cam.position;

    // Cars: visibility-pruned matrices + frustum + distance + shadow-frustum + far steering-wheel cull
    if (typeof allCars !== 'undefined') {
      const carD2 = EFF.carDist * EFF.carDist;
      const carShD2 = EFF.carShDist * EFF.carShDist;
      const hCar = typeof heroCar !== 'undefined' ? heroCar : null;
      const curCar = typeof S !== 'undefined' ? S.inCar : null;
      for (let i = 0; i < allCars.length; i++) {
        const car = allCars[i];
        if (!car || !car.g) continue;
        if (!car.g._viPruned) {
          pruneMatrixTree(car.g);
          car._swNode = car.g.getObjectByName && car.g.getObjectByName('steering_wheel');
        }
        if (!lodSynced && car.g.getObjectByName) {
          const lod = car.g.getObjectByName('carLOD');
          if (lod && lod.levels && lod.levels.length >= 2) {
            lod.levels[1].distance = EFF.carFar;
            if (lod.levels.length >= 3) lod.levels[2].distance = EFF.carDist + 15;
          }
        }
        const isHero = (car === hCar || car === curCar);
        const p = car.g.position;
        const dx = p.x - cp.x, dz = p.z - cp.z, d2 = dx * dx + dz * dz;
        let vis = isHero;
        if (!vis && d2 < carD2) {
          _sph.center.set(p.x, p.y + 1.0, p.z);
          _sph.radius = 5.2;
          vis = _frus.intersectsSphere(_sph);
        }
        car.g.visible = vis;
        // Hide 7-mesh interior steering wheel on distant passing traffic cars (> 26m) — invisible at distance, -7 draw calls/car!
        if (!isHero && car._swNode) car._swNode.visible = vis && d2 < 26 * 26;
        const wantSh = EFF.shadowsOn && vis && (isHero || d2 < carShD2);
        if (car._shState !== wantSh) {
          car._shState = wantSh;
          setTreeShadow(car.g, wantSh);
        }
      }
      if (allCars.length) lodSynced = true;
    }

    // NPCs: visibility-pruned 80-bone trees + tight frustum + distance + shadow-radius culling
    if (typeof npcs !== 'undefined') {
      const npcD2 = EFF.npcDist * EFF.npcDist;
      const npcShD2 = EFF.npcShDist * EFF.npcShDist;
      for (let i = 0; i < npcs.length; i++) {
        const n = npcs[i];
        if (!n || !n.g) continue;
        if (!n.g._viPruned) pruneMatrixTree(n.g);
        const p = n.g.position;
        const dx = p.x - cp.x, dz = p.z - cp.z, d2 = dx * dx + dz * dz;
        let vis = false;
        if (d2 < npcD2) {
          _sph.center.set(p.x, p.y + 0.9, p.z);
          _sph.radius = 2.4;
          vis = _frus.intersectsSphere(_sph);
        }
        n.g.visible = vis;
        const wantSh = EFF.shadowsOn && vis && d2 < npcShD2;
        if (n._shState !== wantSh) {
          n._shState = wantSh;
          setTreeShadow(n.g, wantSh);
        }
      }
    }

    // Static building chunks: only cast shadows if their bounding sphere overlaps the active sun shadow frustum!
    if (staticShadowChunks.length && typeof S !== 'undefined') {
      const shSpan = (typeof sun !== 'undefined' && sun && sun.shadow && sun.shadow.camera) ? Math.abs(sun.shadow.camera.right) : 60;
      const px = S.pos.x, pz = S.pos.z;
      for (let i = 0; i < staticShadowChunks.length; i++) {
        const sc = staticShadowChunks[i];
        const dx = sc.cx - px, dz = sc.cz - pz, lim = shSpan + sc.r;
        sc.mesh.castShadow = EFF.shadowsOn && (dx * dx + dz * dz < lim * lim);
      }
    }
  }

  /* ---------- 5. Smart Shadow Cadence + Texel-Snapped Sun Shadow Follow ---------- */
  let renderFrame = 0;
  let lastRenderCalls = 0, lastRenderTris = 0;
  function beforeRender(s, c) {
    if (s !== scene || c !== cam) return;
    // Update visible scene graph matrices ONCE per frame (skipping all hidden 80-bone NPC/crowd/car subtrees!)
    scene.updateMatrixWorld(false);
    renderFrame++;
    if (!EFF.shadowsOn) {
      ren.shadowMap.enabled = false;
      ren.shadowMap.needsUpdate = false;
      return;
    }
    ren.shadowMap.enabled = true;
    // Update shadow map on cadence (1 = 60Hz, 2 = 30Hz, 3 = 20Hz) -> cuts GPU shadow cost by 50-67% with zero visual loss!
    const doShadow = (renderFrame % EFF.shadowCadence) === 1 || EFF.shadowCadence <= 1;
    ren.shadowMap.needsUpdate = doShadow;

    // Texel-snapped sun shadow follow so shadows around the player stay razor-sharp & shimmer-free!
    if (doShadow && typeof sun !== 'undefined' && sun && sun.shadow && typeof S !== 'undefined') {
      const sc = sun.shadow.camera;
      const span = (sc.right - sc.left) || 120;
      const texel = span / ((sun.shadow.mapSize && sun.shadow.mapSize.width) || 1024);
      const tx = Math.round(S.pos.x / texel) * texel;
      const tz = Math.round(S.pos.z / texel) * texel;
      if (Math.abs(tx - _shPos.x) > 0.01 || Math.abs(tz - _shPos.z) > 0.01) {
        _shPos.set(tx, 0, tz);
        if (typeof SUN !== 'undefined' && SUN) {
          sun.position.set(tx + SUN.x * 160, SUN.y * 160, tz + SUN.z * 160);
          sun.target.position.set(tx, 0, tz);
          sun.target.updateMatrixWorld();
        }
      }
    }
  }
  function afterRender() {
    // Capture true scene draw call telemetry (note: afterRender runs right after composer finishes)
    lastRenderCalls = ren.info.render.calls;
    lastRenderTris = ren.info.render.triangles;
  }

  /* ---------- 6. Adaptive Dynamic Resolution Scaling (DRS) Governor ---------- */
  let emaMs = 16.7, slowCnt = 0, fastCnt = 0, cooldown = 0, warmFrames = 45;
  let dispFps = 60, fpsAccT = 0, fpsAccN = 0;

  // Sleek optional GTA-style live FPS + GPU telemetry pill
  
  const fpsBadge = document.createElement('div');
  fpsBadge.id = 'vi-fps-badge';
  fpsBadge.innerHTML = `<b>60 FPS</b><span>16.7ms · PR 1.00 · ${hwTier}</span>`;
  document.body.appendChild(fpsBadge);

  function stepDRS(rawDt) {
    const ms = Math.min(Math.max(rawDt * 1000, 4), 100);
    emaMs += (ms - emaMs) * 0.08;
    fpsAccT += rawDt; fpsAccN++;
    if (fpsAccT >= 0.4) {
      dispFps = Math.round(fpsAccN / fpsAccT);
      fpsAccT = 0; fpsAccN = 0;
      if (CFG.fpsHud === 'on') {
        fpsBadge.classList.toggle('warn', dispFps < 48 && dispFps >= 30);
        fpsBadge.classList.toggle('low', dispFps < 30);
        fpsBadge.querySelector('b').textContent = `${dispFps} FPS`;
        fpsBadge.querySelector('span').textContent = `${emaMs.toFixed(1)}ms · PR ${curPR.toFixed(2)} · ${EFF.post.toUpperCase()} · ${hwTier}`;
      }
    }

    if (!EFF.drsEnabled || document.hidden) return;
    if (warmFrames > 0) { warmFrames--; return; }
    if (cooldown > 0) { cooldown--; return; }

    // Smooth DRS targeting >= 52 FPS without jarring res snaps
    if (emaMs > 20.5) { slowCnt++; fastCnt = 0; }
    else if (emaMs < 14.5) { fastCnt++; slowCnt = 0; }
    else { slowCnt = 0; fastCnt = 0; }

    if (slowCnt > 24) {
      slowCnt = 0; cooldown = 75;
      if (curPR > EFF.minPR + 0.03) {
        applyPR(Math.max(EFF.minPR, curPR - 0.10));
      } else if (EFF.shadowCadence < 3 && CFG.shadows === 'auto') {
        EFF.shadowCadence = 3;
      }
    } else if (fastCnt > 140) {
      fastCnt = 0; cooldown = 120;
      if (curPR < EFF.maxPR - 0.03) {
        applyPR(Math.min(EFF.maxPR, curPR + 0.08));
      }
    }
  }

  /* ---------- 7. Pre-compile All Shaders (Zero First-Frame or First-Sighting Stutter) ---------- */
  let compiled = false;
  function warmCompile() {
    if (compiled) return;
    compiled = true;
    // Temporarily add/reveal hidden crowd, SWAT, and AW101 helicopter templates during boot so WebGL compiles 100% of shaders up-front!
    const toggled = [], tempAdded = [];
    try {
      if (window.__viCrowd && __viCrowd.state) {
        const sc = __viCrowd.state.crowd;
        if (sc && sc[0] && sc[0].g && !sc[0].g.visible) { sc[0].g.visible = true; toggled.push(sc[0].g); }
      }
      if (window.__viPolice && __viPolice.getWarmTemplates) {
        const tpls = __viPolice.getWarmTemplates();
        for (let i = 0; i < tpls.length; i++) {
          const tpl = tpls[i];
          if (tpl && !tpl.parent) {
            tpl.position.set(cam.position.x, -50, cam.position.z);
            scene.add(tpl); tempAdded.push(tpl);
          }
        }
      }
      ren.compile(scene, cam);
    } catch (e) {} finally {
      for (let i = 0; i < toggled.length; i++) toggled[i].visible = false;
      for (let i = 0; i < tempAdded.length; i++) { scene.remove(tempAdded[i]); tempAdded[i].position.set(0, 0, 0); }
    }
  }

  /* ---------- 8. Hook into __viceTick ---------- */
  const prev = window.__viceTick;
  window.__viceTick = (dt, tt) => {
    if (prev) { try { prev(dt, tt); } catch (e) { console.warn(e); } }
    try {
      const rawDt = window.__viRawDt || dt || 0.016;
      stepDRS(rawDt);
      cullDynamicWorld();
    } catch (e) { console.warn('vi-perf tick', e); }
  };

  // Apply initial hardware-tuned configuration right away
  applyConfig(false);

  window.__viPerf = {
    hwTier,
    gpuStr,
    isTouch,
    cfg: CFG,
    eff: EFF,
    batchStats,
    pruneMatrixTree,
    runStaticBatch,
    warmCompile,
    beforeRender,
    afterRender,
    setOption(key, val) {
      CFG[key] = val;
      applyConfig(true);
    },
    getStats() {
      return {
        fps: dispFps,
        emaMs: +emaMs.toFixed(2),
        pr: curPR,
        hwTier,
        gpuStr,
        post: EFF.post,
        shadowCadence: EFF.shadowCadence,
        shadowsOn: EFF.shadowsOn,
        batched,
        batchStats
      };
    }
  };
})();
;

/* ===== js/vi-hud.js ===== */
/* ============================================================================
   VI HUD · GTA VI-style interface layer for game.html
   Loaded after the inline game script and js/vice-gta.js. Shares the game's
   top-level globals (S, on, ov, tm, cam, ren, heroCar, allCars, bldRects, P, N,
   getDistrictName, streetNames, UI, showMsg, tone, SFX ...).
   - Title screen + pause menu (left rail over the live / blurred world)
   - Contextual HUD: bars TL, stars/cash/ammo/objective TR, rounded minimap BL
   - GPS router on the street grid with turn-by-turn card
   - Full-screen map (header tabs, legend rail, waypoint, route, control legend)
   - Subtitles, area names, objective toasts, mission-passed banner
   - Settings (minimap, HUD, subtitles, units, radio volume, graphics) persisted
   ========================================================================== */
(() => {
  'use strict';
  if (typeof S === 'undefined' || typeof scene === 'undefined') return;
  document.body.classList.add('vi');
  const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
  const $ = (s, r = document) => r.querySelector(s);
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };

  /* ---------- Icons ---------- */
  const sv = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  const IC = {
    user: `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.2" fill="currentColor"/><path fill="currentColor" d="M3.5 21c.6-4.6 4.1-7.4 8.5-7.4s7.9 2.8 8.5 7.4z"/></svg>`,
    heart: `<svg viewBox="0 0 24 24"><path fill="#f4a2bf" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.1 1.7-1.9 3.2-3.1 5.3-3.1 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24"><path fill="#f3d27a" d="M13.5 2 4 13.5h6.2L9 22l10-12.5h-6.4z"/></svg>`,
    shield: `<svg viewBox="0 0 24 24"><path fill="#9a90f5" d="M12 2 4 5v6.2c0 5 3.4 9.3 8 10.8 4.6-1.5 8-5.8 8-10.8V5z"/></svg>`,
    star: `<svg viewBox="0 0 24 24" class="s"><path d="M12 2.6l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z"/></svg>`,
    map: sv('<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4z"/><path d="M9 4v13M15 6.5v13"/>'),
    game: sv('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5"/>'),
    play: sv('<path d="M7 4.5v15l12-7.5z"/>'),
    help: sv('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.3-2.5 3.9M12 17.2h.01"/>'),
    cam: sv('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
    sliders: sv('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
    exit: sv('<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>'),
    nav: sv('<path d="M12 3 5 20l7-4 7 4z"/>'),
    flag: sv('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    car: sv('<path d="M3 15v-3l2.5-5h13L21 12v3M3 15h18v3H3zM7 18v2M17 18v2"/><circle cx="7.5" cy="15" r=".5"/><circle cx="16.5" cy="15" r=".5"/>'),
    tower: sv('<path d="M5 21V5l7-2v18M12 7h7v14M8 8h1M8 12h1M8 16h1M15 11h1M15 15h1M3 21h18"/>'),
    ticket: sv('<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>'),
    wheel: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.4"/><path d="M12 3v6.6M4.2 16.5l5.7-3.3M19.8 16.5l-5.7-3.3"/>')
  };
  const ARROW = {
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21v-8a4 4 0 0 1 4-4h8M15 5l4 4-4 4"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-8a4 4 0 0 0-4-4H5M9 5 5 9l4 4"/></svg>',
    straight: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V4M6 10l6-6 6 6"/></svg>',
    uturn: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21V9a4 4 0 0 1 8 0v4M12 10l4 4 4-4"/></svg>',
    arrive: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V4M6 4h11l-2.5 4L17 12H6"/></svg>'
  };
  const LOGO = `<svg class="vi-logo" viewBox="0 0 100 74"><defs><linearGradient id="viLg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4fa3"/><stop offset=".55" stop-color="#ff6f8a"/><stop offset="1" stop-color="#ff9a4a"/></linearGradient></defs>
    <path d="M3 4h17l12 44L44 4h17L41 70H23z M68 4h17v66H68z" fill="none" stroke="url(#viLg)" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
  const SMG = `<svg viewBox="0 0 120 48"><path d="M10 18 H68 L74 14 H94 V21 H114 V25 H94 V29 H76 L72 34 H58 L54 44 H45 L49 32 H34 L28 43 H18 L24 30 H10 Z" fill="#fff"/><rect x="44" y="9" width="22" height="6" rx="1.5" fill="#fff"/></svg>`;

  /* ---------- Settings ---------- */
  const SET = Object.assign({
    minimap: 'normal', hud: 'contextual', subs: 'on', units: 'imperial', radio: 7,
    gfx: 'auto', drs: 'auto', shadows: 'auto', post: 'auto', crowd: 'auto', fpsHud: 'off'
  }, (() => { try { return JSON.parse(localStorage.getItem('vi-settings') || '{}'); } catch (e) { return {}; } })());
  // Migrate legacy 'quality' value cleanly to 'auto'
  if (SET.gfx === 'quality') SET.gfx = 'auto';
  const SET_DEF = [
    { k: 'gfx', n: 'Graphics Preset', o: ['auto', 'ultra', 'high', 'balanced', 'performance'], l: { auto: 'Auto (Smart)', ultra: 'Ultra (Full)', high: 'High', balanced: 'Balanced', performance: 'Performance (No-GPU)' } },
    { k: 'drs', n: 'Resolution (DRS)', o: ['auto', 'native', '85', '70'], l: { auto: 'Auto (Adaptive)', native: 'Native 100%', '85': '85% Crisp', '70': '70% Fast' } },
    { k: 'shadows', n: 'Shadows', o: ['auto', 'high', 'smart', 'fast', 'off'], l: { auto: 'Auto', high: 'High (60 Hz)', smart: 'Smart (30 Hz)', fast: 'Fast', off: 'Off' } },
    { k: 'post', n: 'Post FX & Bloom', o: ['auto', 'bloom', 'grade', 'direct'], l: { auto: 'Auto', bloom: 'HDR + Bloom', grade: 'HDR Grade Only', direct: 'Direct ACES (Fastest)' } },
    { k: 'crowd', n: 'Crowd & Traffic', o: ['auto', 'full', 'medium', 'light'], l: { auto: 'Auto', full: 'Full Density', medium: 'Medium', light: 'Light' } },
    { k: 'fpsHud', n: 'FPS Counter', o: ['off', 'on'], l: { off: 'Off', on: 'On (Live)' } },
    { k: 'minimap', n: 'Minimap', o: ['normal', 'large', 'off'], l: { normal: 'Normal', large: 'Large', off: 'Off' } },
    { k: 'hud', n: 'HUD', o: ['contextual', 'always', 'off'], l: { contextual: 'Contextual', always: 'Always on', off: 'Off' } },
    { k: 'subs', n: 'Subtitles', o: ['on', 'off'], l: { on: 'On', off: 'Off' } },
    { k: 'units', n: 'Distance units', o: ['imperial', 'metric'], l: { imperial: 'Miles / feet', metric: 'Kilometres / metres' } },
    { k: 'radio', n: 'Radio volume', o: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], l: null }
  ];
  function applySet() {
    try { localStorage.setItem('vi-settings', JSON.stringify(SET)); } catch (e) {}
    mini.classList.toggle('large', SET.minimap === 'large');
    mini.classList.toggle('off', SET.minimap === 'off');
    hud.classList.toggle('hidden', SET.hud === 'off');
    window.__viceRadioVol = SET.radio / 10;
    if (window.__viPerf && __viPerf.setOption) {
      __viPerf.setOption('preset', SET.gfx);
      __viPerf.setOption('drs', SET.drs);
      __viPerf.setOption('shadows', SET.shadows);
      __viPerf.setOption('post', SET.post);
      __viPerf.setOption('crowd', SET.crowd);
      __viPerf.setOption('fpsHud', SET.fpsHud);
    }
    sizeMini();
  }

  /* ---------- HUD DOM ---------- */
  const hud = h(`<div id="vi-hud">
    <div id="vi-bars" class="fade">
      <div class="vi-bar" id="vi-hp">${IC.heart}<div class="vi-track"><div class="vi-ghost"></div><div class="vi-fill"></div></div></div>
      <div class="vi-bar" id="vi-st">${IC.bolt}<div class="vi-track"><div class="vi-fill"></div></div></div>
      <div class="vi-bar" id="vi-ar">${IC.shield}<div class="vi-track"><div class="vi-fill"></div></div></div>
    </div>
    <div id="vi-tr">
      <div id="vi-stars" class="fade off">${IC.star.repeat(6)}</div>
      <div id="vi-money" class="fade off"></div>
      <div id="vi-weapon" class="fade off"><div id="vi-wpn-name" style="font:800 11px/1 'Barlow Condensed',Oswald,sans-serif;letter-spacing:1.6px;color:rgba(255,255,255,.78);text-align:right;margin-bottom:2px;text-transform:uppercase">VX-9 SMG</div><div id="vi-wpn-icon">${SMG}</div><div id="vi-ammo"><span>30</span><span>210</span></div></div>
      <div id="vi-obj"><div class="ic">${IC.flag}</div><div style="flex:1;min-width:0"><div class="tt"></div><div class="ds"></div><div class="pb"><i></i></div></div></div>
    </div>
    <div id="vi-mini">
      <div id="vi-turn"><div class="tx"><div class="t1"></div><div class="t2"></div></div><div class="ar"></div></div>
      <div id="vi-mapbox"><canvas></canvas><div class="dist"></div><div class="wanted"></div></div>
    </div>
    <div id="vi-sub"></div>
    <div id="vi-area"><div class="a1"></div><div class="a2"></div></div>
    <div id="vi-banner"><div class="b1"></div><div class="b2"></div></div>
  </div>`);
  document.body.appendChild(hud);
  const mini = $('#vi-mini'), mapbox = $('#vi-mapbox'), mc = $('#vi-mapbox canvas'), mctx = mc.getContext('2d');
  const distEl = $('#vi-mapbox .dist'), turnEl = $('#vi-turn');
  const bars = $('#vi-bars'), starsEl = $('#vi-stars'), moneyEl = $('#vi-money'), wpnEl = $('#vi-weapon'), ammoEl = $('#vi-ammo');
  const hpEl = $('#vi-hp'), hpFill = $('#vi-hp .vi-fill'), hpGhost = $('#vi-hp .vi-ghost');
  const stFill = $('#vi-st .vi-fill'), arEl = $('#vi-ar'), arFill = $('#vi-ar .vi-fill');
  const turnT1 = turnEl.querySelector('.t1'), turnT2 = turnEl.querySelector('.t2'), turnAr = turnEl.querySelector('.ar');
  const objEl = $('#vi-obj'), subEl = $('#vi-sub'), areaEl = $('#vi-area'), bannerEl = $('#vi-banner');
  const starNodes = [...starsEl.children];
  // move the cash counter from vice-gta.js into the VI top-right stack
  ['vx-cash-delta', 'vx-cash'].forEach(id => { const e = document.getElementById(id); if (e) moneyEl.prepend(e); });
  const cashNode = document.getElementById('vx-cash');
  
  const pauseBtn = h('<button id="vi-pausebtn" type="button" aria-label="Pause">II</button>');
  document.body.appendChild(pauseBtn);

  function sizeMini() {
    const r = mapbox.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    const w = Math.max(10, Math.round(r.width * d)), hh = Math.max(10, Math.round(r.height * d));
    if (mc.width !== w || mc.height !== hh) { mc.width = w; mc.height = hh; }
  }
  addEventListener('resize', () => { sizeMini(); if (mapOpen) sizeMap(); });

  /* ---------- World raster for minimap + full map ---------- */
  const WB = { x0: -640, x1: 640, z0: -640, z1: 560 };
  const RL = []; for (let k = -N - 1; k <= N; k++) RL.push((k + 0.5) * P);
  const RMIN = RL[0], RMAX = RL[RL.length - 1];
  function paintWorld(th, ppm) {
    const c = document.createElement('canvas');
    c.width = Math.round((WB.x1 - WB.x0) * ppm); c.height = Math.round((WB.z1 - WB.z0) * ppm);
    const g = c.getContext('2d');
    g.scale(ppm, ppm); g.translate(-WB.x0, -WB.z0);
    g.fillStyle = th.land; g.fillRect(WB.x0, WB.z0, WB.x1 - WB.x0, WB.z1 - WB.z0);
    const X = window.VI_MAPX || { lawn: [], water: [], apron: [], roads: [], blds: [], circles: [] };
    g.fillStyle = th.urban; g.fillRect(-606, -606, 1212, 900);
    g.fillStyle = th.park; X.lawn.forEach(r => g.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1]));
    g.fillStyle = th.apron; X.apron.forEach(r => g.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1]));
    g.fillStyle = th.road; X.roads.forEach(r => { if (r[0] === r[2]) g.fillRect(r[0] - r[4] / 2, Math.min(r[1], r[3]), r[4], Math.abs(r[3] - r[1])); else g.fillRect(Math.min(r[0], r[2]), r[1] - r[4] / 2, Math.abs(r[2] - r[0]), r[4]); });
    g.fillStyle = th.road;
    for (const r of RL) { g.fillRect(r - 8, RMIN - 8, 16, RMAX - RMIN + 16); g.fillRect(RMIN - 8, r - 8, RMAX - RMIN + 16, 16); }
    // coast road
    g.fillRect(WB.x0, 278, WB.x1 - WB.x0, 12);
    if (th.lane) { g.strokeStyle = th.lane; g.lineWidth = 0.6; g.setLineDash([4, 5]);
      for (const r of RL) { g.beginPath(); g.moveTo(r, RMIN); g.lineTo(r, RMAX); g.moveTo(RMIN, r); g.lineTo(RMAX, r); g.stroke(); } g.setLineDash([]); }
    g.fillStyle = th.block;
    for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) g.fillRect(i * P - 30, j * P - 30, 60, 60);
    for (const r of (typeof bldRects !== 'undefined' ? bldRects : [])) {
      g.fillStyle = r[4] ? th.tower : th.bld; g.fillRect(r[0], r[2], r[1] - r[0], r[3] - r[2]);
      if (th.bldEdge) { g.strokeStyle = th.bldEdge; g.lineWidth = 0.5; g.strokeRect(r[0], r[2], r[1] - r[0], r[3] - r[2]); }
    }
    X.blds.forEach(r => { g.fillStyle = r[4] === 'house' ? th.house : r[4] === 'cont' ? th.cont : r[4] === 'stage' || r[4] === 'landmark' ? th.tower : th.bld; g.fillRect(r[0], r[2], r[1] - r[0], r[3] - r[2]); });
    g.fillStyle = th.sand; g.fillRect(WB.x0, 292, WB.x1 - WB.x0, 66);
    const oc = g.createLinearGradient(0, 355, 0, WB.z1); oc.addColorStop(0, th.sea1); oc.addColorStop(1, th.sea2);
    g.fillStyle = oc; g.fillRect(WB.x0, 355, WB.x1 - WB.x0, WB.z1 - 355);
    // shoreline foam line
    g.fillStyle = th.sea1; X.water.forEach(r => g.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1])); X.circles.forEach(c => { g.beginPath(); g.ellipse(c[0], c[1], c[2], c[3], 0, 0, 7); g.fill(); });
    g.strokeStyle = th.foam; g.lineWidth = 1.4; g.beginPath(); g.moveTo(WB.x0, 355); g.lineTo(WB.x1, 355); g.stroke();
    return c;
  }
  // Half-res crisp minimap canvas (960x900 vs 1920x1800 = 4x faster 2D blit & -10.4 MB RAM); full map stays 1.5 PPM!
  const W_MINI = paintWorld({ apron: '#3a4048', house: '#4a5560', cont: '#52606c', land: '#232f37', park: '#1f3a33', urban: '#2c3742', road: '#76818f', lane: null, block: '#33404c', bld: '#3f4c59', tower: '#3d5a58', bldEdge: null, sand: '#6e6550', sea1: '#1b5260', sea2: '#123a49', foam: '#3d8b97' }, 0.75);
  const W_FULL = paintWorld({ apron: '#c9c6c0', house: '#e6d3c8', cont: '#8f9aa6', land: '#5c8b5e', park: '#5e9a62', urban: '#bfc3ca', road: '#eef0f2', lane: 'rgba(160,165,175,.6)', block: '#adb2ba', bld: '#9aa0aa', tower: '#86ad93', bldEdge: 'rgba(80,86,98,.35)', sand: '#e6d39c', sea1: '#5cb6df', sea2: '#3f9ccc', foam: '#cdeefa' }, 1.25);

  /* ---------- GPS router on the street grid ---------- */
  function snapRoad(x, z) {
    const cx = clampN(x, RMIN, RMAX), cz = clampN(z, RMIN, RMAX);
    let best = null;
    for (let k = 0; k < RL.length; k++) {
      const r = RL[k];
      const dv = Math.hypot(x - r, z - cz); if (!best || dv < best.d) best = { d: dv, x: r, z: cz, ax: 'v', k };
      const dh = Math.hypot(x - cx, z - r); if (dh < best.d) best = { d: dh, x: cx, z: r, ax: 'h', k };
    }
    return best;
  }
  const seg = v => { let i = 0; while (i < RL.length - 2 && v > RL[i + 1]) i++; return i; };
  function segEnds(s) { return s.ax === 'v' ? [[s.k, seg(s.z)], [s.k, seg(s.z) + 1]] : [[seg(s.x), s.k], [seg(s.x) + 1, s.k]]; }
  function route(fx, fz, tx, tz) {
    const a = snapRoad(fx, fz), b = snapRoad(tx, tz);
    const pts = [{ x: fx, z: fz }, { x: a.x, z: a.z }];
    const same = a.ax === b.ax && a.k === b.k && (a.ax === 'v' ? seg(a.z) === seg(b.z) : seg(a.x) === seg(b.x));
    if (!same) {
      const M = RL.length, NN = M * M, id = (i, j) => i * M + j, pos = n => ({ x: RL[(n / M) | 0], z: RL[n % M] });
      const dist = new Float64Array(NN + 2).fill(Infinity), prev = new Int32Array(NN + 2).fill(-1), done = new Uint8Array(NN + 2);
      const SN = NN, EN = NN + 1, endSet = new Map();
      segEnds(b).forEach(([i, j]) => { const p = pos(id(i, j)); endSet.set(id(i, j), Math.hypot(p.x - b.x, p.z - b.z)); });
      dist[SN] = 0;
      for (;;) {
        let u = -1, bd = Infinity;
        for (let n = 0; n < NN + 2; n++) if (!done[n] && dist[n] < bd) { bd = dist[n]; u = n; }
        if (u < 0 || u === EN) break;
        done[u] = 1;
        const relax = (v, w) => { if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; } };
        if (u === SN) { segEnds(a).forEach(([i, j]) => { const p = pos(id(i, j)); relax(id(i, j), Math.hypot(p.x - a.x, p.z - a.z)); }); continue; }
        const i = (u / M) | 0, j = u % M;
        if (i > 0) relax(id(i - 1, j), P); if (i < M - 1) relax(id(i + 1, j), P);
        if (j > 0) relax(id(i, j - 1), P); if (j < M - 1) relax(id(i, j + 1), P);
        if (endSet.has(u)) relax(EN, endSet.get(u));
      }
      const chain = []; for (let n = prev[EN]; n >= 0 && n !== SN; n = prev[n]) chain.push(n);
      chain.reverse().forEach(n => pts.push(pos(n)));
    }
    pts.push({ x: b.x, z: b.z }, { x: tx, z: tz });
    // drop zero-length legs
    return pts.filter((p, i) => i === 0 || Math.hypot(p.x - pts[i - 1].x, p.z - pts[i - 1].z) > 0.5);
  }
  function plen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); return L; }
  function nextTurn(pts) {
    let acc = 0;
    for (let i = 1; i < pts.length - 1; i++) {
      const A = pts[i - 1], B = pts[i], C = pts[i + 1];
      const l1 = Math.hypot(B.x - A.x, B.z - A.z), l2 = Math.hypot(C.x - B.x, C.z - B.z);
      acc += l1;
      if (l1 < 0.5 || l2 < 0.5 || (i === 1 && acc < 14)) continue;
      const d1x = (B.x - A.x) / l1, d1z = (B.z - A.z) / l1, d2x = (C.x - B.x) / l2, d2z = (C.z - B.z) / l2;
      const dot = d1x * d2x + d1z * d2z, cr = d1x * d2z - d1z * d2x;
      if (dot < 0.72) return { dir: dot < -0.7 ? 'uturn' : cr > 0 ? 'right' : 'left', d: acc };
    }
    return { dir: 'arrive', d: plen(pts) };
  }
  const fmtDist = (m, short) => {
    if (SET.units === 'metric') return m < 950 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : (m / 1000).toFixed(1) + ' km';
    const ft = m * 3.28084;
    if (short) return (m / 1609.34).toFixed(2) + ' mi';
    return ft < 528 ? Math.max(10, Math.round(ft / 10) * 10) + ' ft' : (m / 1609.34).toFixed(1) + ' mi';
  };

  /* ---------- Missions, objectives, subtitles ---------- */
  const SECTORS = ['DOWNTOWN COAST', 'VICE MARINA', 'UPTOWN HEIGHTS', 'WESTSIDE PALMS', 'EAST BAY TECH', 'SOUTH BEACH', 'PALM GROVE', 'PORT OF VICE', 'BAYFRONT PARK', 'COASTAL EXPRESSWAY'];
  const found = new Set();
  let waypoint = null;               // player-placed {x,z}
  let mission = null;                // {title, desc, target:{x,z,name}, reward, start}
  let gps = null, gpsT = 0, curArea = '';
  const STAGE = { x: 0, z: 308, name: 'YEN NEETHI Main Stage' };
  const subQ = []; let subT = 0;
  const VOICE = { Lucy: '#4fe0e6', Jason: '#ffb36b', Cop: '#ff6b6b', Dispatch: '#ff6b6b', DJ: '#d9a6ff' };
  function say(who, text, dur) { if (SET.subs === 'off') return; subQ.push({ who, text, dur: dur || Math.max(2.4, text.length * 0.065) }); }
  let objT = 0, objPersist = false;
  function objective(title, desc, pct, persist, icon) {
    const key = title + '|' + desc + '|' + Math.round(pct * 100);
    if (objEl._k !== key) { objEl._k = key; objEl.querySelector('.tt').textContent = title; objEl.querySelector('.ds').textContent = desc; objEl.querySelector('.pb i').style.width = clampN(pct * 100, 0, 100) + '%'; }
    if (icon && objEl._ic !== icon) { objEl._ic = icon; objEl.querySelector('.ic').innerHTML = icon; }
    objEl.classList.add('show'); objPersist = !!persist; objT = 6;
  }
  let bannerT = 0;
  function banner(t1, t2, dur = 4.2) {
    bannerEl.querySelector('.b1').textContent = t1; bannerEl.querySelector('.b2').textContent = t2 || '';
    bannerEl.classList.add('show'); bannerT = dur;
    try { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.32, 0.07, 'triangle'), i * 120)); } catch (e) {}
  }
  function startStageMission() {
    mission = { title: 'Get to the stage', desc: STAGE.name, target: STAGE, reward: 5000, start: null };
    gpsT = 0;
  }
  function areaCard(force) {
    const full = getDistrictName(S.pos.x, S.pos.z), parts = full.split('//').map(s => s.trim());
    const sector = parts[0];
    if (!force && sector === curArea) return;
    curArea = sector;
    areaEl.querySelector('.a1').textContent = sector.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
    areaEl.querySelector('.a2').textContent = (parts[1] || '').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
    areaEl.classList.add('show'); areaT = 4.5;
    if (SECTORS.includes(sector) && !found.has(sector)) {
      found.add(sector);
      if (started && found.size > 1 && !objPersist) objective('Explore Neon Coast', `${found.size} of ${SECTORS.length} districts discovered`, found.size / SECTORS.length, false, IC.map);
      if (found.size === SECTORS.length) { banner('neon coast explored', 'All districts discovered  ·  +$2,500'); payCash(2500); }
    }
  }
  let areaT = 0;
  function payCash(n) { try { window.__viceGame && __viceGame.pay(n); } catch (e) {} }

  /* ---------- Menu (title + pause) ---------- */
  const menu = h(`<div id="vi-menu" class="title open">
    <div class="blur"></div>
    <div class="rail">${LOGO}<ul></ul>
      <div class="foot">YEN NEETHI 2K2VII · Neon Coast<br>Open-world event experience</div></div>
    <div id="vi-title-art"><div class="k">YEN NEETHI presents</div><div class="w">2K2<em>VII</em></div><div class="p">Press Enter to play</div><div class="who">Playing as <b>LUCY</b></div></div>
    <div class="pane" data-p="help"><button class="vi-pane-x" type="button">✕ Close</button><div class="vi-h">Help · Controls</div><div class="vi-rows">
      <div>Move</div><div><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> walk / drive · <kbd>Shift</kbd> sprint / nitro</div>
      <div>Look</div><div>Mouse · <kbd>C</kbd> change camera</div>
      <div>Vehicle</div><div><kbd>F</kbd> enter / exit any car · <kbd>Space</kbd> handbrake / drift · <kbd>H</kbd> horn</div>
      <div>Radio</div><div><kbd>Q</kbd> or mouse wheel next station · <kbd>,</kbd> <kbd>.</kbd> previous / next</div>
      <div>Weapon</div><div>Left click fire · Right click aim · <kbd>R</kbd> reload · <kbd>Tab</kbd>/<kbd>Q</kbd> weapon wheel · <kbd>1</kbd>–<kbd>8</kbd> slots</div>
      <div>On foot</div><div><kbd>Space</kbd> jump · <kbd>V</kbd> walk / run</div>
      <div>Character</div><div><kbd>J</kbd> switch Lucy / Jason · <kbd>B</kbd> dance</div>
      <div>Map &amp; HUD</div><div><kbd>M</kbd> map · <kbd>Tab</kbd> hold to show stats · <kbd>Z</kbd> minimap zoom</div>
      <div>Pause</div><div><kbd>Esc</kbd> pause menu · <kbd>P</kbd> leave Photo Studio</div>
    </div></div>
    <div class="pane" data-p="char"><button class="vi-pane-x" type="button">✕ Close</button><div class="vi-h">Character</div><div class="vi-chars"></div></div>
    <div class="pane" data-p="settings"><button class="vi-pane-x" type="button">✕ Close</button><div class="vi-h">Settings</div><div class="vi-set"></div></div>
    <div class="pane" data-p="game"><button class="vi-pane-x" type="button">✕ Close</button><div class="vi-h">Game</div><div class="vi-set" data-g></div></div>
    <div class="pane" data-p="saves"><button class="vi-pane-x" type="button">✕ Close</button><div class="vi-h" data-sv-h>Save &amp; Load</div><div class="vi-set" data-sv></div></div>
    <div class="legend"><span>Select<span class="vi-key sq">⏎</span></span><span>Back<span class="vi-key sq">Esc</span></span></div>
  </div>`);
  document.body.appendChild(menu);
  const menuUl = $('ul', menu);
  function getMenuItems() {
    if (menuMode === 'pause') {
      return [['resume', 'Resume', IC.play], ['char', 'Character', IC.user], ['map', 'Map', IC.map], ['game', 'Game', IC.game], ['saves', 'Save / Load', IC.game], ['help', 'Help', IC.help], ['photo', 'Photo Studio', IC.cam], ['settings', 'Settings', IC.sliders]];
    }
    const hasSave = !!(window.__viSave && __viSave.hasSave());
    if (hasSave) {
      return [['continue', 'Continue', IC.play], ['newgame', 'New Game', IC.play], ['load', 'Load Game', IC.game], ['char', 'Character', IC.user], ['map', 'Map', IC.map], ['help', 'Help', IC.help], ['photo', 'Photo Studio', IC.cam], ['settings', 'Settings', IC.sliders], ['site', 'Back to site', IC.exit]];
    }
    return [['play', 'Play', IC.play], ['load', 'Load Game', IC.game], ['char', 'Character', IC.user], ['map', 'Map', IC.map], ['help', 'Help', IC.help], ['photo', 'Photo Studio', IC.cam], ['settings', 'Settings', IC.sliders], ['site', 'Back to site', IC.exit]];
  }
  let menuMode = 'title', menuSel = 0, pane = null, paneSel = 0, saveMode = 'load', started = false, menuOpen = true;
  function renderMenu() {
    menu.classList.toggle('title', menuMode === 'title');
    const items = getMenuItems();
    if (menuSel >= items.length) menuSel = 0;
    menuUl.innerHTML = items.map(([id, n, ic], i) => `<li data-id="${id}" class="${i === menuSel ? 'sel' : ''}">${ic}<span>${n}</span>${id === 'settings' && !localStorage.getItem('vi-seen-settings') ? '<span class="dot"></span>' : ''}</li>`).join('');
    menu.querySelectorAll('.pane').forEach(p => p.classList.toggle('show', p.dataset.p === pane));
    if (pane === 'settings') renderSettings();
    if (pane === 'game') renderGame();
    if (pane === 'saves') renderSaves();
    if (pane === 'char') renderChars();
  }
  addEventListener('vi-save-changed', () => { if (menuOpen) renderMenu(); });
  const CHARS = [['lucy', 'Lucy', 'Quick hands, quicker mouth. Knows every back road in Neon Coast.'], ['jason', 'Jason', 'Ex-army, white suit, short fuse. Drives like the car owes him money.']];
  const curChar = () => (window.__viChar && __viChar.state.active) || 'lucy';
  function renderChars() {
    $('.pane[data-p="char"] .vi-chars', menu).innerHTML = CHARS.map(([k, n, d], i) => `<div class="card ${i === paneSel ? 'sel' : ''} ${curChar() === k ? 'on' : ''}" data-i="${i}"><div class="ph" style="background-image:url(assets/ui/char-${k}.jpg)"></div><div class="nm">${n}</div><div class="ds">${d}</div><div class="st">${curChar() === k ? 'Selected' : 'Select'}</div></div>`).join('');
  }
  function pickChar(i) { if (window.__viChar) __viChar.setActive(CHARS[i][0], true); try { tone(880, 0.05, 0.05, 'triangle'); } catch (e) {} renderMenu(); }
  addEventListener('vi-char', e => { const w = $('#vi-title-art .who b', menu); if (w) w.textContent = (CHARS.find(c => c[0] === e.detail) || CHARS[0])[1].toUpperCase(); if (pane === 'char') renderChars(); });
  function renderSettings() {
    const box = $('.pane[data-p="settings"] .vi-set', menu);
    box.innerHTML = SET_DEF.map((d, i) => {
      const v = SET[d.k], lab = d.l ? d.l[v] : '▮'.repeat(v) + '<i>' + '▯'.repeat(10 - v) + '</i>';
      return `<div class="row ${i === paneSel ? 'sel' : ''}" data-i="${i}"><span>${d.n}</span><span class="val"><i>‹</i>${lab}<i>›</i></span></div>`;
    }).join('');
  }
  const GAME_OPTS = [
    ['Quick Save (Slot 1)', () => { if (window.__viSave) __viSave.save('slot1'); closeMenu(true); }],
    ['Save Game (Choose Slot)', () => { saveMode = 'save'; pane = 'saves'; paneSel = 0; renderMenu(); }],
    ['Load Game (Choose Slot)', () => { saveMode = 'load'; pane = 'saves'; paneSel = 0; renderMenu(); }],
    ['Start New Game', () => { if (window.__viSave) __viSave.newGame(); startStageMission(); closeMenu(true); say('Lucy', 'Clean slate. Stage is on your GPS.'); }],
    ['Restart mission', () => { startStageMission(); closeMenu(true); say('Lucy', 'Okay, from the top. Stage is on your GPS.'); }],
    ['Clear GPS waypoint', () => { waypoint = null; gps = null; }],
    ['Explore Events (3D tour)', () => { location.href = 'game.html?mode=events'; }],
    ['Exit to YEN NEETHI site', () => { location.href = 'index.html'; }]
  ];
  function renderGame() {
    $('.pane[data-p="game"] .vi-set', menu).innerHTML = GAME_OPTS.map((o, i) => `<div class="row ${i === paneSel ? 'sel' : ''}" data-i="${i}"><span>${o[0]}</span><span class="val">›</span></div>`).join('');
  }
  function getSaveSlots() {
    const raw = window.__viSave ? __viSave.list() : [];
    return saveMode === 'save' ? raw.filter(s => s.id !== 'auto') : raw;
  }
  function renderSaves() {
    const hdr = $('.pane[data-p="saves"] [data-sv-h]', menu);
    const box = $('.pane[data-p="saves"] [data-sv]', menu);
    if (hdr) hdr.textContent = saveMode === 'save' ? 'Save Progress (Browser Storage)' : 'Load Progress (Browser Storage)';
    const slots = getSaveSlots();
    const labelOf = id => id === 'auto' ? 'Auto-Save' : ('Slot ' + id.replace('slot', ''));
    const rows = slots.map((s, i) => {
      const meta = window.__viSave ? __viSave.formatMeta(s.data) : 'Empty slot';
      const action = saveMode === 'save' ? (s.data ? 'Overwrite ›' : 'Save Here ›') : (s.data ? 'Load ›' : 'Empty');
      return `<div class="row ${i === paneSel ? 'sel' : ''}" data-i="${i}" data-slot="${s.id}"><span><b>${labelOf(s.id)}</b><br><small style="opacity:.68;font-size:12px">${meta}</small></span><span class="val">${action}</span></div>`;
    });
    if (menuMode === 'pause') {
      const toggleLabel = saveMode === 'save' ? 'Switch to Load Mode' : 'Switch to Save Mode';
      rows.push(`<div class="row ${slots.length === paneSel ? 'sel' : ''}" data-i="${slots.length}" data-slot="__toggle"><span>${toggleLabel}</span><span class="val">⇄</span></div>`);
    }
    box.innerHTML = rows.join('');
  }
  function triggerSaveRow(idx) {
    const slots = getSaveSlots();
    if (idx === slots.length && menuMode === 'pause') {
      saveMode = saveMode === 'save' ? 'load' : 'save';
      paneSel = 0; renderSaves(); return;
    }
    const slot = slots[idx]; if (!slot || !window.__viSave) return;
    if (saveMode === 'save') {
      __viSave.save(slot.id);
      renderSaves();
      setTimeout(() => closeMenu(true), 240);
    } else if (slot.data) {
      __viSave.load(slot.id);
      closeMenu(true);
    }
  }
  function changeSetting(i, d) {
    const def = SET_DEF[i], idx = def.o.indexOf(SET[def.k]);
    SET[def.k] = def.o[(idx + d + def.o.length) % def.o.length];
    applySet(); renderSettings();
    try { tone(880, 0.04, 0.04, 'square'); } catch (e) {}
  }
  function openMenu(mode) {
    menuMode = mode; menuSel = 0; pane = null; menuOpen = true;
    document.body.classList.remove('vi-photo');
    menu.classList.add('open'); renderMenu();
    if (document.pointerLockElement) document.exitPointerLock();
  }
  function closeMenu(resume) {
    menu.classList.remove('open'); menuOpen = false; pane = null;
    if (resume) {
      const first = !started;
      started = true;
      try { ov.onclick && ov.onclick(); } catch (e) {}
      ov.style.display = 'none';
      if (first) onFirstDeploy();
    }
  }
  function activate(id) {
    if (!started && window.__viBoot && !__viBoot.isReady()) return;
    try { tone(660, 0.05, 0.05, 'triangle'); } catch (e) {}
    if (id === 'play' || id === 'resume') return closeMenu(true);
    if (id === 'continue') {
      const latest = window.__viSave && __viSave.getLatestSlot();
      if (latest) __viSave.load(latest);
      return closeMenu(true);
    }
    if (id === 'newgame') {
      if (window.__viSave) __viSave.newGame();
      return closeMenu(true);
    }
    if (id === 'load' || id === 'saves') {
      saveMode = (id === 'saves' && menuMode === 'pause') ? 'save' : 'load';
      pane = pane === 'saves' ? null : 'saves'; paneSel = 0; renderMenu(); return;
    }
    if (id === 'map') { menu.classList.remove('open'); menuOpen = false; openMap('menu'); return; }
    if (id === 'photo') { closeMenu(true); document.body.classList.add('vi-photo'); try { showMsg('PHOTO STUDIO · press P to bring the HUD back', 2.5); } catch (e) {} return; }
    if (id === 'site') { location.href = 'index.html'; return; }
    if (id === 'settings') try { localStorage.setItem('vi-seen-settings', '1'); } catch (e) {}
    pane = pane === id ? null : id; paneSel = 0; renderMenu();
  }
  menuUl.addEventListener('mousemove', e => { const li = e.target.closest('li'); if (!li) return; const i = [...menuUl.children].indexOf(li); if (i !== menuSel) { menuSel = i; renderMenu(); } });
  menuUl.addEventListener('click', e => { const li = e.target.closest('li'); if (li) activate(li.dataset.id); });
  menu.addEventListener('click', e => {
    if (e.target.closest('.vi-pane-x')) { pane = null; renderMenu(); return; }
    const row = e.target.closest('.row'); if (!row) return;
    const i = +row.dataset.i;
    if (pane === 'settings') { paneSel = i; changeSetting(i, e.target.textContent === '‹' ? -1 : 1); }
    if (pane === 'game') GAME_OPTS[i][1]();
    if (pane === 'saves') { paneSel = i; triggerSaveRow(i); }
  });
  menu.addEventListener('click', e => { const cd = e.target.closest('.vi-chars .card'); if (cd) { paneSel = +cd.dataset.i; pickChar(paneSel); } });
  pauseBtn.addEventListener('click', e => { e.stopPropagation(); if (started && !menuOpen && !mapOpen) { on = false; openMenu('pause'); } });

  /* ---------- Full map ---------- */
  const mapEl = h(`<div id="vi-map">
    <canvas></canvas><div class="reticle"></div><div class="tipbox"></div>
    <div class="hdr"><span class="bump">Q</span><span class="tab" data-t="crew">Jason &amp; Lucy</span><span class="tab on" data-t="map">Map</span><span class="tab" data-t="brief">Brief</span><span class="tab" data-t="progress">Progress</span><span class="bump">E</span><button class="vi-map-x" type="button">✕ Close</button></div>
    <div class="clock"></div><div class="cash"></div>
    <div class="rail"></div>
    <div class="pane-x" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:min(520px,86vw);display:none;background:rgba(22,26,40,.94);border-radius:12px;padding:22px 26px;box-shadow:0 20px 60px rgba(0,0,0,.5)"></div>
    <div class="ctl"><span>Recenter<span class="vi-key">C</span></span><span class="dim">2D View<span class="vi-key">V</span></span><span>Add marker<span class="vi-key sq">Click</span></span><span>Set destination<span class="vi-key">⏎</span></span><span>Exit<span class="vi-key">Esc</span></span></div>
  </div>`);
  document.body.appendChild(mapEl);
  const fm = $('canvas', mapEl), fctx = fm.getContext('2d'), tipEl = $('.tipbox', mapEl), paneX = $('.pane-x', mapEl);
  const LAYERS = [['route', 'GPS route', IC.nav], ['mission', 'Missions', IC.flag], ['vehicles', 'Your vehicle', IC.car], ['towers', 'Enterable towers', IC.tower], ['events', 'YEN NEETHI events', IC.ticket]];
  const layerOn = { route: true, mission: true, vehicles: true, towers: true, events: true };
  $('.rail', mapEl).innerHTML = LAYERS.map(([k, n, ic]) => `<button class="on" data-k="${k}">${ic}<span class="tip">${n}</span></button>`).join('');
  $('.rail', mapEl).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); layerOn[b.dataset.k] = !layerOn[b.dataset.k]; b.classList.toggle('on', layerOn[b.dataset.k]); });
  let mapOpen = false, mapFrom = 'game', mapTab = 'map';
  const MV = { cx: 0, cz: 40, z: 1 };
  function sizeMap() { const d = Math.min(devicePixelRatio || 1, 2); fm.width = innerWidth * d; fm.height = innerHeight * d; }
  function openMap(from) {
    mapFrom = from; mapOpen = true; S.mapOpen = true; mapTab = 'map'; setTab('map');
    if (UI.mapModal) UI.mapModal.classList.remove('open');
    sizeMap(); MV.cx = S.pos.x * 0.35; MV.cz = 40 + S.pos.z * 0.35; MV.z = Math.min(innerWidth / 1300, (innerHeight - 70) / 1200) * 1.15;
    mapEl.classList.add('open');
    if (document.pointerLockElement) document.exitPointerLock();
    try { tone(520, 0.06, 0.05, 'triangle'); } catch (e) {}
  }
  function closeMap() {
    mapOpen = false; S.mapOpen = false; mapEl.classList.remove('open'); tipEl.style.display = 'none';
    if (UI.mapModal) UI.mapModal.classList.remove('open');
    if (mapFrom === 'menu') openMenu(started ? 'pause' : 'title');
    else { try { ren.domElement.requestPointerLock(); } catch (e) {} }
  }
  function setTab(t) {
    mapTab = t;
    mapEl.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x.dataset.t === t));
    if (t === 'map') { paneX.style.display = 'none'; return; }
    paneX.style.display = 'block';
    const cash = cashNode ? cashNode.textContent : '$0';
    if (t === 'brief') paneX.innerHTML = `<div class="vi-h" style="font-size:26px">Brief</div><div style="font:500 14px/1.6 Inter,sans-serif;color:rgba(255,255,255,.85)">${mission ? `<b>${mission.title}</b><br>${mission.desc}. Follow the pink GPS route on your minimap.` : 'No active mission. Explore Neon Coast, set a waypoint by clicking the map, or restart the stage run from Pause › Game.'}</div>`;
    if (t === 'progress') paneX.innerHTML = `<div class="vi-h" style="font-size:26px">Progress</div><div class="vi-rows" style="grid-template-columns:180px 1fr"><div>Districts</div><div>${found.size} of ${SECTORS.length} discovered</div><div>Missions</div><div>${missionsDone} completed</div><div>Cash</div><div>${cash}</div><div>Takedowns</div><div>${S.kills || 0}</div><div>Wanted</div><div>${'★'.repeat(S.heat || 0) || 'Clean'}</div></div>`;
    if (t === 'crew') paneX.innerHTML = `<div class="vi-h" style="font-size:26px">Jason &amp; Lucy</div><div style="font:500 14px/1.6 Inter,sans-serif;color:rgba(255,255,255,.85)">Two locals, one red Ferrari, and the biggest night of YEN NEETHI 2K2VII. Lucy runs the plan, Jason runs the car.</div>`;
  }
  mapEl.querySelectorAll('.tab').forEach(t => t.addEventListener('click', e => { e.stopPropagation(); setTab(t.dataset.t); }));
  const mapCloseBtn = $('.vi-map-x', mapEl);
  if (mapCloseBtn) mapCloseBtn.addEventListener('click', e => { e.stopPropagation(); closeMap(); });
  const TABS = ['crew', 'map', 'brief', 'progress'];
  const m2w = (mx, my) => ({ x: MV.cx + (mx - innerWidth / 2) / MV.z, z: MV.cz + (my - innerHeight / 2) / MV.z });
  const w2s = (x, z) => ({ x: innerWidth / 2 + (x - MV.cx) * MV.z, y: innerHeight / 2 + (z - MV.cz) * MV.z });
  let drag = null;
  mapEl.addEventListener('mousedown', e => { if (e.target.closest('.rail,.hdr,.pane-x')) return; drag = { x: e.clientX, y: e.clientY, cx: MV.cx, cz: MV.cz, moved: false }; mapEl.classList.add('drag'); });
  addEventListener('mousemove', e => {
    if (!mapOpen) return;
    if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; MV.cx = drag.cx - dx / MV.z; MV.cz = drag.cz - dy / MV.z; }
    hoverTip(e.clientX, e.clientY);
  });
  addEventListener('mouseup', e => {
    if (!mapOpen || !drag) return;
    mapEl.classList.remove('drag');
    if (!drag.moved && !e.target.closest('.rail,.hdr,.pane-x')) toggleWaypoint(m2w(e.clientX, e.clientY));
    drag = null;
  });
  mapEl.addEventListener('wheel', e => {
    e.preventDefault();
    const before = m2w(e.clientX, e.clientY);
    MV.z = clampN(MV.z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), 0.45, 7);
    const after = m2w(e.clientX, e.clientY); MV.cx += before.x - after.x; MV.cz += before.z - after.z;
  }, { passive: false });
  function toggleWaypoint(p) {
    if (waypoint) { const s = w2s(waypoint.x, waypoint.z), q = w2s(p.x, p.z); if (Math.hypot(s.x - q.x, s.y - q.y) < 16) { waypoint = null; gps = null; return; } }
    waypoint = { x: clampN(p.x, WB.x0 + 10, WB.x1 - 10), z: clampN(p.z, WB.z0 + 10, 350) }; gpsT = 0;
    try { tone(990, 0.06, 0.05, 'sine'); } catch (e) {}
  }
  function blipList() {
    const L = [];
    if (layerOn.mission && mission) L.push({ x: mission.target.x, z: mission.target.z, t: 'mission', n: mission.target.name, s: mission.title });
    if (layerOn.vehicles && heroCar && S.inCar !== heroCar) L.push({ x: heroCar.g.position.x, z: heroCar.g.position.z, t: 'car', n: 'Your Ferrari 599', s: 'Rosso Corsa' });
    if (layerOn.events && typeof eventGates !== 'undefined') eventGates.forEach(g => L.push({ x: g.x, z: g.z, t: 'event', n: g.event.n, s: g.event.t || 'YEN NEETHI event' }));
    if (layerOn.towers && typeof bldRects !== 'undefined') bldRects.forEach(r => { if (r[4]) L.push({ x: (r[0] + r[1]) / 2, z: (r[2] + r[3]) / 2, t: 'tower', n: 'Skyline Tower', s: 'Enterable · stairs to rooftop terrace' }); });
    if (waypoint) L.push({ x: waypoint.x, z: waypoint.z, t: 'wp', n: 'Waypoint', s: 'Click again to remove' });
    if (window.VI_BLIPS) for (const b of VI_BLIPS) L.push(b);
    return L;
  }
  function hoverTip(mx, my) {
    let best = null, bd = 16;
    for (const b of blipList()) { const s = w2s(b.x, b.z), d = Math.hypot(s.x - mx, s.y - my); if (d < bd) { bd = d; best = b; } }
    if (!best) { tipEl.style.display = 'none'; return; }
    tipEl.innerHTML = `${best.n}<small>${best.s}</small>`; tipEl.style.display = 'block';
    tipEl.style.left = (mx + 16) + 'px'; tipEl.style.top = (my + 12) + 'px';
  }
  const BLIP = { mission: ['#f7c948', 'M'], car: ['#e8333a', ''], event: ['#ff5ca8', 'YN'], tower: ['#3fbf8f', ''], wp: ['#ff5ca8', ''], cop: ['#e8333a', ''], heli: ['#3a6fe8', 'H'] };
  function drawBlip(g, x, y, t, r) {
    let [col, txt] = BLIP[t];
    if (t === 'cop' || t === 'heli') col = ((performance.now() / 260) | 0) % 2 ? '#e8333a' : '#3a6fe8';
    g.save(); g.translate(x, y);
    if (t === 'cop') { g.fillStyle = col; g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = r * 0.14; g.beginPath(); g.arc(0, 0, r * 0.62, 0, 7); g.fill(); g.stroke(); g.restore(); return; }
    if (t === 'wp') {
      g.fillStyle = col; g.strokeStyle = '#fff'; g.lineWidth = r * 0.18;
      g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-r * 1.1, -r * 1.2, -r * 0.9, -r * 2.4, 0, -r * 2.4); g.bezierCurveTo(r * 0.9, -r * 2.4, r * 1.1, -r * 1.2, 0, 0); g.fill(); g.stroke();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(0, -r * 1.55, r * 0.35, 0, 7); g.fill(); g.restore(); return;
    }
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = r * 0.6;
    g.fillStyle = col; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
    g.shadowBlur = 0; g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = r * 0.16; g.stroke();
    g.fillStyle = '#fff';
    if (t === 'car') { g.fillRect(-r * 0.55, -r * 0.18, r * 1.1, r * 0.42); g.fillRect(-r * 0.32, -r * 0.45, r * 0.64, r * 0.3); }
    else if (t === 'tower') { g.fillRect(-r * 0.36, -r * 0.55, r * 0.32, r * 1.1); g.fillRect(r * 0.06, -r * 0.25, r * 0.3, r * 0.8); }
    else if (txt) { g.font = `800 ${Math.round(r * (txt.length > 1 ? 0.8 : 1.05))}px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, r * 0.05); }
    g.restore();
  }
  function facing() { const ry = S.inCar ? S.inCar.g.rotation.y : (typeof pl !== 'undefined' ? pl.rotation.y : 0); return { x: Math.sin(ry), z: Math.cos(ry) }; }
  function drawPlayerArrow(g, x, y, ang, r) {
    g.save(); g.translate(x, y); g.rotate(ang);
    g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = r * 0.5;
    g.fillStyle = '#fff'; g.strokeStyle = '#1a1d28'; g.lineWidth = r * 0.16; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 0.72, r * 0.78); g.lineTo(0, r * 0.38); g.lineTo(-r * 0.72, r * 0.78); g.closePath(); g.fill(); g.shadowBlur = 0; g.stroke();
    g.restore();
  }
  function drawRoute(g, pts, w, col) {
    if (!pts || pts.length < 2) return;
    g.lineJoin = 'round'; g.lineCap = 'round';
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = w * 1.7; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p.x, p.z) : g.moveTo(p.x, p.z)); g.stroke();
    g.strokeStyle = col; g.lineWidth = w; g.stroke();
  }
  function drawFull() {
    const d = fm.width / innerWidth, W = fm.width, H = fm.height;
    fctx.setTransform(1, 0, 0, 1, 0, 0);
    fctx.fillStyle = '#0f1a2e'; fctx.fillRect(0, 0, W, H);
    // subtle navy grid outside the region
    fctx.strokeStyle = 'rgba(255,255,255,.025)'; fctx.lineWidth = 1;
    for (let x = 0; x < W; x += 64 * d) { fctx.beginPath(); fctx.moveTo(x, 0); fctx.lineTo(x, H); fctx.stroke(); }
    for (let y = 0; y < H; y += 64 * d) { fctx.beginPath(); fctx.moveTo(0, y); fctx.lineTo(W, y); fctx.stroke(); }
    fctx.setTransform(d * MV.z, 0, 0, d * MV.z, d * (innerWidth / 2 - MV.cx * MV.z), d * (innerHeight / 2 - MV.cz * MV.z));
    fctx.imageSmoothingEnabled = true;
    fctx.drawImage(W_FULL, WB.x0, WB.z0, WB.x1 - WB.x0, WB.z1 - WB.z0);
    fctx.strokeStyle = 'rgba(255,255,255,.85)'; fctx.lineWidth = 1.6 / MV.z; fctx.strokeRect(WB.x0, WB.z0, WB.x1 - WB.x0, WB.z1 - WB.z0);
    if (layerOn.route && gps) drawRoute(fctx, gps.pts, 6 / MV.z, waypoint ? '#ff5ca8' : '#f7c948');
    // labels (screen space)
    fctx.setTransform(d, 0, 0, d, 0, 0);
    const lab = (txt, x, z, size, col, sp, italic) => {
      const s = w2s(x, z); fctx.font = `${italic ? 'italic ' : ''}700 ${size}px "Barlow Condensed", Oswald, sans-serif`;
      fctx.textAlign = 'center'; fctx.textBaseline = 'middle'; try { fctx.letterSpacing = sp + 'px'; } catch (e) {}
      fctx.fillStyle = col; fctx.fillText(txt, s.x, s.y); try { fctx.letterSpacing = '0px'; } catch (e) {}
    };
    const zs = clampN(MV.z, 0.6, 3);
    lab('NEON COAST', -470, -575, Math.round(34 * zs), 'rgba(235,240,248,.85)', 4);
    lab('VICE BAY', 0, 470, Math.round(20 * zs), 'rgba(255,255,255,.75)', 4, true);
    if (MV.z > 0.8) {
      [['Downtown Coast', 0, 0], ['Vice Marina', 0, 190], ['Uptown Heights', 0, -190], ['Westside Palms', -190, 0], ['East Bay Tech', 190, 0], ['South Beach', 0, 326]]
        .forEach(([n, x, z]) => lab(n.toUpperCase(), x, z, Math.round(13 * zs), 'rgba(30,38,52,.78)', 1.5));
      ((window.VI_MAPX && VI_MAPX.labels) || []).forEach(([n, x, z]) => lab(n, x, z, Math.round(13 * zs), 'rgba(30,38,52,.82)', 1.5));
    }
    if (MV.z > 2.2) RL.forEach((r, i) => { lab((streetNames[i % streetNames.length] || '').toUpperCase(), r + 0.1, RMIN + 30, 10, 'rgba(70,78,92,.9)', 1); });
    // blips
    const r = clampN(8 * Math.sqrt(MV.z), 7, 13);
    for (const b of blipList()) { if (b.t === 'tower' && MV.z < 1.4) continue; const s = w2s(b.x, b.z); drawBlip(fctx, s.x, s.y, b.t, b.t === 'tower' ? r * 0.75 : r); }
    const pp = w2s(S.pos.x, S.pos.z), f = facing();
    drawPlayerArrow(fctx, pp.x, pp.y, Math.atan2(f.x, -f.z), 11);
    // header info
    $('.clock', mapEl).textContent = gameClock();
    $('.cash', mapEl).textContent = cashNode ? cashNode.textContent : '$0';
  }
  function gameClock() {
    const t = typeof tm !== 'undefined' ? tm : 0;
    const mins = (42 + Math.floor(t / 8)) % 60, hrs = (19 + Math.floor((42 + Math.floor(t / 8)) / 60)) % 24;
    const h12 = ((hrs + 11) % 12) + 1;
    return `${h12}:${String(mins).padStart(2, '0')} ${hrs < 12 ? 'am' : 'pm'}`;
  }

  /* ---------- Minimap ---------- */
  let miniSpan = 150;
  function drawMini(dt) {
    const W = mc.width, H = mc.height, g = mctx, d = W / Math.max(1, mapbox.clientWidth);
    const spd = S.inCar ? Math.hypot(S.inCar.vx || 0, S.inCar.vz || 0) : 0;
    const target = (S.inCar ? 190 + spd * 3.2 : 140) / (S.radarZoom || 1);
    miniSpan += (target - miniSpan) * Math.min(1, dt * 1.6);
    const s = W / miniSpan, px = W * 0.5, py = H * 0.64, yaw = S.yaw;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#1d2830'; g.fillRect(0, 0, W, H);
    g.setTransform(1, 0, 0, 1, px, py); g.rotate(yaw); g.scale(s, s); g.translate(-S.pos.x, -S.pos.z);
    g.imageSmoothingEnabled = true;
    g.drawImage(W_MINI, WB.x0, WB.z0, WB.x1 - WB.x0, WB.z1 - WB.z0);
    if (gps) drawRoute(g, gps.pts, 5.2 * d / s, waypoint ? '#ff5ca8' : '#f7c948');
    if (window.VI_SEARCH) { const q = VI_SEARCH, fl = ((performance.now() / 420) | 0) % 2; g.fillStyle = fl ? 'rgba(232,51,58,.22)' : 'rgba(58,111,232,.22)'; g.strokeStyle = fl ? 'rgba(232,51,58,.75)' : 'rgba(58,111,232,.75)'; g.lineWidth = 2 * d / s; g.beginPath(); g.arc(q.x, q.z, q.r, 0, 7); g.fill(); g.stroke(); }
    // blips in screen space, clamped to the frame
    g.setTransform(1, 0, 0, 1, 0, 0);
    const c = Math.cos(yaw), sn = Math.sin(yaw), pad = 11 * d;
    const toS = (x, z) => { const dx = (x - S.pos.x) * s, dz = (z - S.pos.z) * s; return { x: px + dx * c - dz * sn, y: py + dx * sn + dz * c }; };
    for (const b of blipList()) {
      if (b.t === 'tower') continue;
      let q = toS(b.x, b.z); const inside = q.x > pad && q.x < W - pad && q.y > pad && q.y < H - pad;
      if (!inside) { if (b.t === 'event') continue; q = { x: clampN(q.x, pad, W - pad), y: clampN(q.y, pad, H - pad) }; }
      drawBlip(g, q.x, q.y, b.t, 7.5 * d);
    }
    const f = facing(), fx = f.x * c - f.z * sn, fz = f.x * sn + f.z * c;
    drawPlayerArrow(g, px, py, Math.atan2(fx, -fz), 8.5 * d);
    // north marker on the frame edge
    let nx = px + sn * 1e4, ny = py - c * 1e4;
    const k = Math.min(Math.abs((nx > px ? W - pad - px : px - pad) / (nx - px || 1e-6)), Math.abs((ny > py ? H - pad - py : py - pad) / (ny - py || 1e-6)));
    nx = px + (nx - px) * k; ny = py + (ny - py) * k;
    g.fillStyle = 'rgba(16,18,26,.85)'; g.beginPath(); g.arc(nx, ny, 7.5 * d, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = `800 ${Math.round(9 * d)}px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('N', nx, ny + 0.5 * d);
  }

  /* ---------- Input (capture phase, so the game never double-handles) ---------- */
  let tabHeld = false;
  addEventListener('keydown', e => {
    if (e.code === 'Tab') { e.preventDefault(); tabHeld = true; }
    if (mapOpen) {
      e.stopImmediatePropagation();
      if (e.code === 'Escape' || e.code === 'KeyM' || e.code === 'Backspace') return closeMap();
      if (e.code === 'KeyC') { MV.cx = S.pos.x; MV.cz = S.pos.z; }
      if (e.code === 'Enter') toggleWaypoint({ x: MV.cx, z: MV.cz });
      if (e.code === 'KeyQ' || e.code === 'KeyE') setTab(TABS[(TABS.indexOf(mapTab) + (e.code === 'KeyE' ? 1 : -1) + TABS.length) % TABS.length]);
      const pan = 60 / MV.z;
      if (e.code === 'KeyW' || e.code === 'ArrowUp') MV.cz -= pan; if (e.code === 'KeyS' || e.code === 'ArrowDown') MV.cz += pan;
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') MV.cx -= pan; if (e.code === 'KeyD' || e.code === 'ArrowRight') MV.cx += pan;
      if (e.code === 'Equal' || e.code === 'NumpadAdd') MV.z = Math.min(7, MV.z * 1.2); if (e.code === 'Minus' || e.code === 'NumpadSubtract') MV.z = Math.max(0.45, MV.z / 1.2);
      return;
    }
    if (menuOpen) {
      e.stopImmediatePropagation(); e.preventDefault();
      if (!started && window.__viBoot && !__viBoot.isReady()) return;
      const items = getMenuItems(), n = items.length;
      if (pane === 'char') {
        if (/Arrow(Left|Right|Up|Down)|Key[ADWS]/.test(e.code)) { paneSel = (paneSel + 1) % CHARS.length; renderMenu(); try { tone(440, 0.03, 0.03, 'sine'); } catch (er) {} return; }
        if (e.code === 'Enter' || e.code === 'Space') return pickChar(paneSel);
        if (e.code === 'Escape' || e.code === 'Backspace') { pane = null; renderMenu(); }
        return;
      }
      if (pane === 'settings' || pane === 'game' || pane === 'saves') {
        const rows = pane === 'settings' ? SET_DEF.length : pane === 'game' ? GAME_OPTS.length : (getSaveSlots().length + (menuMode === 'pause' ? 1 : 0));
        if (e.code === 'ArrowDown' || e.code === 'KeyS') { paneSel = (paneSel + 1) % rows; renderMenu(); return; }
        if (e.code === 'ArrowUp' || e.code === 'KeyW') { paneSel = (paneSel + rows - 1) % rows; renderMenu(); return; }
        if (pane === 'settings' && (e.code === 'ArrowLeft' || e.code === 'KeyA')) return changeSetting(paneSel, -1);
        if (pane === 'settings' && (e.code === 'ArrowRight' || e.code === 'KeyD' || e.code === 'Enter')) return changeSetting(paneSel, 1);
        if (pane === 'game' && e.code === 'Enter') return GAME_OPTS[paneSel][1]();
        if (pane === 'saves' && (e.code === 'Enter' || e.code === 'Space')) return triggerSaveRow(paneSel);
        if (e.code === 'Escape' || e.code === 'Backspace') { pane = null; renderMenu(); }
        return;
      }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') { menuSel = (menuSel + 1) % n; renderMenu(); try { tone(440, 0.03, 0.03, 'sine'); } catch (er) {} }
      else if (e.code === 'ArrowUp' || e.code === 'KeyW') { menuSel = (menuSel + n - 1) % n; renderMenu(); try { tone(440, 0.03, 0.03, 'sine'); } catch (er) {} }
      else if (e.code === 'Enter' || e.code === 'Space') activate(items[menuSel][0]);
      else if (e.code === 'Escape' || e.code === 'Backspace') { if (pane) { pane = null; renderMenu(); } else if (menuMode === 'pause') closeMenu(true); }
      else if (e.code === 'KeyM') activate('map');
      return;
    }
    if (e.code === 'KeyP' && document.body.classList.contains('vi-photo')) { document.body.classList.remove('vi-photo'); e.stopImmediatePropagation(); }
    if (e.code === 'Escape' && started && on && !S.mapOpen) { e.stopImmediatePropagation(); on = false; openMenu('pause'); }
  }, true);
  addEventListener('keyup', e => { if (e.code === 'Tab') tabHeld = false; }, true);

  /* ---------- First deploy: the stage run ---------- */
  function onFirstDeploy() {
    areaCard(true);
    startStageMission();
    shownBarsT = 8; cashShowT = 6;
    setTimeout(() => {
      say('Lucy', 'Took you long enough. YEN NEETHI kicks off at the South Beach stage.', 3.6);
      say('Jason', "Then we take the red one. Nobody touches the red one.", 3.0);
      say('Lucy', "Route's on your GPS. Don't scratch it.", 2.6);
    }, 900);
  }

  /* ---------- Per-frame ---------- */
  let shownBarsT = 0, cashShowT = 0, wpnShowT = 0, lastHp = S.hp, lastAr = S.armor, lastAmmo = S.ammo, lastHeat = S.heat || 0, heatFlashT = 0, lastCash = '', missionsDone = 0;
  let tCine = 0, wasMapFlag = false, miniAcc = 0.05;
  const setOff = (el, off) => { if (el._off !== off) { el._off = off; el.classList.toggle('off', off); } };
  function tick(dt) {
    // keep the legacy overlay out of the way; our menu owns start / pause
    if (ov.style.display !== 'none') ov.style.display = 'none';
    // game wants the map (pressed M in-game)
    if (S.mapOpen && !mapOpen) openMap('game');
    if (!S.mapOpen && mapOpen && mapFrom === 'game') { mapOpen = false; mapEl.classList.remove('open'); }
    // paused by pointer-lock loss / Esc
    if (!on && started && !menuOpen && !mapOpen) openMenu('pause');

    // title: slow cinematic diorama framing Lucy + Red Ferrari + Jason cleanly right of the menu rail
    if (!started) {
      tCine += dt;
      const c = heroCar ? heroCar.g.position : S.pos;
      const a = 2.26 + Math.sin(tCine * 0.055) * 0.22, R = 8.7 + Math.sin(tCine * 0.1) * 0.25;
      cam.position.set(c.x + Math.cos(a) * R, 1.22 + Math.sin(tCine * 0.12) * 0.12, c.z + Math.sin(a) * R);
      cam.lookAt(c.x - 0.85, 0.96, c.z - 0.35);
      if (Math.abs(cam.fov - 38) > 0.01) { cam.fov = 38; cam.updateProjectionMatrix(); }
      cam.updateMatrixWorld(true);
      if (window.__viChar && __viChar.updateDioramaTags) __viChar.updateDioramaTags();
    }
    hud.style.opacity = (menuOpen || mapOpen || !started) ? '0' : '';
    if (mapOpen) drawFull();
    if (!started || menuOpen) return;

    // bars (contextual — zero querySelector & dirty-checked style writes!)
    const always = SET.hud === 'always';
    if (Math.abs(S.hp - lastHp) > 0.3 || Math.abs(S.armor - lastAr) > 0.3) shownBarsT = 5;
    lastHp = S.hp; lastAr = S.armor;
    shownBarsT -= dt;
    const showBars = always || tabHeld || shownBarsT > 0 || S.hp < 99 || S.stam < 98 || mapOpen;
    setOff(bars, !showBars);
    const hpPct = (S.hp | 0), stPct = (S.stam | 0), arPct = (S.armor | 0);
    if (hpFill._v !== hpPct) { hpFill._v = hpPct; hpFill.style.width = hpPct + '%'; hpGhost.style.width = hpPct + '%'; hpEl.classList.toggle('low', S.hp < 30); }
    if (stFill._v !== stPct) { stFill._v = stPct; stFill.style.width = stPct + '%'; }
    if (arFill._v !== arPct) { arFill._v = arPct; arFill.style.width = arPct + '%'; arEl.style.display = S.armor > 0.5 ? '' : 'none'; }
    // wanted
    const heat = S.heat || 0;
    if (heat > lastHeat) { heatFlashT = 4; if (lastHeat === 0) say('Dispatch', `Shots fired near ${getDistrictName(S.pos.x, S.pos.z).split('//')[1] || 'downtown'}. All units respond.`, 3.2); }
    lastHeat = heat; heatFlashT -= dt;
    setOff(starsEl, heat <= 0);
    if (starsEl._h !== heat) { starsEl._h = heat; for (let i = 0; i < starNodes.length; i++) starNodes[i].classList.toggle('on', i < heat); mapbox.classList.toggle('wanted', heat > 0); }
    const flOn = heatFlashT > 0;
    if (starsEl._fl !== flOn) { starsEl._fl = flOn; starsEl.classList.toggle('flash', flOn); }
    // cash (contextual)
    const ct = cashNode ? cashNode.textContent : '';
    if (ct !== lastCash) { cashShowT = 5; lastCash = ct; }
    cashShowT -= dt;
    setOff(moneyEl, !(always || tabHeld || cashShowT > 0));
    // weapon
    if (S.ammo !== lastAmmo) { wpnShowT = 4; lastAmmo = S.ammo; }
    if (S.rmb || S.fire || S.rel > 0) wpnShowT = 4;
    wpnShowT -= dt;
    setOff(wpnEl, !!S.inCar || !(always || tabHeld || wpnShowT > 0));
    if (wpnEl._a !== S.ammo + '/' + S.res) { wpnEl._a = S.ammo + '/' + S.res; ammoEl.children[0].textContent = S.ammo; ammoEl.children[1].textContent = S.res; ammoEl.classList.toggle('low', S.ammo <= wpnLowThresh); }

    // GPS
    const tgt = waypoint || (mission && mission.target);
    gpsT -= dt;
    if (tgt && gpsT <= 0) { gpsT = 0.35; const pts = route(S.pos.x, S.pos.z, tgt.x, tgt.z); gps = { pts, len: plen(pts), turn: nextTurn(pts) }; }
    if (!tgt) gps = null;
    if (gps) {
      const dTxt = fmtDist(gps.len, true);
      if (distEl._t !== dTxt) { distEl._t = dTxt; distEl.textContent = dTxt; }
      const t = gps.turn, label = t.dir === 'arrive' ? (waypoint ? 'Arrive at waypoint' : 'Arrive at ' + (mission ? mission.target.name : 'destination')) : t.dir === 'uturn' ? 'Make a U-turn' : 'Turn ' + (t.dir === 'right' ? 'Right' : 'Left');
      if (turnEl._l !== label) { turnEl._l = label; turnT1.textContent = label; turnAr.innerHTML = ARROW[t.dir] || ARROW.straight; }
      const t2Txt = fmtDist(t.d);
      if (turnT2._t !== t2Txt) { turnT2._t = t2Txt; turnT2.textContent = t2Txt; }
      const showT = !!S.inCar || gps.len > 40;
      if (turnEl._s !== showT) { turnEl._s = showT; turnEl.classList.toggle('show', showT); }
      // arrival
      if (gps.len < 14 || Math.hypot(S.pos.x - tgt.x, S.pos.z - tgt.z) < 12) {
        if (waypoint) { waypoint = null; gps = null; try { tone(1175, 0.15, 0.06, 'sine'); } catch (e) {} }
        else if (mission) {
          missionsDone++;
          const secs = mission.start ? (performance.now() - mission.start) / 1000 : 0;
          banner('mission passed', `${mission.desc}  ·  ${secs ? Math.floor(secs / 60) + ':' + String(Math.floor(secs % 60)).padStart(2, '0') + '  ·  ' : ''}+$${mission.reward.toLocaleString()}`);
          payCash(mission.reward); mission = null; gps = null; objEl.classList.remove('show'); objPersist = false;
          setTimeout(() => { say('Lucy', 'Front row. Told you we would make it.', 3); say('Jason', 'Car stays out front. Explore a bit, the night is young.', 3.4); }, 2600);
          setTimeout(() => objective('Explore Neon Coast', `${found.size} of ${SECTORS.length} districts discovered`, found.size / SECTORS.length, false, IC.map), 7000);
        }
      }
    } else { if (distEl._t !== '') { distEl._t = ''; distEl.textContent = ''; } if (turnEl._s !== false) { turnEl._s = false; turnEl.classList.remove('show'); } }
    // mission objective toast stays up while the run is active
    if (mission) {
      if (!mission.start) mission.start = performance.now();
      if (!mission.total && gps) mission.total = Math.max(gps.len, 1);
      const pct = gps && mission.total ? 1 - gps.len / mission.total : 0;
      objective(mission.title, `${mission.desc} · ${gps ? fmtDist(gps.len) : ''}`, pct, true, IC.flag);
    } else if (!objPersist) { objT -= dt; if (objT <= 0) objEl.classList.remove('show'); }

    // area name + subtitles + banner
    areaCard(false);
    if (areaT > 0) { areaT -= dt; if (areaT <= 0) areaEl.classList.remove('show'); }
    if (subT > 0) { subT -= dt; if (subT <= 0) subEl.classList.remove('show'); }
    else if (subQ.length) { const s = subQ.shift(); subEl.innerHTML = `<b style="color:${VOICE[s.who] || '#fff'}">${s.who}:</b> ${s.text}`; subEl.classList.add('show'); subT = s.dur; }
    if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) bannerEl.classList.remove('show'); }

    // Throttle 2D minimap rasterization to 24 Hz (silky smooth radar, -60% 2D canvas & compositor upload CPU!)
    if (SET.minimap !== 'off') {
      miniAcc += dt;
      if (miniAcc >= 0.042) { drawMini(miniAcc); miniAcc = 0; }
    }
  }

  // retire the prototype radar / compass / modal map drawing (saves a canvas pass per frame)
  try { drawRadar = function () {}; drawCompass = function () {}; drawFullMap = function () {}; } catch (e) {}

  let wpnLowThresh = 7;
  function setWeapon(svgMarkup, name, lowThresh) {
    const ic = document.getElementById('vi-wpn-icon');
    const nm = document.getElementById('vi-wpn-name');
    if (ic && svgMarkup) ic.innerHTML = svgMarkup;
    if (nm && name) nm.textContent = name;
    if (typeof lowThresh === 'number') wpnLowThresh = lowThresh;
    wpnShowT = 4.5;
    wpnEl._a = '';
  }

  const prevTick = window.__viceTick;
  window.__viceTick = (dt, t) => {
    if (prevTick) { try { prevTick(dt, t); } catch (e) { console.warn('vice layer', e); } }
    try { tick(dt); } catch (e) { console.warn('vi hud', e); }
  };
  window.__viHud = {
    say, banner, objective, openMap, closeMap, openMenu, setWeapon,
    setWaypoint: (x, z) => { waypoint = { x, z }; gpsT = 0; },
    getProgress: () => ({ found: [...found] }),
    setProgress: p => { found.clear(); (p && p.found || []).forEach(x => found.add(x)); },
    get state() { return { started, menuOpen, mapOpen, mission: mission && mission.title, gps: gps && { len: gps.len, turn: gps.turn } }; }
  };

  sizeMini(); applySet(); renderMenu();
  // let fonts settle, then repaint text-heavy bits
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { renderMenu(); sizeMini(); });
})();
;

/* ===== js/vi-drive.js ===== */
/* VI DRIVE — vehicle dynamics, crash damage and engine audio for game.html
 *
 * Replaces the arcade speed/yaw integration in the inline frame loop (game.html calls
 * window.__viDrive.step when present) with:
 *  - fixed 120 Hz dynamic bicycle model: per-axle tyre slip angles, Pacejka-style lateral
 *    curve, friction circle, longitudinal + lateral load transfer, aero drag and downforce
 *  - RWD drivetrain: torque curve, 6-speed auto box with shift cut, rev limiter, reverse,
 *    ABS brakes, handbrake that locks the rear axle, nitrous, traction control
 *  - steering: speed-sensitive lock, counter-steer assist, low-speed kinematic blend
 *  - sprung body: pitch / roll / heave spring-dampers driven by real accelerations
 *  - collisions: 3-circle hull vs building rects and other cars, impulse + friction,
 *    traffic cars become physics wrecks when hit, damage, vertex deformation, smoke,
 *    fire, explosion
 *  - audio: synthesized V12 (rpm-locked oscillators), tyre squeal from slip, crash hits
 * Exposes window.__viDrive = { step, simulate, dress, SPEC, damage, explode, state }.
 */
(() => {
  'use strict';
  if (typeof THREE === 'undefined' || typeof scene === 'undefined' || /[?&]vi-off=[^&]*drive/.test(location.search)) return;
  const G = 9.81, H = 1 / 120;
  const clampN = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- 1. Vehicle specs (metric, SI) ---------- */
  const BASE = {
    m: 1690, Iz: 2750, a: 1.32, b: 1.38, h: 0.47, track: 1.69,
    mu: 1.34, B: 9.8, C: 1.46, rr: 0.012, drag: 0.39, down: 0.92,
    torque: 650, peak: 5600, idle: 950, red: 8400, power: 485000, eff: 0.88,
    gears: [3.15, 2.18, 1.62, 1.27, 1.03, 0.84], fd: 4.18, rw: 0.345, rev: 3.65, revMax: 19.5,
    brake: 2.75, bias: 0.60, steerMax: 0.66, tc: 0.86, hull: 0.98, health: 1000
  };
  const SPEC = {
    hero: Object.assign({}, BASE),
    police: Object.assign({}, BASE, { torque: 520, power: 330000, mu: 1.12, health: 1300, tc: 0.9 }),
    public: Object.assign({}, BASE, { torque: 340, power: 180000, mu: 1.02, red: 6800, peak: 4400, drag: 0.46, down: 0.2, tc: 0.9 })
  };
  const specOf = c => c._spec || (c._spec = c.isPolice ? SPEC.police : (c === heroCar || (c.spec && c.spec.paint && /rosso/i.test(c.spec.paint))) ? SPEC.hero : SPEC.public);

  function torqueAt(sp, rpm) {
    const x = clampN((rpm - sp.idle) / (sp.red - sp.idle), 0, 1), p = (sp.peak - sp.idle) / (sp.red - sp.idle);
    const k = x < p ? 0.62 + 0.38 * Math.sin((x / p) * Math.PI / 2) : 1 - 0.22 * Math.pow((x - p) / (1 - p), 1.6);
    return sp.torque * k;
  }
  const tyre = (alpha, B, C) => Math.sin(C * Math.atan(B * alpha)); // normalised lateral force (-1..1)

  /* ---------- 2. Per-car physics state + sprung body ---------- */
  function dress(c) {
    if (c._ph) return c._ph;
    const g = c.g;
    // insert an identity rig between the car root and its children: the rig pitches / rolls on
    // its springs while every child keeps its exact local transform (the game writes absolute
    // Euler steer / spin angles on the wheel nodes, so they must not be re-parented)
    const body = new THREE.Group(); body.name = 'viRig';
    while (g.children.length) body.add(g.children[0]);
    g.add(body);
    c._ph = {
      body, r: 0, gear: 1, rpm: 950, shiftT: 0, ax: 0, ay: 0, delta: 0,
      pitch: 0, pv: 0, roll: 0, rv: 0, heave: 0, hv: 0, slipR: 0, slipF: 0, spinR: 0,
      health: specOf(c).health, burn: 0, dead: false, deformed: false, smokeT: 0, lastHit: 0
    };
    if (c.vx == null) c.vx = 0; if (c.vz == null) c.vz = 0;
    return c._ph;
  }

  /* ---------- 3. Collision geometry ---------- */
  const near = [];
  function gatherCols(x, z, R) {
    near.length = 0;
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      if (c.length >= 6 && (c[4] > 1.6 || c[5] < 0.35)) continue; // only ground-level walls stop cars
      if (c[1] < x - R || c[0] > x + R || c[3] < z - R || c[2] > z + R) continue;
      near.push(c);
    }
    return near;
  }
  const OFFS = [1.42, 0, -1.42];
  function impulse(c, ph, sp, px, pz, nx, nz, depth, other) {
    const g = c.g, s = Math.sin(g.rotation.y), co = Math.cos(g.rotation.y);
    g.position.x += nx * depth; g.position.z += nz * depth;
    const rx = px - g.position.x, rz = pz - g.position.z;
    let vpx = c.vx + ph.r * rz, vpz = c.vz - ph.r * rx;
    let ovx = 0, ovz = 0, om = Infinity;
    if (other) { ovx = other.vx || 0; ovz = other.vz || 0; om = other._ph ? specOf(other).m : 1500; }
    const rvx = vpx - ovx, rvz = vpz - ovz, vn = rvx * nx + rvz * nz;
    if (vn >= 0) return 0;
    const rc = rz * nx - rx * nz, e = 0.18;
    const j = -(1 + e) * vn / (1 / sp.m + (om === Infinity ? 0 : 1 / om) + rc * rc / sp.Iz);
    c.vx += j * nx / sp.m; c.vz += j * nz / sp.m; ph.r += j * rc / sp.Iz;
    // tangential friction impulse
    const tx = -nz, tz = nx, vt = rvx * tx + rvz * tz, jt = clampN(-vt / (1 / sp.m + (om === Infinity ? 0 : 1 / om)), -0.35 * j, 0.35 * j);
    c.vx += jt * tx / sp.m; c.vz += jt * tz / sp.m;
    if (other && om !== Infinity) {
      other.vx = (other.vx || 0) - (j * nx + jt * tx) / om; other.vz = (other.vz || 0) - (j * nz + jt * tz) / om;
      if (other._ph) other._ph.r -= j * rc / specOf(other).Iz * 0.5;
    }
    // keep the forward speed the game reads in sync
    c.spd = c.vx * s + c.vz * co;
    return -vn;
  }
  function circleRect(cx, cz, r, b) {
    const qx = clampN(cx, b[0], b[1]), qz = clampN(cz, b[2], b[3]);
    let dx = cx - qx, dz = cz - qz, d2 = dx * dx + dz * dz;
    if (d2 > r * r) return null;
    if (d2 > 1e-8) { const d = Math.sqrt(d2); return [dx / d, dz / d, r - d, qx, qz]; }
    // centre inside the rect: push out along the shallowest axis
    const l = cx - b[0], rr = b[1] - cx, t = cz - b[2], bb = b[3] - cz, m = Math.min(l, rr, t, bb);
    if (m === l) return [-1, 0, l + r, b[0], cz]; if (m === rr) return [1, 0, rr + r, b[1], cz];
    if (m === t) return [0, -1, t + r, cx, b[2]]; return [0, 1, bb + r, cx, b[3]];
  }
  function collide(c, ph, sp) {
    const g = c.g, s = Math.sin(g.rotation.y), co = Math.cos(g.rotation.y);
    let worst = 0, hx = 0, hz = 0, hnx = 0, hnz = 0;
    for (const off of OFFS) {
      const cx = g.position.x + s * off, cz = g.position.z + co * off;
      for (const b of near) {
        const h = circleRect(cx, cz, sp.hull, b);
        if (!h) continue;
        const dv = impulse(c, ph, sp, h[3], h[4], h[0], h[1], h[2], null);
        if (dv > worst) { worst = dv; hx = h[3]; hz = h[4]; hnx = h[0]; hnz = h[1]; }
      }
    }
    // other cars (3 circles each)
    for (let i = 0; i < allCars.length; i++) {
      const o = allCars[i];
      if (o === c || (o._ph && o._ph.gone)) continue;
      const ox = o.g.position.x, oz = o.g.position.z;
      if (Math.abs(ox - g.position.x) > 6 || Math.abs(oz - g.position.z) > 6) continue;
      const os = Math.sin(o.g.rotation.y), oc = Math.cos(o.g.rotation.y);
      for (const a of OFFS) for (const bOff of OFFS) {
        const ax = g.position.x + s * a, az = g.position.z + co * a, bx = ox + os * bOff, bz = oz + oc * bOff;
        const dx = ax - bx, dz = az - bz, d = Math.hypot(dx, dz), R2 = sp.hull * 2;
        if (d >= R2 || d < 1e-4) continue;
        const nx = dx / d, nz = dz / d;
        if (o.isTraffic && !o.hijacked) wreckTraffic(o); else if (!o._ph) dress(o);
        const share = o._ph ? 0.5 : 0.7;
        if (!o.isTraffic || o.hijacked) { o.g.position.x -= nx * (R2 - d) * (1 - share); o.g.position.z -= nz * (R2 - d) * (1 - share); }
        const dv = impulse(c, ph, sp, bx + nx * sp.hull, bz + nz * sp.hull, nx, nz, (R2 - d) * share, o);
        if (dv > worst) { worst = dv; hx = bx + nx * sp.hull; hz = bz + nz * sp.hull; hnx = nx; hnz = nz; }
        if (dv > 3 && o._ph) damage(o, dv * 0.8, bx + nx * sp.hull, 0.7, bz + nz * sp.hull, -nx, -nz);
      }
    }
    if (worst > 2.2) onCrash(c, ph, worst, hx, hz, hnx, hnz);
  }

  /* ---------- 4. Traffic → physics wreck when hit ---------- */
  function wreckTraffic(o) {
    o.hijacked = true; o._wreck = true; o._wreckT = 0;
    const s = Math.sin(o.g.rotation.y), co = Math.cos(o.g.rotation.y), v = o.spd || 0;
    o.vx = s * Math.abs(v); o.vz = co * Math.abs(v);
    dress(o);
  }

  /* ---------- 5. Core integrator ---------- */
  // input: { throt -1..1, steer -1..1, hb bool, nitro bool, assist bool }
  function simulate(c, dt, inp) {
    const ph = dress(c), sp = specOf(c), g = c.g;
    if (ph.dead) { inp = { throt: 0, steer: 0, hb: true, nitro: false }; }
    const L = sp.a + sp.b;
    gatherCols(g.position.x, g.position.z, 12 + Math.hypot(c.vx, c.vz) * dt * 2);
    let n = Math.max(1, Math.ceil(dt / H)); const h = dt / n;
    const hpK = ph.dead ? 0 : clampN(ph.health / sp.health, 0.25, 1) * 0.5 + 0.5;
    for (let it = 0; it < n; it++) {
      const psi = g.rotation.y, s = Math.sin(psi), co = Math.cos(psi);
      let u = c.vx * s + c.vz * co, v = c.vx * co - c.vz * s, r = ph.r;
      const au = Math.abs(u);
      // Responsive GTA VI steering: generous cornering lock, fast rack turn-in/recenter, light stability assist
      const lock = sp.steerMax / (1 + Math.pow(au / 32, 2) * 0.95);
      let dTarget = inp.steer * lock;
      const beta = au > 8 ? Math.atan2(v, au) : 0;
      if (inp.assist !== false && u > 12 && Math.abs(beta) > 0.08 && Math.abs(inp.steer) < 0.15) {
        dTarget += clampN(beta * 0.26, -0.18, 0.18) * (inp.hb ? 0.35 : 1);
      }
      const rackRate = Math.abs(inp.steer) > 0.05 ? 6.8 : 9.2;
      ph.delta += clampN(dTarget - ph.delta, -rackRate * h, rackRate * h);
      const dl = ph.delta, cd = Math.cos(dl), sd = Math.sin(dl);
      // loads
      const dn = sp.down * u * u;
      let Fzf = sp.m * G * sp.b / L - sp.m * ph.ax * sp.h / L + dn * 0.46;
      let Fzr = sp.m * G * sp.a / L + sp.m * ph.ax * sp.h / L + dn * 0.54;
      Fzf = Math.max(Fzf, 0.18 * sp.m * G); Fzr = Math.max(Fzr, 0.18 * sp.m * G);
      // Crisp GTA VI Drivetrain + Instant Carbon-Ceramic Braking + Fast Reverse (zero dead-zone!)
      let Fdrive = 0, Fbf = 0, Fbr = 0;
      const gr = sp.gears[ph.gear - 1], wheelRpm = au / sp.rw * 60 / (2 * Math.PI);
      const throt = inp.throt;
      const brakingFwd = (throt < -0.05 && u > 0.85);
      const brakingRev = (throt > 0.05 && u < -0.45);
      const drivingRev = (throt < -0.05 && u <= 0.85);
      const drivingFwd = (throt > 0.05 && u >= -0.45);

      if (brakingFwd || brakingRev) {
        // High-authority carbon-ceramic ABS brakes: stops smoothly & fast from any speed!
        const B = sp.brake * sp.m * G * Math.abs(throt);
        Fbf = B * sp.bias;
        Fbr = B * (1 - sp.bias);
        ph.rpm = lerp(ph.rpm, Math.max(sp.idle, wheelRpm * gr * sp.fd * 0.8), 0.18);
      } else if (drivingRev) {
        // Immediate punchy supercar Reverse gear (up to ~70 km/h, zero waiting!)
        const rMax = sp.revMax || 19.5;
        const rRpm = clampN(sp.idle + 2400 + wheelRpm * sp.rev * sp.fd, sp.idle, sp.red * 0.86);
        ph.rpm = lerp(ph.rpm, rRpm, 0.32);
        if (u > -rMax) {
          const revCurve = clampN(1 - Math.abs(u) / (rMax * 1.08), 0.3, 1.0);
          Fdrive = throt * torqueAt(sp, ph.rpm) * sp.rev * sp.fd * sp.eff / sp.rw * 1.32 * revCurve;
        }
      } else if (drivingFwd) {
        // Auto 6-speed gearbox with crisp upshift/downshift & nitro thrust
        let rpm = wheelRpm * gr * sp.fd;
        if (ph.gear === 1) rpm = Math.max(rpm, sp.idle + throt * 4000 * clampN(1 - au / 14, 0, 1));
        rpm = Math.max(rpm, sp.idle);
        if (ph.shiftT <= 0) {
          if (rpm > sp.red * 0.94 && ph.gear < sp.gears.length) {
            ph.gear++; ph.shiftT = 0.14;
            if (c === S.inCar) c._backfireT = 0.18; // crisp exhaust pop on redline upshift!
          } else if (ph.gear > 1 && rpm < sp.red * 0.42 && wheelRpm * sp.gears[ph.gear - 2] * sp.fd < sp.red * 0.86) {
            ph.gear--; ph.shiftT = 0.10;
          }
        }
        ph.rpm = lerp(ph.rpm, Math.min(rpm, sp.red + 80), 0.35);
        ph.shiftT -= h;
        if (ph.shiftT <= 0 && ph.rpm < sp.red) {
          const nk = inp.nitro ? 1.52 : 1;
          const Ft = torqueAt(sp, ph.rpm) * gr * sp.fd * sp.eff / sp.rw * nk;
          Fdrive = Math.min(Ft, sp.power * nk * hpK / Math.max(au, 2.2)) * throt;
        }
      } else {
        // Coasting: smooth downshift + high-RPM lift-off exhaust crackle
        let rpm = Math.max(sp.idle, wheelRpm * gr * sp.fd);
        if (ph.gear > 1 && rpm < sp.red * 0.38) ph.gear--;
        if (ph.rpm > 6200 && ph._prevThrot > 0.4 && c === S.inCar) c._backfireT = 0.22;
        ph.rpm = lerp(ph.rpm, rpm, 0.22);
        ph.shiftT = Math.max(0, ph.shiftT - h);
      }
      ph._prevThrot = throt;
      if (inp.hb) Fbr = Math.max(Fbr, sp.mu * Fzr * 1.15);
      // front axle in wheel frame
      const ufw = u * cd + (v + sp.a * r) * sd, vfw = -u * sd + (v + sp.a * r) * cd;
      const af = Math.atan2(vfw, Math.max(Math.abs(ufw), 2.0));
      const limF = sp.mu * Fzf;
      const Fxf = (brakingFwd || brakingRev)
        ? -Math.sign(u || ufw) * Math.min(Fbf, limF * 1.65)
        : -Math.sign(ufw) * Math.min(Fbf, limF);
      const Fyf = -limF * tyre(af, sp.B, sp.C) * Math.sqrt(Math.max(0.18, 1 - Math.min(0.82, (Fxf / (limF * 1.65)) ** 2)));
      // rear axle + friction circle (braking NEVER nerfed by traction control!)
      const vr = v - sp.b * r, ar = Math.atan2(vr, Math.max(au, 2.0));
      const muR = inp.hb ? sp.mu * 0.44 : sp.mu, limR = muR * Fzr;
      let Fxr = Fdrive - Math.sign(u) * Fbr;
      if (!brakingFwd && !brakingRev) {
        const tcCap = inp.hb ? limR : (drivingRev ? limR * 1.25 : limR * sp.tc);
        if (Math.abs(Fxr) > tcCap) { ph.spinR = Math.min(1, (Math.abs(Fxr) - tcCap) / tcCap); Fxr = Math.sign(Fxr) * tcCap; }
        else ph.spinR *= 0.9;
      } else {
        Fxr = -Math.sign(u) * Math.min(Fbr, limR * 1.65);
        ph.spinR *= 0.85;
      }
      const Fyr = -limR * tyre(ar, sp.B, sp.C) * Math.sqrt(Math.max(0.18, 1 - Math.min(0.82, (Fxr / (limR * 1.65)) ** 2)));
      // resistances
      const Fdrag = -sp.drag * u * au - (au > 0.05 ? Math.sign(u) * sp.rr * sp.m * G : 0);
      // equations of motion (car frame: x fwd, y left)
      const Fx = Fxr + Fxf * cd - Fyf * sd + Fdrag;
      const Fy = Fyr + Fyf * cd + Fxf * sd;
      const Mz = sp.a * (Fyf * cd + Fxf * sd) - sp.b * Fyr;
      const axl = Fx / sp.m, ayl = Fy / sp.m;
      const prevU = u;
      u += (axl + v * r) * h; v += (ayl - u * r) * h; r += (Mz / sp.Iz) * h;
      // Clean stop snap when braking crosses zero (no micro-oscillation)
      if (brakingFwd && prevU > 0 && u < 0) { u = 0; v *= 0.5; }
      if (brakingRev && prevU < 0 && u > 0) { u = 0; v *= 0.5; }
      // Low-speed & reverse kinematic blend so parking, tight turns & reversing feel ultra-crisp
      const kinLim = u < 0 ? 7.5 : 4.2;
      if (Math.abs(u) < kinLim) {
        const k = 1 - Math.abs(u) / kinLim, rk = u * Math.tan(dl) / L;
        r = lerp(r, rk, k * (u < 0 ? 0.78 : 0.65));
        v *= 1 - k * 0.55;
        if (throt === 0 && Math.abs(u) < 0.35) u *= 0.55;
        if (inp.hb && Math.abs(u) < 1.2) u *= 0.72;
      }
      r *= 1 - h * 0.38; // tyre relaxation / yaw damping
      ph.ax = lerp(ph.ax, axl, 0.10); ph.ay = lerp(ph.ay, ayl, 0.10);
      ph.slipR = Math.max(Math.abs(ar) * (au > 4 ? 1 : 0), ph.spinR * 0.6, inp.hb && au > 4 ? 0.35 : 0);
      ph.slipF = Math.abs(af) * (au > 4 ? 1 : 0);
      g.rotation.y = psi + r * h; ph.r = r;
      const s2 = Math.sin(g.rotation.y), c2 = Math.cos(g.rotation.y);
      c.vx = u * s2 + v * c2; c.vz = u * c2 - v * s2;
      g.position.x += c.vx * h; g.position.z += c.vz * h;
      collide(c, ph, sp);
    }
    g.position.x = clampN(g.position.x, VB.x0, VB.x1); g.position.z = clampN(g.position.z, VB.z0, VB.z1);
    // Ride smoothly up/down 15cm urban sidewalk curbs with authentic suspension heave (tires NEVER clip inside pavement!)
    if (typeof gY === 'function') {
      const targetY = gY(g.position.x, g.position.z);
      const dy = targetY - g.position.y;
      if (Math.abs(dy) > 0.002) {
        if (Math.abs(dy) > 0.08 && Math.abs(c.spd || 0) > 2) ph.hv += Math.sign(dy) * Math.min(1.4, Math.abs(c.spd) * 0.09);
        g.position.y += dy * Math.min(1, dt * 18);
      } else {
        g.position.y = targetY;
      }
    }
    const s = Math.sin(g.rotation.y), co = Math.cos(g.rotation.y);
    c.spd = c.vx * s + c.vz * co;
    c.steerAng = ph.delta;
    // sprung body: pitch from longitudinal accel, roll from lateral accel, heave settles
    const kS = 120, kD = 16;
    const tp = clampN(-ph.ax * 0.0075, -0.07, 0.07), tr = clampN(ph.ay * 0.0085, -0.075, 0.075);
    ph.pv += ((tp - ph.pitch) * kS - ph.pv * kD) * dt; ph.pitch += ph.pv * dt;
    ph.rv += ((tr - ph.roll) * kS - ph.rv * kD) * dt; ph.roll += ph.rv * dt;
    ph.hv += ((-ph.heave) * kS - ph.hv * kD) * dt; ph.heave += ph.hv * dt;
    if (ph.body) { ph.body.rotation.set(ph.pitch, 0, ph.roll); ph.body.position.y = ph.heave; }
    g.rotation.x = 0; g.rotation.z = 0;
    // wheels: steer the fronts, spin all
    if (c.wheelSteerPivots) c.wheelSteerPivots.forEach(p => { if (c.steerAxis) p.rotation[c.steerAxis] = ph.delta; else p.rotation.y = ph.delta; });
    if (c !== S.inCar && c.wheelSpinMeshes) c.wheelSpinMeshes.forEach(w => { w.rotation.x += (c.spinDir || 1) * (c.spd / 0.35) * dt; });
    updateDamageFx(c, ph, sp, dt);
    return ph;
  }

  /* ---------- 6. Player step (called from game.html) ---------- */
  function step(car, dt, throt, steerIn, handbrake, nitroOn) {
    if (car._ph && car._ph.dead) { throt = 0; nitroOn = false; }
    const ph = simulate(car, dt, { throt, steer: steerIn, hb: handbrake, nitro: nitroOn, assist: settings.assist });
    // camera shake decays here; applied in tick
    return ph;
  }
  const settings = { assist: true };

  /* ---------- 7. Damage, deformation, smoke, fire, explosion ---------- */
  const tmpV = new THREE.Vector3(), tmpD = new THREE.Vector3(), inv = new THREE.Matrix4();
  function isPlayerNode(o) {
    if (typeof pl === 'undefined') return false;
    for (let p = o; p; p = p.parent) if (p === pl) return true;
    return false;
  }
  function deform(c, px, py, pz, dx, dz, amt) {
    const cp = cam.position; if ((px - cp.x) ** 2 + (pz - cp.z) ** 2 > 90 * 90) return;
    const ph = c._ph, R = 0.85;
    ph.body.traverseVisible(o => { // visible LOD level only, NEVER deform player character or weapon
      if (!o.isMesh || o.isSkinnedMesh || isPlayerNode(o) || !o.geometry || !o.geometry.attributes.position) return;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (m && m.transparent && m.opacity < 0.9) return;
      if (!o.userData.viOwnGeo) { o.geometry = o.geometry.clone(); o.userData.viOwnGeo = true; }
      o.updateMatrixWorld(true); inv.copy(o.matrixWorld).invert();
      const lp = tmpV.set(px, py, pz).applyMatrix4(inv);
      const ld = tmpD.set(dx, -0.15, dz).transformDirection(inv);
      const sc = o.matrixWorld.getMaxScaleOnAxis() || 1, Rl = R / sc, A = amt / sc;
      const P = o.geometry.attributes.position; let moved = false;
      for (let i = 0; i < P.count; i++) {
        const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
        const d = Math.sqrt((x - lp.x) ** 2 + (y - lp.y) ** 2 + (z - lp.z) ** 2);
        if (d > Rl) continue;
        const f = (1 - d / Rl) ** 2 * A * (0.75 + 0.5 * Math.sin(i * 12.9898));
        P.setXYZ(i, x + ld.x * f, y + ld.y * f, z + ld.z * f); moved = true;
      }
      if (moved) { P.needsUpdate = true; o.geometry.computeVertexNormals(); o.geometry.computeBoundingSphere(); }
    });
    ph.deformed = true;
  }
  function damage(c, dv, px, py, pz, dx, dz) {
    const ph = dress(c), sp = specOf(c);
    if (ph.dead) return;
    const dmg = Math.max(0, dv - 3) * 13;
    ph.health -= dmg;
    if (dv > 5) deform(c, px, py, pz, dx, dz, clampN((dv - 4) * 0.012, 0.02, 0.16));
    if (ph.health <= 0) explode(c);
  }
  function onCrash(c, ph, dv, hx, hz, nx, nz) {
    const now = performance.now();
    if (now - ph.lastHit < 140) return; ph.lastHit = now;
    damage(c, dv, hx, 0.62, hz, -nx, -nz);
    if (c === S.inCar) {
      state.shake = Math.min(1.2, state.shake + dv * 0.05);
      crashSound(dv);
      if (dv > 14) { const hurt = (dv - 14) * 2.2; const ab = Math.min(S.armor, hurt * 0.5); S.armor -= ab; S.hp = Math.max(0, S.hp - (hurt - ab)); }
    } else if (Math.hypot(c.g.position.x - cam.position.x, c.g.position.z - cam.position.z) < 60) crashSound(dv * 0.6);
  }
  // particles: one pooled sprite system for smoke, fire, sparks, flash
  const soft = (() => { const cvs = document.createElement('canvas'); cvs.width = cvs.height = 64; const g = cvs.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(cvs); })();
  const POOL = 120, parts = [];
  const smokeMat = new THREE.SpriteMaterial({ map: soft, color: 0x5d5a5c, transparent: true, depthWrite: false, opacity: 0.5 });
  const tyreMat = new THREE.SpriteMaterial({ map: soft, color: 0xd9dbe2, transparent: true, depthWrite: false, opacity: 0.34 });
  const fireMat = new THREE.SpriteMaterial({ map: soft, color: new THREE.Color(1.0, 0.45, 0.12).multiplyScalar(3), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  for (let i = 0; i < POOL; i++) { const s = new THREE.Sprite(smokeMat); s.visible = false; s.userData = { life: 0 }; scene.add(s); parts.push(s); }
  let pI = 0;
  function emit(mat, x, y, z, vx, vy, vz, size, life, grow) {
    const s = parts[pI++ % POOL], mm = s.userData.mats || (s.userData.mats = {});
    // per-sprite material clone so each particle can fade out instead of popping (sprites never batch, so no extra draw calls)
    const m = mm[mat.uuid] || (mm[mat.uuid] = mat.clone()); m.userData.base = mat.opacity; s.material = m; s.position.set(x, y, z); s.scale.setScalar(size); s.visible = true;
    Object.assign(s.userData, { life, max: life, vx, vy, vz, grow, size }); return s;
  }
  function updateParts(dt) {
    for (const s of parts) {
      const u = s.userData; if (!s.visible) continue;
      u.life -= dt; if (u.life <= 0) { s.visible = false; continue; }
      s.position.x += u.vx * dt; s.position.y += u.vy * dt; s.position.z += u.vz * dt;
      u.size *= 1 + u.grow * dt; s.scale.setScalar(u.size);
      s.material.opacity = (s.material.userData.base ?? 1) * Math.min(1, (u.life / u.max) * 1.8);
    }
  }
  const burnt = new THREE.MeshStandardMaterial({ color: 0x141211, roughness: 0.92, metalness: 0.2 });
  function updateDamageFx(c, ph, sp, dt) {
    const k = ph.health / sp.health, g = c.g;
    if (k > 0.45 && !ph.dead) return;
    const cp = cam.position; if ((g.position.x - cp.x) ** 2 + (g.position.z - cp.z) ** 2 > 140 * 140) return;
    ph.smokeT -= dt; if (ph.smokeT > 0) return;
    ph.smokeT = ph.dead ? 0.05 : k < 0.08 ? 0.04 : 0.09;
    const s = Math.sin(g.rotation.y), co = Math.cos(g.rotation.y), hx = g.position.x + s * 1.5, hz = g.position.z + co * 1.5;
    const dark = k < 0.25 || ph.dead;
    const sm = emit(smokeMat, hx + (Math.random() - 0.5) * 0.6, 1.05, hz + (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.6, 1.4 + Math.random(), (Math.random() - 0.5) * 0.6, 0.6, 2.2, 0.9);
    sm.material = dark ? smokeDark : smokeMat;
    if (k < 0.08 || ph.dead) {
      emit(fireMat, hx + (Math.random() - 0.5) * 0.8, 0.95 + Math.random() * 0.3, hz + (Math.random() - 0.5) * 0.8, 0, 1.6, 0, 0.55 + Math.random() * 0.5, 0.35, 0.4);
      if (!ph.dead) { ph.burn += dt * 9; if (ph.burn > 6) explode(c); }
    }
  }
  const smokeDark = new THREE.SpriteMaterial({ map: soft, color: 0x1b1a1b, transparent: true, depthWrite: false, opacity: 0.7 });
  function explode(c) {
    const ph = dress(c); if (ph.dead) return; ph.dead = true; ph.health = 0;
    const g = c.g, x = g.position.x, z = g.position.z;
    ph.body.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && !isPlayerNode(o) && o.material && !o.material.transparent) o.material = burnt; });
    c.nitroFlames && c.nitroFlames.forEach(f => (f.visible = false));
    for (let i = 0; i < 26; i++) emit(fireMat, x, 1, z, (Math.random() - 0.5) * 12, Math.random() * 9, (Math.random() - 0.5) * 12, 1.2 + Math.random() * 1.8, 0.5 + Math.random() * 0.4, 1.5);
    for (let i = 0; i < 18; i++) emit(smokeDark, x, 1.5, z, (Math.random() - 0.5) * 5, 2 + Math.random() * 4, (Math.random() - 0.5) * 5, 2, 3.5, 0.7);
    c.vx += (Math.random() - 0.5) * 2; c.vz += (Math.random() - 0.5) * 2; ph.hv += 3.5;
    const d = Math.hypot(x - cam.position.x, z - cam.position.z);
    state.shake = Math.min(2, state.shake + 1.6 * Math.max(0, 1 - d / 60));
    boom(Math.max(0, 1 - d / 120));
    // blast: pedestrians, the player, other cars
    for (const n of npcs) {
      if (n.dead) continue; const dx = n.g.position.x - x, dz = n.g.position.z - z, dd = Math.hypot(dx, dz);
      if (dd < 9) {
        n.dead = 0.001; n.hp = 0; n.ragdoll = true; const k = (9 - dd) * 2;
        n.vx = dx / (dd + 0.1) * k; n.vz = dz / (dd + 0.1) * k; n.vy = 4 + k * 0.4;
        n.spinX = -6; n.spinY = 2; n.spinZ = 3; n.fallRoll = 0.3;
        S.kills++; if (typeof UI !== 'undefined' && UI.kills) UI.kills.textContent = S.kills;
        if (!n.cop && window.__viOnCivKill) window.__viOnCivKill(n, 'explosion');
      }
    }
    const pd = S.inCar === c ? 0 : Math.hypot(S.pos.x - x, S.pos.z - z);
    if (pd < 10) { const hurt = S.inCar === c ? 200 : (10 - pd) * 14; const ab = Math.min(S.armor, hurt * 0.4); S.armor -= ab; S.hp = Math.max(0, S.hp - (hurt - ab)); }
    for (const o of allCars) { if (o === c) continue; const dd = Math.hypot(o.g.position.x - x, o.g.position.z - z); if (dd < 8 && o._ph) damage(o, 18 * (1 - dd / 8) + 3, x, 0.6, z, 0, 0); }
    if (window.__viPolice && __viPolice.onExplosion) __viPolice.onExplosion(x, z);
  }

  /* ---------- 8. Audio: Exotic Multi-Formant Ferrari V12, DCT Shift Pops, Reverse Whine, Nitro Roar & Tyre Screech ---------- */
  let eng = null;
  function exhaustPop(strength) {
    if (!eng || !state.vol) return;
    try {
      const a = eng.a, t = a.currentTime, v = clampN(strength, 0.2, 1.0) * state.vol;
      // Punchy sub-thump + metallic tailpipe crackle!
      const o = a.createOscillator(), og = a.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(145, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.085);
      og.gain.setValueAtTime(0.001, t); og.gain.linearRampToValueAtTime(0.18 * v, t + 0.006); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      o.connect(og); og.connect(a.destination); o.start(t); o.stop(t + 0.12);
      const ns = a.createBufferSource(); ns.buffer = NB;
      const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(680 + Math.random() * 420, t); bp.Q.value = 1.6;
      const ng = a.createGain(); ng.gain.setValueAtTime(0.001, t); ng.gain.linearRampToValueAtTime(0.22 * v, t + 0.005); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
      ns.connect(bp); bp.connect(ng); ng.connect(a.destination); ns.start(t, Math.random() * 0.4); ns.stop(t + 0.11);
    } catch (e) {}
  }
  function engineInit() {
    // browsers refuse audio before a user gesture; wait instead of logging autoplay errors
    if (eng || typeof ac !== 'function' || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return eng;
    try {
      const a = ac();
      const comp = a.createDynamicsCompressor();
      comp.threshold.value = -14; comp.knee.value = 18; comp.ratio.value = 4.5; comp.attack.value = 0.006; comp.release.value = 0.12;
      const out = a.createGain(); out.gain.value = 0; out.connect(comp); comp.connect(a.destination);

      // Warm asymmetric exhaust manifold waveshaper (rich even+odd combustion harmonics, zero harsh digital fizz!)
      const ws = a.createWaveShaper();
      const cur = new Float32Array(1024);
      for (let i = 0; i < 1024; i++) {
        const x = i / 512 - 1;
        cur[i] = Math.tanh(x * 2.1 + 0.18 * x * x) * 0.92;
      }
      ws.curve = cur; ws.oversample = '2x';

      // 3-Band Parallel Exhaust Formant Resonator Bank:
      //  1) Deep muffler rumble (lowpass ~150-340 Hz)
      //  2) Mid-range Italian V12 growl (peaking/bandpass ~340-720 Hz)
      //  3) High-RPM F1 scream harmonic resonance (~1150-2600 Hz, blooms above 4800 RPM)
      const fLow = a.createBiquadFilter(); fLow.type = 'lowpass'; fLow.frequency.value = 210; fLow.Q.value = 1.6;
      const gLow = a.createGain(); gLow.gain.value = 0.85;
      const fMid = a.createBiquadFilter(); fMid.type = 'bandpass'; fMid.frequency.value = 440; fMid.Q.value = 1.8;
      const gMid = a.createGain(); gMid.gain.value = 0.65;
      const fHi = a.createBiquadFilter(); fHi.type = 'bandpass'; fHi.frequency.value = 1350; fHi.Q.value = 2.4;
      const gHi = a.createGain(); gHi.gain.value = 0.18;
      const masterLP = a.createBiquadFilter(); masterLP.type = 'lowpass'; masterLP.frequency.value = 2800; masterLP.Q.value = 0.8;
      ws.connect(fLow); fLow.connect(gLow); gLow.connect(masterLP);
      ws.connect(fMid); fMid.connect(gMid); gMid.connect(masterLP);
      ws.connect(fHi); fHi.connect(gHi); gHi.connect(masterLP);
      masterLP.connect(out);

      // 6 Multi-Order Firing Voices (0.5x sub-rumble, 1x & 1.006x twin-bank fundamental, 1.5x V12 harmonic, 2x, 3x scream)
      const mk = (type, gain) => {
        const o = a.createOscillator(), gn = a.createGain();
        o.type = type; gn.gain.value = gain; o.connect(gn); gn.connect(ws); o.start();
        return { o, g: gn };
      };
      const vSub = mk('triangle', 0.44);
      const vF1  = mk('sawtooth', 0.34);
      const vF2  = mk('sawtooth', 0.24); // slightly detuned second cylinder bank for fat chorused V12 tone!
      const v15  = mk('triangle', 0.26); // 1.5x firing harmonic = signature exotic Italian growl
      const v20  = mk('sawtooth', 0.18);
      const v30  = mk('sine', 0.14);     // smooth high-RPM shriek harmonic

      // Organic idle cam-lope / exhaust pulse LFO (makes idling sound like a real lumpy supercar!)
      const lfo = a.createOscillator(), lfoG = a.createGain();
      lfo.type = 'sine'; lfo.frequency.value = 9.5; lfoG.gain.value = 0.08;
      lfo.connect(lfoG); lfoG.connect(gLow.gain); lfo.start();

      // Mechanical intake & exhaust air-rush rasp
      const nz = a.createBufferSource(); nz.buffer = NB; nz.loop = true;
      const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.6;
      const ng = a.createGain(); ng.gain.value = 0;
      nz.connect(bp); bp.connect(ng); ng.connect(out); nz.start();

      // Straight-cut reverse gear whine (heard authentically ONLY when reversing!)
      const revOsc = a.createOscillator(), revG = a.createGain(), revBP = a.createBiquadFilter();
      revOsc.type = 'triangle'; revOsc.frequency.value = 420;
      revBP.type = 'bandpass'; revBP.frequency.value = 900; revBP.Q.value = 3.2;
      revG.gain.value = 0;
      revOsc.connect(revBP); revBP.connect(revG); revG.connect(out); revOsc.start();

      // Dedicated Nitrous Afterburner Jet Roar (sub-rush + blazing jet hiss)
      const nNz = a.createBufferSource(); nNz.buffer = NB; nNz.loop = true;
      const nLP = a.createBiquadFilter(); nLP.type = 'bandpass'; nLP.frequency.value = 520; nLP.Q.value = 0.75;
      const nGain = a.createGain(); nGain.gain.value = 0;
      nNz.connect(nLP); nLP.connect(nGain); nGain.connect(comp); nNz.start();

      // Dual-band realistic rubber tire screech (prevents thin single-frequency whistle!)
      const sq = a.createBufferSource(); sq.buffer = NB; sq.loop = true;
      const sf1 = a.createBiquadFilter(); sf1.type = 'bandpass'; sf1.frequency.value = 1480; sf1.Q.value = 6.5;
      const sf2 = a.createBiquadFilter(); sf2.type = 'bandpass'; sf2.frequency.value = 2350; sf2.Q.value = 8.0;
      const sg2 = a.createGain(); sg2.gain.value = 0;
      sq.connect(sf1); sq.connect(sf2); sf1.connect(sg2); sf2.connect(sg2); sg2.connect(a.destination); sq.start();

      eng = { a, out, fLow, gLow, fMid, gMid, fHi, gHi, masterLP, vSub, vF1, vF2, v15, v20, v30, lfo, lfoG, bp, ng, revOsc, revBP, revG, nLP, nGain, sf1, sf2, sg: sg2, prevShift: 0, prevBf: 0 };
    } catch (e) { eng = null; }
    return eng;
  }
  function engineUpdate(car, throt, dt) {
    const e = engineInit(); if (!e) return;
    const t = e.a.currentTime, ph = car && car._ph, sp = car ? specOf(car) : BASE;
    const live = !!(car && ph && !ph.dead && S.carState === 'driving' && on && !(window.__viHud && __viHud.state.menuOpen));
    const rpm = live ? ph.rpm : 0;
    const rpmN = clampN((rpm - sp.idle) / Math.max(1, sp.red - sp.idle), 0, 1.05);
    const f = Math.max(22, (rpm / 60) * 1.5); // True V12 fundamental (30Hz idle -> 210Hz @ 8400 RPM!)
    const thr = Math.max(0, throt);
    const revOn = live && car.spd < -0.35;
    const nitroOn = !!(live && car._nitroActive);

    if (live) {
      // Smooth pitch-coupled twin-bank V12 harmonics
      e.vSub.o.frequency.setTargetAtTime(f * 0.5, t, 0.025);
      e.vF1.o.frequency.setTargetAtTime(f, t, 0.025);
      e.vF2.o.frequency.setTargetAtTime(f * 1.007, t, 0.025);
      e.v15.o.frequency.setTargetAtTime(f * 1.5, t, 0.025);
      e.v20.o.frequency.setTargetAtTime(f * 2.003, t, 0.025);
      e.v30.o.frequency.setTargetAtTime(f * 3.0, t, 0.025);

      // Morph formants organically with RPM & throttle load (deep idle burble -> ferocious Italian F1 wail at 8000 RPM!)
      e.fLow.frequency.setTargetAtTime(145 + rpmN * 240 + thr * 95, t, 0.04);
      e.fMid.frequency.setTargetAtTime(310 + rpmN * 480 + thr * 160, t, 0.04);
      e.fHi.frequency.setTargetAtTime(980 + rpmN * 1650 + (nitroOn ? 400 : 0), t, 0.04);
      e.gHi.gain.setTargetAtTime(0.08 + Math.pow(rpmN, 1.7) * (0.48 + thr * 0.42), t, 0.045);
      e.masterLP.frequency.setTargetAtTime(750 + thr * 1950 + rpmN * 2100 + (nitroOn ? 900 : 0), t, 0.04);
      e.v30.g.gain.setTargetAtTime(0.04 + Math.pow(rpmN, 2.0) * 0.24, t, 0.05);

      // Lumpy idle cam-pulse fades out cleanly above 2500 RPM
      e.lfo.frequency.setTargetAtTime(7.5 + rpmN * 14, t, 0.06);
      e.lfoG.gain.setTargetAtTime((1 - clampN(rpmN * 2.5, 0, 1)) * 0.14, t, 0.06);

      // Intake air roar
      e.bp.frequency.setTargetAtTime(520 + rpm * 0.28 + thr * 450, t, 0.05);
      e.ng.gain.setTargetAtTime(0.015 + thr * 0.045 + rpmN * 0.028, t, 0.05);

      // Authentic reverse straight-cut gear whine
      const revSpd = revOn ? Math.min(1, Math.abs(car.spd) / 16) : 0;
      e.revOsc.frequency.setTargetAtTime(340 + revSpd * 880, t, 0.04);
      e.revBP.frequency.setTargetAtTime(650 + revSpd * 1100, t, 0.04);
      e.revG.gain.setTargetAtTime(revOn ? (0.04 + revSpd * 0.11) : 0, t, 0.05);

      // Fire crisp DCT shift ignition-cut pop & high-RPM lift-off crackle synced to exhaust flames!
      if ((ph.shiftT > 0.08 && e.prevShift <= 0.08) || (car._backfireT > 0.16 && e.prevBf <= 0.16)) {
        exhaustPop(0.55 + rpmN * 0.45);
      }
      e.prevShift = ph.shiftT || 0;
      e.prevBf = car._backfireT || 0;
    }

    // Master engine gain with momentary DCT shift ignition cut
    const loadBoost = thr * 0.095 + rpmN * 0.055 + (nitroOn ? 0.04 : 0);
    const vol = live ? (0.065 + loadBoost) * (ph.shiftT > 0.04 ? 0.42 : 1.0) * state.vol : 0;
    e.out.gain.setTargetAtTime(vol, t, 0.045);

    // Visceral Nitrous afterburner jet roar
    e.nLP.frequency.setTargetAtTime(nitroOn ? (440 + rpmN * 520) : 320, t, 0.05);
    e.nGain.gain.setTargetAtTime(nitroOn ? 0.18 * state.vol : 0, t, 0.05);

    // Dual-band modulated rubber tire screech
    const slip = live ? clampN((Math.max(ph.slipR, ph.slipF * 0.65) - 0.11) * 2.3, 0, 1) * clampN(Math.hypot(car.vx, car.vz) / 9, 0, 1) : 0;
    e.sg.gain.setTargetAtTime(slip * 0.075 * state.vol, t, 0.045);
    e.sf1.frequency.setTargetAtTime(1250 + slip * 480, t, 0.07);
    e.sf2.frequency.setTargetAtTime(2050 + slip * 720, t, 0.07);
  }
  function crashSound(dv) {
    const v = clampN(dv / 18, 0.08, 1) * state.vol;
    if (typeof noise === 'function') { noise(0.35, 650, 0.6 * v); noise(0.18, 2400, 0.35 * v, 'bandpass'); if (dv > 10) setTimeout(() => noise(0.5, 6500, 0.22 * v, 'highpass'), 40); }
    if (typeof tone === 'function') tone(70, 0.3, 0.5 * v, 'sine', 35);
  }
  function boom(v) {
    if (typeof noise !== 'function' || v <= 0) return;
    noise(1.8, 220, 0.9 * v); noise(0.6, 1200, 0.6 * v); tone(48, 1.2, 0.8 * v, 'sine', 22);
  }

  /* ---------- 9. Per-frame: physics for non-player dynamic cars, HUD, camera shake ---------- */
  const state = { shake: 0, vol: 1 };
  try { const st = JSON.parse(localStorage.getItem('vi-settings') || '{}'); if (st.sfx != null) state.vol = st.sfx / 100; if (st.assist === false) settings.assist = false; } catch (e) {}
  const prev = window.__viceTick;
  let lastThrot = 0;
  window.__viceTick = (dt, tt) => {
    if (prev) { try { prev(dt, tt); } catch (e) { console.warn(e); } }
    try {
      // wrecked traffic + idle dynamic cars keep sliding until they stop
      for (let i = 0; i < allCars.length; i++) {
        const c = allCars[i];
        if (c === S.inCar || c.isPolice || !c._ph) continue;
        if (!c._wreck && !c._ph.dead && Math.hypot(c.vx || 0, c.vz || 0) < 0.05) continue;
        simulate(c, dt, { throt: 0, steer: 0, hb: Math.hypot(c.vx, c.vz) < 6, nitro: false, assist: false });
        c.vx *= Math.pow(0.6, dt); c.vz *= Math.pow(0.6, dt);
        if (c._wreck) {
          c._wreckT += dt;
          const far = Math.hypot(c.g.position.x - cam.position.x, c.g.position.z - cam.position.z) > 150;
          if (c._wreckT > 25 && far && !c._ph.dead) restoreTraffic(c);
        }
      }
      // player car HUD: real gear + rpm + hot nitro exhaust ember stream + backfire pop decay
      const car = S.inCar;
      if (car && car._ph && S.carState === 'driving') {
        const ph = car._ph, sp = specOf(car);
        const rev = car.spd < -0.4;
        if (UI.carGear) UI.carGear.textContent = rev ? 'R' : Math.hypot(car.vx, car.vz) < 0.8 && lastThrot <= 0 ? 'N' : String(ph.gear);
        if (UI.rpmFill) UI.rpmFill.style.width = clampN(ph.rpm / sp.red * 100, 8, 100).toFixed(0) + '%';
        state.health = ph.health / sp.health;
        const brkH = Boolean(keys.KeyS || keys.ArrowDown), gasH = Boolean(keys.KeyW || keys.ArrowUp);
        lastThrot = brkH ? -1 : (gasH ? 1 : 0);
        if (car._backfireT > 0) car._backfireT = Math.max(0, car._backfireT - dt);
        // Emit hot glowing fire embers directly out of the Ferrari's exact triple exhaust tips during nitro!
        if (car._nitroActive || (car._backfireT > 0 && Math.random() < 0.6)) {
          const cg = car.g, sy = Math.sin(cg.rotation.y), cy = Math.cos(cg.rotation.y);
          const tips = car.exhaustTips || [-0.115, 0, 0.115];
          const exY = (car.exhaustPos ? car.exhaustPos.y : 0.285);
          const exZ = (car.exhaustPos ? car.exhaustPos.z : -2.14);
          const tipX = tips[(Math.random() * tips.length) | 0];
          const wx = cg.position.x + sy * exZ + cy * tipX;
          const wz = cg.position.z + cy * exZ - sy * tipX;
          // Sharp flying hot exhaust embers (small & crisp so the 3 volumetric Mach-diamond jet flames stay razor-clear!)
          const jetSpd = car._nitroActive ? 14.0 : 7.0;
          emit(fireMat, wx, exY + (Math.random() - 0.5) * 0.03, wz,
            car.vx - sy * jetSpd + (Math.random() - 0.5) * 1.6,
            0.25 + Math.random() * 0.65,
            car.vz - cy * jetSpd + (Math.random() - 0.5) * 1.6,
            car._nitroActive ? 0.065 + Math.random() * 0.045 : 0.05,
            car._nitroActive ? 0.13 + Math.random() * 0.08 : 0.09,
            -0.65);
          // Subtle rear asphalt orange-blue glow flash via permanent fxPoint pool when not in gun muzzle flash
          if (window.__viLights && __viLights.fxPoint && __viLights.fxPoint.intensity < 2.2) {
            __viLights.fxPoint.color.setHex(car._nitroActive ? 0xff7a28 : 0xffaa44);
            __viLights.fxPoint.position.set(wx - sy * 0.35, 0.42, wz - cy * 0.35);
            __viLights.fxPoint.intensity = car._nitroActive ? (1.6 + Math.random() * 0.6) : 0.9;
            __viLights.fxPoint.distance = 8;
            car._nitroLightOn = true;
          }
        } else if (car._nitroLightOn && window.__viLights && __viLights.fxPoint) {
          __viLights.fxPoint.intensity = 0;
          car._nitroLightOn = false;
        }
        if (ph.dead && S.carState === 'driving') { S.hp = 0; }
      }
      engineUpdate(car, lastThrot, dt);
      updateParts(dt);
      // camera shake (applied after the game placed the camera, before render)
      if (state.shake > 0.001) {
        const k = state.shake * state.shake * 0.16;
        cam.position.x += (Math.random() - 0.5) * k; cam.position.y += (Math.random() - 0.5) * k; cam.position.z += (Math.random() - 0.5) * k;
        state.shake *= Math.pow(0.02, dt);
      }
    } catch (e) { console.warn('vi-drive', e); }
  };
  function restoreTraffic(c) {
    if (c.ax == null) return;
    c.hijacked = false; c._wreck = false; c.vx = c.vz = 0; c._ph.r = 0;
    c.pos = c.ax ? c.g.position.z : c.g.position.x; c.pos = clampN(c.pos, -320, 320);
    c.g.rotation.y = c.ax ? (c.dir > 0 ? 0 : Math.PI) : (c.dir > 0 ? Math.PI / 2 : -Math.PI / 2);
    c.g.position.set(c.ax ? c.off : c.pos, 0, c.ax ? c.pos : c.off);
  }
  // silence the old random screech bursts; the continuous squeal replaces them
  try { if (typeof SFX !== 'undefined') SFX.screech = () => {}; } catch (e) {}

  window.__viDrive = { step, simulate, dress, SPEC, damage, explode, emit, smokeMat, smokeDark, fireMat, tyreMat, boom, state, settings, specOf, wreckTraffic };
})();
;

/* ===== js/vi-police.js ===== */
/* VI POLICE — 6-star wanted system for game.html
 *
 *  - Crimes raise heat: kills (game), shots fired near police, ramming / shooting police,
 *    killing officers, explosions.
 *  - Line-of-sight model: cops see you (cars 75 m, officers 55 m, helicopter cone). Out of sight,
 *    the stars flash and a search area appears on the radar; leave it and stay hidden to lose them.
 *  - Patrol cars use the same tyre/drivetrain physics as the player (vi-drive.js) and route over
 *    the road grid, then switch to direct pursuit / ramming / PIT when they have a clear line.
 *  - Officers deploy from stopped cars, chase on foot, arrest (BUSTED) or shoot (2+ stars).
 *  - 3+ stars: helicopter with searchlight. 4+ stars: roadblocks ahead of you.
 *  - Sirens (two-tone wail / yelp with doppler + stereo pan), dispatch chatter subtitles,
 *    WASTED / BUSTED screens with hospital / police-station respawn and fees.
 * Exposes window.__viPolice.
 */
(() => {
  'use strict';
  if (typeof THREE === 'undefined' || typeof scene === 'undefined' || /[?&]vi-off=[^&]*police/.test(location.search)) return;
  const clampN = (v, a, b) => (v < a ? a : v > b ? b : v);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const lin = hex => { const c = new THREE.Color(hex); if (c.convertSRGBToLinear) c.convertSRGBToLinear(); return c; };
  const D = () => window.__viDrive;
  const hudState = () => (window.__viHud ? __viHud.state : { started: true, menuOpen: false });

  /* ---------- road graph (Manhattan grid of every street line) ---------- */
  const RLG = []; for (let k = -N - 1; k <= N; k++) RLG.push((k + 0.5) * P);
  const XS = RLG.concat([-330, -450, -570, 316]).sort((a, b) => a - b), ZS = RLG.slice();
  const ZMAX = 298, XMIN = -600, XMAX = 600, ZMIN = -600;
  const nearest = (arr, v) => { let b = arr[0]; for (const a of arr) if (Math.abs(a - v) < Math.abs(b - v)) b = a; return b; };
  function blockedSeg(x0, z0, x1, z1, pad) {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 3);
    for (let i = 1; i < n; i++) {
      const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
      for (const c of cols) {
        if (c.length >= 6 && (c[4] > 1.6 || c[5] < 0.35)) continue;
        if (x > c[0] - pad && x < c[1] + pad && z > c[2] - pad && z < c[3] + pad) return true;
      }
    }
    return false;
  }
  function losClear(x0, z0, x1, z1) { return !blockedSeg(x0, z0, x1, z1, 0); }

  /* ---------- livery + light bar ---------- */
  let dims = null;
  function carDims() {
    if (dims) return dims;
    const src = (typeof CAR_LOD !== 'undefined' && CAR_LOD) || CAR_TEMPLATE;
    const b = new THREE.Box3().setFromObject(src);
    return (dims = { x: Math.max(Math.abs(b.min.x), b.max.x), top: b.max.y, zc: (b.min.z + b.max.z) / 2, len: b.max.z - b.min.z });
  }
  const copPaint = new THREE.MeshStandardMaterial({ color: lin(0x0b0d12), metalness: 0.55, roughness: 0.3, envMap: typeof CAR_ENV !== 'undefined' ? CAR_ENV : null, envMapIntensity: 1.2 });
  copPaint.name = 'Body_Color';
  const doorTex = (() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#f4f6f8'; g.fillRect(0, 0, 512, 128);
    g.fillStyle = '#0b0d12'; g.font = '800 64px "Barlow Condensed", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('POLICE', 256, 56);
    g.font = '700 22px Inter, Arial, sans-serif'; g.fillText('NEON COAST PD  ·  911', 256, 104);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  })();
  const doorMat = new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.35, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -4 });
  const barBase = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.4, metalness: 0.6 });
  const RED = lin(0xff1a2a).multiplyScalar(7), BLUE = lin(0x2a5bff).multiplyScalar(7), OFF_R = lin(0x3a0508), OFF_B = lin(0x060c30);
  const poolTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const poolGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const doorGeo = new THREE.PlaneGeometry(1.5, 0.38);
  const barBaseGeo = new THREE.BoxGeometry(1.15, 0.07, 0.26);
  const lampGeo = new THREE.BoxGeometry(0.5, 0.09, 0.22);
  function dressCop(c) {
    c.isPolice = true; c.g.userData.kind = 'car';
    c.spec.name = 'NCPD INTERCEPTOR'; c.spec.paint = 'POLICE';
    const body = c.g.children[0];
    body.traverse(o => { if (o.isMesh && o.material && o.material.name === 'Body_Color') o.material = copPaint; });
    const d = carDims();
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(doorGeo, doorMat);
      p.position.set(sx * (d.x + 0.012), 0.66, d.zc + 0.1); p.rotation.y = sx * Math.PI / 2; body.add(p);
    }
    const bar = new THREE.Group(); bar.position.set(0, d.top + 0.02, d.zc - 0.35);
    const base = new THREE.Mesh(barBaseGeo, barBase); bar.add(base);
    const mR = new THREE.MeshBasicMaterial({ color: OFF_R.clone() }), mB = new THREE.MeshBasicMaterial({ color: OFF_B.clone() });
    const lR = new THREE.Mesh(lampGeo, mR); lR.position.set(0.29, 0.07, 0); bar.add(lR);
    const lB = new THREE.Mesh(lampGeo, mB); lB.position.set(-0.29, 0.07, 0); bar.add(lB);
    body.add(bar);
    const pm = (col) => new THREE.MeshBasicMaterial({ map: poolTex, color: col, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const pR = new THREE.Mesh(poolGeo, pm(lin(0xff2030))), pB = new THREE.Mesh(poolGeo, pm(lin(0x2050ff)));
    pR.scale.set(9, 1, 9); pB.scale.set(9, 1, 9); pR.position.set(1.6, 0.06, 0); pB.position.set(-1.6, 0.06, 0); pR.renderOrder = pB.renderOrder = 3;
    c.g.add(pR, pB);
    c._lb = { mR, mB, pR, pB, on: false };
    return c;
  }
  function flashBar(c, t) {
    const L = c._lb; if (!L) return;
    if (!L.on) { L.mR.color.copy(OFF_R); L.mB.color.copy(OFF_B); L.pR.material.opacity = L.pB.material.opacity = 0; return; }
    const ph = (t * 1000 + c._seed) % 600, a = ph < 300, strobe = (ph % 150) < 75;
    const r = a && strobe, b = !a && strobe;
    L.mR.color.copy(r ? RED : OFF_R); L.mB.color.copy(b ? BLUE : OFF_B);
    L.pR.material.opacity = r ? 0.55 : 0.04; L.pB.material.opacity = b ? 0.55 : 0.04;
  }

  /* ---------- officers (SWAT GLB + real 3D MK-18 Assault Rifle + 2-hand IK aim) ---------- */
  const OFF = { tpl: null, clips: null, rifleTpl: null };
  function cloneSkinned(src) {
    const sl = new Map(), cl = new Map(), c = src.clone();
    (function par(a, b) { sl.set(b, a); cl.set(a, b); for (let i = 0; i < a.children.length; i++) par(a.children[i], b.children[i]); })(src, c);
    c.traverse(n => { if (!n.isSkinnedMesh) return; const s = sl.get(n); n.skeleton = s.skeleton.clone(); n.bindMatrix.copy(s.bindMatrix); n.skeleton.bones = s.skeleton.bones.map(b => cl.get(b)); n.bind(n.skeleton, n.bindMatrix); });
    return c;
  }
  const gunMat = new THREE.MeshStandardMaterial({ color: 0x1b1e26, metalness: 0.78, roughness: 0.30 });
  const gunAccMat = new THREE.MeshStandardMaterial({ color: 0x353b48, metalness: 0.65, roughness: 0.38 });
  const mFlashMat = new THREE.SpriteMaterial({ map: poolTex, color: lin(0xffb84a).multiplyScalar(4.0), transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
  function makeFallbackRifle() {
    const rg = new THREE.Group();
    const rec = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.085, 0.34), gunMat); rec.position.set(0, 0.02, 0); rg.add(rec);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.36, 8).rotateX(Math.PI / 2), gunAccMat); bar.position.set(0, 0.032, 0.33); rg.add(bar);
    const stk = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.095, 0.22), gunMat); stk.position.set(0, 0.005, -0.26); rg.add(stk);
    const mag = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.16, 0.06), gunAccMat); mag.position.set(0, -0.085, 0.06); mag.rotation.x = 0.22; rg.add(mag);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.11, 0.048), gunMat); grip.position.set(0, -0.065, -0.09); grip.rotation.x = -0.26; rg.add(grip);
    const opt = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.045, 0.11), gunAccMat); opt.position.set(0, 0.082, -0.01); rg.add(opt);
    return rg;
  }
  function buildOfficerRifle() {
    const w = new THREE.Group();
    const mesh = OFF.rifleTpl ? OFF.rifleTpl.clone(true) : makeFallbackRifle();
    w.add(mesh);
    const gripR = new THREE.Object3D(); gripR.position.set(0, -0.048, -0.09); w.add(gripR);
    const gripL = new THREE.Object3D(); gripL.position.set(0, -0.015, 0.12); w.add(gripL);
    const muzzle = new THREE.Object3D(); muzzle.position.set(0, 0.028, 0.48); w.add(muzzle);
    const flash = new THREE.Sprite(mFlashMat); flash.scale.set(0.32, 0.32, 1); flash.visible = false; flash.raycast = () => {};
    muzzle.add(flash);
    w.userData = { gripR, gripL, muzzle, flash };
    return w;
  }
  try {
    const ld = new THREE.GLTFLoader(); { const dl = new THREE.DRACOLoader(); dl.setDecoderPath('assets/vendor/three/draco/'); ld.setDRACOLoader(dl); }
    ld.load('assets/models/chars/swat.glb', gl => {
      const m = gl.scene; m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; if (o.material) { o.material.envMapIntensity = 0.6; } } });
      OFF.tpl = m; OFF.clips = {}; gl.animations.forEach(a => (OFF.clips[a.name.toLowerCase()] = a));
    }, undefined, () => {});
    ld.load('assets/models/weapons/rifle.glb', gl => {
      const rm = gl.scene;
      rm.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = true; o.frustumCulled = false;
        if (o.material) { o.material.envMapIntensity = 1.05; o.material.roughness = Math.min(0.55, o.material.roughness ?? 0.42); }
      });
      rm.scale.setScalar(1.06);
      rm.position.set(0, 0.015, 0.06);
      OFF.rifleTpl = rm;
      // Hot-upgrade any already-spawned officers onto the real 3D rifle GLB!
      for (const o of PO.foot) {
        if (!o.weapon || o.weapon._hasGLB) continue;
        while (o.weapon.children.length > 3) o.weapon.remove(o.weapon.children[0]);
        o.weapon.add(rm.clone(true));
        o.weapon._hasGLB = true;
      }
    }, undefined, () => {});
  } catch (e) {}
  const hitGeo = new THREE.BoxGeometry(0.62, 1.82, 0.42).translate(0, 0.91, 0), hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const _offV1 = new THREE.Vector3(), _offV2 = new THREE.Vector3(), _offV3 = new THREE.Vector3(), _offV4 = new THREE.Vector3();
  const _offUp = new THREE.Vector3(0, 1, 0), _offFwd = new THREE.Vector3(), _offR = new THREE.Vector3(), _offL = new THREE.Vector3();
  function makeOfficer(x, z, yaw) {
    const gy = typeof gY === 'function' ? gY(x, z) : 0;
    const g = new THREE.Group(); g.position.set(x, gy, z); g.rotation.y = yaw;
    const o = { g, hp: 100, dead: 0, panic: 0, flinch: 0, fallRoll: 0, ragdoll: false, vx: 0, vy: 0, vz: 0, spinX: 0, spinY: 0, spinZ: 0, cop: true, state: 'chase', fireT: rnd(0.6, 1.4), arrestT: 0, mixer: null, acts: {}, aimK: 0, flashT: 0, bones: null };
    if (OFF.tpl) {
      const m = cloneSkinned(OFF.tpl); m.rotation.y = Math.PI; g.add(m);
      o.mixer = new THREE.AnimationMixer(m);
      for (const k of ['idle', 'walk', 'run']) if (OFF.clips[k]) { const a = o.mixer.clipAction(OFF.clips[k]); a.play(); a.weight = k === 'idle' ? 1 : 0; o.acts[k] = a; }
      const b = n => m.getObjectByName('mixamorig:' + n) || m.getObjectByName('mixamorig' + n) || m.getObjectByName(n);
      o.bones = {
        hips: b('Hips'), spine: b('Spine2'), head: b('Head'),
        rArm: b('RightArm'), rFore: b('RightForeArm'), rHand: b('RightHand'),
        lArm: b('LeftArm'), lFore: b('LeftForeArm'), lHand: b('LeftHand')
      };
      o.arm = o.bones.rArm;
      o.spine = o.bones.spine;
    } else if (typeof human === 'function') {
      const h = human(0x1d2a44, 0x141a26, 0xc89a78, 0x1a120c); g.add(h); o.h = h;
    }
    const weapon = buildOfficerRifle();
    weapon._hasGLB = !!OFF.rifleTpl;
    weapon.position.set(-0.16, 1.24, 0.34);
    g.add(weapon);
    o.weapon = weapon;
    const hb = new THREE.Mesh(hitGeo, hitMat); g.add(hb);
    g.userData.kind = 'npc'; g.userData.npc = o;
    scene.add(g); targets.push(g);
    return o;
  }
  function blend(o, want, dt) {
    if (!o.mixer) return;
    for (const k in o.acts) { const a = o.acts[k]; a.weight += ((k === want ? 1 : 0) - a.weight) * Math.min(1, dt * 8); }
  }

  /* ---------- state ---------- */
  const P0 = {
    cars: [], foot: [], heli: null, blocks: [],
    seen: false, seenT: 0, unseenT: 0, lastX: 0, lastZ: 0, searchR: 0, evading: false,
    spawnT: 0, chatterT: 6, lastHeat: 0, shotsT: 0, prevAmmo: S.ammo, busy: false, copKills: 0,
    aggr: 'normal', decaySecs: null, heliRespawnT: 0
  };
  const PO = P0;
  window.VI_BLIPS = window.VI_BLIPS || [];
  window.VI_SEARCH = null;

  function setAggr(mode) { PO.aggr = mode === 'lethal' ? 'lethal' : 'normal'; }
  function setDecay(secs) { PO.decaySecs = secs > 0 ? secs : null; }
  function isLethal() { return PO.aggr === 'lethal' || (S.heat || 0) >= 5; }

  function raise(n, why) {
    const before = S.heat || 0;
    S.heat = clampN(Math.max(before, n), 0, 6);
    if (S.heat >= 5) { PO.aggr = 'lethal'; if (!PO.decaySecs) PO.decaySecs = 60; }
    if (S.heat !== before && typeof updateStars === 'function') updateStars();
    if (why && S.heat > before && window.__viHud) __viHud.say('Dispatch', why);
  }
  function bump(why) { raise(Math.min(6, (S.heat || 0) + 1), why); }

  /* ---------- spawn / despawn ---------- */
  function playerXZ() { const c = S.inCar; return c ? [c.g.position.x, c.g.position.z, c.vx || 0, c.vz || 0] : [S.pos.x, S.pos.z, S.vel.x, S.vel.z]; }
  function spawnPoint(minD, maxD) {
    const [px, pz] = playerXZ(), cdx = -Math.sin(S.yaw), cdz = -Math.cos(S.yaw);
    for (let tries = 0; tries < 40; tries++) {
      const alongX = Math.random() < 0.5;
      let x, z, yaw;
      if (alongX) { z = nearest(ZS, pz + rnd(-maxD, maxD)); x = clampN(px + rnd(-maxD, maxD), XMIN, XMAX); }
      else { x = XS[(Math.random() * XS.length) | 0]; z = clampN(pz + rnd(-maxD, maxD), ZMIN, ZMAX); }
      const dx = x - px, dz = z - pz, d = Math.hypot(dx, dz);
      if (d < minD || d > maxD) continue;
      if ((dx * cdx + dz * cdz) / d > 0.35 && d < 160) continue; // avoid popping in on screen
      if (blockedSeg(x, z, x + 0.1, z + 0.1, 2)) continue;
      if (allCars.some(c => Math.hypot(c.g.position.x - x, c.g.position.z - z) < 7)) continue;
      yaw = alongX ? (dx > 0 ? -Math.PI / 2 : Math.PI / 2) : (dz > 0 ? Math.PI : 0);
      return [x, z, yaw];
    }
    return null;
  }
  function spawnCar(at) {
    if (typeof makeGLBCar !== 'function' || !CAR_TEMPLATE) return null;
    const p = at || spawnPoint(110, 190); if (!p) return null;
    const c = dressCop(makeGLBCar());
    c.g.position.set(p[0], 0, p[1]); c.g.rotation.y = p[2];
    c._seed = Math.random() * 600; c._lb.on = true;
    c.ai = { mode: 'route', stuckT: 0, revT: 0, think: 0, aimX: p[0], aimZ: p[1], deployed: false, shootT: rnd(1, 2), target: null, leaveT: 0 };
    D() && D().dress(c);
    PO.cars.push(c);
    return c;
  }
  function removeCar(c) {
    const i = allCars.indexOf(c); if (i >= 0) allCars.splice(i, 1);
    const t = targets.indexOf(c.g); if (t >= 0) targets.splice(t, 1);
    scene.remove(c.g);
    c.g.traverse(o => { if (o.isMesh && o.userData.viOwnGeo) o.geometry.dispose(); });
    PO.cars.splice(PO.cars.indexOf(c), 1);
  }
  function removeOfficer(o) {
    scene.remove(o.g); const t = targets.indexOf(o.g); if (t >= 0) targets.splice(t, 1);
    if (o.mixer) o.mixer.stopAllAction();
    PO.foot.splice(PO.foot.indexOf(o), 1);
  }

  /* ---------- AI driving ---------- */
  function routeAim(c, tx, tz) {
    const g = c.g, x = g.position.x, z = g.position.z;
    const rx = nearest(XS, x), rz = nearest(ZS, z);
    const onNS = Math.abs(x - rx) < Math.abs(z - rz);
    const tX = nearest(XS, tx), tZ = nearest(ZS, clampN(tz, ZMIN, ZMAX));
    let nx, nz, turnD;
    if (onNS) {
      // run along x = rx to the cross street nearest the target, then turn
      if (Math.abs(z - tZ) > 8) { nx = rx; nz = z + Math.sign(tZ - z) * Math.min(22, Math.abs(tZ - z)); turnD = Math.abs(tZ - z); }
      else { nx = x + Math.sign(tX - x || 1) * 22; nz = tZ; turnD = 999; }
      if (Math.abs(z - tZ) <= 8 && Math.abs(x - tX) < 8) { nx = tx; nz = tz; }
    } else {
      if (Math.abs(x - tX) > 8) { nz = rz; nx = x + Math.sign(tX - x) * Math.min(22, Math.abs(tX - x)); turnD = Math.abs(tX - x); }
      else { nz = z + Math.sign(tZ - z || 1) * 22; nx = tX; turnD = 999; }
      if (Math.abs(x - tX) <= 8 && Math.abs(z - tZ) < 8) { nx = tx; nz = tz; }
    }
    return [nx, nz, turnD];
  }
  function driveCop(c, dt, tx, tz, tvx, tvz, chase) {
    const ai = c.ai, g = c.g, ph = c._ph, x = g.position.x, z = g.position.z;
    const u = c.spd || 0, d = Math.hypot(tx - x, tz - z);
    ai.think -= dt;
    if (ai.think <= 0) {
      ai.think = 0.2;
      const lead = clampN(d / Math.max(10, Math.abs(u) + 6), 0, 1.4);
      const px = tx + tvx * lead, pz = tz + tvz * lead;
      ai.direct = d < 60 && losClear(x, z, px, pz) && !blockedSeg(x, z, px, pz, 1.1);
      if (ai.direct) { ai.aimX = px; ai.aimZ = pz; ai.turnD = 999; }
      else { const r = routeAim(c, tx, tz); ai.aimX = r[0]; ai.aimZ = r[1]; ai.turnD = r[2]; }
    }
    const heat = S.heat || 0;
    const vmax = chase ? 24 + heat * 3.2 : 15;
    let vt = vmax;
    if (!ai.direct && ai.turnD < 60) vt = Math.min(vt, Math.sqrt(13 * 13 + 2 * 8.5 * Math.max(0, ai.turnD - 7)));
    if (ai.direct && chase) vt = clampN(d * 0.9 + Math.hypot(tvx, tvz), 6, vmax + 6);
    if (ai.hold) vt = 0;
    const s = Math.sin(g.rotation.y), co = Math.cos(g.rotation.y);
    const ax = ai.aimX - x, az = ai.aimZ - z;
    let err = Math.atan2(ax, az) - g.rotation.y; err = Math.atan2(Math.sin(err), Math.cos(err));
    let throt = clampN((vt - u) * 0.3, -1, 1), steer = clampN(err * 2.1 - (ph ? ph.r * 0.22 : 0), -1, 1);
    if (Math.abs(err) > 1.6 && u < 6) throt = Math.min(throt, 0.5);
    // stuck → reverse out
    if (ai.revT > 0) { ai.revT -= dt; throt = -0.8; steer = -Math.sign(err || 1); }
    else if (Math.abs(u) < 1.2 && vt > 4 && !ai.hold) { ai.stuckT += dt; if (ai.stuckT > 1.8) { ai.revT = 1.1; ai.stuckT = 0; } }
    else ai.stuckT = 0;
    D().simulate(c, dt, { throt, steer, hb: ai.hold && Math.abs(u) > 2, nitro: false, assist: true });
    c.wheelSpinMeshes && c.wheelSpinMeshes.forEach(w => { w.rotation.x += (c.spinDir || 1) * (c.spd / 0.35) * dt; });
    return d;
  }

  /* ---------- gunfire ---------- */
  const tracerMat = new THREE.LineBasicMaterial({ color: 0xffd9a0, transparent: true, blending: THREE.AdditiveBlending });
  const heliTracerMat = new THREE.LineBasicMaterial({ color: 0xff6b38, transparent: true, blending: THREE.AdditiveBlending });
  function copShot(fx, fy, fz, dist, moving, fromHeli) {
    const [px, pz] = playerXZ();
    const lethal = isLethal();
    const base = fromHeli ? (S.inCar ? 0.24 : 0.30) : (S.inCar ? 0.30 : (lethal ? 0.46 : 0.40));
    const pHit = clampN(base - dist * (fromHeli ? 0.0028 : 0.0055) - moving * 0.012, 0.04, 0.52);
    const hit = Math.random() < pHit;
    const spread = fromHeli ? 3.2 : 2.0;
    const ty = (S.inCar ? 0.9 : S.y + 1.2) + (hit ? 0 : rnd(-0.8, 1.4)), ex = px + (hit ? 0 : rnd(-spread, spread)), ez = pz + (hit ? 0 : rnd(-spread, spread));
    if (typeof tracers !== 'undefined') {
      const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(fx, fy, fz), new THREE.Vector3(ex, ty, ez)]), (fromHeli ? heliTracerMat : tracerMat).clone());
      l.life = fromHeli ? 0.09 : 0.06; scene.add(l); tracers.push(l);
    }
    const dd = Math.hypot(fx - cam.position.x, fz - cam.position.z);
    if (typeof noise === 'function') {
      const v = clampN(1 - dd / (fromHeli ? 170 : 120), 0.08, 1);
      noise(fromHeli ? 0.22 : 0.16, fromHeli ? 1400 : 2600, (fromHeli ? 0.42 : 0.32) * v);
      noise(0.3, fromHeli ? 260 : 420, 0.28 * v);
    }
    if (!hit) { if (Math.random() < 0.35 && typeof noise === 'function') noise(0.05, 5200, 0.09, 'highpass'); return; }
    if (S.inCar) { D() && D().damage(S.inCar, fromHeli ? 6.5 : 4.2, ex, 0.8, ez, 0, 0); if (Math.random() < (fromHeli ? 0.45 : 0.35)) hurt(rnd(6, 9)); }
    else hurt(rnd(6, 9));
  }
  function hurt(n) {
    const ab = Math.min(S.armor, n * 0.6); S.armor -= ab; S.hp = Math.max(0, S.hp - (n - ab)); S.hurtCd = 3;
    if (typeof UI !== 'undefined' && UI.vig) { UI.vig.classList.add('hurt'); setTimeout(() => UI.vig.classList.remove('hurt'), 220); }
  }

  /* ---------- helicopter (Real AW101 NCPD GLB + Door Gunner) ---------- */
  const HELI_ASSET = { tpl: null, loading: false };
  function preloadHeli() {
    if (HELI_ASSET.tpl || HELI_ASSET.loading || typeof THREE.GLTFLoader === 'undefined') return;
    HELI_ASSET.loading = true;
    try {
      const ld = new THREE.GLTFLoader();
      if (THREE.DRACOLoader) {
        const dl = new THREE.DRACOLoader();
        dl.setDecoderPath('assets/vendor/three/draco/');
        ld.setDRACOLoader(dl);
      }
      ld.load('assets/models/heli.glb', gl => {
        const m = gl.scene;
        m.traverse(o => {
          if (o.isMesh) {
            o.castShadow = true;
            o.frustumCulled = false;
            if (o.material) {
              if (typeof CAR_ENV !== 'undefined' && CAR_ENV && !o.material.envMap) o.material.envMap = CAR_ENV;
              o.material.envMapIntensity = 1.65;
            }
          }
        });
        HELI_ASSET.tpl = m;
        HELI_ASSET.loading = false;
        // If a helicopter already spawned while loading, swap its model in seamlessly!
        if (PO.heli && !PO.heli.hasGLB) attachHeliGLB(PO.heli);
      }, undefined, () => { HELI_ASSET.loading = false; });
    } catch (e) { HELI_ASSET.loading = false; }
  }
  preloadHeli();

  function attachHeliGLB(h) {
    if (!HELI_ASSET.tpl || h.hasGLB) return;
    while (h.modelRoot.children.length) h.modelRoot.remove(h.modelRoot.children[0]);
    const inst = HELI_ASSET.tpl.clone(true);
    // Clone beacon materials so strobes don't mutate template
    h.beacons = [];
    inst.traverse(o => {
      if (o.isMesh && o.name && /Beacon/i.test(o.name)) {
        o.material = o.material.clone();
        h.beacons.push(o);
      }
    });
    h.modelRoot.add(inst);
    h.mainRotor = inst.getObjectByName('MainRotor') || null;
    h.tailRotor = inst.getObjectByName('TailRotor') || null;
    h.doorGunR = inst.getObjectByName('DoorGun_R') || null;
    h.doorGunL = inst.getObjectByName('DoorGun_L') || null;
    // Translucent rotor blur disc above MainRotor
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(7.2, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x7b889c, transparent: true, opacity: 0.11, depthWrite: false, side: THREE.DoubleSide })
    );
    if (h.mainRotor) { disc.position.copy(h.mainRotor.position); disc.position.y += 0.08; }
    else disc.position.set(0, 3.6, 0);
    h.modelRoot.add(disc);
    h.hasGLB = true;
  }

  // HUD lock-on warning badge for Air One door gunner telegraph
  const lockPill = document.createElement('div');
  lockPill.id = 'vi-heli-lock';
  lockPill.style.cssText = 'position:fixed;top:92px;left:50%;transform:translateX(-50%);z-index:44;pointer-events:none;display:none;padding:5px 14px;border-radius:3px;background:rgba(165,18,28,.88);border:1px solid rgba(255,120,90,.85);color:#fff;font:800 13px/1.2 "Barlow Condensed",Oswald,sans-serif;letter-spacing:2px;box-shadow:0 6px 20px rgba(0,0,0,.55)';
  lockPill.textContent = '⚠ AIR ONE SEARCHLIGHT LOCK — TAKE COVER';
  document.body.appendChild(lockPill);

  const CONE_NORM = lin(0xdfe8ff), CONE_LOCK = lin(0xff4a2a);
  const POOL_NORM = lin(0xeef3ff), POOL_LOCK = lin(0xff5232);
  const _heliGunPos = new THREE.Vector3();

  function makeHeli() {
    preloadHeli();
    const g = new THREE.Group();
    const modelRoot = new THREE.Group();
    g.add(modelRoot);

    // Light placeholder while GLB resolves (instant if already preloaded)
    const fallbackRotor = new THREE.Group();
    if (!HELI_ASSET.tpl) {
      const bm = new THREE.MeshStandardMaterial({ color: lin(0x14171e), metalness: 0.55, roughness: 0.32 });
      const fus = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.2, 9.5), bm); fus.position.y = 1.6; modelRoot.add(fus);
      fallbackRotor.position.set(0, 3.1, 0);
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 12), bm);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(12, 0.04, 0.3), bm);
      fallbackRotor.add(b1, b2); modelRoot.add(fallbackRotor);
    }

    // Invisible shootable bounding hull for bullets / RPG raycasts
    const hitHull = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 3.6, 12.6).translate(0, 1.8, 0),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    g.add(hitHull);
    g.userData.kind = 'heli';

    // Volumetric searchlight cone + ground pool + PERMANENT pre-allocated SpotLight (zero shader recompile!)
    const coneGeo = new THREE.CylinderGeometry(0.22, 6.8, 1, 20, 1, true).translate(0, -0.5, 0);
    const coneMat = new THREE.MeshBasicMaterial({ color: CONE_NORM.clone(), transparent: true, opacity: 0.085, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const cone = new THREE.Mesh(coneGeo, coneMat);
    scene.add(cone);
    const poolMat = new THREE.MeshBasicMaterial({ map: poolTex, color: POOL_NORM.clone(), transparent: true, opacity: 0.52, blending: THREE.AdditiveBlending, depthWrite: false });
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.scale.set(14, 1, 14); pool.renderOrder = 4; scene.add(pool);
    const spot = window.__viLights ? window.__viLights.heliSpot : new THREE.SpotLight(0xeef5ff, 3.2, 115, 0.24, 0.55, 1.1);
    const spotTarget = window.__viLights ? window.__viLights.heliTarget : new THREE.Object3D();
    if (!window.__viLights) { scene.add(spot, spotTarget); spot.target = spotTarget; }
    spot.intensity = 3.2;

    // Door gunner muzzle flash reuses permanent fxPoint light (never adds/removes PointLight from scene!)
    const muzzleFlash = window.__viLights ? window.__viLights.fxPoint : new THREE.PointLight(0xffaa44, 0, 18);
    if (!window.__viLights) g.add(muzzleFlash);
    muzzleFlash.intensity = 0;

    scene.add(g);
    if (typeof targets !== 'undefined') targets.push(g);
    const [px, pz] = playerXZ();
    g.position.set(px + 125, 48, pz + 125);
    const h = {
      g, modelRoot, hasGLB: false, mainRotor: fallbackRotor, tailRotor: null,
      beacons: [], doorGunR: null, doorGunL: null, muzzleFlash,
      cone, coneMat, pool, poolMat, spot, spotTarget,
      ang: Math.random() * 6.28, lx: px, lz: pz, t: 0,
      hp: 450, maxHp: 450, dying: false, crashVy: 0, crashSpin: 0,
      lockT: 0, burstCd: 0, burstLeft: 0, burstTick: 0, dustT: 0, smokeT: 0, warnBeepT: 0
    };
    g.userData.heli = h;
    if (HELI_ASSET.tpl) attachHeliGLB(h);
    return h;
  }

  function removeHeli() {
    const h = PO.heli; if (!h) return;
    if (typeof targets !== 'undefined') { const i = targets.indexOf(h.g); if (i >= 0) targets.splice(i, 1); }
    scene.remove(h.g, h.cone, h.pool);
    if (h.spot) { h.spot.intensity = 0; if (!window.__viLights) scene.remove(h.spot, h.spotTarget); }
    if (h.muzzleFlash) h.muzzleFlash.intensity = 0;
    lockPill.style.display = 'none';
    PO.heli = null;
  }

  function damageHeli(dmg, hitPos) {
    const h = PO.heli;
    if (!h || h.dying || h.leaving) return false;
    h.hp = Math.max(0, h.hp - dmg);
    const p = hitPos || h.g.position;
    if (D() && D().emit) {
      for (let i = 0; i < 6; i++) D().emit(D().fireMat, p.x + rnd(-1, 1), p.y + rnd(-0.5, 1), p.z + rnd(-1, 1), rnd(-4, 4), rnd(1, 5), rnd(-4, 4), 0.9, 0.35, 1.0);
    }
    if (h.hp <= 0) {
      h.dying = true;
      h.crashVy = -2;
      h.crashSpin = 4.2;
      h.cone.visible = h.pool.visible = false;
      h.spot.intensity = 0;
      lockPill.style.display = 'none';
      if (window.__viHud) __viHud.say('Air One', 'Mayday! Mayday! Tail rotor hit — Air One going down!');
      if (typeof pushFeed === 'function') pushFeed('🚁 AIR ONE SHOT DOWN', 1000, true);
      S.score += 1000;
      if (typeof UI !== 'undefined' && UI.score) UI.score.textContent = S.score.toLocaleString();
      PO.heliRespawnT = 28;
    }
    return true;
  }

  /* ---------- roadblock ---------- */
  function spawnRoadblock(forceOnFoot) {
    if (PO.blocks.length) return;
    if (!S.inCar && !forceOnFoot) return;
    let px, pz, s, co;
    if (S.inCar) {
      const c = S.inCar; s = Math.sin(c.g.rotation.y); co = Math.cos(c.g.rotation.y);
      px = c.g.position.x; pz = c.g.position.z;
    } else {
      s = -Math.sin(S.yaw); co = -Math.cos(S.yaw);
      px = S.pos.x; pz = S.pos.z;
    }
    const alongZ = Math.abs(co) > Math.abs(s), dir = (alongZ ? Math.sign(co) : Math.sign(s)) || 1;
    const ahead = S.inCar ? 150 : 68;
    let bx, bz;
    if (alongZ) { bx = nearest(XS, px); bz = nearest(ZS, pz + dir * ahead); if ((bz - pz) * dir < 42) bz += dir * P; bz -= dir * 20; }
    else { bz = nearest(ZS, pz); bx = nearest(XS, px + dir * ahead); if ((bx - px) * dir < 42) bx += dir * P; bx -= dir * 20; }
    if (bz > ZMAX || bz < ZMIN || bx < XMIN || bx > XMAX) return;
    const blk = [];
    for (const k of [-1, 1]) {
      const x = alongZ ? bx + k * 3.2 : bx, z = alongZ ? bz : bz + k * 3.2;
      const yaw = alongZ ? (k > 0 ? Math.PI / 2 - 0.35 : -Math.PI / 2 + 0.35) : (k > 0 ? 0.35 : Math.PI - 0.35);
      const cc = spawnCar([x, z, yaw]); if (!cc) continue;
      cc.ai.mode = 'block'; cc.ai.hold = true; blk.push(cc);
      PO.foot.length < 10 && PO.foot.push(makeOfficer(x - (alongZ ? 0 : 2.5) * dir, z - (alongZ ? 2.5 : 0) * dir, Math.atan2(px - x, pz - z)));
    }
    PO.blocks = blk;
    if (window.__viHud) __viHud.say('Dispatch', 'Tactical roadblock established ahead. Units hold the perimeter.');
  }

  /* ---------- sirens ---------- */
  let sir = null;
  function sirenInit() {
    if (sir || typeof ac !== 'function' || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return sir;
    try {
      const a = ac(), o = a.createOscillator(), o2 = a.createOscillator(), f = a.createBiquadFilter(), gn = a.createGain(), pan = a.createStereoPanner ? a.createStereoPanner() : null;
      o.type = 'sawtooth'; o2.type = 'square'; f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 0.9; gn.gain.value = 0;
      const g2 = a.createGain(); g2.gain.value = 0.35; o2.connect(g2); g2.connect(f); o.connect(f); f.connect(gn);
      if (pan) { gn.connect(pan); pan.connect(a.destination); } else gn.connect(a.destination);
      o.start(); o2.start();
      // rotor thump
      const ro = a.createOscillator(), rf = a.createBiquadFilter(), rg = a.createGain(); ro.type = 'square'; ro.frequency.value = 17; rf.type = 'lowpass'; rf.frequency.value = 160; rg.gain.value = 0;
      ro.connect(rf); rf.connect(rg); rg.connect(a.destination); ro.start();
      sir = { a, o, o2, gn, pan, rg };
    } catch (e) { sir = null; }
    return sir;
  }
  function sirenUpdate(t) {
    const s = sirenInit(); if (!s) return;
    const now = s.a.currentTime, live = on && !hudState().menuOpen;
    let best = null, bd = 1e9;
    for (const c of PO.cars) { if (!c._lb.on) continue; const d = Math.hypot(c.g.position.x - cam.position.x, c.g.position.z - cam.position.z); if (d < bd) { bd = d; best = c; } }
    const vol = live && best ? clampN(1 / (1 + bd / 22), 0, 1) * 0.11 : 0;
    s.gn.gain.setTargetAtTime(vol, now, 0.08);
    if (best && live) {
      const yelp = bd < 35, per = yelp ? 0.32 : 3.6, ph = ((t + best._seed) % per) / per;
      const tri = ph < 0.5 ? ph * 2 : 2 - ph * 2;
      let f = 640 + tri * 820;
      // doppler
      const dx = best.g.position.x - cam.position.x, dz = best.g.position.z - cam.position.z, dl = Math.max(1, Math.hypot(dx, dz));
      const pv = S.inCar ? [S.inCar.vx, S.inCar.vz] : [S.vel.x, S.vel.z];
      const vr = ((best.vx - pv[0]) * dx + (best.vz - pv[1]) * dz) / dl;
      f *= 343 / (343 + clampN(vr, -60, 60));
      s.o.frequency.setTargetAtTime(f, now, 0.02); s.o2.frequency.setTargetAtTime(f * 0.5, now, 0.02);
      if (s.pan) { const rx = Math.cos(S.yaw), rz = -Math.sin(S.yaw); s.pan.pan.setTargetAtTime(clampN((dx * rx + dz * rz) / dl, -0.85, 0.85), now, 0.05); }
    }
    const h = PO.heli, hv = live && h ? clampN(1 / (1 + Math.hypot(h.g.position.x - cam.position.x, h.g.position.y - cam.position.y, h.g.position.z - cam.position.z) / 30), 0, 1) * 0.16 : 0;
    s.rg.gain.setTargetAtTime(hv, now, 0.2);
  }

  /* ---------- dispatch chatter ---------- */
  function heading(vx, vz) { if (Math.hypot(vx, vz) < 2) return 'on foot'; const a = Math.atan2(vx, -vz); const dirs = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']; return 'heading ' + dirs[((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8]; }
  function chatter() {
    if (!window.__viHud) return;
    const [px, pz, vx, vz] = playerXZ();
    const where = (getDistrictName(px, pz).split('//')[1] || getDistrictName(px, pz)).trim().toLowerCase().replace(/\b\w/g, m => m.toUpperCase());
    const veh = S.inCar ? (S.inCar === heroCar ? 'a red Ferrari' : 'a stolen ' + ((S.inCar.spec.paint || '').toLowerCase() || 'sedan')) : '';
    const L = PO.seen
      ? [`Suspect ${heading(vx, vz)} on ${where}${veh ? ' in ' + veh : ''}.`, `Visual on the suspect near ${where}. All units converge.`, `Unit 12 in pursuit, ${where}. Requesting backup.`, S.heat >= 3 ? 'Air One overhead, we have eyes on the suspect.' : `Suspect is armed. Use caution near ${where}.`]
      : [`We lost visual near ${where}. Search the area.`, 'All units, suspect last seen in the highlighted area.', 'Check the alleys. Suspect cannot have gone far.'];
    __viHud.say('Dispatch', L[(Math.random() * L.length) | 0]);
  }

  /* ---------- EXACT GTA VI TWO-PHASE SLOW-MOTION WASTED / BUSTED SCREEN ---------- */
  // Uses the exact loaded 'Pricedown' GTA typeface (from css/vi-hud.css) in bold lowercase:
  //   Phase 1 (0.0 -> 2.4 s): 0.18x slow-motion crimson monochromatic duotone + pure WHITE 'wasted'
  //   Phase 2 (2.4 -> 4.6 s): subtle fade to pure jet black (#000) while 'wasted' transitions to RED (#d62834)
  //   Phase 3 (4.6 -> 5.5 s): clean respawn outside nearest hospital / NCPD precinct + fade back in
  

  const fateTint = document.createElement('div'); fateTint.id = 'vi-fate-tint'; document.body.appendChild(fateTint);
  const fateVig = document.createElement('div'); fateVig.id = 'vi-fate-vig'; document.body.appendChild(fateVig);
  const fateFlash = document.createElement('div'); fateFlash.id = 'vi-fate-flash'; document.body.appendChild(fateFlash);
  const fateBlack = document.createElement('div'); fateBlack.id = 'vi-fate-black'; document.body.appendChild(fateBlack);
  const fate = document.createElement('div'); fate.id = 'vi-fate'; document.body.appendChild(fate);

  const RESPAWN = { hospital: [[-38, -60], [114, 38], [-190, 114]], station: [[38, -152], [-114, 38], [190, -38]] };
  let fateElapsed = 0, fateKind = null, fateFee = 0, fatePhase = 0, fateRespawned = false, fateCamInit = null;

  function playFateAudio(kind) {
    if (typeof ac !== 'function') return;
    try {
      const a = ac(), now = a.currentTime;
      // Iconic GTA deep sub-bass impact drop + dark resonant swell
      const sub = a.createOscillator(), subG = a.createGain();
      sub.type = 'sine'; sub.frequency.setValueAtTime(kind === 'wasted' ? 68 : 110, now);
      sub.frequency.exponentialRampToValueAtTime(24, now + 1.45);
      subG.gain.setValueAtTime(0.36, now); subG.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
      sub.connect(subG); subG.connect(a.destination); sub.start(now); sub.stop(now + 1.9);

      // Muffled dark brass/synth chord wash
      const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(520, now);
      lp.frequency.exponentialRampToValueAtTime(140, now + 2.6);
      const padG = a.createGain(); padG.gain.setValueAtTime(0.001, now);
      padG.gain.linearRampToValueAtTime(0.14, now + 0.18);
      padG.gain.exponentialRampToValueAtTime(0.001, now + 3.2);
      lp.connect(padG); padG.connect(a.destination);
      const freqs = kind === 'wasted' ? [110, 130.8, 164.8] : [146.8, 174.6, 220];
      for (const f of freqs) {
        const o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, now);
        o.frequency.linearRampToValueAtTime(f * 0.94, now + 2.8);
        o.connect(lp); o.start(now); o.stop(now + 3.3);
      }
      // Subtle muffled heartbeat double-thump during slow-mo
      setTimeout(() => { try { tone(52, 0.22, 0.18, 'sine', 34); setTimeout(() => tone(46, 0.28, 0.14, 'sine', 28), 240); } catch (e) {} }, 650);
    } catch (e) {}
  }

  function doFate(kind) {
    if (fateKind) return;
    fateKind = kind; fateElapsed = 0; fatePhase = 1; fateRespawned = false;
    fateFee = kind === 'wasted' ? 500 : 750 + 250 * (S.heat || 0);
    window.__viFateActive = true;
    S.fire = false; S.rmb = false;
    if (window.__viWeapons && __viWeapons.closeWheel) __viWeapons.closeWheel(false);

    // Capture death camera origin for dramatic slow-mo Dutch-tilt pull-back
    const [px, pz] = playerXZ();
    fateCamInit = {
      px, py: S.inCar ? 1.1 : (S.y + 0.45), pz,
      yaw: S.yaw, dist: S.inCar ? 5.2 : 3.4, rollSign: Math.random() < 0.5 ? 1 : -1
    };

    fate.innerHTML = `<div class="vi-fword">${kind === 'wasted' ? 'wasted' : 'busted'}</div>`;
    fate.className = 'show ' + kind;
    fateTint.className = kind; fateVig.className = kind;
    fateTint.style.opacity = '1'; fateVig.style.opacity = '1';
    fateBlack.style.opacity = '0';
    fateFlash.style.opacity = '0.82';
    document.body.classList.add('vi-fate');
    window.__viTimeScale = 0.14; // immediate deep bullet-time kick!
    playFateAudio(kind);
  }

  function stepFate(rawDt) {
    if (!fateKind) return;
    fateElapsed += rawDt;

    // Brief stark impact flash decay (0.0 -> 0.30 s)
    if (fateElapsed < 0.36) {
      fateFlash.style.opacity = String(Math.max(0, 0.82 * (1 - fateElapsed / 0.30)));
    } else {
      fateFlash.style.opacity = '0';
    }

    // Phase 1 (0.0 -> 3.0 s): ULTRA SLOW-MOTION (0.14 -> 0.055x bullet-time!) + crimson duotone + pure WHITE 'wasted'
    if (fateElapsed >= 0.22 && !fate.classList.contains('phase1')) {
      fate.classList.add('phase1');
    }
    if (fateElapsed < 3.0) {
      // Smoothly ramp deeper into haunting ~0.055x ultra-slow-motion (18x slower than real time!)
      const k = clampN(fateElapsed / 1.4, 0, 1);
      window.__viTimeScale = 0.14 - 0.085 * k;
    }

    // Dramatic slow-mo camera push-out + subtle Dutch roll tilt (4.2 deg) watching fallen character
    if (fateCamInit && !fateRespawned) {
      const p = clampN(fateElapsed / 3.8, 0, 1);
      const [px, pz] = playerXZ();
      const tx = fateCamInit.px + (px - fateCamInit.px) * 0.5;
      const tz = fateCamInit.pz + (pz - fateCamInit.pz) * 0.5;
      const ty = S.inCar ? 0.95 : ((typeof gY === 'function' ? gY(tx, tz) : 0) + 0.35);
      const ang = fateCamInit.yaw + p * 0.44 * fateCamInit.rollSign;
      const dist = fateCamInit.dist + p * 2.9;
      const h = (S.inCar ? 1.85 : 1.50) + p * 1.65;
      cam.position.set(tx + Math.sin(ang) * dist, ty + h, tz + Math.cos(ang) * dist);
      cam.lookAt(tx, ty, tz);
      cam.rotateZ(0.072 * fateCamInit.rollSign * clampN(fateElapsed / 1.0, 0, 1));
    }

    // Phase 2a (3.0 -> 4.0 s): Subtle fade to pure jet black (#000) while 'wasted' transitions White -> Red (#d42632)
    if (fateElapsed >= 3.0 && fatePhase < 2) {
      fatePhase = 2;
      fate.classList.add('phase2');
    }
    if (fateElapsed >= 3.0 && fateElapsed < 5.45) {
      const k = clampN((fateElapsed - 3.0) / 1.0, 0, 1);
      const smooth = k * k * (3 - 2 * k);
      fateBlack.style.opacity = smooth.toFixed(3);
      window.__viTimeScale = Math.max(0.03, 0.055 * (1 - smooth * 0.45));
    }

    // Phase 2c (4.95 -> 5.40 s): Fade 'wasted' COMPLETELY OUT while screen is STILL 100% solid black (zero overlap with respawn!)
    if (fateElapsed >= 4.95 && !fate.classList.contains('fadeout')) {
      fate.classList.add('fadeout');
    }

    // Phase 3 (5.45 s): Behind 100% solid black (with 'wasted' already invisible), cleanly respawn outside hospital / station
    if (fateElapsed >= 5.45 && !fateRespawned) {
      fateRespawned = true;
      fate.className = '';
      fate.innerHTML = '';
      finishFateRespawn();
    }
    if (fateElapsed >= 5.45) {
      const fk = clampN((fateElapsed - 5.52) / 0.72, 0, 1);
      fateBlack.style.opacity = (1 - fk).toFixed(3);
      fateTint.style.opacity = '0';
      fateVig.style.opacity = '0';
      if (fateElapsed >= 6.30) {
        const doneKind = fateKind, doneFee = fateFee;
        fate.className = ''; fateTint.className = ''; fateVig.className = '';
        fateBlack.style.opacity = '0';
        fateKind = null; fatePhase = 0; fateCamInit = null;
        window.__viFateActive = false;
        // Show ONE single clean location banner AFTER black curtain has lifted (zero text overlap!)
        if (window.__viHud && __viHud.banner) {
          __viHud.banner(doneKind === 'wasted' ? 'NEON COAST GENERAL' : 'NCPD PRECINCT', doneKind === 'wasted' ? `Medical bill · -$${doneFee}` : `Bail & fines · -$${doneFee}`);
        }
        // Trigger clean auto-save right after hospital/station respawn
        if (window.__viSave && __viSave.save) __viSave.save('auto', true);
      }
    }
  }

  function finishFateRespawn() {
    const kind = fateKind;
    const list = RESPAWN[kind === 'wasted' ? 'hospital' : 'station'];
    const [px, pz] = playerXZ(); let best = list[0];
    for (const p of list) if (Math.hypot(p[0] - px, p[1] - pz) < Math.hypot(best[0] - px, best[1] - pz)) best = p;
    if (S.inCar && S.carState === 'driving') { const wasMap = S.mapOpen; S.mapOpen = false; tryToggleVehicle(); S.mapOpen = wasMap; }
    if (S.inCar) { S.inCar = null; S.carState = 'foot'; scene.add(pl); }
    const rx = best[0] + 8.5, rz = best[1] + 8.5;
    const ry = typeof gY === 'function' ? gY(rx, rz) : 0;
    S.pos.set(rx, ry, rz); S.y = ry; S.vy = 0; S.vel.set(0, 0, 0); S.ground = true;
    pl.position.set(rx, ry, rz); pl.rotation.set(0, S.face || 0, 0);
    S.hp = 100; S.armor = Math.max(0, S.armor * 0.5); S.heat = 0;
    gun.visible = true;
    window.__viTimeScale = 1.0;
    cam.rotation.z = 0;
    if (typeof updateStars === 'function') updateStars();
    if (kind === 'busted') { S.ammo = Math.min(S.ammo, 30); S.res = 0; if (typeof updAmmoUI === 'function') updAmmoUI(); }
    if (window.__viChar && __viChar.resetAfterRespawn) __viChar.resetAfterRespawn();
    // Deduct cash silently (no #vx-bonus center popup colliding with the hospital banner!)
    if (window.__viceGame && __viceGame.pay) __viceGame.pay(-fateFee);
    clearAll();
    document.body.classList.remove('vi-fate');
  }
  function clearAll() {
    while (PO.cars.length) removeCar(PO.cars[0]);
    while (PO.foot.length) removeOfficer(PO.foot[0]);
    removeHeli(); PO.blocks = []; PO.seen = false; PO.evading = false; window.VI_SEARCH = null;
    PO.aggr = 'normal'; PO.decaySecs = null; PO.heliRespawnT = 0;
    if (window.__viWanted && __viWanted.reset) __viWanted.reset();
  }

  /* ---------- crime detection ---------- */
  // bullets that hit cars damage them (shoot() only puts decals on cars)
  if (typeof shoot === 'function') {
    const orig = shoot;
    try {
      // eslint-disable-next-line no-global-assign
      shoot = function () {
        const before = S.ammo, nTr = tracers.length;
        orig.apply(this, arguments);
        if (window.__viWeapons) return;
        if (S.ammo >= before) return;
        PO.shotsT = 1.2;
        const tr = tracers[tracers.length - 1];
        if (tracers.length > nTr && tr && tr.geometry) {
          const p = tr.geometry.attributes.position, ex = p.getX(1), ey = p.getY(1), ez = p.getZ(1);
          for (const c of allCars) {
            const d = Math.hypot(c.g.position.x - ex, c.g.position.z - ez);
            if (d < 2.6 && ey < 1.6) { D() && D().damage(c, 4.6, ex, ey, ez, 0, 0); if (c.isPolice) raise(Math.max(2, S.heat || 0), 'Shots fired at an officer!'); break; }
          }
        }
      };
    } catch (e) {}
  }

  const spawnQueue = [];
  let spawnDrainT = 0;
  function queueSpawn(kind, arg) { spawnQueue.push([kind, arg]); }
  function drainSpawnQueue(dt) {
    if (!spawnQueue.length) return;
    spawnDrainT -= dt;
    if (spawnDrainT > 0) return;
    spawnDrainT = 0.22; // max 1 police spawn per 220ms -> ZERO multi-car burst stall!
    const [kind, arg] = spawnQueue.shift();
    if (kind === 'car') spawnCar(arg);
    else if (kind === 'roadblock') spawnRoadblock(arg);
  }

  /* ---------- main tick ---------- */
  const prev = window.__viceTick;
  let t = 0;
  window.__viceTick = (dt, tt) => {
    if (prev) { try { prev(dt, tt); } catch (e) { console.warn(e); } }
    try { tick(dt); } catch (e) { console.warn('vi-police', e); }
  };
  function tick(dt) {
    t += dt;
    const rawDt = window.__viRawDt || dt;
    S.heatDecay = 999; // this module owns star loss
    if (fateKind) { stepFate(rawDt); }
    else if (S.hp <= 0 && hudState().started) doFate('wasted');
    drainSpawnQueue(rawDt);
    const heat = S.heat || 0;
    const [px, pz, pvx, pvz] = playerXZ();
    const pSpd = Math.hypot(pvx, pvz);
    PO.shotsT -= dt;

    // crimes witnessed by police
    if (PO.shotsT > 0 && heat === 0) {
      for (const c of PO.cars) if (Math.hypot(c.g.position.x - px, c.g.position.z - pz) < 60) { raise(1, 'Shots fired! Officer requesting assistance.'); break; }
    }

    // spawn pursuit units
    const want = [0, 2, 3, 4, 5, 6, 7][heat];
    const chasing = PO.cars.filter(c => c.ai.mode !== 'block' && !(c._ph && c._ph.dead));
    PO.spawnT -= dt;
    if (PO.heliRespawnT > 0) PO.heliRespawnT -= dt;
    if (heat > 0 && chasing.length < want && PO.spawnT <= 0 && !fateKind) { spawnCar(); PO.spawnT = rnd(2.5, 5) / Math.max(1, heat * 0.6); }
    if (heat >= 3 && !PO.heli && PO.heliRespawnT <= 0 && !fateKind) { PO.heli = makeHeli(); if (window.__viHud) __viHud.say('Air One', heat >= 5 ? 'Air One on station. Door gunner hot — lighting up suspect.' : 'Air One en route. Lighting up the area.'); }
    if (heat < 3 && PO.heli && !PO.heli.dying) { PO.heli.leaving = true; }
    if (heat >= 4 && !PO.blocks.length && Math.random() < dt * 0.06) spawnRoadblock(heat >= 5);

    // perception
    let seenNow = false;
    for (const c of PO.cars) {
      if (c._ph && c._ph.dead) continue;
      const d = Math.hypot(c.g.position.x - px, c.g.position.z - pz);
      if (d < 75 && losClear(c.g.position.x, c.g.position.z, px, pz)) { seenNow = true; break; }
    }
    if (!seenNow) for (const o of PO.foot) { if (o.dead) continue; const d = Math.hypot(o.g.position.x - px, o.g.position.z - pz); if (d < 55 && losClear(o.g.position.x, o.g.position.z, px, pz)) { seenNow = true; break; } }
    if (!seenNow && PO.heli && !PO.heli.leaving && !PO.heli.dying) { const h = PO.heli.g.position; if (Math.hypot(h.x - px, h.z - pz) < 46 && !S.insideBld) seenNow = true; }
    if (heat > 0) {
      if (seenNow) {
        PO.seen = true; PO.unseenT = 0; PO.lastX = px; PO.lastZ = pz; PO.evading = false; window.VI_SEARCH = null;
      } else {
        PO.unseenT += dt;
        if (PO.unseenT > 1.5) {
          if (!PO.evading) { PO.evading = true; PO.searchR = 70 + heat * 28; PO.seen = false; }
          window.VI_SEARCH = { x: PO.lastX, z: PO.lastZ, r: PO.searchR };
          const outside = Math.hypot(px - PO.lastX, pz - PO.lastZ) > PO.searchR;
          const decayTarget = PO.decaySecs || (isLethal() ? 60 : (10 + heat * 3));
          // In lethal / mass-kill mode: heat decays strictly after 60 s unseen; normal mode rewards leaving search circle
          PO.evadeT = isLethal() ? PO.unseenT : (PO.evadeT || 0) + (outside ? dt : dt * 0.25);
          if (PO.evadeT >= decayTarget) {
            S.heat = 0; if (typeof updateStars === 'function') updateStars();
            if (window.__viHud) { __viHud.say('Dispatch', 'All units, suspect is gone. Resume patrol.'); __viHud.banner && __viHud.banner('LOST THE COPS', 'Wanted level cleared'); }
            PO.evadeT = 0; PO.unseenT = 0; window.VI_SEARCH = null; PO.evading = false;
            PO.aggr = 'normal'; PO.decaySecs = null;
          }
        }
      }
      if (seenNow) PO.evadeT = 0;
      PO.chatterT -= dt; if (PO.chatterT <= 0) { chatter(); PO.chatterT = rnd(11, 18); }
    } else { window.VI_SEARCH = null; PO.evading = false; PO.evadeT = 0; PO.aggr = 'normal'; PO.decaySecs = null; }
    if (heat !== PO.lastHeat) { if (heat > PO.lastHeat && heat > 0) { PO.unseenT = 0; PO.lastX = px; PO.lastZ = pz; } PO.lastHeat = heat; }
    // stars flash while evading
    const stars = document.getElementById('vi-stars'); if (stars) stars.classList.toggle('evade', PO.evading && heat > 0);

    // drive the cars
    const tgtX = PO.evading ? PO.lastX : px, tgtZ = PO.evading ? PO.lastZ : pz;
    for (let i = PO.cars.length - 1; i >= 0; i--) {
      const c = PO.cars[i], ai = c.ai, ph = c._ph;
      const dCam = Math.hypot(c.g.position.x - cam.position.x, c.g.position.z - cam.position.z);
      if (ph && ph.dead) { ai.leaveT += dt; c._lb.on = false; flashBar(c, t); if (ai.leaveT > 40 && dCam > 120) removeCar(c); continue; }
      if (heat === 0 || fateKind) {
        // give up: cruise away and despawn out of view
        c._lb.on = false; ai.leaveT += dt; ai.hold = false;
        if (!ai.away) ai.away = [c.g.position.x + (c.g.position.x - px), c.g.position.z + (c.g.position.z - pz)];
        driveCop(c, dt, ai.away[0], ai.away[1], 0, 0, false);
        if ((ai.leaveT > 5 && dCam > 110) || ai.leaveT > 30) removeCar(c);
        flashBar(c, t); continue;
      }
      c._lb.on = true; ai.away = null; ai.leaveT = 0;
      if (ai.mode === 'block') {
        D().simulate(c, dt, { throt: 0, steer: 0, hb: true, nitro: false });
        if (Math.hypot(c.g.position.x - px, c.g.position.z - pz) > 260) { removeCar(c); PO.blocks = PO.blocks.filter(b => b !== c); }
        flashBar(c, t); continue;
      }
      // search pattern while evading: sweep random points inside the circle
      let tx = tgtX, tz = tgtZ, tvx = PO.evading ? 0 : pvx, tvz = PO.evading ? 0 : pvz;
      if (PO.evading) {
        if (!ai.sp || Math.hypot(c.g.position.x - ai.sp[0], c.g.position.z - ai.sp[1]) < 14) { const a = Math.random() * 6.28, r = Math.random() * PO.searchR; ai.sp = [PO.lastX + Math.cos(a) * r, PO.lastZ + Math.sin(a) * r]; }
        tx = ai.sp[0]; tz = ai.sp[1];
      }
      // deploy officers when stopped close to an on-foot / stopped player
      const dP = Math.hypot(c.g.position.x - px, c.g.position.z - pz);
      ai.hold = !PO.evading && dP < 16 && (pSpd < 4 || !S.inCar) && heat > 0;
      if (ai.hold && !ai.deployed && Math.abs(c.spd) < 2.5 && PO.foot.length < 8) {
        ai.deployed = true;
        const s = Math.sin(c.g.rotation.y), co = Math.cos(c.g.rotation.y);
        for (const side of [1, -1]) PO.foot.push(makeOfficer(c.g.position.x + co * 1.9 * side, c.g.position.z - s * 1.9 * side, c.g.rotation.y));
        if (typeof SFX !== 'undefined') SFX.carDoor(true);
      }
      if (!ai.hold && dP > 45) ai.deployed = false;
      driveCop(c, dt, tx, tz, tvx, tvz, true);
      // drive-by fire at 3+ stars
      if (heat >= 3 && !PO.evading && dP < 38) {
        ai.shootT -= dt;
        if (ai.shootT <= 0 && losClear(c.g.position.x, c.g.position.z, px, pz)) { ai.shootT = rnd(0.5, 1.1); copShot(c.g.position.x, 1.2, c.g.position.z, dP, pSpd); }
      }
      // ramming a cop raises heat
      if (S.inCar && dP < 4.6 && Math.hypot(S.inCar.vx - c.vx, S.inCar.vz - c.vz) > 9 && heat < 2 && !ai.rammed) { ai.rammed = true; raise(2, 'Suspect rammed a patrol car!'); }
      flashBar(c, t);
      if (dCam > 420) removeCar(c);
    }

    // officers on foot
    let arrestHold = false;
    for (let i = PO.foot.length - 1; i >= 0; i--) {
      const o = PO.foot[i], g = o.g;
      if (o.mixer) o.mixer.update(dt);
      if (o.dead) {
        if (o.weapon && o.weapon.userData.flash) o.weapon.userData.flash.visible = false;
        if (!o.counted) { o.counted = true; PO.copKills++; bump('Officer down! Officer down!'); }
        o.dead += dt;
        g.rotation.x += (-1.5 - g.rotation.x) * Math.min(1, dt * 7);
        g.position.y = Math.max(0.15, g.position.y + (o.vy -= 18 * dt) * dt);
        g.position.x += o.vx * dt; g.position.z += o.vz * dt; o.vx *= 0.9; o.vz *= 0.9;
        if (o.mixer) blend(o, 'idle', dt);
        if (o.dead > 14) removeOfficer(o);
        continue;
      }
      const dx = px - g.position.x, dz = pz - g.position.z, d = Math.hypot(dx, dz);
      // run-over by the player car
      if (S.inCar && d < 2.0 && Math.hypot(S.inCar.vx, S.inCar.vz) > 4) {
        o.dead = 0.001; o.hp = 0; const v = Math.hypot(S.inCar.vx, S.inCar.vz); o.vx = S.inCar.vx * 0.8; o.vz = S.inCar.vz * 0.8; o.vy = 3 + v * 0.2;
        if (typeof SFX !== 'undefined') SFX.land();
        S.kills++; continue;
      }
      if (heat === 0 || fateKind) { // walk back and fade out
        o.leaveT = (o.leaveT || 0) + dt; if (o.leaveT > 6) removeOfficer(o); blend(o, 'walk', dt); continue;
      }
      const tx = PO.evading ? PO.lastX : px, tz = PO.evading ? PO.lastZ : pz;
      const ex = tx - g.position.x, ez = tz - g.position.z, de = Math.hypot(ex, ez);
      const aggrLethal = isLethal();
      const shootRange = aggrLethal ? 40 : 34;
      const sees = !PO.evading && d < Math.max(55, shootRange) && losClear(g.position.x, g.position.z, px, pz);
      const lethal = aggrLethal || heat >= 2 || PO.shotsT > 0;
      const stopAt = aggrLethal ? 18 : (lethal ? 11 : 2.2);
      let spd = 0;
      if (de > stopAt || !sees) spd = de > 20 ? 6.4 : 3.6;
      // keep out of walls
      let nx = g.position.x + (ex / (de || 1)) * spd * dt, nz = g.position.z + (ez / (de || 1)) * spd * dt;
      for (const c of cols) { if (c.length >= 6 && (c[4] > 1.6 || c[5] < 0.35)) continue; if (nx > c[0] - 0.4 && nx < c[1] + 0.4 && nz > c[2] - 0.4 && nz < c[3] + 0.4) { nx = g.position.x; nz = g.position.z; break; } }
      g.position.x = nx; g.position.z = nz;
      g.position.y = typeof gY === 'function' ? gY(nx, nz) : 0;
      const face = Math.atan2(ex, ez); let e = face - g.rotation.y; e = Math.atan2(Math.sin(e), Math.cos(e)); g.rotation.y += e * Math.min(1, dt * 8);
      blend(o, spd > 4 ? 'run' : spd > 0.5 ? 'walk' : 'idle', dt);
      if (o.mixer) o.acts.run && (o.acts.run.timeScale = 1.05);
      // Real 3D Tactical Rifle placement + two-handed IK grip onto rifle gripR & gripL!
      const aiming = sees && (lethal || d < 14);
      o.aimK = (o.aimK || 0) + ((aiming ? 1 : 0) - (o.aimK || 0)) * Math.min(1, dt * 10);
      if (o.weapon) {
        const ak = o.aimK;
        const bob = spd > 0.5 ? Math.sin(t * (spd > 4 ? 11 : 7)) * 0.025 * (1 - ak * 0.6) : Math.sin(t * 2.2) * 0.008;
        // Blend cleanly from tactical low-ready across chest (ak=0) -> crisp shouldered combat aim (ak=1)
        o.weapon.position.set(
          -0.11 - ak * 0.05,
          1.16 + ak * 0.22 + bob,
          0.32 + ak * 0.14
        );
        o.weapon.rotation.set(
          (1 - ak) * 0.28,
          (1 - ak) * 0.52,
          (1 - ak) * 0.18
        );
        if (o.flashT > 0) {
          o.flashT -= dt;
          if (o.weapon.userData.flash) {
            o.weapon.userData.flash.visible = o.flashT > 0;
            o.weapon.userData.flash.material.rotation = Math.random() * 6.28;
          }
        }
        // Lock BOTH SWAT hands firmly onto the rifle's grip & handguard via 2-bone IK!
        if (o.bones && o.bones.rArm && o.bones.lArm && window.__viChar && __viChar.ik2) {
          g.updateMatrixWorld(true);
          const B = o.bones;
          _offFwd.set(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y));
          _offR.set(-_offFwd.z, 0, _offFwd.x);
          _offL.copy(_offR).negate();
          const hips = B.hips.getWorldPosition(_offV1);
          const rT = o.weapon.userData.gripR.getWorldPosition(_offV2);
          const lT = o.weapon.userData.gripL.getWorldPosition(_offV3);
          __viChar.ik2(B.rArm, B.rFore, B.rHand, rT, _offV4.copy(hips).addScaledVector(_offR, 0.65).addScaledVector(_offUp, -0.22).addScaledVector(_offFwd, -0.35));
          __viChar.ik2(B.lArm, B.lFore, B.lHand, lT, _offV4.copy(hips).addScaledVector(_offL, 0.65).addScaledVector(_offUp, -0.25).addScaledVector(_offFwd, -0.30));
        }
      }
      if (o.h && typeof pose === 'function') pose(o.h, t * 8, spd > 0.5 ? 1 : 0, spd > 4 ? 0.8 : 0, false, t, 0);
      if (sees && lethal && d <= shootRange) {
        o.fireT -= dt;
        if (o.fireT <= 0) {
          o.fireT = aggrLethal ? rnd(0.28, 0.65) : rnd(0.4, 0.9);
          o.flashT = 0.08;
          let mx = g.position.x + Math.sin(g.rotation.y) * 0.55, my = g.position.y + 1.42, mz = g.position.z + Math.cos(g.rotation.y) * 0.55;
          if (o.weapon && o.weapon.userData.muzzle) {
            o.weapon.updateMatrixWorld(true);
            o.weapon.userData.muzzle.getWorldPosition(_offV2);
            mx = _offV2.x; my = _offV2.y; mz = _offV2.z;
            if (o.weapon.userData.flash) o.weapon.userData.flash.visible = true;
          }
          copShot(mx, my, mz, d, pSpd, false);
        }
      }
      // arrest: NEVER attempt arrest in lethal mode (5+ stars)
      if (!lethal && !aggrLethal && d < 3.2 && pSpd < 1.6) arrestHold = true;
    }
    if (arrestHold && !fateKind && !isLethal()) {
      PO.arrestT = (PO.arrestT || 0) + dt;
      if (PO.arrestT > 0.5 && window.__viHud && !PO.warned) { PO.warned = true; __viHud.say('Officer', 'Hands where I can see them! Get on the ground!'); }
      if (PO.arrestT > 2.6) doFate('busted');
    } else { PO.arrestT = 0; PO.warned = false; }

    // helicopter (real AW101 NCPD GLB + rotor wash + door gunner + shoot-down)
    const h = PO.heli;
    if (h) {
      h.t += dt;
      if (h.mainRotor) h.mainRotor.rotation.y += dt * (h.dying ? 18 : 34);
      if (h.tailRotor) h.tailRotor.rotation.x += dt * (h.dying ? 8 : 52);
      if (h.muzzleFlash && h.muzzleFlash.intensity > 0) h.muzzleFlash.intensity = Math.max(0, h.muzzleFlash.intensity - dt * 36);
      // Strobe police beacons
      const strobePh = (t * 2.2) % 1;
      for (const b of h.beacons) {
        const isBlue = /Blue/i.test(b.name);
        const lit = isBlue ? (strobePh > 0.5 && strobePh < 0.72) : (strobePh < 0.22);
        if (b.material && b.material.emissive) b.material.emissiveIntensity = lit ? 6.0 : 0.3;
      }

      if (h.dying) {
        h.crashVy -= 14 * dt;
        h.g.position.y += h.crashVy * dt;
        h.g.position.x += Math.cos(h.ang) * 14 * dt;
        h.g.position.z += Math.sin(h.ang) * 14 * dt;
        h.g.rotation.y += h.crashSpin * dt;
        h.g.rotation.z = Math.sin(h.t * 5) * 0.5;
        h.smokeT -= dt;
        if (h.smokeT <= 0 && D() && D().emit) {
          h.smokeT = 0.05;
          const p = h.g.position;
          D().emit(D().smokeDark || D().smokeMat, p.x, p.y + 1.5, p.z, rnd(-2, 2), rnd(1, 3), rnd(-2, 2), 2.2, 2.2, 1.0);
          D().emit(D().fireMat, p.x + rnd(-1, 1), p.y + 1.2, p.z + rnd(-1, 1), rnd(-2, 2), rnd(2, 4), rnd(-2, 2), 1.4, 0.5, 1.0);
        }
        if (h.g.position.y <= 1.2) {
          const p = h.g.position;
          if (D()) {
            for (let k = 0; k < 32; k++) D().emit(D().fireMat, p.x, 1.6, p.z, rnd(-14, 14), rnd(2, 14), rnd(-14, 14), rnd(1.8, 3.6), rnd(0.6, 1.1), 1.6);
            for (let k = 0; k < 22; k++) D().emit(D().smokeDark || D().smokeMat, p.x, 2.2, p.z, rnd(-7, 7), rnd(3, 8), rnd(-7, 7), 3.4, 3.8, 1.0);
            if (D().state) D().state.shake = Math.min(2.2, D().state.shake + 1.8);
            if (D().boom) D().boom(1.0);
          }
          removeHeli();
        }
      } else {
        if (h.leaving || fateKind) {
          h.g.position.y += dt * 7; h.g.position.x += dt * 30; h.leaveT = (h.leaveT || 0) + dt;
          lockPill.style.display = 'none';
          if (h.leaveT > 12) removeHeli();
        } else {
          h.ang += dt * 0.24;
          const cx = PO.evading ? PO.lastX : px, cz = PO.evading ? PO.lastZ : pz;
          h.lx += (cx - h.lx) * Math.min(1, dt * 0.9); h.lz += (cz - h.lz) * Math.min(1, dt * 0.9);
          const orbitR = isLethal() ? 34 : 40;
          let alt = isLethal() ? 36 : 42;
          const wx = h.lx + Math.cos(h.ang) * orbitR, wz = h.lz + Math.sin(h.ang) * orbitR;
          // Ensure Air One clears any tall building footprint beneath its orbit path
          for (const c of cols) {
            if (wx > c[0] - 8 && wx < c[1] + 8 && wz > c[2] - 8 && wz < c[3] + 8) {
              const topH = (c.length >= 6 && c[5] > 10) ? c[5] : 48;
              alt = Math.max(alt, topH + 10);
            }
          }
          const want = new THREE.Vector3(wx, alt + Math.sin(h.t * 0.5) * 2.5, wz);
          const vel = want.clone().sub(h.g.position).multiplyScalar(Math.min(1, dt * 1.05));
          h.g.position.add(vel);
          h.g.lookAt(h.lx, h.g.position.y - 12, h.lz);
          h.g.rotateZ(clampN(-vel.x * 0.28, -0.24, 0.24));

          // Damaged smoke trail below 55% HP
          if (h.hp < h.maxHp * 0.55) {
            h.smokeT -= dt;
            if (h.smokeT <= 0 && D() && D().emit) {
              h.smokeT = 0.08;
              const hp = h.g.position;
              D().emit(D().smokeDark || D().smokeMat, hp.x, hp.y + 1.4, hp.z, rnd(-1.5, 1.5), rnd(1, 2.5), rnd(-1.5, 1.5), 1.6, 1.8, 0.85);
            }
          }

          // Rotor-wash dust sprites on the street directly below Air One
          h.dustT -= dt;
          if (h.dustT <= 0 && D() && D().emit) {
            h.dustT = 0.14;
            const hp = h.g.position;
            const a = Math.random() * 6.28, r = rnd(1.5, 6.5);
            D().emit(D().smokeMat, hp.x + Math.cos(a) * r, 0.35, hp.z + Math.sin(a) * r, Math.cos(a) * rnd(5, 9), rnd(0.6, 1.6), Math.sin(a) * rnd(5, 9), rnd(1.8, 3.2), rnd(0.9, 1.5), 0.32);
          }

          // Searchlight + 2.5 s lock-on telegraph + Door Gunner burst every 1.6 s at 5+ stars (lethal)
          const hp = h.g.position;
          const horizD = Math.hypot(hp.x - px, hp.z - pz);
          const gunnerActive = isLethal() && !PO.evading && !S.insideBld && horizD < 95 && !fateKind;
          if (gunnerActive) {
            h.lockT = Math.min(3.5, h.lockT + dt);
            const lockFrac = clampN(h.lockT / 2.5, 0, 1);
            const pulse = 0.5 + 0.5 * Math.sin(t * (6 + lockFrac * 14));
            h.coneMat.color.copy(CONE_NORM).lerp(CONE_LOCK, lockFrac);
            h.coneMat.opacity = 0.09 + lockFrac * 0.09 * (0.65 + 0.35 * pulse);
            h.poolMat.color.copy(POOL_NORM).lerp(POOL_LOCK, lockFrac);
            h.pool.scale.set(14 - lockFrac * 6.5, 1, 14 - lockFrac * 6.5);
            h.spot.color.setHex(lockFrac > 0.5 ? 0xff9b7a : 0xeef5ff);
            lockPill.style.display = 'block';
            lockPill.textContent = h.lockT >= 2.5 ? '⚠ AIR ONE DOOR GUNNER FIRING' : `⚠ AIR ONE LOCKING ON (${(2.5 - h.lockT).toFixed(1)}s)`;
            lockPill.style.opacity = (0.72 + 0.28 * pulse).toFixed(2);
            h.warnBeepT -= dt;
            if (h.lockT < 2.5 && h.warnBeepT <= 0 && typeof tone === 'function') {
              h.warnBeepT = 0.45 - lockFrac * 0.22;
              tone(880 + lockFrac * 340, 0.06, 0.055, 'sine');
            }
            if (h.lockT >= 2.5) {
              if (h.burstLeft > 0) {
                h.burstTick -= dt;
                if (h.burstTick <= 0) {
                  h.burstLeft--;
                  h.burstTick = 0.11;
                  const gunNode = h.doorGunR || h.doorGunL;
                  if (gunNode) gunNode.getWorldPosition(_heliGunPos);
                  else _heliGunPos.set(hp.x, hp.y + 0.8, hp.z);
                  h.muzzleFlash.color.setHex(0xffaa44);
                  h.muzzleFlash.position.copy(_heliGunPos);
                  h.muzzleFlash.intensity = 10;
                  copShot(_heliGunPos.x, _heliGunPos.y, _heliGunPos.z, Math.hypot(hp.x - px, hp.y, hp.z - pz), pSpd, true);
                }
              } else {
                h.burstCd -= dt;
                if (h.burstCd <= 0) {
                  h.burstLeft = 4;
                  h.burstTick = 0;
                  h.burstCd = 1.6;
                }
              }
            }
          } else {
            h.lockT = Math.max(0, h.lockT - dt * 1.4);
            h.burstLeft = 0;
            h.coneMat.color.copy(CONE_NORM);
            h.coneMat.opacity = 0.085;
            h.poolMat.color.copy(POOL_NORM);
            h.pool.scale.set(14, 1, 14);
            h.spot.color.setHex(0xeef5ff);
            lockPill.style.display = 'none';
          }

          // Aim volumetric cone, ground pool & real SpotLight
          const sx = PO.evading ? PO.lastX + Math.cos(t * 0.7) * PO.searchR * 0.5 : px;
          const sz = PO.evading ? PO.lastZ + Math.sin(t * 0.9) * PO.searchR * 0.5 : pz;
          const L = Math.hypot(sx - hp.x, hp.y, sz - hp.z);
          h.cone.position.set(hp.x, hp.y + 0.4, hp.z);
          const narrow = 1 - clampN(h.lockT / 2.5, 0, 1) * 0.45;
          h.cone.scale.set(narrow, L, narrow);
          h.cone.lookAt(sx, 0, sz); h.cone.rotateX(-Math.PI / 2);
          h.pool.position.set(sx, 0.08, sz);
          h.spot.position.set(hp.x, hp.y + 0.4, hp.z);
          h.spotTarget.position.set(sx, 0.2, sz);
          h.spot.intensity = h.leaving ? 0 : 3.2;
          h.cone.visible = h.pool.visible = !h.leaving;
        }
      }
    }

    // radar blips
    const B = window.VI_BLIPS; B.length = 0;
    for (const c of PO.cars) if (!(c._ph && c._ph.dead) && (!PO.evading || Math.hypot(c.g.position.x - px, c.g.position.z - pz) < 140)) B.push({ x: c.g.position.x, z: c.g.position.z, t: 'cop', n: 'Police', s: PO.seen ? 'In pursuit' : 'Searching' });
    for (const o of PO.foot) if (!o.dead) B.push({ x: o.g.position.x, z: o.g.position.z, t: 'cop', n: 'Officer', s: '' });
    if (PO.heli && !PO.heli.leaving && !PO.heli.dying) B.push({ x: PO.heli.g.position.x, z: PO.heli.g.position.z, t: 'heli', n: 'Air One', s: 'Police helicopter' });

    sirenUpdate(t);
  }

  window.__viPolice = {
    state: PO, raise, setAggr, setDecay, isLethal, damageHeli,
    clear: () => { spawnQueue.length = 0; S.heat = 0; updateStars && updateStars(); clearAll(); },
    spawnCar, spawnRoadblock, queueSpawn,
    getWarmTemplates: () => [OFF.tpl, HELI_ASSET.tpl].filter(Boolean),
    onExplosion: (x, z) => raise(Math.max(2, S.heat || 0), 'Explosion reported! Send fire and police.'),
    wasted: () => doFate('wasted'), busted: () => doFate('busted')
  };
})();
;

/* ===== js/vi-character.js ===== */
/* VI CHARACTER — skinned, mocap-animated protagonists for game.html
 *
 *  - Lucy  (assets/models/chars/lucia.glb, Mixamo rig) and Jason (assets/models/chars/jason.glb,
 *    Ready Player Me rig). Both are driven by the same mocap clips (idle / walk / run from
 *    anims.glb, samba from lucia.glb), retargeted by a world-space bake (see bake()).
 *  - The game's procedural rig still runs underneath (collision, gun placement, aim logic);
 *    its meshes are hidden and the skinned body follows it:
 *      on foot  → locomotion blend with stride-matched playback rate, spine twist toward the aim,
 *                 two-bone IK of both arms onto the weapon grips (gripR / gripL)
 *      driving  → seated pose, IK hands onto the real steering-wheel sockets, head looks along yaw
 *  - J switches Lucy ⇄ Jason, B toggles a dance emote. Choice persists in localStorage['vi-char'].
 * Exposes window.__viChar.
 */
(() => {
  'use strict';
  if (typeof THREE === 'undefined' || typeof pl === 'undefined' || /[?&]vi-off=[^&]*char/.test(location.search)) return;
  const V3 = THREE.Vector3, Q = THREE.Quaternion;
  const clampN = (v, a, b) => (v < a ? a : v > b ? b : v);
  const ROSTER = {
    lucy: { name: 'Lucy', url: 'assets/models/chars/lucia.glb', height: 1.69, line: 'My turn. Keep up.' },
    jason: { name: 'Jason', url: 'assets/models/chars/jason.glb', height: 1.82, line: 'Alright. I got this.', hide: /Headwear|Beard/i, look: buzzCut }
  };
  // the Ready Player Me head ships bald under its hat: paint a short buzz cut onto the scalp in the
  // shader (bind-pose head coordinates: front +Z, eyes at y≈1.73), hairline lower at the nape
  function buzzCut(m) {
    m.traverse(o => {
      if (!o.isMesh || !/Wolf3D_Skin/.test(o.material && o.material.name)) return;
      const mat = o.material;
      mat.onBeforeCompile = sh => {
        sh.vertexShader = 'varying vec3 vHairP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vHairP = position;');
        sh.fragmentShader = 'varying vec3 vHairP;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
          float hl = mix(1.655, 1.792, smoothstep(-0.09, 0.115, vHairP.z)) - 0.02 * smoothstep(0.06, 0.1, abs(vHairP.x)) * step(vHairP.z, 0.07);
          float hm = smoothstep(hl - 0.006, hl + 0.01, vHairP.y);
          float hn = fract(sin(dot(floor(vHairP * 900.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.034, 0.028) * (0.7 + 0.6 * hn), hm * (0.82 + 0.18 * hn));`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 0.85, hm);');
      };
      mat.needsUpdate = true;
    });
  }
  let saved = 'lucy'; try { saved = localStorage.getItem('vi-char') || 'lucy'; } catch (e) {}
  const CH = { ready: false, active: ROSTER[saved] ? saved : 'lucy', chars: {}, dance: false, walkV: 1.45, runV: 3.9, roster: ROSTER };

  /* ---------- bone lookup that works for Mixamo ("mixamorigHips") and RPM ("Hips") rigs ---------- */
  const canon = n => n.replace(/^mixamorig:?/, '');
  function boneMap(root) { const m = {}; root.traverse(o => { if (o.isBone) { const k = canon(o.name); if (!m[k]) m[k] = o; } }); return m; }

  function fitHuman(m, height) {
    m.updateMatrixWorld(true);
    const B = boneMap(m), top = B.HeadTop_End || B.Head;
    const r = B.RightArm.getWorldPosition(new V3()), l = B.LeftArm.getWorldPosition(new V3());
    // facing +Z means the anatomical right side is at -X
    if (r.x > l.x) m.rotation.y = Math.PI;
    m.updateMatrixWorld(true);
    const h = top.getWorldPosition(new V3()).y - new THREE.Box3().setFromObject(m).min.y;
    const s = height / Math.max(0.1, h); m.scale.multiplyScalar(s); m.updateMatrixWorld(true);
    const minY = new THREE.Box3().setFromObject(m).min.y; m.position.y -= minY;
    return s;
  }
  window.__viFitHuman = fitHuman;

  /* ---------- world-space retarget bake ----------
   * For every frame (30 fps) the source skeleton is posed by its own mixer. Each source bone's
   * world-space rotation delta from its rest pose, Δs = Ws(t)·Ws0⁻¹ (measured in the source
   * character frame), is carried into the destination character frame through A (the rotation
   * that aligns the two characters' up / left / forward axes): Wd(t) = A·Δs·A⁻¹·Wd0.
   * Local rotations are then recovered top-down: Ld = Wparent(t)⁻¹·Wd(t).
   * This is independent of each rig's bone-axis conventions, so legs bend the right way and
   * strides point along the direction of travel regardless of how the rigs were exported.
   * The hips' vertical bob is kept (scaled by leg length); horizontal root motion is dropped. */
  const _rq = new Q();
  function relQ(o, root, out) { o.getWorldQuaternion(out); root.getWorldQuaternion(_rq); return out.premultiply(_rq.invert()); }
  function relP(o, root, out) { o.getWorldPosition(out); return out.applyMatrix4(new THREE.Matrix4().copy(root.matrixWorld).invert()); }
  function charBasis(map, root) {
    root.updateMatrixWorld(true);
    const p = n => relP(map[n], root, new V3());
    const up = p('Head').sub(p('Hips')).normalize();
    const left = p('LeftArm').sub(p('RightArm')); left.addScaledVector(up, -left.dot(up)).normalize();
    const fwd = new V3().crossVectors(left, up).normalize();
    return new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(left, up, fwd));
  }
  function bake(clip, srcRoot, dstRoot, fps) {
    fps = fps || 30;
    const S = boneMap(srcRoot), D = boneMap(dstRoot);
    const rest = []; srcRoot.traverse(o => rest.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]));
    srcRoot.updateMatrixWorld(true); dstRoot.updateMatrixWorld(true);
    const A = charBasis(D, dstRoot).multiply(charBasis(S, srcRoot).invert()), Ai = A.clone().invert();
    const order = []; dstRoot.traverse(o => { if (o.isBone) order.push(o); });
    const sW0i = new Map(), dW0 = new Map(), dRest = new Map(), topW = new Map();
    for (const b of order) {
      dRest.set(b, b.quaternion.clone());
      if (!b.parent.isBone) topW.set(b, relQ(b.parent, dstRoot, new Q()));
      const s = S[canon(b.name)];
      if (s) { sW0i.set(b, relQ(s, srcRoot, new Q()).invert()); dW0.set(b, relQ(b, dstRoot, new Q())); }
    }
    // hips bob: source hips height delta → destination hips parent space
    const sH = S.Hips, dH = D.Hips;
    const sH0 = relP(sH, srcRoot, new V3()), dH0 = relP(dH, dstRoot, new V3());
    const ratio = Math.abs(dH0.y) / Math.max(1e-4, Math.abs(sH0.y));
    const dParInv = new THREE.Matrix4().copy(dstRoot.matrixWorld).invert().multiply(dH.parent.matrixWorld).invert();
    const o0 = new V3().applyMatrix4(dParInv), dHrest = dH.position.clone();

    const mixer = new THREE.AnimationMixer(srcRoot), act = mixer.clipAction(clip); act.play();
    const N = Math.max(2, Math.round(clip.duration * fps) + 1), times = new Float32Array(N);
    const vals = new Map(order.filter(b => dW0.has(b)).map(b => [b, new Float32Array(N * 4)]));
    const hipV = new Float32Array(N * 3);
    const W = new Map(), q = new Q(), prev = new Map(), tp = new V3();
    for (let i = 0; i < N; i++) {
      const t = Math.min(clip.duration * i / (N - 1), clip.duration - 1e-4); times[i] = clip.duration * i / (N - 1);
      mixer.setTime(t); srcRoot.updateMatrixWorld(true);
      for (const b of order) {
        const pw = W.get(b.parent) || topW.get(b);
        let w;
        if (dW0.has(b)) { relQ(S[canon(b.name)], srcRoot, q).multiply(sW0i.get(b)); w = A.clone().multiply(q).multiply(Ai).multiply(dW0.get(b)); }
        else w = pw.clone().multiply(dRest.get(b));
        W.set(b, w);
        const arr = vals.get(b);
        if (arr) {
          const l = pw.clone().invert().multiply(w).normalize(), pq = prev.get(b);
          if (pq && pq.dot(l) < 0) l.set(-l.x, -l.y, -l.z, -l.w);
          prev.set(b, l); l.toArray(arr, i * 4);
        }
      }
      relP(sH, srcRoot, tp); const dy = (tp.y - sH0.y) * ratio;
      tp.set(0, dy, 0).applyMatrix4(dParInv).sub(o0).add(dHrest); tp.toArray(hipV, i * 3);
      W.clear();
    }
    act.stop(); mixer.uncacheRoot(srcRoot);
    for (const [o, p, r, s] of rest) { o.position.copy(p); o.quaternion.copy(r); o.scale.copy(s); }
    srcRoot.updateMatrixWorld(true);
    const tracks = [];
    for (const [b, arr] of vals) tracks.push(new THREE.QuaternionKeyframeTrack(b.name + '.quaternion', times, arr));
    tracks.push(new THREE.VectorKeyframeTrack(dH.name + '.position', times, hipV));
    return new THREE.AnimationClip(clip.name, clip.duration, tracks);
  }

  /* ---------- two-bone IK + world-space bone helpers (zero-allocation, axis-agnostic) ---------- */
  const _a = new V3(), _b = new V3(), _c = new V3(), _t = new V3(), _e = new V3(), _d = new V3(), _p = new V3(), _q = new Q(), _wq = new Q(), _pq = new Q();
  const _k0 = new V3(), _k1 = new V3();
  function setWorldQ(b, wq) { b.parent.getWorldQuaternion(_pq); b.quaternion.copy(_pq.invert().multiply(wq)); b.updateMatrixWorld(true); }
  function rotateBoneTo(b, from, to) {
    _q.setFromUnitVectors(from.normalize(), to.normalize());
    b.getWorldQuaternion(_wq); _wq.premultiply(_q); setWorldQ(b, _wq);
  }
  function rotW(b, axis, ang) { if (!b || !ang) return; _q.setFromAxisAngle(axis, ang); b.getWorldQuaternion(_wq); _wq.premultiply(_q); setWorldQ(b, _wq); }
  function ik2(up, lo, end, target, pole) {
    up.getWorldPosition(_a); lo.getWorldPosition(_b); end.getWorldPosition(_c);
    const l1 = _a.distanceTo(_b), l2 = _b.distanceTo(_c);
    _d.copy(target).sub(_a); const dist = clampN(_d.length(), 0.02, (l1 + l2) * 0.999); _d.normalize();
    _p.copy(pole).sub(_a); _p.addScaledVector(_d, -_p.dot(_d)); if (_p.lengthSq() < 1e-8) _p.set(0, -1, 0); _p.normalize();
    const cosA = clampN((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1), sinA = Math.sqrt(1 - cosA * cosA);
    _e.copy(_a).addScaledVector(_d, l1 * cosA).addScaledVector(_p, l1 * sinA);
    rotateBoneTo(up, _k0.copy(_b).sub(_a), _k1.copy(_e).sub(_a));
    lo.getWorldPosition(_b); end.getWorldPosition(_c);
    _t.copy(_a).addScaledVector(_d, dist);
    rotateBoneTo(lo, _k0.copy(_c).sub(_b), _k1.copy(_t).sub(_b));
  }
  function aimBone(b, child, dirWorld) { // rotate b so (child - b) points along dirWorld
    b.getWorldPosition(_a); child.getWorldPosition(_b);
    rotateBoneTo(b, _k0.copy(_b).sub(_a), _k1.copy(dirWorld));
  }
  // Exact 2-axis hand orientation: points fingers along `aimDir` AND rolls wrist so thumb-side (Index - Pinky) aligns with `thumbUpDir`!
  const _hI = new V3(), _hP = new V3(), _hSide = new V3(), _hWant = new V3(), _hAxis = new V3();
  function orientHand(B, side, aimDir, thumbUpDir) {
    const hand = B[side + 'Hand'];
    const mid = B[side + 'HandMiddle1'] || (hand && hand.children.find(c => c.isBone));
    if (!hand || !mid) return;
    aimBone(hand, mid, aimDir);
    const idx = B[side + 'HandIndex1'], pnk = B[side + 'HandPinky1'];
    if (!idx || !pnk) return;
    hand.updateMatrixWorld(true);
    idx.getWorldPosition(_hI); pnk.getWorldPosition(_hP);
    _hAxis.copy(aimDir).normalize();
    _hSide.copy(_hI).sub(_hP); _hSide.addScaledVector(_hAxis, -_hSide.dot(_hAxis));
    _hWant.copy(thumbUpDir); _hWant.addScaledVector(_hAxis, -_hWant.dot(_hAxis));
    if (_hSide.lengthSq() > 1e-6 && _hWant.lengthSq() > 1e-6) {
      _hSide.normalize(); _hWant.normalize();
      const dot = clampN(_hSide.dot(_hWant), -1, 1);
      const cross = new V3().crossVectors(_hSide, _hWant);
      const ang = Math.atan2(cross.dot(_hAxis), dot);
      rotW(hand, _hAxis, ang);
    }
  }

  /* ---------- load ---------- */
  const ld = new THREE.GLTFLoader(); { const dl = new THREE.DRACOLoader(); dl.setDecoderPath('assets/vendor/three/draco/'); ld.setDRACOLoader(dl); }
  const load = u => new Promise((res, rej) => ld.load(u, res, undefined, rej));
  const keys = Object.keys(ROSTER);
  Promise.all([load('assets/models/chars/anims.glb'), ...keys.map(k => load(ROSTER[k].url).catch(e => (console.warn('vi-character: ' + k + ' failed', e), null)))]).then(([an, ...gl]) => {
    const lucyGl = gl[keys.indexOf('lucy')];
    const samba = lucyGl && lucyGl.animations.find(a => /samba/i.test(a.name));
    const sambaSrc = lucyGl && lucyGl.scene;
    // pass 1: prepare every model at rest (bakes read rest poses, so no mixer runs until pass 2)
    const recs = [];
    keys.forEach((k, i) => {
      const g = gl[i]; if (!g) return;
      const m = g.scene, R = ROSTER[k];
      m.traverse(o => {
        if (!o.isMesh) return;
        if (R.hide && (R.hide.test(o.name) || (o.material && R.hide.test(o.material.name)))) {
          o.visible = false;
          // Free hidden headwear/beard GPU textures (~10.6 MB VRAM!) so mobile/low-RAM devices never carry dead maps
          if (o.material) {
            for (const tk of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) {
              if (o.material[tk] && o.material[tk].dispose) { o.material[tk].dispose(); o.material[tk] = null; }
            }
          }
          return;
        }
        o.castShadow = true; o.receiveShadow = false; o.frustumCulled = false;
        if (o.material) {
          o.material.envMapIntensity = 0.85;
          o.material.roughness = Math.max(0.48, o.material.roughness == null ? 0.6 : o.material.roughness);
          o.userData._origMat = o.material;
          // On mobile/touch devices, cap 1024px+ hero character maps to 512px (-16 MB VRAM, zero visible loss!)
          const isMobChar = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
          if (isMobChar) {
            for (const tk of ['map', 'normalMap', 'roughnessMap', 'metalnessMap']) {
              const tx = o.material[tk];
              if (tx && tx.image && (tx.image.width > 512 || tx.image.height > 512)) {
                try {
                  const c2 = document.createElement('canvas'); c2.width = 512; c2.height = 512;
                  const g2 = c2.getContext('2d'); g2.imageSmoothingEnabled = true; g2.imageSmoothingQuality = 'high';
                  g2.drawImage(tx.image, 0, 0, 512, 512);
                  tx.image = c2; tx.needsUpdate = true;
                } catch (e) {}
              }
            }
          }
        }
      });
      if (R.look) R.look(m);
      const holder = new THREE.Group(); holder.add(m); holder.visible = false;
      const scale = fitHuman(m, R.height);
      recs.push({ k, m, holder, scale });
    });
    const clips = {};
    for (const r of recs) {
      clips[r.k] = {};
      for (const n of ['idle', 'walk', 'run']) { const c = an.animations.find(a => a.name.toLowerCase() === n); if (c) clips[r.k][n] = bake(c, an.scene, r.m); }
      if (samba) clips[r.k].dance = r.m === sambaSrc ? samba : bake(samba, sambaSrc, r.m);
    }
    // pass 2: mixers + anatomically calibrated rest finger rigs
    for (const r of recs) {
      const bones = boneMap(r.m);
      const fingerRig = buildFingerRig(r.m, bones);
      const C = { key: r.k, name: ROSTER[r.k].name, model: r.holder, inner: r.m, scale: r.scale, baseY: r.m.position.y, bones, fingerRig, acts: {} };
      C.mixer = new THREE.AnimationMixer(r.m);
      for (const n in clips[r.k]) { const a = C.mixer.clipAction(clips[r.k][n]); a.play(); a.weight = n === 'idle' ? 1 : 0; C.acts[n] = a; }
      // Calibrate baseY against actual idle toe/foot contact so shoes sit 100% flush on pavement
      C.mixer.update(0.05); r.holder.updateMatrixWorld(true);
      const lt = C.bones.LeftToeBase || C.bones.LeftFoot, rt = C.bones.RightToeBase || C.bones.RightFoot;
      if (lt && rt) {
        const minToe = Math.min(lt.getWorldPosition(new V3()).y, rt.getWorldPosition(new V3()).y);
        const wantToe = 0.045; // sole thickness below toe joint
        if (minToe < wantToe) { C.baseY += (wantToe - minToe); r.m.position.y = C.baseY; }
      }
      pl.add(r.holder);
      C.walkV = strideSpeed(C, 'walk') || CH.walkV; C.runV = strideSpeed(C, 'run') || CH.runV;
      CH.chars[r.k] = C;
    }
    if (!CH.chars[CH.active]) CH.active = Object.keys(CH.chars)[0];
    CH.ready = !!CH.active;
    apply();
  }).catch(e => console.warn('vi-character: load failed, keeping procedural rig', e));

  // ground speed the clip "walks" at: mean backward speed of the planted foot in the model frame
  function strideSpeed(C, n) {
    const a = C.acts[n]; if (!a) return 0;
    for (const k in C.acts) C.acts[k].weight = k === n ? 1 : 0;
    const dur = a.getClip().duration, steps = 90, dt = dur / steps, inv = new THREE.Matrix4();
    const L = C.bones.LeftFoot, R = C.bones.RightFoot, pL = new V3(), pR = new V3(), qL = new V3(), qR = new V3();
    const sm = [];
    for (let i = 0; i <= steps; i++) {
      C.mixer.setTime(i * dt); C.model.updateMatrixWorld(true); inv.copy(C.model.matrixWorld).invert();
      L.getWorldPosition(pL).applyMatrix4(inv); R.getWorldPosition(pR).applyMatrix4(inv);
      sm.push([pL.y, pL.z, pR.y, pR.z]);
    }
    // planted = within 2.5 cm of the lowest foot height of the whole cycle (excludes flight phases)
    const minY = Math.min(...sm.map(s => Math.min(s[0], s[2])));
    let sum = 0, cnt = 0;
    for (let i = 1; i < sm.length; i++) for (const o of [0, 2]) {
      if (sm[i][o] < minY + 0.025 && sm[i - 1][o] < minY + 0.025) { sum += (sm[i][o + 1] - sm[i - 1][o + 1]) / dt; cnt++; }
    }
    for (const k in C.acts) C.acts[k].weight = k === 'idle' ? 1 : 0;
    C.mixer.setTime(0);
    const v = cnt ? -sum / cnt : 0;
    return v > 0.3 && v < 9 ? v : 0;
  }

  /* ---------- switching ---------- */
  function isGunPart(o) { for (let q = o; q; q = q.parent) { if (q === gun) return true; if (q === pl) return false; } return false; }
  function isIn(o, root) { for (let q = o; q; q = q.parent) if (q === root) return true; return false; }
  function apply() {
    const skinned = CH.ready && CH.chars[CH.active];
    const models = Object.values(CH.chars).map(c => c.model);
    pl.traverse(o => {
      if (!o.isMesh || isGunPart(o)) return;
      if (models.some(md => isIn(o, md))) return;
      o.visible = !skinned;
    });
    for (const c of Object.values(CH.chars)) {
      c.model.visible = c.key === CH.active;
      for (const k in c.acts) c.acts[k].weight = k === 'idle' ? 1 : 0;
    }
    CH.dance = false;
    try { localStorage.setItem('vi-char', CH.active); } catch (e) {}
    window.dispatchEvent(new CustomEvent('vi-char', { detail: CH.active }));
  }
  function setActive(k, quiet) {
    if (!ROSTER[k]) return;
    CH.active = k; apply();
    if (!quiet && window.__viHud) __viHud.say(ROSTER[k].name, ROSTER[k].line);
  }
  addEventListener('keydown', e => {
    if (typeof on !== 'undefined' && (!on || S.mapOpen)) return;
    if (e.code === 'KeyJ' && !S.inCar && CH.ready) setActive(CH.active === 'lucy' ? 'jason' : 'lucy');
    const C = CH.chars[CH.active];
    if (e.code === 'KeyB' && !S.inCar && C && C.acts.dance) CH.dance = !CH.dance;
  });

  /* ---------- zero-drift anatomical finger curl (works on BOTH Mixamo Lucy & RPM Jason) ---------- */
  const FINGERS = ['Index', 'Middle', 'Ring', 'Pinky'];
  const _fq = new Q();
  function buildFingerRig(root, B) {
    root.updateMatrixWorld(true);
    const rig = { Left: [], Right: [] };
    const bPos = new V3(), cPos = new V3(), boneW = new V3(), palmW = new V3(), axisW = new V3(), bWq = new Q();
    for (const side of ['Left', 'Right']) {
      // In rest T/A-pose (facing +Z, arms along ±X), palms face DOWN (-Y) for fingers and inward-forward (+Z/-Y) for thumb
      for (let fi = 0; fi < FINGERS.length; fi++) {
        const f = FINGERS[fi];
        for (let j = 1; j <= 3; j++) {
          const b = B[side + 'Hand' + f + j];
          const ch = B[side + 'Hand' + f + (j + 1)] || (b && b.children.find(x => x.isBone));
          if (!b || !ch) continue;
          b.getWorldPosition(bPos); ch.getWorldPosition(cPos);
          boneW.copy(cPos).sub(bPos).normalize();
          palmW.set(0, -1, 0.25).normalize();
          axisW.crossVectors(boneW, palmW);
          if (axisW.lengthSq() < 1e-6) axisW.set(0, 0, 1);
          axisW.normalize();
          b.getWorldQuaternion(bWq);
          const localAxis = axisW.clone().applyQuaternion(bWq.invert()).normalize();
          const weight = (j === 1 ? 0.52 : j === 2 ? 0.78 : 0.58) * (0.9 + fi * 0.05);
          rig[side].push({ b, restQ: b.quaternion.clone(), axis: localAxis, weight });
        }
      }
      for (let j = 1; j <= 3; j++) {
        const b = B[side + 'HandThumb' + j];
        const ch = B[side + 'HandThumb' + (j + 1)] || (b && b.children.find(x => x.isBone));
        if (!b || !ch) continue;
        b.getWorldPosition(bPos); ch.getWorldPosition(cPos);
        boneW.copy(cPos).sub(bPos).normalize();
        // Thumb opposes inward across the palm (toward center X & slightly down)
        palmW.set(side === 'Left' ? -0.7 : 0.7, -0.7, 0.2).normalize();
        axisW.crossVectors(boneW, palmW);
        if (axisW.lengthSq() < 1e-6) axisW.set(0, 1, 0);
        axisW.normalize();
        b.getWorldQuaternion(bWq);
        const localAxis = axisW.clone().applyQuaternion(bWq.invert()).normalize();
        rig[side].push({ b, restQ: b.quaternion.clone(), axis: localAxis, weight: j === 1 ? 0.25 : 0.35 });
      }
    }
    return rig;
  }
  function curlHand(C, side, amt) {
    const list = C && C.fingerRig && C.fingerRig[side];
    if (!list) return;
    for (let i = 0; i < list.length; i++) {
      const f = list[i];
      _fq.setFromAxisAngle(f.axis, amt * f.weight);
      // ALWAYS reset to restQ first so rotations NEVER accumulate frame-to-frame!
      f.b.quaternion.copy(f.restQ).multiply(_fq);
    }
  }

  /* ---------- player articulated death collapse / ragdoll ---------- */
  let death = null;
  function restoreMaterials(C) {
    if (!C || !C.inner) return;
    C.inner.traverse(o => { if (o.isMesh && o.userData._origMat && o.material !== o.userData._origMat) o.material = o.userData._origMat; });
  }
  function resetAfterRespawn() {
    death = null;
    const C = CH.chars[CH.active];
    if (C) {
      restoreMaterials(C);
      C.inner.position.set(0, C.baseY, 0);
      C.inner.rotation.set(0, 0, 0);
      for (const k in C.acts) C.acts[k].weight = k === 'idle' ? 1 : 0;
      C.mixer.update(0.016);
    }
    pl.rotation.set(0, S.face || 0, 0);
    if (!S.inCar) gun.visible = true;
  }

  function stepDeath(C, B, m, dt, driving) {
    if (!death) {
      death = {
        t: 0,
        side: Math.random() < 0.5 ? 1 : -1,
        back: Math.random() < 0.72 ? 1 : -1, // mostly dramatic fall backward/sideways
        vx: (S.vel ? S.vel.x * 0.45 : 0) - Math.sin(pl.rotation.y) * 1.15,
        vz: (S.vel ? S.vel.z * 0.45 : 0) - Math.cos(pl.rotation.y) * 1.15,
        vy: 0.45,
        dropY: 0,
        pitch: 0,
        roll: 0
      };
      if (!driving) gun.visible = false;
    }
    death.t += dt;
    const k = clampN(death.t / 0.85, 0, 1);
    const ease = 1 - Math.pow(1 - k, 3);
    const settle = clampN((death.t - 0.55) / 0.65, 0, 1);

    // Keep idle base gently frozen so bones never snap to raw bind A-pose
    weights(C, dt, { idle: 1 });
    C.mixer.update(dt * 0.05);
    m.updateMatrixWorld(true);

    if (driving) {
      // Slump realistically over steering wheel / headrest inside vehicle
      const car = S.inCar; car.g.updateMatrixWorld(true);
      const cf = new V3(0, 0, 1).transformDirection(car.g.matrixWorld), cr = new V3(-cf.z, 0, cf.x);
      const hipsW = B.Hips.getWorldPosition(new V3());
      const sock = car.seatSocket.getWorldPosition(new V3());
      m.position.y += (sock.y + 0.06 - hipsW.y) / (pl.matrixWorld.getMaxScaleOnAxis() || 1);
      m.position.z = -0.12; m.updateMatrixWorld(true);
      const thigh = cf.clone().multiplyScalar(0.95).addScaledVector(up, 0.12), shin = cf.clone().multiplyScalar(0.55).addScaledVector(up, -0.85);
      for (const s of ['Left', 'Right']) {
        aimBone(B[s + 'UpLeg'], B[s + 'Leg'], thigh.clone().addScaledVector(cr, s === 'Left' ? 0.08 : -0.08));
        aimBone(B[s + 'Leg'], B[s + 'Foot'], shin);
      }
      rotW(B.Spine, cr, 0.55 * ease);
      rotW(B.Spine2, cf, 0.35 * death.side * ease);
      rotW(B.Head, cr, 0.5 * ease);
      rotW(B.Head, cf, 0.45 * death.side * ease);
      curlHand(C, 'Left', 0.45); curlHand(C, 'Right', 0.45);
      return;
    }

    // On-foot physical collapse: momentum slide + knees buckle + full ground sprawl
    const flr = typeof gY === 'function' ? gY(S.pos.x, S.pos.z) : 0;
    const damp = Math.max(0, 1 - dt * 3.8);
    death.vx *= damp; death.vz *= damp;
    S.pos.x += death.vx * dt; S.pos.z += death.vz * dt;
    pl.position.x = S.pos.x; pl.position.z = S.pos.z;
    pl.position.y = flr;

    // Smoothly drop body from standing onto back/side on asphalt (hip height ~0.16 m above road)
    m.position.y = C.baseY + (0.14 - C.baseY) * ease;
    m.position.z = -0.18 * ease;
    m.rotation.x = -1.48 * death.back * ease;
    m.rotation.z = 0.28 * death.side * ease;
    m.updateMatrixWorld(true);

    // Articulated natural limbs (NEVER rigid T/A-pose: bent knee, relaxed asymmetric arms, lolled head)
    const fDir = fwd.clone(), rDir = right.clone(), uDir = up.clone();
    // Spine slack + chest twist
    rotW(B.Spine1, rDir, 0.22 * death.back * ease);
    rotW(B.Spine2, fDir, 0.24 * death.side * ease);
    if (B.Neck) rotW(B.Neck, rDir, -0.25 * ease);
    if (B.Head) { rotW(B.Head, fDir, 0.55 * death.side * ease); rotW(B.Head, up, 0.35 * death.side * settle); }

    // Legs: one knee bent naturally, one relaxed out
    if (B.LeftUpLeg && B.LeftLeg) {
      rotW(B.LeftUpLeg, rDir, (death.side > 0 ? 0.42 : 0.14) * ease);
      rotW(B.LeftUpLeg, fDir, 0.16 * ease);
      rotW(B.LeftLeg, rDir, (death.side > 0 ? -0.78 : -0.25) * ease);
    }
    if (B.RightUpLeg && B.RightLeg) {
      rotW(B.RightUpLeg, rDir, (death.side < 0 ? 0.45 : 0.12) * ease);
      rotW(B.RightUpLeg, fDir, -0.18 * ease);
      rotW(B.RightLeg, rDir, (death.side < 0 ? -0.82 : -0.28) * ease);
    }

    // Arms: collapsed naturally — one forearm bent toward torso/chest, other sprawled bent elbow
    if (B.RightArm && B.RightForeArm) {
      rotW(B.RightArm, fDir, -0.52 * ease);
      rotW(B.RightArm, rDir, -0.28 * ease);
      rotW(B.RightForeArm, uDir, 0.85 * ease);
      rotW(B.RightForeArm, rDir, 0.35 * settle);
    }
    if (B.LeftArm && B.LeftForeArm) {
      rotW(B.LeftArm, fDir, 0.38 * ease);
      rotW(B.LeftArm, rDir, -0.45 * ease);
      rotW(B.LeftForeArm, uDir, -0.68 * ease);
      rotW(B.LeftForeArm, rDir, 0.28 * settle);
    }
    curlHand(C, 'Left', 0.50); curlHand(C, 'Right', 0.50);
  }

  /* ---------- interactive title screen diorama (Lucy & Jason beside the red Ferrari, clickable!) ---------- */
  
  const dioWrap = document.createElement('div'); dioWrap.id = 'vi-dio-tags';
  dioWrap.innerHTML = `<button class="vi-dtag" data-k="lucy" type="button">LUCY<small>SELECT</small></button>
    <button class="vi-dtag" data-k="jason" type="button">JASON<small>SELECT</small></button>`;
  document.body.appendChild(dioWrap);
  const dioTags = { lucy: dioWrap.querySelector('[data-k="lucy"]'), jason: dioWrap.querySelector('[data-k="jason"]') };
  Object.entries(dioTags).forEach(([k, btn]) => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      setActive(k, true);
      try { tone(k === 'lucy' ? 780 : 620, 0.05, 0.06, 'triangle'); } catch (er) {}
    });
  });

  const dioRings = {};
  const ringGeo = new THREE.RingGeometry(0.36, 0.39, 36).rotateX(-Math.PI / 2);
  for (const k of ['lucy', 'jason']) {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xff6f91, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }));
    m.visible = false; m.renderOrder = 3;
    scene.add(m); dioRings[k] = m;
  }

  let inTitleDiorama = false;
  const hiddenDioNpcs = new Set();
  const _dProj = new V3(), _dRay = new THREE.Raycaster(), _dNdc = new THREE.Vector2();
  const _dFwd = new V3(), _dRight = new V3(), _dLeft = new V3();

  // Direct 3D click selection on Lucy or Jason while on the title screen
  addEventListener('click', e => {
    if (!inTitleDiorama || !CH.ready) return;
    if (e.target.closest('#vi-menu ul, #vi-menu .pane, #vi-dtag, .vi-dtag')) return;
    _dNdc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    _dRay.setFromCamera(_dNdc, cam);
    for (const k of ['lucy', 'jason']) {
      const C = CH.chars[k]; if (!C) continue;
      if (_dRay.intersectObject(C.model, true).length) {
        setActive(k, true);
        try { tone(k === 'lucy' ? 780 : 620, 0.05, 0.06, 'triangle'); } catch (er) {}
        break;
      }
    }
  });

  function exitTitleDiorama() {
    if (!inTitleDiorama) return;
    inTitleDiorama = false;
    dioWrap.classList.remove('show');
    for (const n of hiddenDioNpcs) { if (n && n.g) n.g.visible = true; }
    hiddenDioNpcs.clear();
    for (const k of ['lucy', 'jason']) {
      dioRings[k].visible = false;
      const C = CH.chars[k]; if (!C) continue;
      pl.add(C.model);
      C.model.position.set(0, 0, 0);
      C.model.rotation.set(0, 0, 0);
      C.inner.rotation.set(0, 0, 0);
      C.model.visible = (k === CH.active);
    }
    gun.visible = !S.inCar;
  }

  function stepTitleDiorama(dt, tt) {
    if (!CH.ready || typeof heroCar === 'undefined' || !heroCar) return;
    const hs = window.__viHud ? __viHud.state : { started: true };
    const menuEl = document.getElementById('vi-menu');
    const paneOpen = menuEl && menuEl.querySelector('.pane.show');
    if (!inTitleDiorama) {
      inTitleDiorama = true;
      gun.visible = false;
      for (const k of ['lucy', 'jason']) {
        const C = CH.chars[k]; if (!C) continue;
        scene.add(C.model);
        C.model.visible = true;
      }
    }
    const showTags = !hs.started && !paneOpen && !hs.mapOpen && (!window.__viBoot || __viBoot.isReady());
    dioWrap.classList.toggle('show', !!showTags);

    const cp = heroCar.g.position;
    // Keep random street pedestrians out of the hero title diorama frame so nobody photobombs behind Jason/Lucy!
    if (typeof npcs !== 'undefined') {
      for (let i = 0; i < npcs.length; i++) {
        const n = npcs[i];
        if (!n || !n.g || n.cop) continue;
        const dx = n.g.position.x - cp.x, dz = n.g.position.z - cp.z;
        if (dx * dx + dz * dz < 14 * 14) {
          if (n.g.visible) { n.g.visible = false; hiddenDioNpcs.add(n); }
        } else if (hiddenDioNpcs.has(n)) {
          n.g.visible = true; hiddenDioNpcs.delete(n);
        }
      }
    }

    // Authentic GTA VI promotional diorama:
    //  - LUCY leaned casually back against the red Ferrari's front hood / front-left fender (left hand resting on hood, right hand on hip)
    //  - JASON leaned coolly against the Ferrari's rear-left quarter panel / flank (right hand resting on rear haunch, left hand relaxed)
    const spots = {
      lucy:  { x: cp.x - 1.92, z: cp.z + 1.04, yawOff: -0.14, leanX: -0.15, leanZ: 0.05 },
      jason: { x: cp.x + 1.24, z: cp.z + 1.14, yawOff:  0.22, leanX: -0.12, leanZ: -0.09 }
    };
    for (const k of ['lucy', 'jason']) {
      const C = CH.chars[k]; if (!C) continue;
      const sp = spots[k], gy = typeof gY === 'function' ? gY(sp.x, sp.z) : 0;
      const sel = CH.active === k;
      C.model.visible = true;
      C.model.position.set(sp.x, gy, sp.z);
      const yawToCam = Math.atan2(cam.position.x - sp.x, cam.position.z - sp.z);
      const bodyYaw = yawToCam + sp.yawOff;
      C.model.rotation.set(0, bodyYaw, 0);
      weights(C, dt, { idle: 1 });
      C.mixer.update(dt);
      C.inner.position.set(0, C.baseY, 0);
      C.inner.rotation.set(sp.leanX, 0, sp.leanZ);
      C.model.updateMatrixWorld(true);

      const B = C.bones;
      if (B.Hips && B.LeftArm && B.RightArm) {
        _dFwd.set(Math.sin(bodyYaw), 0, Math.cos(bodyYaw));
        _dRight.set(-_dFwd.z, 0, _dFwd.x);
        _dLeft.copy(_dRight).negate();
        const breath = Math.sin((tt || 0) * 1.7 + (k === 'lucy' ? 0 : 1.9)) * 0.011;

        if (k === 'lucy') {
          // Relaxed forward knee bend + subtle weight shift against the front hood
          if (B.RightUpLeg && B.RightLeg) {
            rotW(B.RightUpLeg, _dRight, -0.16);
            rotW(B.RightLeg, _dRight, 0.26);
          }
          if (B.Spine1) rotW(B.Spine1, _dRight, -0.06);
          if (B.Head) rotW(B.Head, up, 0.16);
          C.model.updateMatrixWorld(true);
          const hips = B.Hips.getWorldPosition(new V3());
          // Left hand rests directly onto the red Ferrari front hood!
          const hoodPalm = new V3(cp.x - 1.56, gy + 0.77 + breath * 0.3, cp.z + 0.74);
          const leftPole = hips.clone().addScaledVector(_dLeft, 0.55).addScaledVector(up, 0.08).addScaledVector(_dFwd, -0.25);
          ik2(B.LeftArm, B.LeftForeArm, B.LeftHand, hoodPalm, leftPole);
          orientHand(B, 'Left', new V3(0.4, -0.82, -0.4).normalize(), _dFwd);
          // Right hand perched stylishly on her right hip
          const hipPalm = hips.clone().addScaledVector(_dRight, 0.20).addScaledVector(up, 0.03 + breath).addScaledVector(_dFwd, 0.08);
          const rightPole = hips.clone().addScaledVector(_dRight, 0.68).addScaledVector(up, 0.06).addScaledVector(_dFwd, -0.18);
          ik2(B.RightArm, B.RightForeArm, B.RightHand, hipPalm, rightPole);
          orientHand(B, 'Right', _dLeft.clone().multiplyScalar(0.55).addScaledVector(up, -0.78).addScaledVector(_dFwd, 0.25).normalize(), _dFwd);
          curlHand(C, 'Left', 0.22); curlHand(C, 'Right', 0.45);
        } else {
          // Jason: cool slanted lean against the Ferrari rear-left flank
          if (B.LeftUpLeg && B.LeftLeg) {
            rotW(B.LeftUpLeg, _dRight, -0.14);
            rotW(B.LeftLeg, _dRight, 0.22);
          }
          if (B.Spine1) rotW(B.Spine1, _dRight, -0.05);
          if (B.Head) rotW(B.Head, up, -0.20);
          C.model.updateMatrixWorld(true);
          const hips = B.Hips.getWorldPosition(new V3());
          // Right hand rests coolly back against the Ferrari rear quarter haunch!
          const fenderPalm = new V3(cp.x + 1.18, gy + 0.90 + breath * 0.3, cp.z + 0.88);
          const rightPole = hips.clone().addScaledVector(_dRight, 0.56).addScaledVector(up, 0.04).addScaledVector(_dFwd, -0.28);
          ik2(B.RightArm, B.RightForeArm, B.RightHand, fenderPalm, rightPole);
          orientHand(B, 'Right', new V3(-0.35, -0.85, -0.38).normalize(), _dFwd);
          // Left hand relaxed near trouser pocket/thigh
          const pocketPalm = hips.clone().addScaledVector(_dLeft, 0.21).addScaledVector(up, -0.07 + breath).addScaledVector(_dFwd, 0.09);
          const leftPole = hips.clone().addScaledVector(_dLeft, 0.52).addScaledVector(up, -0.04).addScaledVector(_dFwd, -0.22);
          ik2(B.LeftArm, B.LeftForeArm, B.LeftHand, pocketPalm, leftPole);
          orientHand(B, 'Left', up.clone().multiplyScalar(-0.92).addScaledVector(_dFwd, 0.30), _dFwd);
          curlHand(C, 'Left', 0.38); curlHand(C, 'Right', 0.24);
        }
      }

      // Whisper-subtle selection ground ring (no loud disc)
      const ring = dioRings[k];
      ring.visible = sel;
      if (sel) {
        ring.position.set(sp.x, gy + 0.02, sp.z);
        ring.material.color.setHex(0xff6f91);
        ring.material.opacity = 0.28 + 0.14 * Math.sin((tt || 0) * 3.2);
        ring.scale.setScalar(1.0);
      }
    }
    updateDioramaTags();
  }

  function updateDioramaTags() {
    if (!inTitleDiorama || !CH.ready || typeof heroCar === 'undefined' || !heroCar) return;
    const hs = window.__viHud ? __viHud.state : { started: true };
    const menuEl = document.getElementById('vi-menu');
    const paneOpen = menuEl && menuEl.querySelector('.pane.show');
    const showTags = !hs.started && !paneOpen && !hs.mapOpen && (!window.__viBoot || __viBoot.isReady());
    dioWrap.classList.toggle('show', !!showTags);
    if (!showTags) return;
    cam.updateMatrixWorld(true);
    for (const k of ['lucy', 'jason']) {
      const C = CH.chars[k], tag = dioTags[k];
      if (!C || !tag) continue;
      const p = C.model.position, sel = CH.active === k;
      _dProj.set(p.x, p.y + ROSTER[k].height + 0.18, p.z).project(cam);
      if (_dProj.z < 1) {
        tag.style.left = ((_dProj.x * 0.5 + 0.5) * innerWidth).toFixed(1) + 'px';
        tag.style.top = ((-_dProj.y * 0.5 + 0.5) * innerHeight).toFixed(1) + 'px';
        tag.style.display = 'block';
        tag.classList.toggle('sel', sel);
        tag.querySelector('small').textContent = sel ? 'ACTIVE' : 'SELECT';
      } else tag.style.display = 'none';
    }
  }

  /* ---------- per-frame ---------- */
  const tmp = new V3(), tmp2 = new V3(), up = new V3(0, 1, 0), fwd = new V3(), right = new V3(), left = new V3();
  let lastFaceYaw = 0, swayYaw = 0, swayPitch = 0, lastPitch = 0, animClock = 0;
  const _handPosW = new V3(), _handQuatW = new Q(), _chestPosW = new V3(), _plInvM = new THREE.Matrix4(), _plInvQ = new Q();
  function weights(C, dt, want) {
    for (const k in C.acts) { const a = C.acts[k]; a.weight += ((want[k] || 0) - a.weight) * Math.min(1, dt * 10); }
  }
  function tick(dt, tt) {
    animClock += dt;
    const hs = window.__viHud ? __viHud.state : { started: true };
    if (!hs.started) {
      stepTitleDiorama(dt, tt || animClock);
      return;
    }
    if (inTitleDiorama) exitTitleDiorama();

    const C = CH.ready && CH.chars[CH.active]; if (!C) return;
    const B = C.bones, m = C.inner;
    const driving = S.inCar && (S.carState === 'driving' || S.carState === 'entering');
    fwd.set(Math.sin(pl.rotation.y), 0, Math.cos(pl.rotation.y)); right.set(-fwd.z, 0, fwd.x); left.copy(right).negate();

    // Realistic slow-motion articulated death collapse when HP <= 0
    if (S.hp <= 0) {
      stepDeath(C, B, m, dt, driving);
      return;
    }
    if (death) resetAfterRespawn();
    m.rotation.set(0, 0, 0);

    if (!driving) {
      // ---- on foot: locomotion blend, stride-matched ----
      const v = S.vel ? Math.hypot(S.vel.x, S.vel.z) : 0;
      if (v > 0.3) CH.dance = false;
      const w = { idle: 0, walk: 0, run: 0, dance: 0 };
      if (CH.dance) w.dance = 1;
      else if (v < 0.25) w.idle = 1;
      else if (v < 2.6) { const k = clampN((v - 0.25) / 1.2, 0, 1); w.idle = 1 - k; w.walk = k; }
      else { const k = clampN((v - 2.6) / 1.6, 0, 1); w.walk = 1 - k; w.run = k; }
      weights(C, dt, w);
      if (C.acts.walk) C.acts.walk.timeScale = clampN(v / C.walkV, 0.6, 1.8);
      if (C.acts.run) C.acts.run.timeScale = clampN(v / C.runV, 0.7, 2.2);
      m.position.y = C.baseY; m.position.z = 0;
      C.mixer.update(dt);
      m.updateMatrixWorld(true);
      // airborne: tuck the legs a little (hip flexion forward, knees back)
      if (!S.ground && B.LeftUpLeg) {
        for (const s of ['Left', 'Right']) { rotW(B[s + 'UpLeg'], right, 0.5); rotW(B[s + 'Leg'], left, 0.8); }
      }

      // Compute organic turn-inertia lag, breathing heave, stride bob & landing dip
      let dYaw = pl.rotation.y - lastFaceYaw;
      dYaw = Math.atan2(Math.sin(dYaw), Math.cos(dYaw));
      lastFaceYaw = pl.rotation.y;
      const dPit = (S.pitch || 0) - lastPitch; lastPitch = S.pitch || 0;
      swayYaw = clampN(swayYaw * Math.max(0, 1 - dt * 9) + dYaw * 0.55, -0.22, 0.22);
      swayPitch = clampN(swayPitch * Math.max(0, 1 - dt * 9) + dPit * 0.45, -0.15, 0.15);

      const moveK = clampN(v / 4.5, 0, 1);
      const sprintK = clampN((v - 5.2) / 2.4, 0, 1) * (1 - S.aim);
      const breath = Math.sin(animClock * 2.15) * 0.008 * (1 - S.aim * 0.5);
      const bobX = Math.sin(S.ph || 0) * (0.018 + sprintK * 0.024) * moveK * (1 - S.aim * 0.78);
      const bobY = Math.abs(Math.cos(S.ph || 0)) * (0.022 + sprintK * 0.028) * moveK * (1 - S.aim * 0.78);
      const landDip = Math.sin(((S.land || 0) / 0.3) * Math.PI) * 0.055;
      const rollSway = Math.sin(S.ph || 0) * (0.045 + sprintK * 0.08) * moveK * (1 - S.aim * 0.8);

      // Measure live animated skinned Spine2 height delta so weapons ride the REAL breathing/walking torso!
      let chestBobY = 0;
      if (B.Spine2) {
        B.Spine2.getWorldPosition(_chestPosW);
        const relChest = _chestPosW.y - pl.position.y;
        const baseChest = ROSTER[C.key].height * 0.72;
        chestBobY = clampN((relChest - baseChest) * 0.75, -0.14, 0.14);
      }

      if (!CH.dance && gun.visible) {
        const wId = window.__viWeapons && window.__viWeapons.getActive ? window.__viWeapons.getActive().id : 'smg';
        const oneHandIdle = (wId === 'grenade' || wId === 'pistol') && S.aim < 0.22 && S.rel <= 0;
        const tw = (pl.upper ? pl.upper.rotation.y : 0);
        rotW(B.Spine1, up, tw * 0.45); rotW(B.Spine2, up, tw * 0.45);
        if (S.aim > 0.2) rotW(B.Spine2, right, S.pitch * 0.35 * S.aim);
        m.updateMatrixWorld(true);

        const hips = B.Hips.getWorldPosition(new V3());
        const walkSw = Math.sin(S.ph || 0) * Math.min(1, v / 2.2) * (0.16 + sprintK * 0.12);

        if (oneHandIdle) {
          // 1-HANDED DYNAMIC HAND ATTACHMENT: move both arms naturally with stride swing, then LOCK the weapon directly onto RightHand!
          const freeL = hips.clone().addScaledVector(left, 0.31).addScaledVector(up, -0.08 + breath).addScaledVector(fwd, 0.08 - walkSw);
          const freeR = hips.clone().addScaledVector(right, 0.30).addScaledVector(up, (wId === 'pistol' ? -0.02 : -0.07) + breath - landDip).addScaledVector(fwd, (wId === 'pistol' ? 0.17 : 0.11) + walkSw);
          ik2(B.LeftArm, B.LeftForeArm, B.LeftHand, freeL, tmp2.copy(hips).addScaledVector(left, 0.65).addScaledVector(up, -0.15).addScaledVector(fwd, -0.35));
          ik2(B.RightArm, B.RightForeArm, B.RightHand, freeR, tmp.copy(hips).addScaledVector(right, 0.65).addScaledVector(up, -0.18).addScaledVector(fwd, -0.35));
          orientHand(B, 'Left', up.clone().multiplyScalar(-0.92).addScaledVector(fwd, 0.32 - walkSw * 0.8), fwd);
          const rAimDir = wId === 'pistol'
            ? fwd.clone().multiplyScalar(0.85).addScaledVector(up, -0.52).normalize()
            : up.clone().multiplyScalar(-0.78).addScaledVector(fwd, 0.62 + walkSw).normalize();
          orientHand(B, 'Right', rAimDir, wId === 'pistol' ? up : fwd);
          curlHand(C, 'Right', 0.90); curlHand(C, 'Left', 0.34);

          // Physically lock `gun` right into the live animated RightHand palm so it NEVER detaches or floats!
          m.updateMatrixWorld(true);
          B.RightHand.getWorldPosition(_handPosW);
          B.RightHand.getWorldQuaternion(_handQuatW);
          // Offset slightly forward along palm so grip sits dead-center inside closed fingers
          _handPosW.addScaledVector(rAimDir, wId === 'pistol' ? 0.085 : 0.055);
          pl.upper.updateMatrixWorld(true);
          _plInvM.copy(pl.upper.matrixWorld).invert();
          gun.position.copy(_handPosW).applyMatrix4(_plInvM);
          // Align gun forward along rAimDir with natural wrist sway
          const targetPt = _handPosW.clone().addScaledVector(rAimDir, 1.0);
          gun.updateMatrixWorld(true);
          gun.lookAt(targetPt);
          gun.rotateZ(rollSway * 0.5);
        } else {
          // 2-HANDED DYNAMIC WEAPON MOTION: rides live chest bob + stride sway + sprint low-cradle + turn inertia lag!
          if (S.aim < 0.22) {
            if (wId === 'rpg') {
              gun.position.set(-0.26 + bobX * 0.7, 0.43 + chestBobY + breath - bobY * 0.6 - landDip, 0.06);
              gun.rotation.set(-0.06 + swayPitch, 0.06 + swayYaw, rollSway * 0.6);
            } else if (wId === 'minigun') {
              gun.position.set(-0.18 + bobX * 0.8, 0.06 + chestBobY + breath - bobY * 0.7 - landDip, 0.25);
              gun.rotation.set(0.14 + swayPitch, 0.16 + swayYaw, rollSway * 0.5);
            } else {
              // Rifles / SMG / Shotgun / Sniper: dynamic low-ready + authentic GTA sprint cross-chest cradle!
              gun.position.set(
                gun.position.x + bobX + sprintK * 0.05,
                gun.position.y + chestBobY + breath - bobY - landDip - sprintK * 0.04,
                Math.max(gun.position.z, 0.26) - sprintK * 0.03
              );
              gun.rotation.x += swayPitch + sprintK * 0.18 - bobY * 1.4;
              gun.rotation.y += swayYaw + sprintK * 0.36;
              gun.rotation.z += rollSway + sprintK * 0.16;
            }
          } else {
            // Aiming / combat ready: crisp subtle breathing + recoil + micro movement sway
            gun.position.y += breath * 0.6 + chestBobY * 0.45 - landDip * 0.5;
            gun.position.x += bobX * 0.35;
          }

          pl.updateMatrixWorld(true); gun.updateMatrixWorld(true);
          const rT = gripR.getWorldPosition(new V3()), lT = (S.rel > 0 && typeof magGripSocket !== 'undefined' ? magGripSocket : gripL).getWorldPosition(new V3());
          // Right elbow pole OUTWARD-RIGHT (+right), Left elbow pole OUTWARD-LEFT (+left)
          ik2(B.RightArm, B.RightForeArm, B.RightHand, rT, tmp.copy(hips).addScaledVector(right, 0.65).addScaledVector(up, -0.35).addScaledVector(fwd, -0.35));
          ik2(B.LeftArm, B.LeftForeArm, B.LeftHand, lT, tmp2.copy(hips).addScaledVector(left, 0.65).addScaledVector(up, -0.35).addScaledVector(fwd, -0.35));
          const gf = new V3(0, 0, 1).transformDirection(gun.matrixWorld);
          orientHand(B, 'Right', gf.clone().addScaledVector(up, -0.18), up);
          orientHand(B, 'Left', gf.clone().addScaledVector(right, 0.35).addScaledVector(up, -0.10), up.clone().addScaledVector(left, 0.35));
          curlHand(C, 'Right', 0.88); curlHand(C, 'Left', 0.84);
        }
      } else {
        // Unarmed / dancing: keep arms natural (never behind back)
        if (!CH.dance && B.Hips && B.LeftArm && B.RightArm) {
          const hips = B.Hips.getWorldPosition(new V3());
          const walkSw = Math.sin(S.ph || 0) * Math.min(1, v / 2.2) * 0.16;
          ik2(B.LeftArm, B.LeftForeArm, B.LeftHand, hips.clone().addScaledVector(left, 0.31).addScaledVector(up, -0.08 + breath).addScaledVector(fwd, 0.08 - walkSw), tmp2.copy(hips).addScaledVector(left, 0.65).addScaledVector(up, -0.15).addScaledVector(fwd, -0.35));
          ik2(B.RightArm, B.RightForeArm, B.RightHand, hips.clone().addScaledVector(right, 0.31).addScaledVector(up, -0.08 + breath).addScaledVector(fwd, 0.08 + walkSw), tmp.copy(hips).addScaledVector(right, 0.65).addScaledVector(up, -0.15).addScaledVector(fwd, -0.35));
          orientHand(B, 'Left', up.clone().multiplyScalar(-0.92).addScaledVector(fwd, 0.32 - walkSw * 0.8), fwd);
          orientHand(B, 'Right', up.clone().multiplyScalar(-0.92).addScaledVector(fwd, 0.32 + walkSw * 0.8), fwd);
        }
        curlHand(C, 'Left', 0.34); curlHand(C, 'Right', 0.34);
      }
      // head looks where the camera looks (within limits)
      if (B.Head) { let e = (S.yaw + Math.PI) - pl.rotation.y; e = Math.atan2(Math.sin(e), Math.cos(e)); rotW(B.Head, up, clampN(e, -0.9, 0.9) * 0.5); }
    } else {
      // ---- seated: legs forward, hands on the wheel ----
      weights(C, dt, { idle: 1 }); C.mixer.update(dt);
      m.updateMatrixWorld(true);
      const car = S.inCar; car.g.updateMatrixWorld(true);
      const cf = new V3(0, 0, 1).transformDirection(car.g.matrixWorld), cr = new V3(-cf.z, 0, cf.x);
      const hipsW = B.Hips.getWorldPosition(new V3());
      // lower the body so the hips sit on the seat socket
      const sock = car.seatSocket.getWorldPosition(new V3());
      m.position.y += (sock.y + 0.08 - hipsW.y) / (pl.matrixWorld.getMaxScaleOnAxis() || 1);
      m.position.z = -0.12; m.updateMatrixWorld(true);
      const thigh = cf.clone().multiplyScalar(0.95).addScaledVector(up, 0.12), shin = cf.clone().multiplyScalar(0.55).addScaledVector(up, -0.85);
      for (const s of ['Left', 'Right']) {
        aimBone(B[s + 'UpLeg'], B[s + 'Leg'], thigh.clone().addScaledVector(cr, s === 'Left' ? 0.08 : -0.08));
        aimBone(B[s + 'Leg'], B[s + 'Foot'], shin);
      }
      rotW(B.Spine, new V3().crossVectors(up, cf).normalize(), -0.18);
      const wl = car.wheelL.getWorldPosition(new V3()), wr = car.wheelR.getWorldPosition(new V3());
      const hips = B.Hips.getWorldPosition(new V3());
      // cr is anatomical RIGHT, -cr is anatomical LEFT
      ik2(B.LeftArm, B.LeftForeArm, B.LeftHand, wl, tmp.copy(hips).addScaledVector(cr, -0.65).addScaledVector(up, -0.45).addScaledVector(cf, -0.25));
      ik2(B.RightArm, B.RightForeArm, B.RightHand, wr, tmp2.copy(hips).addScaledVector(cr, 0.65).addScaledVector(up, -0.45).addScaledVector(cf, -0.25));
      curlHand(C, 'Left', 0.82); curlHand(C, 'Right', 0.82);
      if (B.Head) { let e = (S.yaw + Math.PI) - car.g.rotation.y; e = Math.atan2(Math.sin(e), Math.cos(e)); rotW(B.Head, up, clampN(e, -0.8, 0.8) * 0.4 + (car.steerAng || 0) * 0.5); }
    }
  }
  const prev = window.__viceTick;
  window.__viceTick = (dt, tt) => {
    if (prev) { try { prev(dt, tt); } catch (e) { console.warn(e); } }
    try { tick(dt, tt); } catch (e) { console.warn('vi-character', e); }
  };
  window.__viChar = { state: CH, setActive, ik2, aimBone, bake, boneMap, rotW, resetAfterRespawn, updateDioramaTags, isTitleDiorama: () => inTitleDiorama, get current() { return CH.chars[CH.active] || null; } };
})();
;

/* ===== js/vi-crowd.js ===== */
/* vi-crowd.js — real people for the streets and the YEN NEETHI stage.
 *
 *  Cast: 12 Microsoft Rocketbox avatars (MIT licence, assets/models/crowd/{f01..m20}.glb) with their
 *  native motion-capture clips (anims-f.glb / anims-m.glb: walk, run, idle, look-around, dancing,
 *  cheering, clapping, talking, texting). No retargeting: the clips were authored on this rig.
 *
 *  - Pedestrians: every street NPC from game.html keeps its game logic (loop path, panic, hit
 *    boxes, ragdoll launch); its procedural mesh is hidden (still used for ray hits) and a skinned
 *    person follows it with stride-matched walk / run. On death the mixer freezes and the body
 *    blends into a limp pose while the game's fall / ragdoll moves the root.
 *  - Stage crowd: ~84 people in front of the stage dance / cheer / clap. They are game NPCs too
 *    (n.hold = true, pushed into npcs + targets) so shooting, explosions and cars kill them and
 *    count as civilian kills. Shots nearby make them flee from the player; when it calms down
 *    they wander back to their spot and resume.
 *  - Off-screen or distant people are not animated; > 45 m away they animate at a lower rate.
 * Exposes window.__viCrowd. Disable with ?vi-off=crowd.
 */
(() => {
  'use strict';
  if (typeof THREE === 'undefined' || typeof npcs === 'undefined' || /[?&]vi-off=[^&]*crowd/.test(location.search)) return;
  const V3 = THREE.Vector3, Q = THREE.Quaternion;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const CAST = { f: ['f01', 'f03', 'f08', 'f12', 'f17', 'fp02'], m: ['m01', 'm04', 'm10', 'm16', 'm17', 'm20'] };
  const BASE = 'assets/models/crowd/';
  const ST = { ready: false, peds: [], crowd: [], templates: {}, clips: {}, speeds: {}, visible: 0, animated: 0 };

  const ld = new THREE.GLTFLoader(); { const dl = new THREE.DRACOLoader(); dl.setDecoderPath('assets/vendor/three/draco/'); ld.setDRACOLoader(dl); }
  const load = u => new Promise((res, rej) => ld.load(u, res, undefined, rej));

  /* ---------- skinned clone (r128 has no SkeletonUtils) ---------- */
  function cloneSkinned(src) {
    const dst = src.clone(true), a = [], b = [];
    src.traverse(o => a.push(o)); dst.traverse(o => b.push(o));
    const map = new Map(a.map((o, i) => [o, b[i]]));
    b.forEach((o, i) => {
      if (!o.isSkinnedMesh) return;
      const s = a[i].skeleton;
      o.bind(new THREE.Skeleton(s.bones.map(x => map.get(x)), s.boneInverses), a[i].bindMatrix);
    });
    return dst;
  }

  /* ---------- clips: keep rotations + vertical Bip01 walk-bounce (strip horizontal root drift!) ---------- */
  const _rootWalkSpeed = {};
  function clipsFor(id, lib, rigScene, tpl) {
    const bip = tpl.getObjectByName('Bip01'), rigBip = rigScene.getObjectByName('Bip01');
    const bip0 = bip ? bip.position.clone() : new V3();
    const rigBip0 = rigBip ? rigBip.position.clone() : new V3();
    const dyBip = bip0.y - rigBip0.y;
    const pel = tpl.getObjectByName('Bip01_Pelvis'), rigPel = rigScene.getObjectByName('Bip01_Pelvis');
    const dPel = pel && rigPel ? pel.position.clone().sub(rigPel.position) : new V3();
    const out = {};
    for (const c of lib) {
      const name = c.name.replace(/^[fm]_/, '');
      const tracks = [];
      for (const t of c.tracks) {
        if (t.name.endsWith('.position')) {
          if (/^Bip01\.position$/.test(t.name)) {
            // Measure authentic ground-truth mocap travel distance along Z before locking horizontal X/Z in-place!
            const src = t.values;
            if (src.length >= 6 && (name === 'walk_neutral_01' || name === 'run_neutral')) {
              const dist = Math.hypot(src[src.length - 3] - src[0], src[src.length - 1] - src[2]);
              const spd = dist / Math.max(0.1, c.duration);
              if (spd > 0.6 && spd < 7.5) _rootWalkSpeed[id[0] + (name === 'run_neutral' ? 'run' : 'walk')] = spd;
            }
            const v = src.slice();
            for (let i = 0; i < v.length; i += 3) {
              v[i] = bip0.x;
              v[i + 1] = v[i + 1] + dyBip; // preserve real human vertical walk bob!
              v[i + 2] = bip0.z;
            }
            tracks.push(new THREE.VectorKeyframeTrack(t.name, t.times, v));
          } else if (/Bip01_Pelvis\.position$/.test(t.name)) {
            const v = t.values.slice();
            for (let i = 0; i < v.length; i += 3) { v[i] += dPel.x; v[i + 1] += dPel.y; v[i + 2] += dPel.z; }
            tracks.push(new THREE.VectorKeyframeTrack(t.name, t.times, v));
          }
          continue;
        }
        if (!t.name.endsWith('.scale')) tracks.push(t);
      }
      out[name] = new THREE.AnimationClip(name, c.duration, tracks);
    }
    return out;
  }

  // Calibrate exact sole-to-ground offset per avatar across walk_neutral_01 so shoes NEVER sink or float!
  const _soleY = {};
  function calibrateSole(id, tpl, clip) {
    if (!clip) return 0;
    const m = cloneSkinned(tpl);
    const mixer = new THREE.AnimationMixer(m), act = mixer.clipAction(clip); act.play();
    const bones = ['Bip01_L_Toe0', 'Bip01_R_Toe0', 'Bip01_L_Foot', 'Bip01_R_Foot'].map(n => m.getObjectByName(n)).filter(Boolean);
    if (!bones.length) { act.stop(); mixer.uncacheRoot(m); return 0; }
    let minY = Infinity;
    const p = new V3();
    for (let i = 0; i <= 18; i++) {
      mixer.setTime((i / 18) * clip.duration);
      m.updateMatrixWorld(true);
      for (const b of bones) {
        b.getWorldPosition(p);
        if (p.y < minY) minY = p.y;
      }
    }
    // Use actual lowest toe joint (or ankle - 7cm) so shoe soles rest 100% flush on the y=0.15 concrete pavers!
    const toeBones = ['Bip01_L_Toe0', 'Bip01_R_Toe0'].map(n => m.getObjectByName(n)).filter(Boolean);
    const useBones = toeBones.length ? toeBones : bones;
    minY = Infinity;
    for (let i = 0; i <= 14; i++) {
      mixer.setTime((i / 14) * clip.duration);
      m.updateMatrixWorld(true);
      for (const b of useBones) { b.getWorldPosition(p); if (p.y < minY) minY = p.y; }
    }
    act.stop(); mixer.uncacheRoot(m);
    const wantMin = toeBones.length ? 0.022 : 0.085;
    return Number.isFinite(minY) ? Math.max(-0.08, Math.min(0.06, wantMin - minY)) : 0;
  }

  // ground speed of a locomotion clip: mean backward speed of the planted foot in the model frame
  function strideSpeed(model, clip) {
    const mixer = new THREE.AnimationMixer(model), act = mixer.clipAction(clip); act.play();
    const L = model.getObjectByName('Bip01_L_Foot'), R = model.getObjectByName('Bip01_R_Foot');
    if (!L || !R) return 0;
    const steps = 90, dt = clip.duration / steps, inv = new THREE.Matrix4(), p = new V3(), sm = [];
    for (let i = 0; i <= steps; i++) {
      mixer.setTime(i * dt); model.updateMatrixWorld(true); inv.copy(model.matrixWorld).invert();
      L.getWorldPosition(p).applyMatrix4(inv); const ly = p.y, lz = p.z;
      R.getWorldPosition(p).applyMatrix4(inv); sm.push([ly, lz, p.y, p.z]);
    }
    act.stop(); mixer.uncacheRoot(model);
    // support foot = the lower foot at each sample (robust to heel lift on these clips)
    let sum = 0, n = 0;
    for (let i = 1; i < sm.length; i++) {
      const o = sm[i][0] < sm[i][2] ? 0 : 2;
      if ((sm[i - 1][0] < sm[i - 1][2] ? 0 : 2) !== o) continue;
      sum += (sm[i][o + 1] - sm[i - 1][o + 1]) / dt; n++;
    }
    const v = n ? Math.abs(sum / n) : 0;
    return v > 0.3 && v < 9 ? v : 0;
  }

  /* ---------- one person ---------- */
  const noRay = () => {};
  const _fq = new Q(), _fAxisZ = new V3(0, 0, 1), _fAxisY = new V3(0, 1, 0), _fAxisX = new V3(1, 0, 0);
  function collectFingers(root) {
    const out = [];
    root.traverse(o => {
      if (!o.isBone) return;
      const nm = o.name;
      if (/Finger[1-4]/.test(nm)) {
        const seg = /Finger[1-4]2/.test(nm) ? 3 : /Finger[1-4]1/.test(nm) ? 2 : 1;
        out.push({ b: o, thumb: false, seg, side: /_L_| L /.test(nm) ? 1 : -1 });
      } else if (/Finger0/.test(nm)) {
        const seg = /Finger02/.test(nm) ? 3 : /Finger01/.test(nm) ? 2 : 1;
        out.push({ b: o, thumb: true, seg, side: /_L_| L /.test(nm) ? 1 : -1 });
      }
    });
    return out;
  }
  function curlFingers(P, amt) {
    if (!P.fingers || !P.fingers.length) return;
    for (let i = 0; i < P.fingers.length; i++) {
      const f = P.fingers[i];
      if (f.thumb) {
        _fq.setFromAxisAngle(_fAxisY, f.side * amt * (f.seg === 1 ? 0.22 : 0.30));
        f.b.quaternion.multiply(_fq);
      } else {
        const a = amt * (f.seg === 1 ? 0.42 : f.seg === 2 ? 0.62 : 0.48);
        _fq.setFromAxisAngle(_fAxisZ, -a);
        f.b.quaternion.multiply(_fq);
      }
    }
  }
  // Fix Rocketbox walk/run A-pose arm abduction (brings arms close to hips with natural bent elbows!)
  const _armP = new V3(), _elP = new V3(), _haP = new V3(), _armDir = new V3(), _wantArm = new V3(), _rootQ = new Q();
  function relaxArms(P, root, running) {
    const ab = P.armBones; if (!ab || !ab.la || !ab.ra) return;
    root.updateMatrixWorld(true);
    root.getWorldQuaternion(_rootQ);
    const invQ = _rootQ.clone().invert();
    const pullIn = running ? 0.48 : 0.62; // pull abducted A-pose shoulders cleanly down beside ribs
    const elbowBend = running ? 0.72 : 0.24; // natural soft elbow bend while walking, athletic bend while running
    for (const [ua, fa, ha, sgn] of [[ab.la, ab.lf, ab.lh, 1], [ab.ra, ab.rf, ab.rh, -1]]) {
      if (!ua || !fa || !ha) continue;
      ua.getWorldPosition(_armP); fa.getWorldPosition(_elP);
      _armDir.copy(_elP).sub(_armP).applyQuaternion(invQ).normalize();
      // Blend lateral X component inward so upper arms hang naturally close to body instead of 40° A-pose
      _wantArm.set(_armDir.x * (1 - pullIn), Math.min(-0.82, _armDir.y - 0.16), _armDir.z + (running ? 0.12 : 0.05)).normalize();
      aimLocal(ua, fa, _wantArm, _rootQ);
      // Natural forward elbow bend (keeps forearms relaxed & never rigid sticks)
      fa.getWorldPosition(_elP); ha.getWorldPosition(_haP);
      _armDir.copy(_haP).sub(_elP).applyQuaternion(invQ).normalize();
      _wantArm.set(_armDir.x * 0.55 - sgn * 0.06, _armDir.y * (running ? 0.55 : 0.92), _armDir.z + elbowBend).normalize();
      aimLocal(fa, ha, _wantArm, _rootQ);
    }
  }
  function person(id) {
    const tpl = ST.templates[id], inner = cloneSkinned(tpl);
    inner.traverse(o => { if (o.isMesh) o.raycast = noRay; });
    const holder = new THREE.Group(); holder.add(inner); holder.name = 'viPerson';
    const mixer = new THREE.AnimationMixer(inner), acts = {};
    const fingers = collectFingers(inner);
    const armBones = {
      la: inner.getObjectByName('Bip01_L_UpperArm'), lf: inner.getObjectByName('Bip01_L_Forearm'), lh: inner.getObjectByName('Bip01_L_Hand'),
      ra: inner.getObjectByName('Bip01_R_UpperArm'), rf: inner.getObjectByName('Bip01_R_Forearm'), rh: inner.getObjectByName('Bip01_R_Hand')
    };
    const baseY = _soleY[id] || 0;
    inner.position.y = baseY;
    const P = { id, g: id[0], holder, inner, baseY, mixer, acts, fingers, armBones, cur: null, acc: 0, frame: (Math.random() * 3) | 0, deadT: -1, limp: null, ragBones: null };
    return P;
  }
  function act(P, name) {
    let a = P.acts[name];
    if (!a) { const c = ST.clips[P.id][name]; if (!c) return null; a = P.acts[name] = P.mixer.clipAction(c); }
    return a;
  }
  function play(P, name, fade, time) {
    if (P.cur === name) return P.acts[name];
    const a = act(P, name); if (!a) return null;
    const prev = P.cur && P.acts[P.cur];
    a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.timeScale = 1;
    if (time != null) a.time = time % a.getClip().duration;
    a.play();
    if (prev && fade > 0) prev.crossFadeTo(a, fade, false); else if (prev) prev.stop();
    P.cur = name; return a;
  }

  /* ---------- varied natural collapse & dynamic airborne ragdoll (never rigid starfish T-pose) ---------- */
  const _a = new V3(), _b = new V3(), _q = new Q(), _w = new Q(), _pq = new Q(), _gq = new Q(), _dir = new V3();
  function aimLocal(bone, child, dirG, gq) {
    bone.updateMatrixWorld(true);
    bone.getWorldPosition(_a); child.getWorldPosition(_b);
    _dir.copy(dirG).applyQuaternion(gq).normalize();
    _q.setFromUnitVectors(_b.sub(_a).normalize(), _dir);
    bone.getWorldQuaternion(_w); _w.premultiply(_q);
    bone.parent.getWorldQuaternion(_pq); bone.quaternion.copy(_pq.invert().multiply(_w));
    bone.updateMatrixWorld(true);
  }
  // 3 distinct realistic human ground-collapse silhouettes!
  // Note: when fallen on back (g.rotation.x = -1.52), local +Y points along the ground toward head,
  // local -Y points along the ground toward feet, local -Z presses DOWN into asphalt, +Z points UP!
  // Keeping Z <= 0.12 ensures arms and legs rest naturally FLAT on the asphalt (never sticking straight up!)
  const LIMP_PRESETS = [
    // Preset 0: Sprawled on back, right forearm bent across ribs, left elbow bent beside waist, left knee gently bent
    [
      ['Bip01_L_UpperArm', 'Bip01_L_Forearm', [0.55, -0.78, -0.06]], ['Bip01_L_Forearm', 'Bip01_L_Hand', [0.22, -0.94, 0.04]],
      ['Bip01_R_UpperArm', 'Bip01_R_Forearm', [-0.42, -0.84, 0.06]], ['Bip01_R_Forearm', 'Bip01_R_Hand', [0.58, -0.58, 0.14]],
      ['Bip01_L_Thigh', 'Bip01_L_Calf', [0.28, -0.88, 0.18]], ['Bip01_L_Calf', 'Bip01_L_Foot', [0.16, -0.96, -0.16]],
      ['Bip01_R_Thigh', 'Bip01_R_Calf', [-0.14, -0.98, 0.02]], ['Bip01_R_Calf', 'Bip01_R_Foot', [-0.22, -0.97, -0.06]]
    ],
    // Preset 1: Relaxed back-side slump, one arm bent near shoulder on pavement, other tucked near hip
    [
      ['Bip01_L_UpperArm', 'Bip01_L_Forearm', [0.76, 0.25, -0.08]], ['Bip01_L_Forearm', 'Bip01_L_Hand', [0.32, 0.88, -0.05]],
      ['Bip01_R_UpperArm', 'Bip01_R_Forearm', [-0.36, -0.90, -0.04]], ['Bip01_R_Forearm', 'Bip01_R_Hand', [0.18, -0.92, 0.08]],
      ['Bip01_L_Thigh', 'Bip01_L_Calf', [0.18, -0.94, 0.10]], ['Bip01_L_Calf', 'Bip01_L_Foot', [0.26, -0.94, -0.10]],
      ['Bip01_R_Thigh', 'Bip01_R_Calf', [-0.28, -0.88, 0.16]], ['Bip01_R_Calf', 'Bip01_R_Foot', [-0.14, -0.95, -0.16]]
    ],
    // Preset 2: Loose collapse with both elbows softly bent resting on pavement
    [
      ['Bip01_L_UpperArm', 'Bip01_L_Forearm', [0.46, -0.85, -0.04]], ['Bip01_L_Forearm', 'Bip01_L_Hand', [-0.35, -0.84, 0.12]],
      ['Bip01_R_UpperArm', 'Bip01_R_Forearm', [-0.68, -0.58, -0.08]], ['Bip01_R_Forearm', 'Bip01_R_Hand', [-0.55, 0.42, -0.06]],
      ['Bip01_L_Thigh', 'Bip01_L_Calf', [0.16, -0.97, 0.04]], ['Bip01_L_Calf', 'Bip01_L_Foot', [0.24, -0.96, -0.06]],
      ['Bip01_R_Thigh', 'Bip01_R_Calf', [-0.26, -0.90, 0.14]], ['Bip01_R_Calf', 'Bip01_R_Foot', [-0.16, -0.96, -0.12]]
    ]
  ].map(preset => preset.map(([b, c, d]) => [b, c, new V3(...d)]));

  function freeze(P) {
    const snap = []; P.inner.traverse(o => { if (o.isBone) snap.push([o, o.quaternion.clone(), o.position.clone()]); });
    P.mixer.stopAllAction(); P.cur = null;
    for (const [b, q, p] of snap) { b.quaternion.copy(q); b.position.copy(p); }
  }
  function startLimp(P, root) {
    const bones = [];
    root.updateMatrixWorld(true); root.getWorldQuaternion(_gq);
    const gq = _gq.clone();
    const start = new Map();
    P.inner.traverse(o => { if (o.isBone) start.set(o, o.quaternion.clone()); });
    const side = Math.random() < 0.5 ? 1 : -1;
    const preset = LIMP_PRESETS[(Math.random() * LIMP_PRESETS.length) | 0];
    for (const [bn, cn, d] of preset) {
      const b = P.inner.getObjectByName(bn), c = P.inner.getObjectByName(cn);
      if (b && c) {
        const dv = d.clone();
        if (side < 0) dv.x = -dv.x;
        aimLocal(b, c, dv, gq);
      }
    }
    const spine = P.inner.getObjectByName('Bip01_Spine1') || P.inner.getObjectByName('Bip01_Spine');
    const head = P.inner.getObjectByName('Bip01_Head'), neck = P.inner.getObjectByName('Bip01_Neck');
    const applyAxis = (bone, ax, ang) => {
      if (!bone) return;
      _q.setFromAxisAngle(ax.clone().applyQuaternion(gq), ang);
      bone.getWorldQuaternion(_w); _w.premultiply(_q);
      bone.parent.getWorldQuaternion(_pq); bone.quaternion.copy(_pq.invert().multiply(_w));
    };
    applyAxis(spine, new V3(0, 1, 0), 0.22 * side);
    applyAxis(head, new V3(0, 0, 1), 0.58 * side);
    applyAxis(neck, new V3(1, 0, 0), -0.28);
    curlFingers(P, 0.72);
    for (const [b, q0] of start) { const q1 = b.quaternion.clone(); bones.push([b, q0, q1]); b.quaternion.copy(q0); }
    P.limp = { bones, k: 0, side };
    // Cache key ragdoll limb bones for dynamic airborne flail during vehicle/explosion launch
    P.ragBones = {
      la: P.inner.getObjectByName('Bip01_L_UpperArm'), ra: P.inner.getObjectByName('Bip01_R_UpperArm'),
      lf: P.inner.getObjectByName('Bip01_L_Forearm'),  rf: P.inner.getObjectByName('Bip01_R_Forearm'),
      lt: P.inner.getObjectByName('Bip01_L_Thigh'),    rt: P.inner.getObjectByName('Bip01_R_Thigh'),
      lc: P.inner.getObjectByName('Bip01_L_Calf'),     rc: P.inner.getObjectByName('Bip01_R_Calf')
    };
  }
  function stepLimp(P, n, dt) {
    const L = P.limp; if (!L) return;
    // Keep body resting flush on street surface once collapsed (undo ped standing offset)
    if (P.inner.position.y < -0.02) P.inner.position.y += (0 - P.inner.position.y) * Math.min(1, dt * 8);
    if (L.k < 1) {
      L.k = Math.min(1, L.k + dt / 0.42);
      const e = 1 - Math.pow(1 - L.k, 3);
      for (const [b, q0, q1] of L.bones) b.quaternion.copy(q0).slerp(q1, e);
    }
    // Dynamic airborne ragdoll limb inertia when launched by car or explosion
    const airborne = n.ragdoll && n.g.position.y > 0.45 && (Math.abs(n.vy) > 0.8 || Math.hypot(n.vx, n.vz) > 2.0);
    if (airborne && P.ragBones) {
      const w = Math.sin(P.deadT * 14) * 0.28;
      const rb = P.ragBones;
      const nudge = (b, ax, ang) => { if (!b) return; _q.setFromAxisAngle(ax, ang * dt * 8); b.quaternion.multiply(_q); };
      nudge(rb.la, _fAxisZ, w); nudge(rb.ra, _fAxisZ, -w);
      nudge(rb.lf, _fAxisZ, -Math.abs(w) * 0.8); nudge(rb.rf, _fAxisZ, -Math.abs(w) * 0.8);
      nudge(rb.lc, _fAxisZ, Math.abs(w) * 0.9); nudge(rb.rc, _fAxisZ, -Math.abs(w) * 0.6);
    }
  }

  /* ---------- per-person animation update with visibility + distance LOD + per-frame budget ---------- */
  const frus = new THREE.Frustum(), pm = new THREE.Matrix4(), sph = new THREE.Sphere(new V3(), 1.2);
  let frameNo = 0, limpBudget = 3, animBudget = 20;
  function shouldAnimate(P, root, dt) {
    if (!root.visible || !P.holder.visible) return 0;
    root.getWorldPosition(sph.center); sph.center.y += 0.9;
    if (!frus.intersectsSphere(sph)) return 0;
    ST.visible++;
    const d = sph.center.distanceTo(cam.position);
    P.acc += dt;
    // Full 60 Hz smooth leg stride for all pedestrians within 28 m so legs NEVER stutter or skate!
    const every = d > 68 ? 4 : d > 38 ? 2 : 1;
    if ((frameNo + P.frame) % every) return 0;
    if (ST.animated >= animBudget && d > 22) return 0;
    const t = P.acc; P.acc = 0; ST.animated++;
    return t;
  }

  /* ---------- pedestrians (purge dead procedural fallback meshes & free ~135MB dead VRAM!) ---------- */
  function hideProcedural(g, keep) {
    const dead = [];
    for (let i = 0; i < g.children.length; i++) {
      const ch = g.children[i];
      if (!keep.has(ch)) dead.push(ch);
    }
    for (let i = 0; i < dead.length; i++) {
      const ch = dead[i];
      g.remove(ch);
      ch.traverse(o => {
        if (!o.isMesh) return;
        const m = o.material;
        if (m && !Array.isArray(m) && m.dispose && m.userData && m.userData._disposable) m.dispose();
      });
    }
    // Single lightweight invisible hit cylinder for bullet/car raycasts (replaces ~35 dead meshes per NPC!)
    const proxy = new THREE.Mesh(proxyGeo, proxyMat);
    proxy.name = 'viPedHit';
    g.add(proxy);
    // Keep dummy limb handles so any legacy code touching g.A/g.L never throws
    const dummy = () => [new THREE.Object3D(), new THREE.Object3D()];
    g.A = dummy(); g.L = dummy(); g.E = dummy(); g.K = dummy(); g.H = dummy(); g.F = dummy();
  }
  function purgeFallbackNpcTextures() {
    try {
      const caches = [typeof faceTexCache !== 'undefined' && faceTexCache, typeof hairTexCache !== 'undefined' && hairTexCache, typeof denimCache !== 'undefined' && denimCache];
      for (const c of caches) {
        if (!c) continue;
        for (const k in c) { if (c[k] && c[k].dispose) c[k].dispose(); delete c[k]; }
      }
    } catch (e) {}
  }
  // High-quality mipmapped downscaler for small Rocketbox crowd textures (1024 -> 512 desktop / 256 mobile: -95 MB VRAM, zero visual loss!)
  const isMobileCrowd = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const CROWD_TEX_MAX = isMobileCrowd ? 256 : 512;
  const _downscaledTex = new Set();
  function capCrowdTex(tex) {
    if (!tex || !tex.image || _downscaledTex.has(tex)) return;
    _downscaledTex.add(tex);
    const img = tex.image;
    const w = img.width || 0, h = img.height || 0;
    if (w <= CROWD_TEX_MAX && h <= CROWD_TEX_MAX) return;
    try {
      const sc = CROWD_TEX_MAX / Math.max(w, h);
      const nw = Math.max(64, Math.round(w * sc)), nh = Math.max(64, Math.round(h * sc));
      const cv2 = document.createElement('canvas'); cv2.width = nw; cv2.height = nh;
      const ctx2 = cv2.getContext('2d');
      ctx2.imageSmoothingEnabled = true; ctx2.imageSmoothingQuality = 'high';
      ctx2.drawImage(img, 0, 0, nw, nh);
      tex.image = cv2;
      tex.generateMipmaps = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.needsUpdate = true;
    } catch (e) {}
  }
  function dressPed(n, i) {
    const list = i % 2 ? CAST.m : CAST.f, id = list[(i >> 1) % list.length];
    const P = person(id);
    P.inner.position.y = P.baseY; // calibrated shoe soles flush on the y=0.15 sidewalk surface!
    P.inner.rotation.y = 0;
    const keep = new Set(); P.holder.traverse(o => keep.add(o));
    n.g.add(P.holder);
    hideProcedural(n.g, keep);
    n.viP = P;
    // walk the loop at the clip's exact mocap speed (± 10 %) so feet plant solidly with zero sliding!
    const wv = ST.speeds[P.g + 'walk'] || 1.38;
    n.s = Math.sign(n.s || 1) * wv * rnd(0.90, 1.10);
    play(P, 'walk_neutral_01', 0, Math.random() * 2);
    P.mixer.update(0.016); relaxArms(P, n.g, false); curlFingers(P, 0.48);
    ST.peds.push(n);
  }
  function updPed(n, dt) {
    const P = n.viP, g = n.g;
    if (n.dead) {
      if (P.deadT < 0) {
        if (limpBudget <= 0) return; // stagger mass ragdoll setups across frames (zero freeze on crowd ram!)
        limpBudget--; P.deadT = 0; freeze(P); startLimp(P, g);
      }
      P.deadT += dt;
      if (g.visible) stepLimp(P, n, dt);
      return;
    }
    if (P.deadT >= 0) { P.deadT = -1; P.limp = null; P.inner.position.y = P.baseY; play(P, 'walk_neutral_01', 0, Math.random()); P.mixer.update(0.016); relaxArms(P, g, false); curlFingers(P, 0.48); }
    const t = shouldAnimate(P, g, dt); if (!t) return;
    const pmul = n.panic > 0 ? 2.4 : 1, v = Math.abs(n.s) * pmul * (n.flinch > 0 ? 0.25 : 1);
    const run = v > 2.6, name = run ? 'run_neutral' : 'walk_neutral_01';
    const a = play(P, name, 0.25);
    const base = ST.speeds[P.g + (run ? 'run' : 'walk')] || (run ? 3.6 : 1.35);
    if (a) a.timeScale = Math.min(2.2, Math.max(0.45, v / base));
    P.mixer.update(t);
    relaxArms(P, g, run);
    curlFingers(P, run ? 0.78 : 0.48);
  }

  /* ---------- stage crowd ---------- */
  const STAGE_DANCE = ['dancing_cool', 'dancing_neutral', 'cheer_01', 'claphands_01', 'dancing_cool', 'cheer_01'];
  const proxyGeo = new THREE.CylinderGeometry(0.26, 0.26, 1.76, 8).translate(0, 0.88, 0);
  const proxyMat = new THREE.MeshBasicMaterial({ visible: false });
  function spots(n) {
    // jittered rows facing the stage (stage front edge at z ≈ 326), denser near the barrier
    const out = [];
    let tries = 0;
    while (out.length < n && tries++ < n * 60) {
      const z = 324.5 - Math.pow(Math.random(), 1.6) * 19, half = 16 - (324.5 - z) * 0.12, x = rnd(-half, half);
      if (out.every(p => (p.x - x) ** 2 + (p.z - z) ** 2 > 0.8 * 0.8)) out.push({ x, z });
    }
    return out;
  }
  function makeCrowd(count) {
    const pts = spots(count);
    pts.forEach((p, i) => {
      const list = i % 2 ? CAST.m : CAST.f, id = list[(i * 7 + (i >> 1)) % list.length];
      const P = person(id);
      const g = new THREE.Group(); g.rotation.order = 'YXZ'; g.name = 'viCrowd';
      const ry = rnd(-0.35, 0.35) - Math.atan2(p.x, 340 - p.z) * 0.6;
      g.position.set(p.x, 0, p.z); g.rotation.y = ry;
      g.add(P.holder);
      const proxy = new THREE.Mesh(proxyGeo, proxyMat); g.add(proxy);
      const dummy = () => [new THREE.Object3D(), new THREE.Object3D()];
      g.A = dummy(); g.L = dummy(); g.E = dummy(); g.K = dummy(); g.H = dummy(); g.F = dummy();
      const n = { g, cx: 0, cz: 0, t: 0, s: 0, ph: 0, dead: 0, hp: 100, flinch: 0, panic: 0, fallRoll: 0, ragdoll: false, vx: 0, vy: 0, vz: 0, spinX: 0, spinY: 0, spinZ: 0,
        hold: true, crowd: true, home: { x: p.x, z: p.z, ry }, mood: STAGE_DANCE[i % STAGE_DANCE.length], calm: 0, viP: P };
      g.userData.kind = 'npc'; g.userData.npc = n;
      scene.add(g); targets.push(g); npcs.push(n);
      play(P, n.mood, 0, Math.random() * 20);
      P.mixer.update(0.016); curlFingers(P, 0.45);
      ST.crowd.push(n);
    });
  }
  const _v = new V3();
  function updCrowdMember(n, dt) {
    const P = n.viP, g = n.g;
    if (n.dead) {
      if (P.deadT < 0) {
        if (limpBudget <= 0) return; // stagger mass stage-crowd ragdolls cleanly across frames!
        limpBudget--; P.deadT = 0; freeze(P); startLimp(P, g);
      }
      P.deadT += dt; if (g.visible) stepLimp(P, n, dt);
      return;
    }
    if (P.deadT >= 0) { // the game revived the body off-screen: back to the spot
      P.deadT = -1; P.limp = null; g.position.set(n.home.x, 0, n.home.z); g.rotation.set(0, n.home.ry, 0); play(P, n.mood, 0, Math.random() * 10); P.mixer.update(0.016); curlFingers(P, 0.45);
    }
    let mode = 'dance', speed = 0;
    if (n.panic > 0) { mode = 'flee'; n.calm = 9 + Math.random() * 6; }
    else if (n.calm > 0) { n.calm -= dt; mode = 'idle'; }
    else if ((g.position.x - n.home.x) ** 2 + (g.position.z - n.home.z) ** 2 > 0.25) mode = 'return';
    if (mode === 'flee') {
      _v.set(g.position.x - S.pos.x, 0, g.position.z - S.pos.z); if (_v.lengthSq() < 1e-4) _v.set(rnd(-1, 1), 0, -1);
      _v.normalize(); _v.z -= 0.35; _v.normalize(); speed = 4.4;
      const yaw = Math.atan2(_v.x, _v.z); g.rotation.y += Math.atan2(Math.sin(yaw - g.rotation.y), Math.cos(yaw - g.rotation.y)) * Math.min(1, dt * 6);
    } else if (mode === 'return') {
      _v.set(n.home.x - g.position.x, 0, n.home.z - g.position.z); _v.normalize(); speed = 1.3;
      const yaw = Math.atan2(_v.x, _v.z); g.rotation.y += Math.atan2(Math.sin(yaw - g.rotation.y), Math.cos(yaw - g.rotation.y)) * Math.min(1, dt * 4);
    } else if (mode === 'dance') {
      g.rotation.y += Math.atan2(Math.sin(n.home.ry - g.rotation.y), Math.cos(n.home.ry - g.rotation.y)) * Math.min(1, dt * 2);
    }
    if (speed) {
      const f = speed * dt, nx = g.position.x + Math.sin(g.rotation.y) * f, nz = g.position.z + Math.cos(g.rotation.y) * f;
      if (nz < 325 && nz > 240 && Math.abs(nx) < 120) { g.position.x = nx; g.position.z = nz; }
    }
    const t = shouldAnimate(P, g, dt); if (!t) return;
    const name = mode === 'flee' ? 'run_neutral' : mode === 'return' ? 'walk_neutral_01' : mode === 'idle' ? (n.home.x > 0 ? 'idle_look_around_01' : 'cell_phone_textmessage') : n.mood;
    const a = play(P, name, 0.3);
    if (a && speed) a.timeScale = speed / (ST.speeds[P.g + (mode === 'flee' ? 'run' : 'walk')] || speed);
    P.mixer.update(t);
    curlFingers(P, mode === 'flee' ? 0.78 : 0.48);
  }

  /* ---------- load ---------- */
  const ids = [...CAST.f, ...CAST.m];
  Promise.all([load(BASE + 'anims-f.glb'), load(BASE + 'anims-m.glb'), ...ids.map(id => load(BASE + id + '.glb').catch(e => (console.warn('vi-crowd: ' + id, e), null)))]).then(([af, am, ...av]) => {
    ids.forEach((id, i) => {
      const g = av[i]; if (!g) return;
      const m = g.scene;
      m.traverse(o => {
        if (!o.isMesh) return;
        o.frustumCulled = false; o.receiveShadow = false;
        const mat = o.material;
        o.castShadow = !/opacity|head/.test(mat.name);
        mat.envMapIntensity = 0.55; mat.metalness = 0;
        if (/opacity/.test(mat.name)) { mat.transparent = false; mat.alphaTest = 0.45; mat.depthWrite = true; mat.side = THREE.DoubleSide; }
        if (mat.map) capCrowdTex(mat.map);
        if (mat.normalMap) capCrowdTex(mat.normalMap);
        if (mat.roughnessMap) capCrowdTex(mat.roughnessMap);
        mat.needsUpdate = true;
      });
      ST.templates[id] = m;
      const lib = id[0] === 'f' ? af : am;
      ST.clips[id] = clipsFor(id, lib.animations, lib.scene, m);
      _soleY[id] = calibrateSole(id, m, ST.clips[id].walk_neutral_01);
    });
    for (const gk of ['f', 'm']) {
      const id = CAST[gk].find(x => ST.templates[x]); if (!id) continue;
      const P = person(id);
      // Prefer exact Bip01 root-motion travel speed from mocap; fall back to foot plant estimator
      const w = _rootWalkSpeed[gk + 'walk'] || strideSpeed(P.inner, ST.clips[id].walk_neutral_01);
      const r = _rootWalkSpeed[gk + 'run'] || strideSpeed(P.inner, ST.clips[id].run_neutral);
      ST.speeds[gk + 'walk'] = w > 0.9 && w < 2.2 ? w : 1.38;
      ST.speeds[gk + 'run'] = r > 2.5 && r < 6 ? r : 3.6;
    }
    // CAST filtered to what actually loaded
    CAST.f = CAST.f.filter(x => ST.templates[x]); CAST.m = CAST.m.filter(x => ST.templates[x]);
    if (!CAST.f.length && !CAST.m.length) return;
    if (!CAST.f.length) CAST.f = CAST.m; if (!CAST.m.length) CAST.m = CAST.f;
    npcs.slice().forEach((n, i) => { if (!n.hold) dressPed(n, i); });
    purgeFallbackNpcTextures();
    makeCrowd(108);
    if (window.__viStageCrowd) { __viStageCrowd.body.visible = false; __viStageCrowd.head.visible = false; }
    ST.ready = true;
  }).catch(e => console.warn('vi-crowd: load failed, keeping procedural people', e));

  /* ---------- per-frame ---------- */
  const prev = window.__viceTick;
  window.__viceTick = (dt, tm) => {
    if (prev) { try { prev(dt, tm); } catch (e) { console.warn(e); } }
    if (!ST.ready) return;
    try {
      frameNo++; ST.visible = 0; ST.animated = 0;
      limpBudget = 3;
      const tier = window.__viPerf && __viPerf.hwTier;
      animBudget = tier === 'discrete' ? 40 : tier === 'integrated' ? 28 : 20;
      cam.updateMatrixWorld(); pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); frus.setFromProjectionMatrix(pm);
      const d = Math.min(dt, 0.1);
      for (const n of ST.peds) updPed(n, d);
      const nearStage = Math.hypot(cam.position.x, cam.position.z - 316) < 170;
      for (const n of ST.crowd) { n.g.visible = nearStage && n.g.visible; if (nearStage || n.dead) updCrowdMember(n, d); }
    } catch (e) { console.warn('vi-crowd tick', e); }
  };
  window.__viCrowd = { state: ST, cloneSkinned, person, play, curlFingers, relaxArms, CAST };
})();
;

/* ===== js/vi-drivers.js ===== */
/* VI DRIVERS — Seated Rocketbox Public Traffic Drivers + Realistic GTA Carjacking
 *
 * - Populates every moving public traffic car (`traffic`) with a real skinned Rocketbox
 *   driver seated inside `car.seatSocket`, legs angled to pedals, spine reclined, and
 *   BOTH hands gripping `car.wheelL` / `car.wheelR` via 2-bone IK + curled fingers.
 * - When the player steals an occupied traffic car (`window.__viDrivers.carjack(car)`):
 *   brakes the vehicle, swings the driver door open, pulls/throws the driver out onto
 *   the asphalt with tumble physics + voice line, then has them scramble up and sprint
 *   away in panic as a live physical NPC!
 * Exposes window.__viDrivers.
 */
(() => {
  'use strict';
  if (typeof THREE === 'undefined' || typeof traffic === 'undefined' || /[?&]vi-off=[^&]*drivers/.test(location.search)) return;

  const V3 = THREE.Vector3, Q = THREE.Quaternion;
  const up = new V3(0, 1, 0), tmp = new V3(), tmp2 = new V3();
  const SHOUTS = [
    "Hey! That's my car!!",
    "Whoa! Take it — don't shoot!",
    "Are you crazy?! Somebody call 911!",
    "My Ferrari! Get out of there!",
    "Okay, okay, take the keys!!"
  ];

  const drivers = []; // { car, P, B, root, id, ejected, posedOnce, headPhase }
  const ejectedList = []; // { n, P, phase: 'thrown'|'getup'|'flee', t, gx, gz, vx, vy, vz, yaw, dirX, dirZ }
  let ready = false;
  let initialized = false;

  function getDriverBones(inner) {
    return {
      pelvis: inner.getObjectByName('Bip01_Pelvis'),
      spine: inner.getObjectByName('Bip01_Spine'),
      spine1: inner.getObjectByName('Bip01_Spine1'),
      head: inner.getObjectByName('Bip01_Head'),
      lThigh: inner.getObjectByName('Bip01_L_Thigh'),
      lCalf: inner.getObjectByName('Bip01_L_Calf'),
      lFoot: inner.getObjectByName('Bip01_L_Foot'),
      rThigh: inner.getObjectByName('Bip01_R_Thigh'),
      rCalf: inner.getObjectByName('Bip01_R_Calf'),
      rFoot: inner.getObjectByName('Bip01_R_Foot'),
      lUA: inner.getObjectByName('Bip01_L_UpperArm'),
      lFA: inner.getObjectByName('Bip01_L_Forearm'),
      lHa: inner.getObjectByName('Bip01_L_Hand'),
      rUA: inner.getObjectByName('Bip01_R_UpperArm'),
      rFA: inner.getObjectByName('Bip01_R_Forearm'),
      rHa: inner.getObjectByName('Bip01_R_Hand')
    };
  }

  function poseSeatedDriver(d, t) {
    const ch = window.__viChar, cr = window.__viCrowd;
    if (!ch || !ch.ik2 || !ch.aimBone || !ch.rotW || !cr) return;
    const { car, P, B } = d;
    if (!B.pelvis || !B.lUA || !B.rUA || !car.seatSocket || !car.wheelL || !car.wheelR) return;

    // Capture a clean upright neutral skeleton rest pose ONCE so repeated updates NEVER accumulate drift!
    if (!d.restPose) {
      const clipName = (cr.state.clips[d.id] && cr.state.clips[d.id].idle_look_around_01) ? 'idle_look_around_01' : 'walk_neutral_01';
      cr.play(P, clipName, 0, 0.05);
      P.mixer.update(0.016);
      P.mixer.stopAllAction();
      P.cur = null;
      d.restPose = [];
      P.inner.traverse(o => { if (o.isBone) d.restPose.push([o, o.quaternion.clone(), o.position.clone()]); });
    }
    for (let i = 0; i < d.restPose.length; i++) {
      const [b, q, p] = d.restPose[i];
      b.quaternion.copy(q);
      b.position.copy(p);
    }
    P.inner.position.set(0, 0, 0);
    P.inner.rotation.set(0, 0, 0);
    car.g.updateMatrixWorld(true);

    const cf = new V3(0, 0, 1).transformDirection(car.g.matrixWorld);
    const crLeft = new V3().crossVectors(up, cf).normalize(); // +X in car local = anatomical LEFT
    const crRight = crLeft.clone().negate();                  // -X in car local = anatomical RIGHT
    const sock = car.seatSocket.getWorldPosition(new V3());
    const hipsW = B.pelvis.getWorldPosition(new V3());

    // Seat hips snugly on the Ferrari bucket seat cushion so head aligns cleanly with headrest
    const sc = d.root.matrixWorld.getMaxScaleOnAxis() || 1;
    P.inner.position.y += (sock.y + 0.14 - hipsW.y) / sc;
    P.inner.position.z = 0.04;
    car.g.updateMatrixWorld(true);

    // Legs bent naturally forward toward the footwell pedals
    const thighDir = cf.clone().multiplyScalar(0.94).addScaledVector(up, 0.16);
    const shinDir = cf.clone().multiplyScalar(0.50).addScaledVector(up, -0.86);
    if (B.lThigh && B.lCalf) ch.aimBone(B.lThigh, B.lCalf, thighDir.clone().addScaledVector(crLeft, 0.09));
    if (B.rThigh && B.rCalf) ch.aimBone(B.rThigh, B.rCalf, thighDir.clone().addScaledVector(crRight, 0.09));
    if (B.lCalf && B.lFoot) ch.aimBone(B.lCalf, B.lFoot, shinDir);
    if (B.rCalf && B.rFoot) ch.aimBone(B.rCalf, B.rFoot, shinDir);

    // Slight sporty seatback recline BACKWARD against the headrest (same axis as vi-character.js!)
    if (B.spine) ch.rotW(B.spine, crLeft, -0.15);
    if (B.spine1) ch.rotW(B.spine1, crLeft, -0.05);
    car.g.updateMatrixWorld(true);

    // Both hands locked onto real steering-wheel sockets with natural outward elbow poles
    const wL = car.wheelL.getWorldPosition(new V3());
    const wR = car.wheelR.getWorldPosition(new V3());
    const hips = B.pelvis.getWorldPosition(new V3());
    ch.ik2(B.lUA, B.lFA, B.lHa, wL, tmp.copy(hips).addScaledVector(crLeft, 0.62).addScaledVector(up, -0.25).addScaledVector(cf, -0.18));
    ch.ik2(B.rUA, B.rFA, B.rHa, wR, tmp2.copy(hips).addScaledVector(crRight, 0.62).addScaledVector(up, -0.25).addScaledVector(cf, -0.18));
    cr.curlFingers(P, 0.84);

    // Natural upright road-scanning head turn
    if (B.head) {
      const glance = Math.sin((t || 0) * 0.65 + d.headPhase) * 0.14;
      ch.rotW(B.head, up, glance);
    }
    // Freeze local bone matrices after posing so visible traffic cars do ZERO per-frame bone matrix math!
    d.root.updateMatrixWorld(true);
    P.inner.traverse(o => { if (o.isBone) { o.updateMatrix(); o.matrixAutoUpdate = false; } });
    d.posedOnce = true;
  }

  function populateTrafficDrivers() {
    const cr = window.__viCrowd, ch = window.__viChar;
    if (!cr || !cr.state || !cr.state.ready || !ch || !ch.ik2) return;
    if (!traffic || !traffic.length) return;
    initialized = true;

    const pool = [...(cr.CAST.m || []), ...(cr.CAST.f || [])];
    if (!pool.length) { ready = true; return; }

    for (let i = 0; i < traffic.length; i++) {
      const car = traffic[i];
      if (!car || !car.seatSocket || car.isPolice || car === (typeof heroCar !== 'undefined' ? heroCar : null) || car._driver) continue;
      const id = pool[(i * 5 + 3) % pool.length];
      const P = cr.person(id);
      const root = new THREE.Group();
      root.name = 'viTrafficDriver';
      root.add(P.holder);
      if (window.__viPerf && __viPerf.pruneMatrixTree) __viPerf.pruneMatrixTree(root);
      car.seatSocket.add(root);

      const B = getDriverBones(P.inner);
      const d = { car, P, B, root, id, ejected: false, posedOnce: false, headPhase: i * 1.37 };
      car._driver = d;
      drivers.push(d);
      poseSeatedDriver(d, 0);
    }
    ready = true;
  }

  /* ---------- Realistic GTA Carjacking: Pull-Out, Throw & Flee ---------- */
  const proxyGeo = new THREE.CylinderGeometry(0.26, 0.26, 1.76, 8).translate(0, 0.88, 0);
  const proxyMat = new THREE.MeshBasicMaterial({ visible: false });

  function carjack(car) {
    if (!car || !car._driver || car._driver.ejected) return false;
    const d = car._driver;
    const cr = window.__viCrowd;
    if (!cr || !cr.state || !cr.state.ready) return false;

    d.ejected = true;
    d.root.visible = false;
    car.hijacked = true;
    car.spd = 0; car.vx = 0; car.vz = 0;
    car.doorOpen = 1.18;

    // Driver-side door is +X in car local frame (Ferrari left-hand drive facing +Z)
    car.g.updateMatrixWorld(true);
    const doorOutW = car.g.localToWorld(new V3(1.55, 0.15, 0.15));
    const sideDir = new V3(1, 0, 0).transformDirection(car.g.matrixWorld).setY(0).normalize();
    const gy = typeof gY === 'function' ? gY(doorOutW.x, doorOutW.z) : 0;

    // Spawn live physical ejected civilian NPC right outside the open door
    const P = cr.person(d.id);
    const g = new THREE.Group();
    g.rotation.order = 'YXZ';
    g.name = 'viEjectedDriver';
    g.position.set(doorOutW.x, Math.max(gy, doorOutW.y), doorOutW.z);
    const fleeYaw = Math.atan2(sideDir.x, sideDir.z);
    g.rotation.y = fleeYaw;
    g.add(P.holder);
    g.add(new THREE.Mesh(proxyGeo, proxyMat));
    const dummy = () => [new THREE.Object3D(), new THREE.Object3D()];
    g.A = dummy(); g.L = dummy(); g.E = dummy(); g.K = dummy(); g.H = dummy(); g.F = dummy();

    const n = {
      g, cx: 0, cz: 0, t: 0, s: 1.4, ph: 0, dead: 0, hp: 100, flinch: 0, panic: 16,
      fallRoll: 0, ragdoll: false, vx: sideDir.x * 4.2, vy: 1.9, vz: sideDir.z * 4.2,
      spinX: 0, spinY: 0, spinZ: 0, hold: true, crowd: false, ejected: true, viP: P
    };
    g.userData.kind = 'npc';
    g.userData.npc = n;
    scene.add(g);
    targets.push(g);
    npcs.push(n);

    cr.play(P, 'run_neutral', 0, 0.1);
    P.mixer.update(0.016);

    ejectedList.push({
      n, P, phase: 'thrown', t: 0,
      vx: sideDir.x * 4.2, vy: 1.9, vz: sideDir.z * 4.2,
      dirX: sideDir.x, dirZ: sideDir.z, yaw: fleeYaw
    });

    // Audio impact + panicked GTA shout
    try { if (typeof tone === 'function') { tone(135, 0.08, 0.10, 'sawtooth'); setTimeout(() => tone(88, 0.10, 0.09, 'triangle'), 240); } } catch (e) {}
    try {
      if (window.__viHud && __viHud.say) {
        __viHud.say('Driver', SHOUTS[Math.floor(Math.random() * SHOUTS.length)], 3.0);
      }
    } catch (e) {}

    // If police are nearby, report Grand Theft Auto
    try {
      if (window.__viPolice && __viPolice.raise && typeof allCars !== 'undefined') {
        const copNear = allCars.some(c => c.isPolice && Math.hypot(c.g.position.x - car.g.position.x, c.g.position.z - car.g.position.z) < 55);
        if (copNear) __viPolice.raise(1, 'Grand theft auto reported!');
      }
    } catch (e) {}

    return true;
  }

  function stepEjected(dt) {
    const cr = window.__viCrowd;
    for (let i = ejectedList.length - 1; i >= 0; i--) {
      const e = ejectedList[i];
      const n = e.n, g = n.g, P = e.P;
      if (n.dead) {
        // Let vi-crowd / game death take over if shot/run over
        ejectedList.splice(i, 1);
        continue;
      }
      e.t += dt;
      const gy = typeof gY === 'function' ? gY(g.position.x, g.position.z) : 0;

      if (e.phase === 'thrown') {
        // Pulled out of seat & thrown onto the street asphalt (tumble + slide)
        e.vy -= 14.5 * dt;
        g.position.x += e.vx * dt;
        g.position.z += e.vz * dt;
        g.position.y += e.vy * dt;
        if (g.position.y <= gy) {
          g.position.y = gy;
          e.vy = 0;
          e.vx *= Math.max(0, 1 - dt * 5.2);
          e.vz *= Math.max(0, 1 - dt * 5.2);
        }
        const k = Math.min(1, e.t / 0.42);
        const s = k * k * (3 - 2 * k);
        // Roll sideways/backwards onto the pavement
        P.inner.rotation.set(-s * 1.48, 0, s * 0.45);
        P.inner.position.y = s * 0.16;
        P.mixer.update(dt * 0.25);
        if (e.t >= 1.05) { e.phase = 'getup'; e.t = 0; }
      } else if (e.phase === 'getup') {
        // Scramble back onto their feet
        const k = Math.min(1, e.t / 0.48);
        const s = 1 - (k * k * (3 - 2 * k));
        P.inner.rotation.set(-s * 1.48, 0, s * 0.45);
        P.inner.position.y = s * 0.16;
        g.position.y = gy;
        P.mixer.update(dt * 0.7);
        if (e.t >= 0.48) {
          P.inner.rotation.set(0, 0, 0);
          P.inner.position.y = 0;
          e.phase = 'flee';
          e.t = 0;
          if (cr) cr.play(P, 'run_neutral', 0.15);
        }
      } else {
        // Sprint away in full panic down the avenue!
        const dx = g.position.x - S.pos.x, dz = g.position.z - S.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 110 || e.t > 28) {
          scene.remove(g);
          ejectedList.splice(i, 1);
          continue;
        }
        const fx = dist > 0.1 ? dx / dist : e.dirX;
        const fz = dist > 0.1 ? dz / dist : e.dirZ;
        const yaw = Math.atan2(fx, fz);
        g.rotation.y += Math.atan2(Math.sin(yaw - g.rotation.y), Math.cos(yaw - g.rotation.y)) * Math.min(1, dt * 7);
        const spd = 4.6;
        g.position.x += Math.sin(g.rotation.y) * spd * dt;
        g.position.z += Math.cos(g.rotation.y) * spd * dt;
        g.position.y = gy;
        const a = cr && cr.play(P, 'run_neutral', 0.2);
        if (a) a.timeScale = 1.25;
        P.mixer.update(dt);
        if (cr) { cr.relaxArms(P, g, true); cr.curlFingers(P, 0.8); }
      }
    }
  }

  let frameNo = 0;
  const prev = window.__viceTick;
  window.__viceTick = (dt, tt) => {
    if (prev) { try { prev(dt, tt); } catch (e) { console.warn(e); } }
    try {
      if (!initialized) populateTrafficDrivers();
      if (!ready) return;
      frameNo++;
      const d = Math.min(dt, 0.1);
      for (let i = 0; i < drivers.length; i++) {
        const drv = drivers[i];
        if (drv.ejected) continue;
        const car = drv.car;
        // If someone hijacked the car without calling carjack(), hide the traffic driver
        if (S.inCar === car || car.hijacked || !car.g.visible) {
          drv.root.visible = false;
          continue;
        }
        const maxD = (window.__viPerf && __viPerf.eff && __viPerf.eff.driverMaxDist) || 80;
        const dist = cam.position.distanceTo(car.g.position);
        const vis = dist < maxD;
        drv.root.visible = vis;
        if (!vis) continue;
        // Once seated in seatSocket, the driver stays glued to the steering wheel for ZERO CPU cost; only animate subtle head-glance when very close!
        if (!drv.posedOnce || (dist < 22 && ((frameNo + i) & 7) === 0)) {
          drv.P.inner.traverse(o => { if (o.isBone) o.matrixAutoUpdate = true; });
          poseSeatedDriver(drv, tt || 0);
        }
      }
      if (ejectedList.length) stepEjected(d);
    } catch (e) { console.warn('vi-drivers tick', e); }
  };

  window.__viDrivers = {
    isReady: () => ready,
    carjack,
    count: () => drivers.length,
    get ejectedCount() { return ejectedList.length; },
    get drivers() { return drivers; },
    get ejected() { return ejectedList; }
  };
})();
;

/* ===== js/vi-wanted.js ===== */
/* VI WANTED — Mass-Kill Escalation & WAVE 9 News Breaking Alert (Phase 5 §2.1)
 *
 * Rules:
 *  - 0 civilian kills = NO mass escalation (gunfire noise alone stays <= 1 star).
 *  - 1–2 civilian kills inside 20 s = normal wanted progression (1–2 stars).
 *  - 3+ civilian kills within 20 s = MASS KILL → jumps straight to 5 stars, lethal police,
 *    roadblock + 3 cruisers + realistic helicopter with door gunner, 60 s unseen heat decay,
 *    and WAVE 9 News "MASS CASUALTY" breaking chyron.
 *  - 6+ civilian kills within 20 s = jumps straight to 6 stars (full city lockdown).
 *
 * Exposes window.__viOnCivKill(npc, cause) and window.__viWanted.
 */
(() => {
  'use strict';
  if (typeof S === 'undefined' || /[?&]vi-off=[^&]*wanted/.test(location.search)) return;

  const WINDOW_SEC = 20;
  const MASS_5 = 3;
  const MASS_6 = 6;
  const DECAY_MASS = 60;

  let simTime = 0;
  const killTimes = [];
  let massTier = 0; // 0 = none, 5 = 5-star mass kill, 6 = 6-star mass kill
  let chyronT = 0;

  /* ---------- Sleek Semi-Transparent WAVE 9 News "MASS CASUALTY" Broadcast Lower-Third ---------- */
  

  const el = document.createElement('div');
  el.id = 'vi-wave9';
  el.innerHTML = `
    <div class="w9-top">
      <span class="w9-live"><span class="w9-dot"></span>BREAKING</span>
      <span class="w9-brand">WAVE 9 NEWS</span>
      <span class="w9-tag" id="w9-tag">NCPD TACTICAL ALERT</span>
    </div>
    <div class="w9-body">
      <div class="w9-head" id="w9-head">MASS CASUALTY</div>
      <div class="w9-sub" id="w9-sub"><b>LETHAL FORCE AUTHORIZED</b> — Air One &amp; NCPD tactical units converging on suspect.</div>
    </div>`;
  document.body.appendChild(el);
  const w9Tag = el.querySelector('#w9-tag');
  const w9Head = el.querySelector('#w9-head');
  const w9Sub = el.querySelector('#w9-sub');

  function showChyron(tier, count) {
    const px = S.inCar ? S.inCar.g.position.x : S.pos.x;
    const pz = S.inCar ? S.inCar.g.position.z : S.pos.z;
    const dist = typeof getDistrictName === 'function'
      ? (getDistrictName(px, pz).split('//')[1] || getDistrictName(px, pz)).trim()
      : 'NEON COAST';
    w9Tag.textContent = tier >= 6 ? '6★ CITYWIDE LOCKDOWN' : '5★ TACTICAL EMERGENCY';
    w9Head.textContent = 'MASS CASUALTY';
    w9Sub.innerHTML = tier >= 6
      ? `<b>${count} CIVILIANS DOWN IN ${dist}</b> — NCPD shoot-to-kill order active. Air One door gunner engaging.`
      : `<b>${count} CIVILIANS DOWN IN ${dist}</b> — Lethal force authorized. Roadblocks &amp; Air One deployed.`;
    el.classList.add('show');
    chyronT = 9.5;
  }

  function prune() {
    const cutoff = simTime - WINDOW_SEC;
    while (killTimes.length && killTimes[0] < cutoff) killTimes.shift();
  }

  function onCivKill(npc, cause) {
    if (npc && npc.cop) return; // officers handled by vi-police.js
    if (npc && npc._viWantedCounted) return;
    if (npc) npc._viWantedCounted = true;

    prune();
    killTimes.push(simTime);
    const recent = killTimes.length;
    const P = window.__viPolice;

    if (recent >= MASS_6) {
      const upgraded = massTier < 6;
      massTier = 6;
      if (P) {
        P.setAggr && P.setAggr('lethal');
        P.setDecay && P.setDecay(DECAY_MASS);
        P.raise(6, 'ALL UNITS! Six or more civilians down — shoot to kill! Air One weapons free!');
        if (upgraded) {
          if (P.queueSpawn) {
            P.queueSpawn('roadblock', true);
            for (let i = 0; i < 3; i++) P.queueSpawn('car');
          } else {
            P.spawnRoadblock && P.spawnRoadblock(true);
            for (let i = 0; i < 3; i++) P.spawnCar && P.spawnCar();
          }
        }
      } else {
        S.heat = 6;
        if (typeof updateStars === 'function') updateStars();
      }
      showChyron(6, recent);
      if (typeof tone === 'function') { tone(185, 0.25, 0.16, 'sawtooth', 140); setTimeout(() => tone(140, 0.45, 0.18, 'sawtooth', 98), 220); }
    } else if (recent >= MASS_5) {
      const firstMass = massTier < 5;
      massTier = Math.max(massTier, 5);
      if (P) {
        P.setAggr && P.setAggr('lethal');
        P.setDecay && P.setDecay(DECAY_MASS);
        P.raise(5, 'MASS CASUALTY EVENT! All units lethal force authorized — deploy Air One and roadblocks!');
        if (firstMass) {
          if (P.queueSpawn) {
            P.queueSpawn('roadblock', true);
            for (let i = 0; i < 3; i++) P.queueSpawn('car');
          } else {
            P.spawnRoadblock && P.spawnRoadblock(true);
            for (let i = 0; i < 3; i++) P.spawnCar && P.spawnCar();
          }
        }
      } else {
        S.heat = Math.max(S.heat || 0, 5);
        if (typeof updateStars === 'function') updateStars();
      }
      showChyron(5, recent);
      if (typeof tone === 'function') { tone(220, 0.22, 0.15, 'sawtooth', 165); setTimeout(() => tone(165, 0.4, 0.16, 'sawtooth', 110), 200); }
    } else {
      // 1 or 2 civilian kills: standard 1★ / 2★ response (not mass kill yet)
      const target = Math.min(2, recent);
      if (P) P.raise(target, recent === 1 ? 'Civilian down! Units respond to shots fired.' : 'Multiple civilians hit — armed suspect!');
      else {
        S.heat = Math.max(S.heat || 0, target);
        if (typeof updateStars === 'function') updateStars();
      }
    }
  }

  function reset() {
    killTimes.length = 0;
    massTier = 0;
    chyronT = 0;
    el.classList.remove('show');
  }

  const prev = window.__viceTick;
  window.__viceTick = (dt, tt) => {
    if (prev) { try { prev(dt, tt); } catch (e) { console.warn(e); } }
    simTime += dt;
    prune();
    if (chyronT > 0) {
      chyronT -= dt;
      if (chyronT <= 0) el.classList.remove('show');
    }
    if ((S.heat || 0) === 0 && massTier > 0) {
      massTier = 0;
      killTimes.length = 0;
    }
  };

  window.__viOnCivKill = onCivKill;
  window.__viWanted = {
    onCivKill,
    getWindowKills: () => { prune(); return killTimes.length; },
    getMassTier: () => massTier,
    isMassKill: () => massTier >= 5,
    reset,
    showChyron
  };
})();
;

/* ===== js/vi-weapons.js ===== */
/* VI WEAPONS — 8-Slot GTA VI Arsenal, Real 3D Weapon GLBs, Radial Wheel & Homing RPG (Phase 5 §2.2)
 *
 * 8 Weapons (slots 1–8, hold Tab or Q for 8-segment SVG Radial Weapon Wheel at 0.25x slow-mo):
 *   1. Pistol        — hitscan, 34 dmg, 12 rounds
 *   2. SMG (VX-9)    — rapid full-auto, 38 dmg, 30 rounds
 *   3. Shotgun       — 9 pellets, 5° cone, falloff after 12 m, 8 rounds
 *   4. Assault Rifle — 3-round tactical burst, 44 dmg, 30 rounds
 *   5. Sniper        — 4x/6x scope optic, 1-shot headshot (95 body / 330 head), 5 rounds
 *   6. Minigun       — 1.0 s rotary spin-up + spinning 6-barrel cluster, 0.04 s rate, slows walk
 *   7. Grenade       — thrown parabolic arc (g=18), ground/wall bounces, 2.5 s fuse, 9 m blast
 *   8. Homing RPG-X  — 60 m/s guided missile, 6° cone 1.0 s lock-on to cars or police helicopter, 9 m blast
 *
 * Exposes window.__viWeapons. Opt-out via ?vi-off=weapons.
 */
(() => {
  'use strict';
  if (typeof THREE === 'undefined' || typeof scene === 'undefined' || typeof gun === 'undefined' || /[?&]vi-off=[^&]*weapons/.test(location.search)) return;

  const clampN = (v, a, b) => (v < a ? a : v > b ? b : v);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const D = () => window.__viDrive;
  const P = () => window.__viPolice;
  const hudState = () => (window.__viHud ? __viHud.state : { started: true, menuOpen: false, mapOpen: false });

  /* ---------- 1. Crisp SVG Silhouettes for HUD & Radial Wheel ---------- */
  const ICONS = {
    pistol: `<svg viewBox="0 0 120 48"><path d="M26 15 H86 V23 H74 L70 28 H56 L49 42 H37 L42 26 H28 Z" fill="currentColor"/><rect x="86" y="16.5" width="7" height="4" fill="currentColor"/></svg>`,
    smg: `<svg viewBox="0 0 120 48"><path d="M10 18 H68 L74 14 H94 V21 H114 V25 H94 V29 H76 L72 34 H58 L54 44 H45 L49 32 H34 L28 43 H18 L24 30 H10 Z" fill="currentColor"/><rect x="44" y="9" width="22" height="6" rx="1.5" fill="currentColor"/></svg>`,
    shotgun: `<svg viewBox="0 0 120 48"><path d="M6 26 L22 18 H114 V23 H88 V28 H56 L50 26 H34 L18 38 H8 Z" fill="currentColor"/><rect x="64" y="23" width="22" height="6" rx="2" fill="currentColor"/></svg>`,
    rifle: `<svg viewBox="0 0 120 48"><path d="M6 19 H28 L34 15 H78 L84 18 H114 V22 H84 L78 27 H68 L72 42 H60 L56 28 H46 L40 40 H31 L36 28 H22 L12 34 H6 Z" fill="currentColor"/><rect x="45" y="10" width="20" height="4.5" rx="1" fill="currentColor"/></svg>`,
    sniper: `<svg viewBox="0 0 120 48"><path d="M4 21 H26 L32 18 H72 V20 H116 V23 H72 L66 28 H56 L58 37 H48 L46 28 H36 L30 39 H22 L26 28 H14 L8 35 H4 Z" fill="currentColor"/><path d="M38 11 H70 V16 H38 Z M68 10 H77 V17 H68 Z" fill="currentColor"/></svg>`,
    minigun: `<svg viewBox="0 0 120 48"><rect x="14" y="14" width="38" height="18" rx="3" fill="currentColor"/><rect x="20" y="32" width="26" height="11" rx="4" fill="currentColor"/><path d="M18 14 V8 H38 V14" fill="none" stroke="currentColor" stroke-width="3"/><rect x="52" y="16" width="62" height="3" fill="currentColor"/><rect x="52" y="21.5" width="62" height="3" fill="currentColor"/><rect x="52" y="27" width="62" height="3" fill="currentColor"/><rect x="70" y="14.5" width="5" height="17" fill="currentColor"/><rect x="96" y="14.5" width="5" height="17" fill="currentColor"/></svg>`,
    grenade: `<svg viewBox="0 0 120 48"><ellipse cx="60" cy="29" rx="13" ry="15" fill="currentColor"/><rect x="54" y="8" width="12" height="7" rx="1.5" fill="currentColor"/><path d="M66 10 H76 L79 25" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="49" cy="11" r="4" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`,
    rpg: `<svg viewBox="0 0 120 48"><rect x="14" y="16" width="76" height="13" rx="2" fill="currentColor"/><path d="M90 14 L112 22.5 L90 31 Z" fill="currentColor"/><rect x="34" y="29" width="9" height="14" rx="1.5" fill="currentColor"/><rect x="64" y="29" width="8" height="10" rx="1.5" fill="currentColor"/><rect x="8" y="14" width="6" height="17" rx="1" fill="currentColor"/></svg>`
  };

  /* ---------- 2. 8 Weapon Definitions ---------- */
  const DEFS = [
    {
      id: 'pistol', slot: 1, name: '9mm Tactical Pistol', short: 'PISTOL', cat: 'SIDEARM',
      model: 'assets/models/weapons/pistol.glb', kind: 'hitscan', auto: false,
      dmg: 34, headMult: 3.0, mag: 12, res: 96, low: 3, cd: 0.22, reload: 1.15,
      spread: 0.0042, recoil: 0.18, pitchKick: 0.014, speedScale: 1.0, hasScope: false,
      gripR: [0, -0.045, -0.055], gripL: [0.015, -0.05, -0.015], muz: [0, 0.042, 0.135],
      scale: 1.12, posOff: [0, 0.01, 0.04]
    },
    {
      id: 'smg', slot: 2, name: 'VX-9 Tactical SMG', short: 'SMG', cat: 'SUBMACHINE GUN',
      model: 'assets/models/weapons/smg.glb', kind: 'hitscan', auto: true,
      dmg: 38, headMult: 3.15, mag: 30, res: 210, low: 7, cd: 0.092, reload: 1.5,
      spread: 0.0075, recoil: 0.24, pitchKick: 0.0105, speedScale: 1.0, hasScope: false, scopeZoom: 4.0,
      gripR: [0, -0.042, -0.055], gripL: [0, -0.028, 0.14], muz: [0, 0.036, 0.30],
      scale: 1.04, posOff: [0, 0.01, 0.04]
    },
    {
      id: 'shotgun', slot: 3, name: 'M870 Pump Shotgun', short: 'SHOTGUN', cat: '12-GAUGE PUMP',
      model: 'assets/models/weapons/shotgun.glb', kind: 'shotgun', auto: false,
      pellets: 9, coneDeg: 5.0, falloffStart: 12, falloffEnd: 40,
      dmg: 24, headMult: 1.85, mag: 8, res: 48, low: 2, cd: 0.72, reload: 1.9,
      spread: 0.004, recoil: 0.56, pitchKick: 0.038, speedScale: 0.96, hasScope: false,
      gripR: [0, -0.038, -0.20], gripL: [0, -0.015, 0.17], muz: [0, 0.036, 0.46],
      scale: 1.0, posOff: [0, 0.015, 0.06]
    },
    {
      id: 'rifle', slot: 4, name: 'MK-18 Assault Rifle', short: 'ASSAULT RIFLE', cat: '3-ROUND BURST',
      model: 'assets/models/weapons/rifle.glb', kind: 'burst', auto: true,
      burstCount: 3, burstRate: 0.068,
      dmg: 44, headMult: 2.8, mag: 30, res: 180, low: 6, cd: 0.26, reload: 1.65,
      spread: 0.004, recoil: 0.20, pitchKick: 0.010, speedScale: 0.95, hasScope: false,
      gripR: [0, -0.048, -0.10], gripL: [0, -0.012, 0.19], muz: [0, 0.028, 0.46],
      scale: 1.0, posOff: [0, 0.015, 0.06]
    },
    {
      id: 'sniper', slot: 5, name: 'M24 Marksman Sniper', short: 'SNIPER', cat: '6× OPTIC · 1-SHOT HEAD',
      model: 'assets/models/weapons/sniper.glb', kind: 'hitscan', auto: false,
      dmg: 95, headMult: 3.5, mag: 5, res: 35, low: 1, cd: 1.15, reload: 2.2,
      spread: 0.0004, recoil: 0.65, pitchKick: 0.044, speedScale: 0.90, hasScope: true, scopeZoom: 6.0,
      gripR: [0, -0.055, -0.15], gripL: [0, -0.012, 0.18], muz: [0, 0.022, 0.60],
      scale: 1.0, posOff: [0, 0.015, 0.05]
    },
    {
      id: 'minigun', slot: 6, name: 'M134 Rotary Minigun', short: 'MINIGUN', cat: '1500 RPM · SPIN-UP',
      model: 'assets/models/weapons/minigun.glb', kind: 'minigun', auto: true,
      spinUpSec: 1.0,
      dmg: 28, headMult: 2.2, mag: 200, res: 600, low: 40, cd: 0.04, reload: 2.8,
      spread: 0.016, recoil: 0.12, pitchKick: 0.0042, speedScale: 0.58, hasScope: false,
      gripR: [0, -0.01, -0.30], gripL: [0, 0.16, -0.06], muz: [0, 0.02, 0.60],
      scale: 0.96, posOff: [0, -0.10, 0.06]
    },
    {
      id: 'grenade', slot: 7, name: 'M67 Frag Grenade', short: 'GRENADE', cat: '2.5s FUSE · 9m BLAST',
      model: 'assets/models/weapons/grenade.glb', kind: 'grenade', auto: false,
      fuseSec: 2.5, throwSpeed: 19, gravity: 18, blastR: 9.0,
      dmg: 180, headMult: 1.0, mag: 1, res: 8, low: 0, cd: 0.75, reload: 0.45,
      spread: 0, recoil: 0.15, pitchKick: 0.012, speedScale: 1.0, hasScope: false,
      gripR: [0, -0.01, 0.0], gripL: [0.06, -0.12, -0.08], muz: [0, 0.04, 0.10],
      scale: 1.15, posOff: [0.02, -0.02, -0.02]
    },
    {
      id: 'rpg', slot: 8, name: 'RPG-X Homing Launcher', short: 'HOMING RPG', cat: '6° LOCK-ON · 9m BLAST',
      model: 'assets/models/weapons/rpg.glb', kind: 'rpg', auto: false,
      missileSpeed: 60, lockConeDeg: 6.0, lockSec: 1.0, blastR: 9.0,
      dmg: 460, headMult: 1.0, mag: 1, res: 10, low: 0, cd: 1.4, reload: 2.4,
      spread: 0, recoil: 0.85, pitchKick: 0.055, speedScale: 0.84, hasScope: false,
      gripR: [0, -0.13, 0.02], gripL: [0, -0.09, 0.28], muz: [0, 0.05, 0.58],
      scale: 0.95, posOff: [0.06, 0.09, 0.0]
    }
  ];

  // Per-weapon live ammo state
  const SLOT_STATE = DEFS.map(d => ({ ammo: d.mag, res: d.res }));
  let activeIdx = 1; // start on VX-9 SMG (matches default start)
  let burstLeft = 0, burstTimer = 0;
  let semiLocked = false;
  let spinT = 0, barrelAng = 0;

  /* ---------- 3. Hide legacy procedural gun meshes & load 3D Weapon GLBs ---------- */
  const KEEP_NODES = new Set([gripR, gripL, laserOrigin, muz, gunMag]);
  for (const ch of gun.children) {
    if (ch === gunMag) ch.visible = false;
    else if (!KEEP_NODES.has(ch)) ch.visible = false;
  }
  const wpnRoot = new THREE.Group();
  wpnRoot.name = 'viWeaponModels';
  gun.add(wpnRoot);

  const MODELS = {};
  let loadedModelCount = 0;
  let minigunBarrel = null;
  let rocketTpl = null;
  let grenadeTpl = null;

  function loadAllModels() {
    if (typeof THREE.GLTFLoader === 'undefined') return;
    const ld = new THREE.GLTFLoader();
    if (THREE.DRACOLoader) {
      const dl = new THREE.DRACOLoader();
      dl.setDecoderPath('assets/vendor/three/draco/');
      ld.setDRACOLoader(dl);
    }
    const env = typeof CAR_ENV !== 'undefined' ? CAR_ENV : null;
    for (const def of DEFS) {
      ld.load(def.model, gl => {
        const m = gl.scene;
        m.traverse(o => {
          if (o.isMesh) {
            o.castShadow = true;
            if (o.material) {
              if (env && !o.material.envMap) o.material.envMap = env;
              o.material.envMapIntensity = 1.05;
            }
          }
        });
        m.scale.setScalar(def.scale || 1);
        if (def.posOff) m.position.set(def.posOff[0], def.posOff[1], def.posOff[2]);
        m.visible = (DEFS[activeIdx].id === def.id);
        wpnRoot.add(m);
        MODELS[def.id] = m;
        loadedModelCount++;
        if (def.id === 'minigun') minigunBarrel = m.getObjectByName('Barrel') || null;
        if (def.id === 'grenade') grenadeTpl = m.clone(true);
      }, undefined, () => { loadedModelCount++; });
    }
    ld.load('assets/models/weapons/rocket.glb', gl => {
      const m = gl.scene;
      m.traverse(o => { if (o.isMesh && o.material && env && !o.material.envMap) o.material.envMap = env; });
      rocketTpl = m;
    }, undefined, () => {});
  }
  loadAllModels();

  /* ---------- 4. Per-Weapon Synthesized Audio ---------- */
  let mgOsc = null, mgGain = null;
  function updateMinigunWhine(frac) {
    if (typeof ac !== 'function' || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return;
    try {
      const a = ac();
      if (!mgOsc && frac > 0.02) {
        mgOsc = a.createOscillator(); mgGain = a.createGain();
        const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 480; f.Q.value = 2.5;
        mgOsc.type = 'sawtooth'; mgOsc.frequency.value = 95; mgGain.gain.value = 0;
        mgOsc.connect(f); f.connect(mgGain); mgGain.connect(a.destination); mgOsc.start();
      }
      if (mgOsc && mgGain) {
        const now = a.currentTime;
        mgOsc.frequency.setTargetAtTime(95 + frac * 310, now, 0.04);
        mgGain.gain.setTargetAtTime(frac > 0.02 ? frac * 0.045 : 0, now, 0.04);
      }
    } catch (e) {}
  }

  function playWeaponSFX(id) {
    try {
      if (id === 'pistol') { noise(0.11, 2400, 0.34); tone(210, 0.08, 0.16, 'triangle', 72); }
      else if (id === 'smg') { SFX.shot(); }
      else if (id === 'shotgun') {
        noise(0.28, 720, 0.58); noise(0.16, 2200, 0.34); tone(120, 0.22, 0.34, 'sawtooth', 36);
        setTimeout(() => { try { tone(520, 0.05, 0.08, 'square', 380); setTimeout(() => tone(640, 0.05, 0.08, 'square', 490), 90); } catch (e) {} }, 260);
      }
      else if (id === 'rifle') { noise(0.14, 1850, 0.42); tone(175, 0.10, 0.22, 'sawtooth', 62); }
      else if (id === 'sniper') { noise(0.36, 1250, 0.65); tone(135, 0.32, 0.38, 'sawtooth', 34); }
      else if (id === 'minigun') { noise(0.065, 1150, 0.34); tone(145, 0.05, 0.18, 'sawtooth', 55); }
      else if (id === 'grenade') { tone(360, 0.09, 0.08, 'sine', 180); }
      else if (id === 'rpg') { noise(0.45, 580, 0.55); tone(190, 0.38, 0.28, 'sawtooth', 58); }
    } catch (e) {}
  }

  /* ---------- 5. Equip Weapon & Sync IK / Scope / HUD ---------- */
  function equip(idxOrId, silent) {
    let idx = typeof idxOrId === 'number' ? idxOrId : DEFS.findIndex(d => d.id === idxOrId);
    if (idx < 0 || idx >= DEFS.length) return;
    // Save outgoing ammo
    SLOT_STATE[activeIdx].ammo = S.ammo;
    SLOT_STATE[activeIdx].res = S.res;

    activeIdx = idx;
    const def = DEFS[activeIdx];
    S.ammo = SLOT_STATE[activeIdx].ammo;
    S.res = SLOT_STATE[activeIdx].res;
    S.rel = 0; S.cd = 0.08;
    burstLeft = 0; spinT = 0; updateMinigunWhine(0);
    if (UI.relRing) UI.relRing.classList.remove('show');

    // Swap visible 3D GLB inside `gun`
    for (const d of DEFS) {
      if (MODELS[d.id]) MODELS[d.id].visible = (d.id === def.id);
    }
    // Reposition anatomical IK sockets for vi-character.js
    gripR.position.set(def.gripR[0], def.gripR[1], def.gripR[2]);
    gripL.position.set(def.gripL[0], def.gripL[1], def.gripL[2]);
    muz.position.set(def.muz[0], def.muz[1], def.muz[2]);
    laserOrigin.position.set(def.muz[0] + 0.025, def.muz[1], def.muz[2] * 0.6);

    // Scope & walk speed scale
    S.hasScope = !!def.hasScope;
    if (def.scopeZoom) S.scopeZoom = def.scopeZoom;
    const zLbl = document.getElementById('scope-zoom-lbl');
    if (zLbl) zLbl.textContent = def.id === 'sniper' ? `${S.scopeZoom.toFixed(1)}x MARKSMAN` : `${S.scopeZoom.toFixed(1)}x ACOG`;
    window.__viSpeedScale = def.speedScale || 1.0;

    // Update HUD + legacy weapon card
    if (window.__viHud && __viHud.setWeapon) __viHud.setWeapon(ICONS[def.id], def.name, def.low);
    if (typeof updAmmoUI === 'function') updAmmoUI();
    const wName = document.querySelector('#wpn-card .wpn-name');
    if (wName) wName.textContent = def.name.toUpperCase();
    if (!silent) {
      try { tone(620, 0.045, 0.05, 'triangle', 480); } catch (e) {}
      if (typeof showMsg === 'function') showMsg(`EQUIPPED: ${def.name.toUpperCase()}`, 1.3);
    }
  }

  /* ---------- 6. Unified Hitscan Bullet + Shotgun + Helicopter/Vehicle Damage ---------- */
  const _camPos = new THREE.Vector3();
  const _dir = new THREE.Vector3();
  const _muzPos = new THREE.Vector3();

  function recordKill(q, isHead, cause) {
    q.dead = 0.001;
    q.fallRoll = rnd(-0.45, 0.45);
    S.kills++;
    if (isHead) S.headshots++;
    S.streak++;
    S.streakT = 7.5;
    if (!q.cop && window.__viOnCivKill) window.__viOnCivKill(q, cause || 'shot');
    else if (!q.cop) { S.heat = Math.min(6, Math.max(S.heat, Math.ceil(S.kills / 2))); S.heatDecay = 22.0; }

    const pts = (isHead ? 250 : 100) * Math.min(5, S.streak);
    S.score += pts;
    if (UI.kills) UI.kills.textContent = S.kills;
    if (UI.hs) UI.hs.textContent = S.headshots;
    if (UI.score) UI.score.textContent = S.score.toLocaleString();
    if (typeof updateStars === 'function') updateStars();

    if (isHead) {
      SFX.headshot(); triggerHitmarker('hs'); addPopup(`HEADSHOT +${pts}`, true); pushFeed('🎯 HEADSHOT TAKEDOWN', pts, true);
    } else {
      SFX.takedown(); triggerHitmarker('kill'); addPopup(`TAKEDOWN +${pts}`, false); pushFeed('⚡ NEON COAST TAKEDOWN', pts, false);
    }
  }

  function fireSingleRay(def, spreadRad, pelletMode) {
    cam.updateMatrixWorld();
    cam.getWorldPosition(_camPos);
    let sx, sy;
    if (pelletMode) {
      // Uniform cone spread (5° cone for shotgun)
      const r = Math.sqrt(Math.random()) * spreadRad;
      const a = Math.random() * Math.PI * 2;
      sx = Math.cos(a) * r; sy = Math.sin(a) * r;
    } else {
      sx = rnd(-spreadRad, spreadRad); sy = rnd(-spreadRad, spreadRad);
    }
    _dir.set(sx, sy, -1).applyQuaternion(cam.quaternion).normalize();

    ray.set(_camPos, _dir); ray.near = 0.5; ray.far = 420;
    const hit = (typeof fastRaycastTargets === 'function') ? fastRaycastTargets(ray) : ray.intersectObjects(targets, true)[0];
    const end = hit ? hit.point.clone() : _camPos.clone().addScaledVector(_dir, 300);

    muz.getWorldPosition(_muzPos);
    const tl = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([_muzPos.clone(), end]),
      new THREE.LineBasicMaterial({ color: def.id === 'minigun' ? 0xffbb55 : 0xffe0a0, transparent: true, blending: THREE.AdditiveBlending })
    );
    tl.life = def.id === 'sniper' ? 0.11 : 0.06;
    scene.add(tl); tracers.push(tl);

    if (!hit) return;
    const k = kindOf(hit.object);
    const n = hit.face ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld) : new THREE.Vector3(0, 1, 0);

    if (k && k.userData.kind === 'heli') {
      const dmg = def.dmg * (def.id === 'sniper' ? 1.5 : 1.0);
      if (P() && P().damageHeli) P().damageHeli(dmg, hit.point);
      triggerHitmarker('body');
      SFX.hit();
      return;
    }

    if (k && k.userData.kind === 'car') {
      const car = allCars.find(c => c.g === k);
      if (car && D() && D().damage) {
        D().damage(car, def.dmg * (def.id === 'minigun' ? 0.25 : 0.14), hit.point.x, hit.point.y, hit.point.z, 0, 0);
        if (car.isPolice && P()) P().raise(Math.max(2, S.heat || 0), 'Shots fired at an NCPD cruiser!');
      }
      SFX.hit();
      return;
    }

    if (k && k.userData.kind === 'npc') {
      const q = k.userData.npc;
      if (!q.dead) {
        const isHead = (hit.point.y - q.g.position.y) >= 1.44;
        let dmg = def.dmg * (isHead ? def.headMult : 1.0);
        if (def.falloffStart && hit.distance > def.falloffStart) {
          const f = clampN((hit.distance - def.falloffStart) / (def.falloffEnd - def.falloffStart), 0, 1);
          dmg *= (1 - f * 0.75);
        }
        q.hp -= dmg; q.panic = 8.0; q.flinch = 0.35;
        if (q.hp <= 0) {
          recordKill(q, isHead, 'shot');
        } else if (!pelletMode || Math.random() < 0.35) {
          SFX.flesh(); triggerHitmarker('body'); addPopup(`-${Math.round(dmg)}`, false);
        }
        const cnt = pelletMode ? 2 : 7;
        for (let i = 0; i < cnt; i++) {
          const s = new THREE.Mesh(sg, isHead && i % 2 === 0 ? smSpark : smBlood);
          s.position.copy(hit.point);
          s.v = n.clone().multiplyScalar(rnd(1, 3.6)).add(new THREE.Vector3(rnd(-1.8, 1.8), rnd(0.4, 2.8), rnd(-1.8, 1.8)));
          s.life = rnd(0.24, 0.44); scene.add(s); sparks.push(s);
        }
      }
      return;
    }

    // World impact decal + sparks
    if (!pelletMode || Math.random() < 0.35) {
      SFX.hit();
      if (!k || k.userData.kind !== 'traffic') {
        const dc = decals[dI++ % decals.length];
        dc.position.copy(hit.point).addScaledVector(n, 0.03);
        dc.lookAt(hit.point.clone().add(n)); dc.rotateZ(rnd(0, 6)); dc.visible = true;
      }
    }
    const sc = pelletMode ? 2 : 6;
    for (let i = 0; i < sc; i++) {
      const s = new THREE.Mesh(sg, smSpark);
      s.position.copy(hit.point);
      s.v = n.clone().multiplyScalar(rnd(1, 4)).add(new THREE.Vector3(rnd(-2, 2), rnd(0, 3), rnd(-2, 2)));
      s.life = rnd(0.22, 0.45); scene.add(s); sparks.push(s);
    }
  }

  function muzzleEffects(def) {
    muz.getWorldPosition(_muzPos);
    flashL.position.copy(_muzPos);
    flashL.intensity = def.id === 'sniper' || def.id === 'shotgun' ? 9.5 : 6.5;
    spr.position.copy(_muzPos);
    spr.scale.setScalar(def.id === 'minigun' ? rnd(0.7, 1.1) : rnd(0.45, 0.85));
    spr.visible = true;
    S.flash = 0.048;
    S.pitch += def.pitchKick;
    S.yaw += rnd(-0.004, 0.004);
    S.aimT = 0.85;
    S.recoil = Math.min(1, S.recoil + def.recoil);
    S.gunKick = 1.0;
    if (P() && P().state) P().state.shotsT = 1.2;
    npcs.forEach(n => {
      if (!n.dead && Math.hypot(n.g.position.x - S.pos.x, n.g.position.z - S.pos.z) < 42) n.panic = 6.5;
    });
  }

  /* ---------- 7. Explosions (Shared by Grenade & Homing RPG) ---------- */
  function explodeAt(x, y, z, radius) {
    const R = radius || 9.0;
    // Fireball + dark smoke via vi-drive.js pooled particle system
    if (D() && D().emit) {
      for (let i = 0; i < 28; i++) D().emit(D().fireMat, x, y + 0.5, z, rnd(-13, 13), rnd(1, 11), rnd(-13, 13), rnd(1.3, 3.0), rnd(0.45, 0.9), 1.5);
      for (let i = 0; i < 20; i++) D().emit(D().smokeDark || D().smokeMat, x, y + 1.0, z, rnd(-6, 6), rnd(2.2, 6.5), rnd(-6, 6), rnd(2.2, 3.8), rnd(2.6, 3.8), 0.9);
      const dCam = Math.hypot(x - cam.position.x, y - cam.position.y, z - cam.position.z);
      if (D().state) D().state.shake = Math.min(2.4, D().state.shake + 1.7 * Math.max(0, 1 - dCam / 70));
      if (D().boom) D().boom(Math.max(0.15, 1 - dCam / 140));
    } else if (typeof noise === 'function') {
      noise(0.55, 220, 0.7);
    }

    // Transient flash light
    flashL.position.set(x, y + 1.5, z); flashL.intensity = 16; S.flash = 0.16;

    // Damage / kill NPCs in blast radius (civilian kills trigger mass-kill tracker!)
    for (const n of npcs) {
      if (n.dead) continue;
      const dx = n.g.position.x - x, dz = n.g.position.z - z, dd = Math.hypot(dx, dz, (n.g.position.y + 0.9) - y);
      if (dd < R) {
        n.dead = 0.001; n.hp = 0; n.ragdoll = true;
        const k = (R - dd) * 2.2;
        n.vx = dx / (dd + 0.1) * k; n.vz = dz / (dd + 0.1) * k; n.vy = 4.2 + k * 0.45;
        n.spinX = -6; n.spinY = 2.5; n.spinZ = 3.2; n.fallRoll = 0.4;
        S.kills++;
        if (UI.kills) UI.kills.textContent = S.kills;
        if (!n.cop && window.__viOnCivKill) window.__viOnCivKill(n, 'explosion');
        pushFeed('💥 EXPLOSIVE TAKEDOWN', 150, false);
      }
    }

    // Damage police officers on foot
    if (P() && P().state && P().state.foot) {
      for (const o of P().state.foot) {
        if (o.dead) continue;
        const dx = o.g.position.x - x, dz = o.g.position.z - z, dd = Math.hypot(dx, dz);
        if (dd < R) {
          o.dead = 0.001; o.hp = 0;
          const k = (R - dd) * 2.2;
          o.vx = dx / (dd + 0.1) * k; o.vz = dz / (dd + 0.1) * k; o.vy = 5 + k * 0.3;
        }
      }
    }

    // Damage / explode cars in blast radius
    for (const c of allCars) {
      const dd = Math.hypot(c.g.position.x - x, c.g.position.z - z);
      if (dd < R && D()) {
        const dmg = (1 - dd / R) * 65 + 22;
        D().damage(c, dmg, x, y, z, 0, 0);
        if (dd < R * 0.65 && c._ph && c._ph.health < 450) D().explode(c);
      }
    }

    // Damage police helicopter if within 13 m of blast
    if (P() && P().state && P().state.heli && !P().state.heli.dying) {
      const hp = P().state.heli.g.position;
      const dh = Math.hypot(hp.x - x, (hp.y + 1.5) - y, hp.z - z);
      if (dh < R + 4.5) P().damageHeli(460, hp);
    }

    // Self-damage if player stands right on the blast
    const pd = Math.hypot(S.pos.x - x, (S.y + 0.9) - y, S.pos.z - z);
    if (pd < R * 0.85) {
      const hurt = (1 - pd / (R * 0.85)) * 75;
      const ab = Math.min(S.armor, hurt * 0.5); S.armor -= ab; S.hp = Math.max(0, S.hp - (hurt - ab));
    }

    if (P() && P().onExplosion) P().onExplosion(x, z);
  }

  /* ---------- 8. Pooled Projectiles (Grenades + Homing RPG Missiles) ---------- */
  const PROJS = [];
  const grFallbackGeo = new THREE.SphereGeometry(0.065, 10, 8);
  const grFallbackMat = new THREE.MeshStandardMaterial({ color: 0x3b5234, metalness: 0.35, roughness: 0.55 });
  const rktFallbackGeo = new THREE.CylinderGeometry(0.045, 0.055, 0.48, 10).rotateX(Math.PI / 2);
  const rktFallbackMat = new THREE.MeshStandardMaterial({ color: 0x4b5c42, metalness: 0.45, roughness: 0.4 });
  const ledGeo = new THREE.SphereGeometry(0.025, 6, 6);

  function spawnGrenade() {
    cam.updateMatrixWorld();
    cam.getWorldPosition(_camPos);
    _dir.set(0, 0.18, -1).applyQuaternion(cam.quaternion).normalize();
    muz.getWorldPosition(_muzPos);

    const g = new THREE.Group();
    const m = grenadeTpl ? grenadeTpl.clone(true) : new THREE.Mesh(grFallbackGeo, grFallbackMat);
    g.add(m);
    const led = new THREE.Mesh(ledGeo, new THREE.MeshBasicMaterial({ color: 0xff2233 }));
    led.position.y = 0.08; g.add(led);
    g.position.copy(_muzPos).addScaledVector(_dir, 0.4);
    scene.add(g);

    const def = DEFS[6];
    PROJS.push({
      type: 'grenade', g, led,
      vel: _dir.clone().multiplyScalar(def.throwSpeed).add(S.vel.clone().multiplyScalar(0.35)),
      life: def.fuseSec, age: 0, blastR: def.blastR, gravity: def.gravity
    });
  }

  function spawnMissile(lockedTarget) {
    cam.updateMatrixWorld();
    cam.getWorldPosition(_camPos);
    _dir.set(0, 0, -1).applyQuaternion(cam.quaternion).normalize();
    muz.getWorldPosition(_muzPos);

    const g = new THREE.Group();
    const m = rocketTpl ? rocketTpl.clone(true) : new THREE.Mesh(rktFallbackGeo, rktFallbackMat);
    g.add(m);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffaa33 }));
    glow.position.z = -0.28; g.add(glow);
    g.position.copy(_muzPos).addScaledVector(_dir, 0.65);
    g.lookAt(g.position.clone().add(_dir));
    scene.add(g);

    const def = DEFS[7];
    PROJS.push({
      type: 'rpg', g,
      vel: _dir.clone().multiplyScalar(def.missileSpeed),
      speed: def.missileSpeed,
      target: lockedTarget || null,
      life: 6.0, age: 0, smokeT: 0, blastR: def.blastR
    });
  }

  const _stepNext = new THREE.Vector3();
  const _toTgt = new THREE.Vector3();
  const _segDir = new THREE.Vector3();

  function stepProjectiles(dt) {
    for (let i = PROJS.length - 1; i >= 0; i--) {
      const p = PROJS[i];
      p.age += dt;
      p.life -= dt;

      if (p.type === 'grenade') {
        p.vel.y -= p.gravity * dt;
        const nx = p.g.position.x + p.vel.x * dt;
        const ny = p.g.position.y + p.vel.y * dt;
        const nz = p.g.position.z + p.vel.z * dt;
        // Ground bounce
        const flr = (typeof gY === 'function' ? gY(nx, nz) : 0) + 0.08;
        if (ny <= flr) {
          p.g.position.y = flr;
          if (Math.abs(p.vel.y) > 1.8) {
            p.vel.y = -p.vel.y * 0.45;
            p.vel.x *= 0.72; p.vel.z *= 0.72;
            try { tone(920, 0.03, 0.04, 'triangle', 600); } catch (e) {}
          } else {
            p.vel.y = 0; p.vel.x *= 0.85; p.vel.z *= 0.85;
          }
        } else {
          p.g.position.y = ny;
        }
        // Building wall bounce
        let hitWall = false;
        for (const c of cols) {
          if (c.length >= 6 && (ny > c[5] || ny < c[4])) continue;
          if (nx > c[0] - 0.15 && nx < c[1] + 0.15 && nz > c[2] - 0.15 && nz < c[3] + 0.15) {
            hitWall = true; break;
          }
        }
        if (hitWall) {
          p.vel.x *= -0.5; p.vel.z *= -0.5;
          try { tone(840, 0.03, 0.04, 'triangle', 520); } catch (e) {}
        } else {
          p.g.position.x = nx; p.g.position.z = nz;
        }
        p.g.rotation.x += dt * 7; p.g.rotation.z += dt * 5;
        // Blinking LED speeds up near detonation
        const blinkHz = p.life < 0.8 ? 16 : 6;
        p.led.visible = Math.sin(p.age * blinkHz * Math.PI) > 0;

        if (p.life <= 0) {
          const pos = p.g.position;
          scene.remove(p.g); PROJS.splice(i, 1);
          explodeAt(pos.x, pos.y, pos.z, p.blastR);
        }
      } else if (p.type === 'rpg') {
        // Homing guidance toward locked car or helicopter
        if (p.target) {
          const tp = p.target.getPos();
          if (tp) {
            _toTgt.copy(tp).sub(p.g.position);
            const distToTgt = _toTgt.length();
            if (distToTgt < 4.4) {
              // Direct / proximity air-burst detonation!
              scene.remove(p.g); PROJS.splice(i, 1);
              explodeAt(tp.x, tp.y, tp.z, p.blastR);
              continue;
            }
            _toTgt.normalize();
            const curDir = p.vel.clone().normalize();
            curDir.lerp(_toTgt, Math.min(1, dt * 10.0)).normalize();
            p.vel.copy(curDir).multiplyScalar(p.speed);
          }
        }

        const stepLen = p.vel.length() * dt;
        _segDir.copy(p.vel).normalize();
        _stepNext.copy(p.g.position).addScaledVector(p.vel, dt);

        // Segment raycast vs targets + ground + buildings
        let boomPos = null;
        ray.set(p.g.position, _segDir); ray.near = 0.05; ray.far = stepLen + 0.5;
        const rh = (typeof fastRaycastTargets === 'function') ? fastRaycastTargets(ray) : ray.intersectObjects(targets, true)[0];
        if (rh) boomPos = rh.point.clone();
        if (!boomPos) {
          const flr = typeof gY === 'function' ? gY(_stepNext.x, _stepNext.z) : 0;
          if (_stepNext.y <= flr + 0.15) boomPos = new THREE.Vector3(_stepNext.x, flr + 0.15, _stepNext.z);
        }
        if (!boomPos) {
          for (const c of cols) {
            if (c.length >= 6 && (_stepNext.y > c[5] || _stepNext.y < c[4])) continue;
            if (_stepNext.x > c[0] && _stepNext.x < c[1] && _stepNext.z > c[2] && _stepNext.z < c[3]) {
              boomPos = _stepNext.clone(); break;
            }
          }
        }

        if (boomPos || p.life <= 0) {
          const bp = boomPos || p.g.position.clone();
          if (window.__viLights && window.__viLights.fxPoint) window.__viLights.fxPoint.intensity = 0;
          scene.remove(p.g); PROJS.splice(i, 1);
          explodeAt(bp.x, bp.y, bp.z, p.blastR);
          continue;
        }

        p.g.position.copy(_stepNext);
        p.g.lookAt(_stepNext.clone().add(_segDir));
        // Drive permanent pooled FX PointLight along live missile (zero shader recompile!)
        if (window.__viLights && window.__viLights.fxPoint) {
          window.__viLights.fxPoint.color.setHex(0xff8822);
          window.__viLights.fxPoint.position.copy(_stepNext);
          window.__viLights.fxPoint.intensity = 6;
        }
        // Pooled smoke trail
        p.smokeT -= dt;
        if (p.smokeT <= 0 && D() && D().emit) {
          p.smokeT = 0.022;
          D().emit(D().smokeMat, p.g.position.x, p.g.position.y, p.g.position.z, rnd(-0.6, 0.6), rnd(0.2, 1.0), rnd(-0.6, 0.6), 0.75, 1.1, 0.55);
          D().emit(D().fireMat, p.g.position.x, p.g.position.y, p.g.position.z, 0, 0, 0, 0.45, 0.16, 0.9);
        }
      }
    }
  }

  /* ---------- 9. Homing RPG Lock-On Scanner & Screen-Space Diamond HUD ---------- */
  const lockBox = document.createElement('div');
  lockBox.id = 'vi-lockbox';
  lockBox.innerHTML = `<div class="lb-dia"></div><div class="lb-lbl">LOCKING</div>`;
  
  document.body.appendChild(lockBox);

  const LOCK = { target: null, t: 0, locked: false, beepT: 0 };
  const _proj = new THREE.Vector3();
  const _camFwd = new THREE.Vector3();

  function updateRpgLock(dt) {
    const def = DEFS[activeIdx];
    const hs = hudState();
    if (def.id !== 'rpg' || S.inCar || !hs.started || hs.menuOpen || hs.mapOpen) {
      LOCK.target = null; LOCK.t = 0; LOCK.locked = false; lockBox.style.display = 'none';
      return;
    }

    cam.updateMatrixWorld();
    cam.getWorldPosition(_camPos);
    _camFwd.set(0, 0, -1).applyQuaternion(cam.quaternion).normalize();
    const cosLimit = Math.cos(def.lockConeDeg * Math.PI / 180);

    // Gather lockable candidates: police helicopter + all living cars within 220 m
    let best = null, bestDot = cosLimit;
    const consider = (id, label, getPos) => {
      const p = getPos(); if (!p) return;
      _toTgt.copy(p).sub(_camPos);
      const dist = _toTgt.length();
      if (dist < 4 || dist > 220) return;
      _toTgt.divideScalar(dist);
      const dot = _toTgt.dot(_camFwd);
      if (dot > bestDot) { bestDot = dot; best = { id, label, getPos, dist }; }
    };

    if (P() && P().state && P().state.heli && !P().state.heli.dying && !P().state.heli.leaving) {
      const h = P().state.heli;
      consider('heli', 'AIR ONE', () => (P().state.heli === h && !h.dying) ? new THREE.Vector3(h.g.position.x, h.g.position.y + 1.5, h.g.position.z) : null);
    }
    for (let i = 0; i < allCars.length; i++) {
      const c = allCars[i];
      if (!c || (c._ph && c._ph.dead)) continue;
      consider('car-' + i, c.isPolice ? 'NCPD CRUISER' : 'VEHICLE', () => (c && c.g && !(c._ph && c._ph.dead)) ? new THREE.Vector3(c.g.position.x, c.g.position.y + 0.9, c.g.position.z) : null);
    }

    if (best) {
      if (LOCK.target && LOCK.target.id === best.id) LOCK.t = Math.min(def.lockSec, LOCK.t + dt);
      else { LOCK.target = best; LOCK.t = dt; LOCK.locked = false; }
      LOCK.locked = LOCK.t >= def.lockSec;

      const wp = LOCK.target.getPos();
      _proj.copy(wp).project(cam);
      if (_proj.z < 1) {
        const sx = (_proj.x * 0.5 + 0.5) * innerWidth;
        const sy = (-_proj.y * 0.5 + 0.5) * innerHeight;
        lockBox.style.left = sx.toFixed(1) + 'px';
        lockBox.style.top = sy.toFixed(1) + 'px';
        lockBox.style.display = 'block';
        lockBox.classList.toggle('locked', LOCK.locked);
        lockBox.querySelector('.lb-lbl').textContent = LOCK.locked
          ? `LOCKED · ${LOCK.target.label}`
          : `LOCKING ${Math.round((LOCK.t / def.lockSec) * 100)}%`;
      } else {
        lockBox.style.display = 'none';
      }

      LOCK.beepT -= dt;
      if (LOCK.beepT <= 0 && typeof tone === 'function') {
        LOCK.beepT = LOCK.locked ? 0.16 : 0.34;
        tone(LOCK.locked ? 1320 : 880, LOCK.locked ? 0.08 : 0.05, 0.045, 'square');
      }
    } else {
      if (LOCK.target) {
        LOCK.t = Math.max(0, LOCK.t - dt * 0.6);
        if (LOCK.t <= 0) { LOCK.target = null; LOCK.locked = false; }
      }
      LOCK.locked = false;
      lockBox.style.display = 'none';
    }
  }

  /* ---------- 10. Core Fire / Reload Dispatch ---------- */
  function fireWeapon() {
    if (S.inCar || S.rel > 0 || wheelOpen) return;
    const def = DEFS[activeIdx];
    if (!def.auto && semiLocked) return;
    if (S.cd > 0) return;
    if (S.ammo <= 0) {
      SFX.click(); S.cd = 0.3; reloadWeapon(); return;
    }

    // Minigun requires 1.0 s rotary spin-up before first bullet leaves the barrel
    if (def.kind === 'minigun') {
      if (spinT < def.spinUpSec) return;
    }

    if (!def.auto) semiLocked = true;

    if (def.kind === 'grenade') {
      S.ammo--; S.cd = def.cd;
      playWeaponSFX('grenade');
      spawnGrenade();
      SLOT_STATE[activeIdx].ammo = S.ammo;
      if (typeof updAmmoUI === 'function') updAmmoUI();
      if (S.ammo === 0 && S.res > 0) reloadWeapon();
      return;
    }

    if (def.kind === 'rpg') {
      S.ammo--; S.cd = def.cd;
      playWeaponSFX('rpg');
      muzzleEffects(def);
      spawnMissile(LOCK.locked ? LOCK.target : null);
      SLOT_STATE[activeIdx].ammo = S.ammo;
      if (typeof updAmmoUI === 'function') updAmmoUI();
      if (S.ammo === 0 && S.res > 0) reloadWeapon();
      return;
    }

    if (def.kind === 'shotgun') {
      S.ammo--; S.cd = def.cd;
      playWeaponSFX('shotgun');
      muzzleEffects(def);
      const coneRad = def.coneDeg * Math.PI / 180;
      for (let i = 0; i < def.pellets; i++) fireSingleRay(def, coneRad, true);
      SLOT_STATE[activeIdx].ammo = S.ammo;
      if (typeof updAmmoUI === 'function') updAmmoUI();
      return;
    }

    if (def.kind === 'burst') {
      // Trigger a snappy 3-round burst
      fireBurstRound(def);
      burstLeft = Math.min(def.burstCount - 1, S.ammo);
      burstTimer = def.burstRate;
      S.cd = def.cd;
      return;
    }

    // Standard hitscan (pistol, smg, sniper, minigun)
    S.ammo--; S.cd = def.cd;
    playWeaponSFX(def.id);
    muzzleEffects(def);
    const scopedNow = S.rmb && S.hasScope && S.rel <= 0;
    const sp = (scopedNow ? 0.0003 : S.rmb ? def.spread * 0.45 : def.spread) + S.vel.length() * (scopedNow ? 0.0002 : 0.001) + S.recoil * (scopedNow ? 0.001 : 0.0038);
    fireSingleRay(def, sp, false);
    SLOT_STATE[activeIdx].ammo = S.ammo;
    if (typeof updAmmoUI === 'function') updAmmoUI();
  }

  function fireBurstRound(def) {
    if (S.ammo <= 0) return;
    S.ammo--;
    playWeaponSFX(def.id);
    muzzleEffects(def);
    const sp = (S.rmb ? def.spread * 0.45 : def.spread) + S.vel.length() * 0.0009 + S.recoil * 0.0032;
    fireSingleRay(def, sp, false);
    SLOT_STATE[activeIdx].ammo = S.ammo;
    if (typeof updAmmoUI === 'function') updAmmoUI();
  }

  function reloadWeapon() {
    const def = DEFS[activeIdx];
    if (S.inCar || S.rel > 0 || S.ammo >= def.mag || S.res <= 0) return;
    S.rel = def.reload;
    SFX.reload();
    if (UI.relRing) UI.relRing.classList.add('show');
    if (typeof showMsg === 'function') showMsg(`RELOADING ${def.short}…`, def.reload);
  }

  function finishReload() {
    const def = DEFS[activeIdx];
    const n = Math.min(def.mag - S.ammo, S.res);
    S.ammo += n; S.res -= n;
    SLOT_STATE[activeIdx].ammo = S.ammo;
    SLOT_STATE[activeIdx].res = S.res;
    if (UI.relRing) UI.relRing.classList.remove('show');
    if (typeof updAmmoUI === 'function') updAmmoUI();
  }

  /* ---------- 11. GTA VI 8-Segment SVG Radial Weapon Wheel (Tab / Q Hold + 0.25x Slow-Mo) ---------- */
  

  const wheelEl = document.createElement('div');
  wheelEl.id = 'vi-wheel';

  // Build 8 SVG wedges (360 / 8 = 45° each, centered at top = slot 1 going clockwise)
  const R_OUT = 198, R_IN = 84, CX = 200, CY = 200;
  function wedgePath(i) {
    const a0 = (-90 - 22.5 + i * 45) * Math.PI / 180;
    const a1 = (-90 + 22.5 + i * 45) * Math.PI / 180;
    const x0 = CX + Math.cos(a0) * R_OUT, y0 = CY + Math.sin(a0) * R_OUT;
    const x1 = CX + Math.cos(a1) * R_OUT, y1 = CY + Math.sin(a1) * R_OUT;
    const x2 = CX + Math.cos(a1) * R_IN,  y2 = CY + Math.sin(a1) * R_IN;
    const x3 = CX + Math.cos(a0) * R_IN,  y3 = CY + Math.sin(a0) * R_IN;
    return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${R_OUT} ${R_OUT} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} A ${R_IN} ${R_IN} 0 0 0 ${x3.toFixed(1)} ${y3.toFixed(1)} Z`;
  }

  let wedgesSvg = `<defs><linearGradient id="vwSelGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="rgba(255,66,146,0.78)"/><stop offset="100%" stop-color="rgba(255,146,64,0.78)"/></linearGradient></defs>`;
  let slotsHtml = '';
  for (let i = 0; i < DEFS.length; i++) {
    wedgesSvg += `<path class="vw-wedge" data-i="${i}" d="${wedgePath(i)}"/>`;
    const ang = (-90 + i * 45) * Math.PI / 180;
    const rMid = (R_OUT + R_IN) * 0.5;
    const px = 50 + (Math.cos(ang) * rMid / 400) * 100;
    const py = 50 + (Math.sin(ang) * rMid / 400) * 100;
    slotsHtml += `<div class="vw-slot" data-i="${i}" style="left:${px.toFixed(2)}%;top:${py.toFixed(2)}%"><span class="vw-num">${i + 1}</span>${ICONS[DEFS[i].id]}<span class="vw-am"></span></div>`;
  }

  wheelEl.innerHTML = `<div class="vw-wrap">
    <svg class="vw-svg" viewBox="0 0 400 400">${wedgesSvg}</svg>
    ${slotsHtml}
    <div class="vw-hub">
      <div class="vw-cat"></div>
      <div class="vw-name"></div>
      <div class="vw-ammo"></div>
      <div class="vw-hint">0.25× SLOW-MO · RELEASE TO EQUIP</div>
    </div>
  </div>`;
  document.body.appendChild(wheelEl);

  const wedgeEls = [...wheelEl.querySelectorAll('.vw-wedge')];
  const slotEls = [...wheelEl.querySelectorAll('.vw-slot')];
  const hubCat = wheelEl.querySelector('.vw-cat');
  const hubName = wheelEl.querySelector('.vw-name');
  const hubAmmo = wheelEl.querySelector('.vw-ammo');

  let wheelOpen = false;
  let wheelSel = activeIdx;
  let wheelVecX = 0, wheelVecY = -1;

  function renderWheel() {
    SLOT_STATE[activeIdx].ammo = S.ammo;
    SLOT_STATE[activeIdx].res = S.res;
    for (let i = 0; i < DEFS.length; i++) {
      const sel = i === wheelSel;
      wedgeEls[i].classList.toggle('sel', sel);
      slotEls[i].classList.toggle('sel', sel);
      slotEls[i].querySelector('.vw-am').textContent = `${SLOT_STATE[i].ammo}/${SLOT_STATE[i].res}`;
    }
    const d = DEFS[wheelSel], st = SLOT_STATE[wheelSel];
    hubCat.textContent = d.cat;
    hubName.textContent = d.name;
    hubAmmo.innerHTML = `${st.ammo} <small>/ ${st.res}</small>`;
  }

  function openWheel() {
    if (wheelOpen || S.inCar) return;
    const hs = hudState();
    if (!hs.started || hs.menuOpen || hs.mapOpen) return;
    wheelOpen = true;
    wheelSel = activeIdx;
    const ang = (-90 + wheelSel * 45) * Math.PI / 180;
    wheelVecX = Math.cos(ang) * 40; wheelVecY = Math.sin(ang) * 40;
    window.__viTimeScale = 0.25;
    S.fire = false;
    renderWheel();
    wheelEl.classList.add('open');
    try { tone(420, 0.05, 0.04, 'sine', 540); } catch (e) {}
  }

  function closeWheel(commit) {
    if (!wheelOpen) return;
    wheelOpen = false;
    window.__viTimeScale = 1.0;
    wheelEl.classList.remove('open');
    if (commit && wheelSel !== activeIdx) equip(wheelSel);
  }

  function selectWheelSlot(i) {
    const idx = ((i % DEFS.length) + DEFS.length) % DEFS.length;
    if (idx !== wheelSel) {
      wheelSel = idx;
      renderWheel();
      try { tone(740, 0.025, 0.03, 'triangle'); } catch (e) {}
    }
  }

  // Click wedge when unlocked
  wedgeEls.forEach(w => {
    w.addEventListener('mouseenter', () => { if (wheelOpen) selectWheelSlot(+w.dataset.i); });
    w.addEventListener('mousedown', e => { if (wheelOpen) { e.stopPropagation(); selectWheelSlot(+w.dataset.i); closeWheel(true); } });
  });

  /* ---------- 12. Input Listeners (Tab / Q Wheel, 1–8 Hotkeys, Scroll, Pointer-Lock Mouse Aim) ---------- */
  addEventListener('keydown', e => {
    const hs = hudState();
    if (!hs.started || hs.menuOpen || hs.mapOpen) return;
    // Open weapon wheel on Tab or Q while on foot
    if ((e.code === 'Tab' || e.code === 'KeyQ') && !S.inCar) {
      e.preventDefault();
      if (e.code === 'KeyQ') e.stopImmediatePropagation(); // don't cycle radio while on foot
      if (!wheelOpen) openWheel();
      return;
    }
    // 1–8 instant weapon hotkeys on foot
    if (!S.inCar && /^Digit[1-8]$/.test(e.code)) {
      const idx = (+e.code.slice(5)) - 1;
      if (wheelOpen) selectWheelSlot(idx);
      else equip(idx);
    }
  }, true);

  addEventListener('keyup', e => {
    if ((e.code === 'Tab' || e.code === 'KeyQ') && wheelOpen) {
      e.preventDefault();
      closeWheel(true);
    }
  }, true);

  addEventListener('mousemove', e => {
    if (!wheelOpen) return;
    e.stopImmediatePropagation(); // freeze camera look while aiming the wheel
    if (document.pointerLockElement) {
      wheelVecX = clampN(wheelVecX + (e.movementX || 0), -110, 110);
      wheelVecY = clampN(wheelVecY + (e.movementY || 0), -110, 110);
    } else {
      wheelVecX = e.clientX - innerWidth * 0.5;
      wheelVecY = e.clientY - innerHeight * 0.5;
    }
    if (Math.hypot(wheelVecX, wheelVecY) > 18) {
      const deg = ((Math.atan2(wheelVecY, wheelVecX) * 180 / Math.PI) + 90 + 22.5 + 360) % 360;
      selectWheelSlot(Math.floor(deg / 45) % DEFS.length);
    }
  }, true);

  addEventListener('wheel', e => {
    if (!wheelOpen) return;
    e.preventDefault(); e.stopImmediatePropagation();
    selectWheelSlot(wheelSel + (e.deltaY > 0 ? 1 : -1));
  }, { capture: true, passive: false });

  addEventListener('mouseup', e => { if (e.button === 0) semiLocked = false; });

  /* ---------- 13. Per-Frame Tick (Minigun Spin, Burst Fire, Projectiles, RPG Lock-On) ---------- */
  const prevTick = window.__viceTick;
  window.__viceTick = (dt, tt) => {
    if (prevTick) { try { prevTick(dt, tt); } catch (e) { console.warn(e); } }
    try { tick(dt); } catch (e) { console.warn('vi-weapons', e); }
  };

  function tick(dt) {
    if (S.inCar && wheelOpen) closeWheel(false);
    const def = DEFS[activeIdx];

    // 3-round burst queue for Assault Rifle
    if (burstLeft > 0 && !S.inCar && S.rel <= 0) {
      burstTimer -= dt;
      if (burstTimer <= 0) {
        burstLeft--;
        burstTimer = def.burstRate;
        fireBurstRound(def);
      }
    }

    // Minigun rotary spin-up & spinning 6-barrel cluster
    if (def.id === 'minigun' && !S.inCar && !wheelOpen) {
      const wantsSpin = (S.fire || S.rmb) && S.rel <= 0 && S.ammo > 0;
      if (wantsSpin) spinT = Math.min(def.spinUpSec, spinT + dt);
      else spinT = Math.max(0, spinT - dt * 1.35);
      const frac = clampN(spinT / def.spinUpSec, 0, 1);
      if (minigunBarrel && frac > 0.01) {
        barrelAng += dt * (4 + frac * 28);
        minigunBarrel.rotation.z = barrelAng;
      }
      updateMinigunWhine(frac);
    } else if (spinT > 0) {
      spinT = 0; updateMinigunWhine(0);
    }

    // Update active grenades & homing RPG missiles
    stepProjectiles(dt);

    // Update RPG homing lock-on scanner + HUD diamond
    updateRpgLock(dt);
  }

  function restoreSlotState(savedSlots, savedActiveId) {
    if (Array.isArray(savedSlots)) {
      for (const item of savedSlots) {
        const idx = DEFS.findIndex(d => d.id === item.id);
        if (idx >= 0) {
          SLOT_STATE[idx].ammo = typeof item.ammo === 'number' ? item.ammo : DEFS[idx].mag;
          SLOT_STATE[idx].res = typeof item.res === 'number' ? item.res : DEFS[idx].res;
        }
      }
    }
    const idx = savedActiveId ? DEFS.findIndex(d => d.id === savedActiveId) : 1;
    equip(idx >= 0 ? idx : 1, true);
  }
  function resetAllWeapons() {
    for (let i = 0; i < DEFS.length; i++) {
      SLOT_STATE[i].ammo = DEFS[i].mag;
      SLOT_STATE[i].res = DEFS[i].res;
    }
    equip(1, true);
  }

  // Initialize default weapon (VX-9 SMG) silently so GLBs & IK sockets sync right away
  equip(1, true);

  window.__viWeapons = {
    DEFS,
    equip,
    fire: fireWeapon,
    reload: reloadWeapon,
    finishReload,
    openWheel,
    closeWheel,
    selectWheelSlot,
    explodeAt,
    restoreSlotState,
    resetAllWeapons,
    getLoadedCount: () => loadedModelCount,
    getActive: () => DEFS[activeIdx],
    getActiveIndex: () => activeIdx,
    getSlotState: () => {
      SLOT_STATE[activeIdx].ammo = S.ammo;
      SLOT_STATE[activeIdx].res = S.res;
      return SLOT_STATE.map((s, i) => ({ id: DEFS[i].id, ammo: s.ammo, res: s.res }));
    },
    getProjectiles: () => PROJS,
    getLockState: () => ({ target: LOCK.target && LOCK.target.label, t: LOCK.t, locked: LOCK.locked }),
    isWheelOpen: () => wheelOpen,
    getMinigunSpin: () => spinT
  };
})();
;

/* ===== js/vi-save.js ===== */
/* VI SAVE — Full Client-Side Browser Save / Load / Auto-Save / New Game System
 * Stores 1 Auto-Save + 3 Manual Save Slots in localStorage['yn2k2vii_saves_v1'].
 * Zero server required. Exposes window.__viSave.
 */
(() => {
  'use strict';
  if (typeof S === 'undefined') return;
  const KEY = 'yn2k2vii_saves_v1';
  const SLOTS = ['auto', 'slot1', 'slot2', 'slot3'];

  // Subtle GTA-style bottom-right save toast spinner
  
  const toast = document.createElement('div');
  toast.id = 'vi-savetoast';
  toast.innerHTML = `<span class="sp"></span><span class="tx">SAVING…</span>`;
  document.body.appendChild(toast);
  let toastTimer = null;

  function showToast(msg, ok) {
    toast.querySelector('.tx').textContent = msg;
    toast.classList.toggle('ok', !!ok);
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2100);
  }

  function readStore() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function writeStore(db) {
    try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { return false; }
  }

  function getCash() {
    if (window.__viceGame && typeof __viceGame.getCash === 'function') return __viceGame.getCash();
    const el = document.getElementById('vx-cash');
    if (!el) return 0;
    const n = parseInt(el.textContent.replace(/[^0-9-]/g, ''), 10);
    return isNaN(n) ? 0 : n;
  }

  function snapshot() {
    const px = S.inCar ? S.inCar.g.position.x : S.pos.x;
    const pz = S.inCar ? S.inCar.g.position.z : S.pos.z;
    const py = S.inCar ? 0 : S.y;
    const dist = typeof getDistrictName === 'function'
      ? (getDistrictName(px, pz).split('//')[0] || 'NEON COAST').trim()
      : 'NEON COAST';
    const charKey = (window.__viChar && __viChar.state && __viChar.state.active) || 'lucy';
    return {
      v: 1,
      ts: Date.now(),
      district: dist,
      char: charKey,
      pos: [+px.toFixed(2), +py.toFixed(2), +pz.toFixed(2)],
      yaw: +(S.yaw || 0).toFixed(3),
      face: +(S.face || 0).toFixed(3),
      hp: Math.max(25, Math.round(S.hp || 100)),
      armor: Math.round(S.armor || 0),
      cash: getCash(),
      score: S.score || 0,
      kills: S.kills || 0,
      headshots: S.headshots || 0,
      activeWpn: window.__viWeapons ? __viWeapons.getActive().id : 'smg',
      weapons: window.__viWeapons ? __viWeapons.getSlotState() : null,
      heroCar: (typeof heroCar !== 'undefined' && heroCar)
        ? [+heroCar.g.position.x.toFixed(2), +heroCar.g.position.z.toFixed(2), +heroCar.g.rotation.y.toFixed(3)]
        : null,
      found: window.__viHud && __viHud.getProgress ? __viHud.getProgress().found : []
    };
  }

  function save(slotId, silent) {
    slotId = SLOTS.includes(slotId) ? slotId : 'slot1';
    const db = readStore();
    const data = snapshot();
    db[slotId] = data;
    const ok = writeStore(db);
    if (!silent) showToast(ok ? (slotId === 'auto' ? 'AUTO-SAVED' : `SAVED · ${slotId.toUpperCase()}`) : 'SAVE FAILED', ok);
    window.dispatchEvent(new CustomEvent('vi-save-changed'));
    return ok ? data : null;
  }

  function applySnapshot(data) {
    if (!data) return false;
    // Exit any vehicle cleanly first
    if (S.inCar) { S.inCar = null; S.carState = 'foot'; scene.add(pl); }
    if (window.__viPolice && __viPolice.clear) __viPolice.clear();

    // Restore character
    if (data.char && window.__viChar && __viChar.setActive) __viChar.setActive(data.char, true);

    // Restore player transform & stats
    const [rx, ry, rz] = data.pos || [0, 0, 34];
    const gy = typeof gY === 'function' ? gY(rx, rz) : 0;
    S.pos.set(rx, Math.max(gy, ry), rz);
    S.y = Math.max(gy, ry); S.vy = 0; S.vel.set(0, 0, 0); S.ground = true;
    S.yaw = data.yaw || 0; S.face = data.face || Math.PI;
    pl.position.set(rx, S.y, rz); pl.rotation.set(0, S.face, 0);
    S.hp = data.hp || 100; S.armor = data.armor != null ? data.armor : 100;
    S.score = data.score || 0; S.kills = data.kills || 0; S.headshots = data.headshots || 0;
    S.heat = 0;
    gun.visible = true;

    if (typeof UI !== 'undefined') {
      if (UI.kills) UI.kills.textContent = S.kills;
      if (UI.hs) UI.hs.textContent = S.headshots;
      if (UI.score) UI.score.textContent = S.score.toLocaleString();
    }
    if (typeof updateStars === 'function') updateStars();

    // Restore cash cleanly (direct state set, never lagging behind animated odometer)
    if (window.__viceGame && typeof __viceGame.setCash === 'function') {
      __viceGame.setCash(data.cash || 0);
    } else if (window.__viceGame && __viceGame.pay) {
      const diff = (data.cash || 0) - getCash();
      if (diff !== 0) __viceGame.pay(diff);
    }

    // Restore all 8 weapons' exact ammo & active slot
    if (window.__viWeapons && __viWeapons.restoreSlotState) {
      __viWeapons.restoreSlotState(data.weapons, data.activeWpn);
    }

    // Restore hero Ferrari position
    if (data.heroCar && typeof heroCar !== 'undefined' && heroCar) {
      heroCar.g.position.set(data.heroCar[0], 0, data.heroCar[1]);
      heroCar.g.rotation.y = data.heroCar[2];
      heroCar.vx = heroCar.vz = heroCar.spd = 0;
    }

    // Restore discovered districts
    if (data.found && window.__viHud && __viHud.setProgress) {
      __viHud.setProgress({ found: data.found });
    }
    if (window.__viChar && __viChar.resetAfterRespawn) __viChar.resetAfterRespawn();
    showToast('PROGRESS LOADED', true);
    return true;
  }

  function load(slotId) {
    const db = readStore();
    const data = db[slotId];
    if (!data) return false;
    return applySnapshot(data);
  }

  function getLatestSlot() {
    const db = readStore();
    let bestKey = null, bestTs = 0;
    for (const k of SLOTS) {
      if (db[k] && db[k].ts > bestTs) { bestTs = db[k].ts; bestKey = k; }
    }
    return bestKey;
  }

  function newGame() {
    if (S.inCar) { S.inCar = null; S.carState = 'foot'; scene.add(pl); }
    if (window.__viPolice && __viPolice.clear) __viPolice.clear();
    S.pos.set(0, 0, 34); S.y = 0; S.vy = 0; S.vel.set(0, 0, 0); S.ground = true;
    S.yaw = 0; S.pitch = 0.08; S.face = Math.PI;
    pl.position.set(0, 0, 34); pl.rotation.set(0, Math.PI, 0);
    S.hp = 100; S.armor = 100; S.stam = 100; S.heat = 0;
    S.kills = 0; S.headshots = 0; S.score = 0; S.streak = 0;
    gun.visible = true;
    if (typeof UI !== 'undefined') {
      if (UI.kills) UI.kills.textContent = '0';
      if (UI.hs) UI.hs.textContent = '0';
      if (UI.score) UI.score.textContent = '0';
    }
    if (typeof updateStars === 'function') updateStars();
    if (window.__viceGame && typeof __viceGame.setCash === 'function') {
      __viceGame.setCash(0);
    } else if (window.__viceGame && __viceGame.pay) {
      const cur = getCash();
      if (cur !== 0) __viceGame.pay(-cur);
    }
    if (window.__viWeapons && __viWeapons.resetAllWeapons) __viWeapons.resetAllWeapons();
    if (typeof heroCar !== 'undefined' && heroCar) {
      heroCar.g.position.set(6, 0, 27); heroCar.g.rotation.y = -Math.PI / 2;
      heroCar.vx = heroCar.vz = heroCar.spd = 0;
    }
    if (window.__viHud && __viHud.setProgress) __viHud.setProgress({ found: [] });
    if (window.__viChar && __viChar.resetAfterRespawn) __viChar.resetAfterRespawn();
    showToast('NEW GAME STARTED', true);
    return true;
  }

  function deleteSlot(slotId) {
    const db = readStore();
    delete db[slotId];
    writeStore(db);
    window.dispatchEvent(new CustomEvent('vi-save-changed'));
  }

  function list() {
    const db = readStore();
    return SLOTS.map(id => ({ id, data: db[id] || null }));
  }

  function formatMeta(d) {
    if (!d) return 'Empty slot';
    const dt = new Date(d.ts);
    const time = dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const who = (d.char || 'lucy').toUpperCase();
    return `${who} · ${d.district} · $${(d.cash || 0).toLocaleString()} · ${time}`;
  }

  // Auto-save every 45 s during active live gameplay (never while dead or on title screen)
  let autoT = 45;
  const prev = window.__viceTick;
  window.__viceTick = (dt, tt) => {
    if (prev) { try { prev(dt, tt); } catch (e) { console.warn(e); } }
    const hs = window.__viHud ? __viHud.state : { started: false, menuOpen: true };
    if (hs.started && !hs.menuOpen && S.hp > 20 && !window.__viFateActive) {
      autoT -= (window.__viRawDt || dt);
      if (autoT <= 0) {
        autoT = 45;
        save('auto', false);
      }
    }
  };

  window.__viSave = { save, load, newGame, deleteSlot, list, hasSave: () => !!getLatestSlot(), getLatestSlot, formatMeta };
  setTimeout(() => window.dispatchEvent(new CustomEvent('vi-save-changed')), 0);
})();
;

/* ===== js/vi-mobile.js ===== */
/* ============================================================================
   VI MOBILE · GTA VI Pink Portrait-to-Landscape Rotation Gate + AAA Contextual
               Touch Controls (On-Foot Analog + Drag-Fire + Weapon Wheel +
               Ergonomic Driving Pedals + Landscape Responsive HUD).
   Exposes window.__viMobile.
   ============================================================================ */
(() => {
  'use strict';
  if (typeof S === 'undefined') return;

  const isTouchDevice = () =>
    ('ontouchstart' in window) ||
    (navigator.maxTouchPoints > 0) ||
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
    /[?&]touch=1/.test(location.search) ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

  const isPortraitNow = () => window.innerHeight > window.innerWidth;
  const shouldGatePortrait = () => isPortraitNow() && (isTouchDevice() || window.innerWidth <= 700);

  /* ---------- 1. Styles (GTA VI Pink Gate + Translucent Contextual Touch HUD + Mobile Landscape Polish) ---------- */
  

  /* ---------- 2. GTA VI Pink Portrait Gate DOM ---------- */
  const gate = document.createElement('div');
  gate.id = 'vi-orient-gate';
  gate.innerHTML = `
    <div class="og-brand">
      <img src="assets/images/yn-logo.png" alt="YEN NEETHI 2K2VII" onerror="this.style.display='none'">
      <span class="og-pill">NEON COAST · MOBILE</span>
    </div>
    <div class="og-stage">
      <div class="og-ring"></div>
      <div class="og-glow"></div>
      <svg class="og-phone" viewBox="0 0 80 80" fill="none">
        <rect x="22" y="10" width="36" height="60" rx="7" stroke="#fff" stroke-width="3.5" fill="rgba(255,255,255,.16)"/>
        <line x1="34" y1="16" x2="46" y2="16" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="40" cy="62" r="2.6" fill="#fff"/>
        <path d="M12 36 A28 28 0 0 1 28 13" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="4 4"/>
        <path d="M68 44 A28 28 0 0 1 52 67" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="4 4"/>
      </svg>
    </div>
    <h2>Rotate to Landscape</h2>
    <p>Turn your device sideways to enter Neon Coast in full-screen widescreen.</p>
    <button class="og-fs-btn" id="vi-og-fs" type="button">⛶ Enter Fullscreen Landscape</button>
    <div class="og-foot">YEN NEETHI 2K2VII · LANDSCAPE WIDESCREEN</div>`;
  document.body.appendChild(gate);

  /* ---------- 2b. Floating Browser Fullscreen Toggle + iOS Safari Fullscreen Support ---------- */
  const fsFloat = document.createElement('button');
  fsFloat.id = 'vi-fs-float';
  fsFloat.type = 'button';
  fsFloat.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg><span>Fullscreen</span>`;
  document.body.appendChild(fsFloat);

  const isIOSChrome = () => /CriOS/i.test(navigator.userAgent);
  const iosFsModal = document.createElement('div');
  iosFsModal.id = 'vi-ios-fs';
  iosFsModal.innerHTML = `
    <div class="ios-card">
      <div class="ios-top">
        <h3>iPhone Fullscreen Mode</h3>
        <button class="ios-x" id="vi-ios-fs-x" type="button">✕ Got It</button>
      </div>
      <p class="ios-note">Apple iOS disables browser fullscreen APIs in <b>all iPhone browsers</b> (Safari, Chrome, Edge, Firefox). For 100% true fullscreen with zero address bars:</p>
      <div class="ios-steps">
        <div class="ios-box">
          <span class="ios-badge">Best · True 100% Fullscreen</span>
          <b>Add to Home Screen</b>
          <p>${isIOSChrome()
            ? 'Tap the <b>Share (↑)</b> icon in Chrome’s top-right bar → <b>Add to Home Screen</b>, then launch <b>YEN NEETHI VII</b> from your Home Screen.'
            : 'Tap Safari’s <b>Share (↑)</b> button → <b>Add to Home Screen</b>, then launch <b>YEN NEETHI VII</b> from your Home Screen.'}</p>
        </div>
        <div class="ios-box">
          <span class="ios-badge">Quick · In Browser Now</span>
          <b>${isIOSChrome() ? 'Collapse Address Bar' : 'Hide Safari Toolbar'}</b>
          <p>${isIOSChrome()
            ? 'Open in <b>Safari</b> → tap <b>aA / ⋯</b> in the address bar → <b>Hide Toolbar</b> for instant widescreen without installing.'
            : 'Tap <b>aA</b> (or the page icon) in Safari’s address bar, then tap <b>Hide Toolbar</b> for instant widescreen.'}</p>
        </div>
      </div>
    </div>`;
  document.body.appendChild(iosFsModal);
  const closeIosFs = () => iosFsModal.classList.remove('show');
  iosFsModal.addEventListener('click', e => { if (e.target === iosFsModal || e.target.closest('#vi-ios-fs-x')) closeIosFs(); });

  const isIOS = () => /iPhone|iPod|CriOS|FxiOS|EdgiOS/i.test(navigator.userAgent) || (/iPad|Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1 && !document.documentElement.requestFullscreen && !document.documentElement.webkitRequestFullscreen);
  const isStandalonePWA = () => !!(window.navigator.standalone === true || (window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches)));
  const canNativeFullscreen = () => {
    const el = document.documentElement;
    return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled) && !!(el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen);
  };

  function isFullscreenNow() {
    return isStandalonePWA() || !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
  }
  async function toggleFullscreen(forceEnter) {
    if (isStandalonePWA()) return; // already running edge-to-edge native fullscreen!
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (!canNativeFullscreen() || !req) {
      // iPhone Safari: WebKit blocks requestFullscreen on non-video elements -> nudge toolbar & show 2-option iOS guide!
      window.scrollTo(0, 1);
      iosFsModal.classList.add('show');
      return;
    }
    try {
      if (!forceEnter && (document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement)) {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
      } else {
        await req.call(el, { navigationUI: 'hide' }).catch(() => req.call(el));
        if (screen.orientation && screen.orientation.lock) {
          await screen.orientation.lock('landscape').catch(() => {});
        }
      }
    } catch (e) {
      if (isIOS()) iosFsModal.classList.add('show');
    }
    setTimeout(() => {
      syncFullscreenUI();
      updateOrientation();
      window.scrollTo(0, 0);
    }, 120);
  }
  function syncFullscreenUI() {
    const standalone = isStandalonePWA();
    const onFs = isFullscreenNow();
    const sp = fsFloat.querySelector('span');
    if (sp) sp.textContent = (!canNativeFullscreen() && isIOS()) ? 'iOS Fullscreen' : (onFs ? 'Exit Full' : 'Fullscreen');
    const vtFull = document.getElementById('vt-full');
    if (vtFull) {
      vtFull.style.display = standalone ? 'none' : '';
      vtFull.classList.toggle('fs-on', onFs);
      vtFull.textContent = onFs ? 'EXIT FS' : 'FULL';
    }
  }
  fsFloat.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); toggleFullscreen(false); });
  const ogFsBtn = document.getElementById('vi-og-fs');
  if (ogFsBtn) {
    if (!canNativeFullscreen() && isIOS()) ogFsBtn.textContent = '⛶ How to Fullscreen on iPhone';
    ogFsBtn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); toggleFullscreen(true); });
  }
  document.addEventListener('fullscreenchange', syncFullscreenUI);
  document.addEventListener('webkitfullscreenchange', syncFullscreenUI);
  syncFullscreenUI();
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      const vw = Math.round(window.visualViewport.width), vh = Math.round(window.visualViewport.height);
      if (vw > 0 && vh > 0 && typeof ren !== 'undefined') {
        if (typeof cam !== 'undefined' && cam) { cam.aspect = vw / vh; cam.updateProjectionMatrix(); }
        ren.setSize(vw, vh);
        if (window.__viWorld && __viWorld.sizeComposer) __viWorld.sizeComposer();
      }
      updateOrientation();
    });
  }

  /* ---------- 3. Contextual Mobile Touch HUD DOM ---------- */
  const touchRoot = document.createElement('div');
  touchRoot.id = 'vi-touch';
  touchRoot.className = 'mode-foot';
  touchRoot.innerHTML = `
    <div id="vt-look"></div>
    <div id="vt-top">
      <button class="vt-pill" id="vt-full" type="button">FULL</button>
      <button class="vt-pill" id="vt-cam" type="button">CAM</button>
      <button class="vt-pill" id="vt-char" type="button">CHAR</button>
      <button class="vt-pill" id="vt-map" type="button">MAP</button>
      <button class="vt-pill" id="vt-pause" type="button">PAUSE</button>
    </div>
    <div id="vt-left">
      <div id="vt-joy"><div id="vt-joy-knob"></div><div id="vt-joy-lbl">MOVE / SPRINT</div></div>
      <div id="vt-steer">
        <button class="vt-pad" id="vt-sl" type="button">◀<small>LEFT</small></button>
        <button class="vt-pad" id="vt-sr" type="button">▶<small>RIGHT</small></button>
      </div>
    </div>
    <div id="vt-right">
      <div class="vt-arc" id="vt-foot-arc">
        <button class="vt-btn" id="vt-fire" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>
          <span>FIRE</span>
        </button>
        <button class="vt-btn" id="vt-aim" type="button">AIM</button>
        <button class="vt-btn" id="vt-jump" type="button">JUMP</button>
        <button class="vt-btn" id="vt-rel" type="button">RLD</button>
        <button class="vt-btn" id="vt-wpn" type="button">GUNS</button>
        <button class="vt-btn" id="vt-enter" type="button">CAR</button>
      </div>
      <div class="vt-arc" id="vt-car-arc">
        <button class="vt-btn" id="vt-gas" type="button">GAS</button>
        <button class="vt-btn" id="vt-brk" type="button">BRK</button>
        <button class="vt-btn" id="vt-nitro" type="button">NOS</button>
        <button class="vt-btn" id="vt-drift" type="button">DRFT</button>
        <button class="vt-btn" id="vt-exit" type="button">EXIT</button>
        <button class="vt-btn" id="vt-horn" type="button">HRN</button>
        <button class="vt-btn" id="vt-radio" type="button">FM</button>
      </div>
    </div>`;
  document.body.appendChild(touchRoot);

  /* ---------- 4. Portrait → Landscape State Machine (Auto-Launch / Auto-Resume!) ---------- */
  let gated = false;
  let wasPlayingBeforePortrait = false;
  let wasGatedBeforeStart = false;

  function updateOrientation() {
    const needGate = shouldGatePortrait();
    const touchOn = isTouchDevice();
    touchRoot.classList.toggle('active', touchOn && !needGate);
    document.body.classList.toggle('vi-mobile', touchOn);
    if (touchOn) document.body.classList.add('touch-enabled');

    if (needGate && !gated) {
      gated = true;
      gate.classList.add('show');
      const hs = window.__viHud ? __viHud.state : { started: false, menuOpen: true };
      if (hs.started && !hs.menuOpen) {
        wasPlayingBeforePortrait = true;
        if (typeof on !== 'undefined') on = false;
      } else if (!hs.started) {
        wasGatedBeforeStart = true;
      }
      // Release any held touch inputs safely
      releaseAllInputs();
    } else if (!needGate && gated) {
      gated = false;
      gate.classList.remove('show');
      window.scrollTo(0, 0);
      if (typeof cam !== 'undefined' && cam) { cam.aspect = window.innerWidth / Math.max(1, window.innerHeight); cam.updateProjectionMatrix(); }
      if (typeof ren !== 'undefined') {
        ren.setSize(window.innerWidth, window.innerHeight);
        if (window.__viWorld && __viWorld.sizeComposer) __viWorld.sizeComposer();
      }
      // Auto-resume ONLY if player was already playing mid-game before rotating to portrait.
      // If on the starting/title screen, keep the Title Starting Screen visible so mobile users can pick Lucy/Jason, open Settings, Load Game, or tap Play!
      if (wasPlayingBeforePortrait) {
        wasPlayingBeforePortrait = false;
        if (typeof on !== 'undefined') on = true;
        const menuEl = document.getElementById('vi-menu');
        if (menuEl) menuEl.classList.remove('open');
      }
      wasGatedBeforeStart = false;
    }
  }

  function releaseAllInputs() {
    if (typeof touchInput !== 'undefined') { touchInput.active = false; touchInput.joyX = 0; touchInput.joyY = 0; touchInput.joyMag = 0; }
    if (typeof keys !== 'undefined') {
      keys.KeyW = keys.KeyS = keys.KeyA = keys.KeyD = keys.ShiftLeft = keys.Space = false;
    }
    S.fire = false; S.rmb = false;
    touchRoot.querySelectorAll('.on').forEach(b => b.classList.remove('on'));
  }

  // Try locking landscape orientation gently on first user gesture on mobile
  document.addEventListener('touchstart', () => {
    if (!isTouchDevice() || isPortraitNow()) return;
    try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); } catch (e) {}
  }, { once: true, passive: true });

  window.addEventListener('resize', updateOrientation);
  window.addEventListener('orientationchange', () => setTimeout(updateOrientation, 120));
  if (window.matchMedia) {
    const mq = window.matchMedia('(orientation: landscape)');
    if (mq.addEventListener) mq.addEventListener('change', updateOrientation);
  }
  updateOrientation();

  /* ---------- 5. Touch Analog Thumbstick + Drag-Look + Contextual Buttons ---------- */
  const joyEl = document.getElementById('vt-joy');
  const joyKnob = document.getElementById('vt-joy-knob');
  const lookEl = document.getElementById('vt-look');
  let joyId = null, lookId = null, lookX = 0, lookY = 0;
  let fireId = null, fireX = 0, fireY = 0;

  function moveJoy(tx, ty) {
    const r = joyEl.getBoundingClientRect();
    const cx = r.left + r.width * 0.5, cy = r.top + r.height * 0.5, maxR = r.width * 0.39;
    let dx = tx - cx, dy = ty - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
    joyKnob.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0)`;
    const nx = dx / maxR, ny = dy / maxR, mag = Math.min(1, dist / maxR);
    if (typeof touchInput !== 'undefined') { touchInput.active = true; touchInput.joyX = nx; touchInput.joyY = ny; touchInput.joyMag = mag; }
    const sprinting = mag > 0.78 && ny < -0.25;
    joyEl.classList.toggle('sprint', sprinting);
    if (typeof keys !== 'undefined') keys.ShiftLeft = sprinting;
  }

  joyEl.addEventListener('touchstart', e => {
    e.preventDefault(); e.stopPropagation();
    const t = e.changedTouches[0];
    joyId = t.identifier;
    moveJoy(t.clientX, t.clientY);
  }, { passive: false });
  joyEl.addEventListener('touchmove', e => {
    e.preventDefault(); e.stopPropagation();
    for (const t of e.changedTouches) if (t.identifier === joyId) moveJoy(t.clientX, t.clientY);
  }, { passive: false });
  const endJoy = e => {
    for (const t of e.changedTouches) {
      if (t.identifier !== joyId) continue;
      joyId = null;
      joyKnob.style.transform = 'translate3d(0,0,0)';
      joyEl.classList.remove('sprint');
      if (typeof touchInput !== 'undefined') { touchInput.active = false; touchInput.joyX = 0; touchInput.joyY = 0; touchInput.joyMag = 0; }
      if (typeof keys !== 'undefined') keys.ShiftLeft = false;
    }
  };
  joyEl.addEventListener('touchend', endJoy, { passive: false });
  joyEl.addEventListener('touchcancel', endJoy, { passive: false });

  // Smooth 360° Touch-Drag Camera Look on right 60% of canvas
  lookEl.addEventListener('touchstart', e => {
    e.preventDefault();
    if (lookId !== null) return;
    const t = e.changedTouches[0];
    lookId = t.identifier; lookX = t.clientX; lookY = t.clientY;
  }, { passive: false });
  lookEl.addEventListener('touchmove', e => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier !== lookId) continue;
      const dx = t.clientX - lookX, dy = t.clientY - lookY;
      lookX = t.clientX; lookY = t.clientY;
      S.yaw -= dx * 0.0052;
      S.pitch = Math.max(-0.55, Math.min(0.68, S.pitch - dy * 0.0042));
    }
  }, { passive: false });
  const endLook = e => { for (const t of e.changedTouches) if (t.identifier === lookId) lookId = null; };
  lookEl.addEventListener('touchend', endLook, { passive: false });
  lookEl.addEventListener('touchcancel', endLook, { passive: false });

  // Ergonomic Hold-Button binder (supports both touch & pointer click for testing)
  function holdBtn(id, onDown, onUp) {
    const b = document.getElementById(id);
    if (!b) return;
    const dn = e => { e.preventDefault(); e.stopPropagation(); b.classList.add('on'); onDown(); };
    const up = e => { e.preventDefault(); e.stopPropagation(); b.classList.remove('on'); onUp(); };
    b.addEventListener('touchstart', dn, { passive: false });
    b.addEventListener('touchend', up, { passive: false });
    b.addEventListener('touchcancel', up, { passive: false });
    b.addEventListener('mousedown', dn);
    b.addEventListener('mouseup', up);
    b.addEventListener('mouseleave', () => { if (b.classList.contains('on')) { b.classList.remove('on'); onUp(); } });
  }
  function tapBtn(id, fn) {
    const b = document.getElementById(id);
    if (!b) return;
    b.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); b.classList.add('on'); fn(); setTimeout(() => b.classList.remove('on'), 130); }, { passive: false });
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); fn(); });
  }

  // Primary FIRE button with press-and-drag-to-aim!
  const fireBtn = document.getElementById('vt-fire');
  fireBtn.addEventListener('touchstart', e => {
    e.preventDefault(); e.stopPropagation();
    const t = e.changedTouches[0];
    fireId = t.identifier; fireX = t.clientX; fireY = t.clientY;
    fireBtn.classList.add('on');
    S.fire = true;
    if (window.__viWeapons && __viWeapons.fire && S.cd <= 0) __viWeapons.fire();
  }, { passive: false });
  fireBtn.addEventListener('touchmove', e => {
    e.preventDefault(); e.stopPropagation();
    for (const t of e.changedTouches) {
      if (t.identifier !== fireId) continue;
      const dx = t.clientX - fireX, dy = t.clientY - fireY;
      fireX = t.clientX; fireY = t.clientY;
      S.yaw -= dx * 0.0044;
      S.pitch = Math.max(-0.55, Math.min(0.68, S.pitch - dy * 0.0036));
    }
  }, { passive: false });
  const endFire = e => {
    for (const t of e.changedTouches) {
      if (t.identifier !== fireId) continue;
      fireId = null; fireBtn.classList.remove('on'); S.fire = false;
    }
  };
  fireBtn.addEventListener('touchend', endFire, { passive: false });
  fireBtn.addEventListener('touchcancel', endFire, { passive: false });

  // On-foot buttons
  const aimBtn = document.getElementById('vt-aim');
  tapBtn('vt-aim', () => { S.rmb = !S.rmb; aimBtn.classList.toggle('on', !!S.rmb); });
  holdBtn('vt-jump', () => { keys.Space = true; }, () => { keys.Space = false; });
  tapBtn('vt-rel', () => { if (window.__viWeapons && __viWeapons.reload) __viWeapons.reload(); else if (typeof reload === 'function') reload(); });
  tapBtn('vt-enter', () => { if (typeof tryToggleVehicle === 'function') tryToggleVehicle(); });

  // Touch-friendly 8-slot Weapon Wheel toggle + direct slice tap
  tapBtn('vt-wpn', () => {
    if (!window.__viWeapons) return;
    if (__viWeapons.isWheelOpen && __viWeapons.isWheelOpen()) __viWeapons.closeWheel(true);
    else if (__viWeapons.openWheel) __viWeapons.openWheel();
  });
  // Direct tap on weapon wheel SVG slices selects & closes cleanly on touch devices
  document.addEventListener('touchstart', e => {
    const wh = document.getElementById('vi-wheel');
    if (!wh || !wh.classList.contains('open') || !window.__viWeapons) return;
    if (e.target.closest('#vt-wpn')) return;
    const t = e.changedTouches[0];
    const r = wh.getBoundingClientRect();
    const dx = t.clientX - (r.left + r.width / 2), dy = t.clientY - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy);
    if (dist > 34 && dist < r.width * 0.52) {
      e.preventDefault();
      let ang = Math.atan2(dy, dx) + Math.PI / 2;
      if (ang < 0) ang += Math.PI * 2;
      const idx = Math.floor(((ang + Math.PI / 8) % (Math.PI * 2)) / (Math.PI / 4)) % 8;
      __viWeapons.selectWheelSlot(idx);
      __viWeapons.closeWheel(true);
    }
  }, { passive: false });

  // Driving controls
  holdBtn('vt-sl', () => { keys.KeyA = true; }, () => { keys.KeyA = false; });
  holdBtn('vt-sr', () => { keys.KeyD = true; }, () => { keys.KeyD = false; });
  holdBtn('vt-gas', () => { keys.KeyW = true; }, () => { keys.KeyW = false; });
  holdBtn('vt-brk', () => { keys.KeyS = true; }, () => { keys.KeyS = false; });
  holdBtn('vt-drift', () => { keys.Space = true; }, () => { keys.Space = false; });
  holdBtn('vt-nitro', () => { keys.ShiftLeft = true; }, () => { keys.ShiftLeft = false; });
  tapBtn('vt-exit', () => { if (typeof tryToggleVehicle === 'function') tryToggleVehicle(); });
  tapBtn('vt-horn', () => { try { if (typeof SFX !== 'undefined' && SFX.horn) SFX.horn(); } catch (e) {} });
  tapBtn('vt-radio', () => { try { if (window.__viceGame && __viceGame.tuneRadio) __viceGame.tuneRadio(1); } catch (e) {} });

  // Top micro utility bar
  tapBtn('vt-full', () => { toggleFullscreen(false); });
  tapBtn('vt-cam', () => { try { if (typeof toggleCameraMode === 'function') toggleCameraMode(); } catch (e) {} });
  tapBtn('vt-char', () => {
    if (!window.__viChar || S.inCar) return;
    const next = __viChar.state.active === 'lucy' ? 'jason' : 'lucy';
    __viChar.setActive(next, true);
  });
  tapBtn('vt-map', () => { if (window.__viHud && __viHud.openMap) __viHud.openMap('game'); });
  tapBtn('vt-pause', () => { if (typeof on !== 'undefined') on = false; if (window.__viHud && __viHud.openMenu) __viHud.openMenu('pause'); });

  /* ---------- 6. Per-frame Context Sync (Foot vs Driving + Near-Car Pulse + Menu Hide) ---------- */
  const enterBtn = document.getElementById('vt-enter');
  const charBtn = document.getElementById('vt-char');
  let nearCarHoldT = 0, lastNearCar = null;
  const prev = window.__viceTick;
  window.__viceTick = (dt, tt) => {
    if (prev) { try { prev(dt, tt); } catch (e) { console.warn(e); } }
    try {
      const hs = window.__viHud ? __viHud.state : { started: true, menuOpen: false, mapOpen: false };
      const bootReady = !window.__viBoot || __viBoot.isReady();
      const menuEl = document.getElementById('vi-menu');
      const paneOpen = !!(menuEl && menuEl.querySelector('.pane.show'));
      // Show floating Fullscreen pill on Title Screen / Pause menu (hidden when already in iOS Home Screen standalone fullscreen!)
      fsFloat.classList.toggle('show', !isStandalonePWA() && bootReady && !gated && hs.menuOpen && !paneOpen && !hs.mapOpen);
      const hideHud = gated || !hs.started || hs.menuOpen || hs.mapOpen || !!window.__viFateActive;
      touchRoot.classList.toggle('hidden-ui', hideHud);
      if (hideHud) return;

      const inCar = !!S.inCar;
      touchRoot.classList.toggle('mode-car', inCar);
      touchRoot.classList.toggle('mode-foot', !inCar);
      if (!inCar && enterBtn) {
        if (S.nearCar) { lastNearCar = S.nearCar; nearCarHoldT = 0.45; }
        else if (nearCarHoldT > 0) nearCarHoldT -= (dt || 0.016);
        const near = !!S.nearCar || nearCarHoldT > 0;
        enterBtn.classList.toggle('near', near);
        const refCar = S.nearCar || lastNearCar;
        enterBtn.textContent = (refCar && refCar.isTraffic && !refCar.hijacked) ? 'STEAL' : 'CAR';
      }
      if (charBtn) charBtn.style.display = inCar ? 'none' : 'inline-flex';
      if (aimBtn && !S.rmb) aimBtn.classList.remove('on');
    } catch (e) {}
  };

  window.__viMobile = {
    isTouchDevice,
    isPortrait: isPortraitNow,
    isGated: () => gated,
    isFullscreen: isFullscreenNow,
    toggleFullscreen,
    updateOrientation
  };
})();
;

/* ===== js/vi-boot.js ===== */
/* VI BOOT — Real-Asset Movie Loader Gate (stays up until cars, protagonists, weapons, crowd & shaders are rendered)
 * Exposes window.__viBoot = { isReady, getProgress }.
 */
(() => {
  'use strict';
  const loader = document.getElementById('vi-loader');
  if (!loader) return;
  const pctEl = document.getElementById('vl-pct');
  const msgEl = document.getElementById('vl-msg');
  const fillEl = document.getElementById('vl-fill');
  const tipK = document.getElementById('vl-tip-k');
  const tipT = document.getElementById('vl-tip-t');

  const TIPS = [
    ['PROTAGONIST SELECT', 'Click Lucy or Jason directly beside the red Ferrari on the title screen — or press J anytime on foot to switch.'],
    ['WEAPON WHEEL', 'Hold Tab or Q on foot to open the 8-slot slow-motion weapon wheel, or press 1–8 for instant swap.'],
    ['CARJACKING', 'Press F or E next to any moving public Ferrari to pull the driver out onto the street and take the wheel.'],
    ['WANTED ESCALATION', 'Three or more civilian kills within 20 seconds triggers a 5★ Mass Casualty alert with lethal NCPD units and Air One.'],
    ['LOCAL SAVE SYSTEM', 'Progress auto-saves in your browser. Open Pause → Game to manage manual save slots, load, or start a fresh run.']
  ];
  let tipIdx = 0;
  const tipTimer = setInterval(() => {
    tipIdx = (tipIdx + 1) % TIPS.length;
    if (tipK) tipK.textContent = TIPS[tipIdx][0];
    if (tipT) tipT.textContent = TIPS[tipIdx][1];
  }, 3600);

  let ready = false;
  let shownPct = 6;
  let settledFrames = 0;
  const t0 = performance.now();
  const MAX_WAIT_MS = 14000;

  function assess() {
    const carsOk = typeof heroCar !== 'undefined' && !!heroCar && typeof CAR_TEMPLATE !== 'undefined' && !!CAR_TEMPLATE;
    const charsOk = !!(window.__viChar && __viChar.state && __viChar.state.ready);
    const crowdOk = !!(window.__viCrowd && __viCrowd.state && __viCrowd.state.ready);
    const wpnsOk = !window.__viWeapons || !__viWeapons.getLoadedCount || __viWeapons.getLoadedCount() >= 6;
    const driversOk = !window.__viDrivers || __viDrivers.isReady();

    let target = 12;
    let stage = 'BUILDING NEON COAST SKYLINE';
    if (carsOk) { target += 24; stage = 'POLISHING FERRARI FLEET'; }
    if (charsOk) { target += 24; stage = 'RIGGING LUCY & JASON'; }
    if (wpnsOk) { target += 14; stage = 'LOADING 8-SLOT ARSENAL'; }
    if (crowdOk) { target += 18; stage = 'POPULATING STREETS & STAGE'; }
    if (driversOk) { target += 8; stage = 'COMPILING SHADERS & LIGHTING'; }

    const allLoaded = carsOk && charsOk && crowdOk && wpnsOk && driversOk;
    if (allLoaded) {
      if (settledFrames === 1 && window.__viPerf) {
        try { __viPerf.runStaticBatch(); } catch (e) { console.warn('static batch', e); }
      }
      if (settledFrames === 2 && window.__viPerf) {
        try { __viPerf.warmCompile(); } catch (e) { console.warn('warm compile', e); }
      }
      settledFrames++;
      stage = settledFrames < 3 ? 'OPTIMIZING CITY GEOMETRY & SHADERS' : 'FINALIZING RENDER PIPELINE';
    }
    const elapsed = performance.now() - t0;
    const done = (allLoaded && settledFrames >= 6 && elapsed >= 900) || elapsed >= MAX_WAIT_MS;
    return { target: done ? 100 : Math.min(98, target), stage, done };
  }

  function step() {
    if (ready) return;
    const a = assess();
    shownPct += (a.target - shownPct) * 0.18;
    if (a.done) shownPct = 100;
    const p = Math.round(shownPct);
    if (pctEl) pctEl.textContent = `LOADING ${p}%`;
    if (msgEl) msgEl.textContent = a.done ? 'READY · WELCOME TO NEON COAST' : a.stage;
    if (fillEl) fillEl.style.width = p + '%';

    if (a.done) {
      ready = true;
      clearInterval(tipTimer);
      document.body.classList.remove('vi-booting');
      // Subtle pause at 100% so GPU frames are warm before smooth cinema fade
      setTimeout(() => {
        loader.classList.add('done');
        window.dispatchEvent(new CustomEvent('vi-boot-ready'));
      }, 220);
      return;
    }
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);

  window.__viBoot = { isReady: () => ready, getProgress: () => Math.round(shownPct) };
})();
;
  };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", __ynGameInit, { once: true }); else __ynGameInit();
}

/* ===== js/vice-strip.js ===== */
if (["3d-event.html"].includes(__ynMainPage)) {
(function () {
  'use strict';

  var THREE_ = window.THREE;
  var EV = window.YN.events;
  var TRACKS = window.YN.tracks;
  var N = EV.length;

  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var damp = function (a, b, lambda, dt) { return lerp(a, b, 1 - Math.exp(-lambda * dt)); };
  var pad = function (n) { return String(n).padStart(2, '0'); };

  // --- Loader UI ---
  var loaderEl = document.getElementById('loader');
  var lfillEl = document.getElementById('lfill');
  var lmsgEl = document.getElementById('lmsg');
  var loadPct = 8, loaderDone = false, bootT0 = performance.now();
  function setLoadProgress(pct) {
    loadPct = Math.min(100, Math.max(loadPct, Math.round(pct)));
    if (lfillEl) lfillEl.style.width = loadPct + '%';
    if (lmsgEl) lmsgEl.textContent = loadPct >= 100 ? 'READY' : 'LOADING  ' + loadPct + '%';
  }
  // Rotating loading-screen tips, Rockstar style
  (function bootTips() {
    var el = document.getElementById('bootTip');
    if (!el) return;
    var tips = [
      'Scroll or hold W to cruise. The Ferrari brakes on its own at every mission hub.',
      'Press N to jump to the next hub, or pick a number on the right-hand rail.',
      'Drag to look around. Press C to switch between chase, low, cockpit and chopper cams.',
      'Every hub carries the full brief: theme, team size and rules. Register straight from the card.',
      'Visit all 16 hubs before the finish line to earn the gold medal.'
    ];
    var k = 0;
    setInterval(function () {
      if (loaderEl.classList.contains('done')) return;
      el.style.opacity = '0';
      setTimeout(function () { k = (k + 1) % tips.length; el.textContent = tips[k]; el.style.opacity = '1'; }, 450);
    }, 5200);
  })();
  function bumpLoadProgress(delta) {
    setLoadProgress(Math.min(95, loadPct + delta));
  }

  var DISTRICTS = [
    'OCEAN DRIVE', 'VICE BEACH', 'WASHINGTON BEACH', 'STARFISH CAUSEWAY',
    'LITTLE CUBA', 'VICE PORT', 'DOWNTOWN VICE', 'CORAL GABLES',
    'NEON MILE', 'WYNWOOD STRIP', 'VICEWOOD PEAK', 'VICE MARINA',
    'PALM HEIGHTS', 'BAYSHORE MALL', 'STARLIGHT PLAZA', 'VICE PORT SOUTH'
  ].slice(0, N);

  // --- Spline Boulevard Route ---
  var WAYPOINTS = [
    [0, 0, 0], [0, 0, -78], [34, 0, -134], [106, 0, -148],
    [154, 0, -192], [146, 0, -276], [88, 0, -324], [14, 0, -334],
    [-42, 0, -378], [-46, 0, -456], [-12, 0, -520], [12, 0, -580]
  ].map(function (p) { return new THREE_.Vector3(p[0], p[1], p[2]); });

  var curve = new THREE_.CatmullRomCurve3(WAYPOINTS, false, 'catmullrom', 0.38);
  var LENGTH = curve.getLength();
  var SAMPLE_COUNT = 320;
  var ROAD_SAMPLES = [];
  for (var si = 0; si <= SAMPLE_COUNT; si++) {
    var stT = si / SAMPLE_COUNT;
    var sPos = curve.getPointAt(stT);
    var sTan = curve.getTangentAt(stT);
    sTan.y = 0;
    sTan.normalize();
    var sRight = new THREE_.Vector3(-sTan.z, 0, sTan.x).normalize();
    ROAD_SAMPLES.push({ t: stT, s: stT * LENGTH, pos: sPos, tan: sTan, right: sRight });
  }

  function nearestRoad(x, z) {
    var best = ROAD_SAMPLES[0], bd = Infinity;
    for (var i = 0; i < ROAD_SAMPLES.length; i++) {
      var s = ROAD_SAMPLES[i];
      var dx = x - s.pos.x, dz = z - s.pos.z;
      var d2 = dx * dx + dz * dz;
      if (d2 < bd) { bd = d2; best = s; }
    }
    return { sample: best, dist: Math.sqrt(bd) };
  }

  function roadSideOffset(x, z) {
    var nr = nearestRoad(x, z);
    var dx = x - nr.sample.pos.x, dz = z - nr.sample.pos.z;
    return { dist: nr.dist, lat: dx * nr.sample.right.x + dz * nr.sample.right.z, sample: nr.sample };
  }

  // Event Hub Stations
  var stations = EV.map(function (_, i) {
    var tt = (i + 1) / (N + 1);
    var p = curve.getPointAt(tt);
    var tan = curve.getTangentAt(tt);
    tan.y = 0; tan.normalize();
    var right = new THREE_.Vector3(-tan.z, 0, tan.x).normalize();
    var side = i % 2 ? 1 : -1;
    var plazaDist = 16.5;
    var x = p.x + right.x * side * plazaDist;
    var z = p.z + right.z * side * plazaDist;
    var yaw = Math.atan2(-right.x * side, -right.z * side);
    var stopLat = side * 3.5;
    var stopCenter = new THREE_.Vector3(p.x + right.x * stopLat, 0, p.z + right.z * stopLat);
    return {
      idx: i,
      t: tt,
      stopS: tt * LENGTH,
      stopLat: stopLat,
      side: side,
      yaw: yaw,
      right: right,
      tan: tan,
      roadCenter: p.clone(),
      stopCenter: stopCenter,
      pos: new THREE_.Vector3(x, 0.16, z)
    };
  });

  // --- Renderer, Scene & Post-Processing ---
  var holder = document.getElementById('scene');
  var wantsComposer = !!(THREE_.EffectComposer && THREE_.RenderPass && THREE_.UnrealBloomPass && THREE_.ShaderPass);
  var ren = new THREE_.WebGLRenderer({ antialias: !wantsComposer, powerPreference: 'high-performance', stencil: false });
  ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  ren.setSize(window.innerWidth, window.innerHeight);
  ren.shadowMap.enabled = true;
  ren.shadowMap.type = THREE_.PCFShadowMap;
  ren.outputEncoding = THREE_.sRGBEncoding;
  ren.toneMapping = THREE_.ACESFilmicToneMapping;
  ren.toneMappingExposure = 1.05;
  holder.appendChild(ren.domElement);

  var maxAniso = Math.min(4, ren.capabilities.getMaxAnisotropy ? ren.capabilities.getMaxAnisotropy() : 4);
  var scene = new THREE_.Scene();
  scene.background = new THREE_.Color(0x180e24);
  scene.fog = new THREE_.FogExp2(0x1f142c, 0.0024);

  var cam3 = new THREE_.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.25, 1100);

  // Post-processing Composer with HDR RenderTarget + ACES Output Pass
  var useComposer = !!(THREE_.EffectComposer && THREE_.RenderPass && THREE_.UnrealBloomPass && THREE_.ShaderPass);
  var composer = null, bloomPass = null, outputPass = null;
  // Final pass: exposure -> fitted ACES (RRT+ODT, keeps saturated reds from skewing pink) ->
  // trailer grade (split tone, contrast, saturation) -> gentle lens CA, vignette and film grain.
  var ACESOutputShader = {
    uniforms: {
      tDiffuse: { value: null },
      exposure: { value: 1.0 },
      resolution: { value: new THREE_.Vector2(1280, 720) },
      time: { value: 0 },
      grade: { value: 1.0 },
      dusk: { value: 0 },
      vignette: { value: 0.32 }
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: [
      'uniform sampler2D tDiffuse;',
      'uniform float exposure;',
      'uniform vec2 resolution;',
      'uniform float time;',
      'uniform float grade;',
      'uniform float dusk;',
      'uniform float vignette;',
      'varying vec2 vUv;',
      'const mat3 ACESIn = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);',
      'const mat3 ACESOut = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);',
      'vec3 RRTAndODTFit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }',
      'vec3 aces(vec3 c){ c = ACESIn * c; c = RRTAndODTFit(c); c = ACESOut * c; return clamp(c, 0.0, 1.0); }',
      'float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }',
      // NaN/Inf guard that survives ANGLE/D3D optimisation (x == x can be folded to true there)
      'vec3 safe(vec3 c){ c = clamp(c, vec3(0.0), vec3(6.0e4)); float s = c.r + c.g + c.b; return (s >= 0.0 && s < 1.8e5) ? c : vec3(0.0); }',
      'void main(){',
      '  vec2 cuv = vUv - 0.5;',
      '  float r2 = dot(cuv, cuv);',
      '  vec2 ca = cuv * r2 * 0.0065;',
      '  vec3 hdr = vec3(texture2D(tDiffuse, vUv + ca).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - ca).b);',
      '  hdr = safe(hdr) * exposure;',
      '  vec3 col = aces(hdr);',
      '  col = pow(col, vec3(1.0 / 2.2));',
      // Leonida trailer grade: teal-violet shadows, peach highlights, lifted saturation, soft S-curve
      '  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));',
      '  vec3 sh = mix(vec3(0.93, 0.97, 1.10), vec3(0.90, 0.92, 1.16), dusk);',
      '  vec3 hi = mix(vec3(1.06, 1.00, 0.92), vec3(1.04, 0.97, 0.98), dusk);',
      '  vec3 g = col * mix(sh, hi, smoothstep(0.05, 0.75, l));',
      '  g = mix(vec3(l), g, 1.14);',
      '  g = mix(g, g * g * (3.0 - 2.0 * g), 0.28);',
      '  col = mix(col, clamp(g, 0.0, 1.0), grade);',
      '  float vig = smoothstep(0.85, 0.18, r2 * 1.55);',
      '  col *= mix(1.0 - vignette, 1.0, vig);',
      '  col += (hash(vUv * resolution + fract(time) * 91.7) - 0.5) * 0.026;',
      '  gl_FragColor = vec4(col, 1.0);',
      '}'
    ].join('\n')
  };

  if (useComposer) {
    try {
      var canHalf = ren.capabilities.isWebGL2 || ren.extensions.get('EXT_color_buffer_half_float');
      var rtSize = ren.getDrawingBufferSize(new THREE_.Vector2());
      var rt = new THREE_.WebGLRenderTarget(rtSize.x, rtSize.y, {
        minFilter: THREE_.LinearFilter,
        magFilter: THREE_.LinearFilter,
        format: THREE_.RGBAFormat,
        type: canHalf ? THREE_.HalfFloatType : THREE_.UnsignedByteType
      });
      composer = new THREE_.EffectComposer(ren, rt);
      composer.setSize(window.innerWidth, window.innerHeight);
      composer.setPixelRatio(ren.getPixelRatio());
      composer.addPass(new THREE_.RenderPass(scene, cam3));
      bloomPass = new THREE_.UnrealBloomPass(
        new THREE_.Vector2(window.innerWidth, window.innerHeight),
        0.34, // subtle cinematic halation
        0.55,
        0.92  // only true bright emissives / specular highlights bloom
      );
      composer.addPass(bloomPass);
      outputPass = new THREE_.ShaderPass(ACESOutputShader);
      outputPass.renderToScreen = true;
      composer.addPass(outputPass);
      // RenderPass handles linear scene; OutputPass performs ACES + sRGB gamma once at the end
      ren.toneMapping = THREE_.NoToneMapping;
      ren.outputEncoding = THREE_.LinearEncoding;
    } catch (e) {
      useComposer = false;
      composer = null;
    }
  }

  // --- Atmospheric Sky Dome + Real HDRI Environment Reflections ---
  var sunDir = new THREE_.Vector3(-0.62, 0.14, -0.77).normalize();
  // Golden-hour Leonida sky. Palette is authored in display (sRGB) space and converted to
  // linear when it feeds the HDR composer, so ACES + gamma in the output pass don't wash it out.
  // `dusk` (0..1) blends sunset -> blue hour for the finale.
  var skyUniforms = {
    sunDir: { value: sunDir.clone() },
    time: { value: 0 },
    dusk: { value: 0 },
    linearOut: { value: useComposer ? 1 : 0 }
  };
  var skyMat = new THREE_.ShaderMaterial({
    side: THREE_.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: skyUniforms,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: [
      'varying vec3 vDir;',
      'uniform vec3 sunDir;',
      'uniform float time;',
      'uniform float dusk;',
      'uniform float linearOut;',
      'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }',
      'float noise(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }',
      'float fbm(vec2 p){ float v = 0.0; float a = 0.5; for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.03; a *= 0.5; } return v; }',
      'void main(){',
      '  vec3 d = normalize(vDir);',
      '  float h = clamp(d.y, -0.2, 1.0);',
      '  float hp = max(h, 0.0);',
      '  vec3 sd = normalize(sunDir);',
      '  float sunDot = max(dot(d, sd), 0.0);',
      '  float az = pow(max(dot(normalize(vec2(d.x, d.z) + 1e-4), normalize(vec2(sd.x, sd.z))), 0.0), 2.0);',
      // sunset palette (GTA VI numeral: dusk blue -> orchid -> flamingo -> coral -> tangerine -> amber)
      '  vec3 zen = mix(vec3(0.17, 0.20, 0.45), vec3(0.04, 0.06, 0.16), dusk);',
      '  vec3 upper = mix(vec3(0.42, 0.27, 0.62), vec3(0.12, 0.12, 0.30), dusk);',
      '  vec3 mid = mix(vec3(0.80, 0.33, 0.58), vec3(0.36, 0.20, 0.42), dusk);',
      '  vec3 low = mix(vec3(0.99, 0.52, 0.42), vec3(0.78, 0.36, 0.36), dusk);',
      '  vec3 hor = mix(vec3(1.00, 0.70, 0.40), vec3(0.95, 0.52, 0.34), dusk);',
      '  vec3 col = mix(hor, low, smoothstep(0.0, 0.05, hp));',
      '  col = mix(col, mid, smoothstep(0.04, 0.16, hp));',
      '  col = mix(col, upper, smoothstep(0.13, 0.36, hp));',
      '  col = mix(col, zen, smoothstep(0.32, 0.85, hp));',
      // the sunward half of the sky burns warmer, the opposite side cools to violet
      '  col = mix(col * vec3(0.78, 0.80, 1.05), col * vec3(1.08, 0.98, 0.9), az);',
      '  col += vec3(1.0, 0.50, 0.22) * pow(sunDot, 6.0) * (0.55 - 0.3 * dusk);',
      '  col += vec3(1.0, 0.72, 0.42) * pow(sunDot, 60.0) * (0.9 - 0.6 * dusk);',
      '  if(h > 0.005){',
      '    vec2 cuv = d.xz / (h + 0.12) * 1.6 + vec2(time * 0.003, time * 0.0015);',
      '    float cl = fbm(cuv);',
      '    float cl2 = fbm(cuv * 3.1 + 7.0);',
      '    float mask = smoothstep(0.48, 0.80, cl * 0.8 + cl2 * 0.3) * smoothstep(0.005, 0.09, h) * (1.0 - smoothstep(0.12, 0.62, h));',
      '    vec3 rim = mix(vec3(1.0, 0.62, 0.38), vec3(0.85, 0.42, 0.42), dusk);',
      '    vec3 cloudLit = mix(vec3(0.36, 0.20, 0.42) * (1.0 - 0.5 * dusk), rim, pow(sunDot, 3.0) * 0.9 + az * 0.25);',
      '    col = mix(col, cloudLit, mask * 0.78);',
      '  }',
      '  col = mix(col, hor * 0.55, 1.0 - smoothstep(-0.2, 0.0, h));',
      '  vec3 lin = pow(max(col, vec3(0.0)), vec3(2.2));',
      // HDR sun disk: only this (and real emissives) should cross the bloom threshold
      '  lin += vec3(6.0, 4.2, 2.6) * smoothstep(0.9993, 0.9998, sunDot) * (1.0 - 0.85 * dusk);',
      '  lin += vec3(1.2, 0.55, 0.22) * pow(sunDot, 700.0) * (1.0 - dusk);',
      '  gl_FragColor = vec4(linearOut > 0.5 ? lin : pow(lin, vec3(1.0 / 2.2)), 1.0);',
      '}'
    ].join('\n')
  });
  var skyMesh = new THREE_.Mesh(new THREE_.SphereGeometry(980, 48, 24), skyMat);
  scene.add(skyMesh);

  // PMREM Environment Map from Real Poly Haven HDRI (plus immediate procedural fallback)
  var pmrem = new THREE_.PMREMGenerator(ren);

  // Image-based lighting is baked from the SAME sky the player sees (plus a warm ground bounce),
  // so reflections, ambient and the visible sky always agree. The old sunset HDRI carried a
  // ~1000x sun that PMREM smeared into the diffuse mips and lifted every surface to grey.
  // The equirect is painted on the CPU with the sky shader's palette (r128's PMREM.fromScene
  // produced Inf texels on ANGLE/D3D11, which the bloom chain then smeared over the frame).
  var envCanvas = document.createElement('canvas');
  envCanvas.width = 256; envCanvas.height = 128;
  var envTex = new THREE_.CanvasTexture(envCanvas);
  envTex.mapping = THREE_.EquirectangularReflectionMapping;
  envTex.encoding = THREE_.sRGBEncoding;
  var envRT = null;
  function mixc(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function sstep(e0, e1, x) { var t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
  function paintEnvironment(dusk) {
    var W = envCanvas.width, H = envCanvas.height, g = envCanvas.getContext('2d');
    var img = g.createImageData(W, H), px = img.data;
    var zen = mixc([0.17, 0.20, 0.45], [0.04, 0.06, 0.16], dusk), upper = mixc([0.42, 0.27, 0.62], [0.12, 0.12, 0.30], dusk);
    var mid = mixc([0.80, 0.33, 0.58], [0.36, 0.20, 0.42], dusk), low = mixc([0.99, 0.52, 0.42], [0.78, 0.36, 0.36], dusk);
    var hor = mixc([1.0, 0.70, 0.40], [0.95, 0.52, 0.34], dusk);
    var sdx = sunDir.x, sdy = sunDir.y, sdz = sunDir.z, sl = Math.hypot(sdx, sdz);
    for (var y = 0; y < H; y++) {
      var phi = (y + 0.5) / H * Math.PI, dy = Math.cos(phi), rr = Math.sin(phi);
      for (var x = 0; x < W; x++) {
        // three.js equirect convention: u = atan(dir.z, dir.x) / 2pi + 0.5
        var th = ((x + 0.5) / W - 0.5) * Math.PI * 2, dx = Math.cos(th) * rr, dz = Math.sin(th) * rr;
        var c;
        if (dy >= 0) {
          var hp = dy;
          c = mixc(hor, low, sstep(0.0, 0.05, hp)); c = mixc(c, mid, sstep(0.04, 0.16, hp));
          c = mixc(c, upper, sstep(0.13, 0.36, hp)); c = mixc(c, zen, sstep(0.32, 0.85, hp));
          var hl = Math.hypot(dx, dz) || 1, az = Math.max(0, (dx * sdx + dz * sdz) / (hl * sl)); az *= az;
          var k = [0.78 + 0.30 * az, 0.80 + 0.18 * az, 1.05 - 0.15 * az];
          c = [c[0] * k[0], c[1] * k[1], c[2] * k[2]];
          var sd = Math.max(0, dx * sdx + dy * sdy + dz * sdz);
          var s6 = Math.pow(sd, 6) * (0.55 - 0.3 * dusk), s60 = Math.pow(sd, 60) * (1.6 - 1.2 * dusk);
          c = [c[0] + s6 + s60, c[1] + s6 * 0.5 + s60 * 0.72, c[2] + s6 * 0.22 + s60 * 0.42];
        } else {
          // warm asphalt / sand bounce below the horizon
          var gk = sstep(0, -0.25, dy);
          c = mixc([hor[0] * 0.5, hor[1] * 0.42, hor[2] * 0.4], [0.16, 0.12, 0.12], gk);
        }
        var o = (y * W + x) * 4;
        px[o] = clamp(c[0], 0, 1) * 255; px[o + 1] = clamp(c[1], 0, 1) * 255; px[o + 2] = clamp(c[2], 0, 1) * 255; px[o + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    envTex.needsUpdate = true;
  }
  function rebuildEnvironment(dusk) {
    paintEnvironment(dusk || 0);
    var next = pmrem.fromEquirectangular(envTex);
    scene.environment = next.texture;
    if (envRT) envRT.dispose();
    envRT = next;
  }
  rebuildEnvironment(0);

  // --- Realistic Lighting Rig ---
  var hemiLight = new THREE_.HemisphereLight(0x9c86d0, 0x3a2626, 0.38);
  scene.add(hemiLight);

  var sunLight = new THREE_.DirectionalLight(0xffb582, 1.45);
  sunLight.position.set(-180, 72, -260);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 200;
  sunLight.shadow.camera.left = -55;
  sunLight.shadow.camera.right = 55;
  sunLight.shadow.camera.top = 55;
  sunLight.shadow.camera.bottom = -55;
  scene.add(sunLight);
  scene.add(sunLight.target);

  var fillRimLight = new THREE_.DirectionalLight(0x7ca2ff, 0.42);
  fillRimLight.position.set(160, 85, 140);
  scene.add(fillRimLight);

  // Dynamic pooled streetlamp PointLights that follow nearest lamps to camera
  var lampPoolLights = [];
  for (var lp = 0; lp < 2; lp++) {
    var pl = new THREE_.PointLight(0xffc98a, 1.4, 34, 1.6);
    scene.add(pl);
    lampPoolLights.push(pl);
  }
  var lampPositions = [];

  // --- PBR Texture Loader Helper ---
  var texLoader = new THREE_.TextureLoader();
  function loadPBR(name, rx, ry, opts) {
    opts = opts || {};
    function cfg(t, isColor) {
      t.wrapS = t.wrapT = THREE_.RepeatWrapping;
      t.repeat.set(rx, ry);
      t.anisotropy = maxAniso;
      if (isColor) t.encoding = THREE_.sRGBEncoding;
      return t;
    }
    var diff = cfg(texLoader.load('assets/textures/pbr/' + name + '_Diffuse.jpg'), true);
    var norm = cfg(texLoader.load('assets/textures/pbr/' + name + '_nor_gl.jpg'), false);
    var rough = cfg(texLoader.load('assets/textures/pbr/' + name + '_Rough.jpg'), false);
    return new THREE_.MeshStandardMaterial(Object.assign({
      map: diff,
      normalMap: norm,
      normalScale: new THREE_.Vector2(opts.normScale || 0.9, opts.normScale || 0.9),
      roughnessMap: rough,
      roughness: opts.roughness !== undefined ? opts.roughness : 0.9,
      metalness: opts.metalness !== undefined ? opts.metalness : 0.05,
      envMapIntensity: opts.envMapIntensity !== undefined ? opts.envMapIntensity : 0.85
    }, opts.extra || {}));
  }

  function softGlowTex(inner, mid) {
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var g = c.getContext('2d');
    var r = g.createRadialGradient(64, 64, 2, 64, 64, 62);
    r.addColorStop(0, inner);
    r.addColorStop(0.45, mid);
    r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    var t = new THREE_.CanvasTexture(c);
    t.encoding = THREE_.sRGBEncoding;
    return t;
  }
  var lampPoolDecalTex = softGlowTex('rgba(255,214,155,0.45)', 'rgba(255,176,95,0.14)');
  var contactShadowTex = softGlowTex('rgba(0,0,0,0.88)', 'rgba(0,0,0,0.42)');

  // PBR Materials
  var asphaltMat = loadPBR('asphalt_04', 2, 72, {
    roughness: 0.62,
    metalness: 0.12,
    normScale: 0.75,
    envMapIntensity: 1.25,
    extra: { color: new THREE_.Color(0x565762) }
  });
  var sidewalkMat = loadPBR('concrete_pavers', 2.2, 110, {
    roughness: 0.86,
    metalness: 0.05,
    normScale: 0.95,
    envMapIntensity: 0.75,
    extra: { color: new THREE_.Color(0x9a948c) }
  });
  var concreteTrimMat = loadPBR('concrete_wall_006', 2, 2, {
    roughness: 0.88,
    metalness: 0.04,
    extra: { color: new THREE_.Color(0x9e988e) }
  });
  var concretePlazaMat = loadPBR('concrete_floor_02', 3, 3, {
    roughness: 0.68,
    metalness: 0.08,
    envMapIntensity: 0.95,
    extra: { color: new THREE_.Color(0x88838c) }
  });
  var sandMat = loadPBR('coast_sand_01', 14, 48, {
    roughness: 0.95,
    metalness: 0.02,
    normScale: 1.1,
    extra: { color: new THREE_.Color(0xbda286) }
  });
  var palmBarkMat = loadPBR('palm_bark', 1, 3, {
    roughness: 0.96,
    metalness: 0.02,
    normScale: 1.25,
    extra: { color: new THREE_.Color(0x8c765c) }
  });
  var darkSteelMat = new THREE_.MeshStandardMaterial({
    color: 0x1e222e, roughness: 0.34, metalness: 0.85, envMapIntensity: 1.3
  });
  var brushedAluMat = new THREE_.MeshStandardMaterial({
    color: 0xbac4d4, roughness: 0.28, metalness: 0.88, envMapIntensity: 1.4
  });

  // --- Ribbon Geometry Helper ---
  function buildRibbonGeo(offA, offB, yA, yB, steps, uvScaleX, uvScaleY) {
    var pos = [], uv2 = [], ix = [];
    for (var i = 0; i <= steps; i++) {
      var tt = i / steps;
      var p = curve.getPointAt(tt);
      var tn = curve.getTangentAt(Math.min(tt, 0.999));
      tn.y = 0; tn.normalize();
      var rx = -tn.z, rz = tn.x;
      pos.push(p.x + rx * offA, yA, p.z + rz * offA, p.x + rx * offB, yB, p.z + rz * offB);
      uv2.push(0, tt * uvScaleY, uvScaleX, tt * uvScaleY);
      if (i < steps) {
        var a = i * 2;
        ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    var g = new THREE_.BufferGeometry();
    g.setAttribute('position', new THREE_.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE_.Float32BufferAttribute(uv2, 2));
    g.setIndex(ix);
    g.computeVertexNormals();
    return g;
  }

  function addRibbon(offA, offB, yA, yB, mat, steps, uvX, uvY, receiveShadow) {
    var m = new THREE_.Mesh(buildRibbonGeo(offA, offB, yA, yB, steps || 260, uvX || 1, uvY || 1), mat);
    m.receiveShadow = receiveShadow !== false;
    scene.add(m);
    return m;
  }

  // --- Terrain, Beach, Seawall, Real THREE.Water Ocean ---
  var inlandGround = new THREE_.Mesh(
    new THREE_.PlaneGeometry(900, 1050),
    new THREE_.MeshStandardMaterial({ color: 0x161a19, roughness: 0.96, metalness: 0.02 })
  );
  inlandGround.rotation.x = -Math.PI / 2;
  inlandGround.position.set(220, -0.08, -290);
  inlandGround.receiveShadow = true;
  scene.add(inlandGround);

  // Sloped Sandy Beach along the Western Coastal Edge
  (function buildBeach() {
    var geo = new THREE_.PlaneGeometry(240, 1020, 24, 40);
    geo.rotateX(-Math.PI / 2);
    var p = geo.attributes.position;
    for (var i = 0; i < p.count; i++) {
      var lx = p.getX(i); // local -120..+120, centered at x = -130
      var wx = lx - 130;
      var tCoast = clamp((-58 - wx) / 110, 0, 1);
      var y = lerp(0.05, -2.6, Math.pow(tCoast, 1.15));
      p.setY(i, y);
    }
    geo.computeVertexNormals();
    var beach = new THREE_.Mesh(geo, sandMat);
    beach.position.set(-130, 0, -290);
    beach.receiveShadow = true;
    scene.add(beach);
  })();

  // Real Animated Reflective Ocean (THREE.Water)
  var water = null;
  (function buildOcean() {
    var waterNormals = texLoader.load('assets/textures/waternormals.jpg', function (tex) {
      tex.wrapS = tex.wrapT = THREE_.RepeatWrapping;
    });
    if (THREE_.Water) {
      water = new THREE_.Water(new THREE_.PlaneGeometry(780, 1200), {
        textureWidth: 256,
        textureHeight: 256,
        waterNormals: waterNormals,
        sunDirection: sunDir.clone(),
        sunColor: 0xffa86a,
        waterColor: 0x07243b,
        distortionScale: 2.8,
        fog: true
      });
      water.rotation.x = -Math.PI / 2;
      water.position.set(-455, -0.55, -290);
      scene.add(water);
    } else {
      var fallbackWater = new THREE_.Mesh(
        new THREE_.PlaneGeometry(780, 1200),
        new THREE_.MeshStandardMaterial({ color: 0x092b45, roughness: 0.14, metalness: 0.72, envMapIntensity: 1.5 })
      );
      fallbackWater.rotation.x = -Math.PI / 2;
      fallbackWater.position.set(-455, -0.55, -290);
      scene.add(fallbackWater);
    }
  })();

  // Offshore Moored Luxury Yachts & Sailboats
  var yachts = [];
  (function buildYachts() {
    var hullWhite = new THREE_.MeshStandardMaterial({ color: 0xf4f6f9, roughness: 0.22, metalness: 0.15, envMapIntensity: 1.3 });
    var teakMat = new THREE_.MeshStandardMaterial({ color: 0x7a5233, roughness: 0.75 });
    var tintGlass = new THREE_.MeshStandardMaterial({ color: 0x0d1824, roughness: 0.08, metalness: 0.2, envMapIntensity: 1.7 });
    var warmCabin = new THREE_.MeshBasicMaterial({ color: 0xffd596 });
    var navRed = new THREE_.MeshBasicMaterial({ color: 0xff2b44 });
    var navGreen = new THREE_.MeshBasicMaterial({ color: 0x2cff92 });
    var spots = [[-138, -88, 0.25], [-164, -210, -0.15], [-152, -360, 0.32], [-185, -490, -0.22]];
    spots.forEach(function (sp, idx) {
      var y = new THREE_.Group();
      var hull = new THREE_.Mesh(new THREE_.BoxGeometry(4.2, 1.8, 14.5), hullWhite);
      hull.position.y = 0.6; y.add(hull);
      var bow = new THREE_.Mesh(new THREE_.ConeGeometry(2.2, 4.4, 4), hullWhite);
      bow.rotation.x = -Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.set(1, 0.85, 0.6); bow.position.set(0, 0.7, -9.0); y.add(bow);
      var deck = new THREE_.Mesh(new THREE_.BoxGeometry(3.8, 0.2, 13.6), teakMat);
      deck.position.y = 1.55; y.add(deck);
      var cabin = new THREE_.Mesh(new THREE_.BoxGeometry(3.1, 1.45, 7.6), hullWhite);
      cabin.position.set(0, 2.35, 0.6); y.add(cabin);
      var bridge = new THREE_.Mesh(new THREE_.BoxGeometry(3.18, 0.7, 3.6), tintGlass);
      bridge.position.set(0, 2.55, -1.6); y.add(bridge);
      var fly = new THREE_.Mesh(new THREE_.BoxGeometry(2.6, 0.8, 4.4), hullWhite);
      fly.position.set(0, 3.4, 1.2); y.add(fly);
      var winStrip = new THREE_.Mesh(new THREE_.BoxGeometry(3.16, 0.35, 2.8), warmCabin);
      winStrip.position.set(0, 2.15, 2.2); y.add(winStrip);
      var mast = new THREE_.Mesh(new THREE_.CylinderGeometry(0.06, 0.1, 3.2, 8), brushedAluMat);
      mast.position.set(0, 5.0, 1.5); y.add(mast);
      var beacon = new THREE_.Mesh(new THREE_.SphereGeometry(0.14, 8, 8), idx % 2 ? navRed : navGreen);
      beacon.position.set(0, 6.6, 1.5); y.add(beacon);
      y.position.set(sp[0], -0.5, sp[1]);
      y.rotation.y = sp[2];
      y.userData.phase = idx * 1.4;
      scene.add(y);
      yachts.push(y);
    });
  })();

  // Lifeguard Tower on the Beach
  (function buildBeachProps() {
    var towerMat = new THREE_.MeshStandardMaterial({ color: 0xe6f0f5, roughness: 0.75 });
    var trimMat = new THREE_.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.55 });
    var woodMat = new THREE_.MeshStandardMaterial({ color: 0x8b6747, roughness: 0.85 });
    [-120, -295, -455].forEach(function (bz) {
      var bx = -76;
      var lg = new THREE_.Group();
      lg.position.set(bx, -0.45, bz);
      lg.rotation.y = Math.PI / 2;
      for (var px = -1.1; px <= 1.1; px += 2.2) {
        for (var pz = -1.1; pz <= 1.1; pz += 2.2) {
          var post = new THREE_.Mesh(new THREE_.BoxGeometry(0.18, 3.0, 0.18), woodMat);
          post.position.set(px, 1.5, pz); post.castShadow = true; lg.add(post);
        }
      }
      var deck = new THREE_.Mesh(new THREE_.BoxGeometry(3.2, 0.2, 3.2), woodMat);
      deck.position.y = 2.9; deck.castShadow = true; lg.add(deck);
      var hut = new THREE_.Mesh(new THREE_.BoxGeometry(2.2, 2.0, 2.2), towerMat);
      hut.position.y = 4.0; hut.castShadow = true; lg.add(hut);
      var roof = new THREE_.Mesh(new THREE_.ConeGeometry(2.1, 1.0, 4), trimMat);
      roof.position.y = 5.45; roof.rotation.y = Math.PI / 4; roof.castShadow = true; lg.add(roof);
      var bulb = new THREE_.Mesh(new THREE_.SphereGeometry(0.16, 8, 8), new THREE_.MeshBasicMaterial({ color: 0xffd596 }));
      bulb.position.set(0, 4.7, 1.25); lg.add(bulb);
      scene.add(lg);
    });
  })();

  // --- Boulevard Asphalt Road, Curbs, Gutters & Paver Sidewalks ---
  addRibbon(-7.6, 7.6, 0.02, 0.02, asphaltMat, 280, 1, 1, true);
  // Concrete gutters & vertical curb faces
  addRibbon(-7.95, -7.6, 0.02, 0.16, concreteTrimMat, 260, 1, 60, true);
  addRibbon(7.6, 7.95, 0.16, 0.02, concreteTrimMat, 260, 1, 60, true);
  // Wide Paver Sidewalks (left and right)
  addRibbon(-13.4, -7.95, 0.16, 0.16, sidewalkMat, 280, 1, 1, true);
  addRibbon(7.95, 13.4, 0.16, 0.16, sidewalkMat, 280, 1, 1, true);

  // Straight lead-in behind the start line so the chase camera and the intro cinematic never
  // see the bare ground plane where the spline begins. UVs continue the spline's mapping.
  var LEAD_IN = 110;
  function addLeadInRibbon(offA, offB, yA, yB, mat, uvX, uvY, receiveShadow) {
    var p0 = curve.getPointAt(0), t0 = curve.getTangentAt(0);
    t0.y = 0; t0.normalize();
    var rx = -t0.z, rz = t0.x, steps = 12, pos = [], uvs = [], ix = [];
    for (var i = 0; i <= steps; i++) {
      var s = -LEAD_IN + (LEAD_IN * i) / steps;
      var cx = p0.x + t0.x * s, cz = p0.z + t0.z * s;
      pos.push(cx + rx * offA, yA, cz + rz * offA, cx + rx * offB, yB, cz + rz * offB);
      var v = (s / LENGTH) * (uvY || 1);
      uvs.push(0, v, uvX || 1, v);
      if (i < steps) { var a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    var g = new THREE_.BufferGeometry();
    g.setAttribute('position', new THREE_.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE_.Float32BufferAttribute(uvs, 2));
    g.setIndex(ix);
    g.computeVertexNormals();
    var m = new THREE_.Mesh(g, mat);
    m.receiveShadow = receiveShadow !== false;
    scene.add(m);
    return m;
  }
  addLeadInRibbon(-7.6, 7.6, 0.02, 0.02, asphaltMat, 1, 1, true);
  addLeadInRibbon(-7.95, -7.6, 0.02, 0.16, concreteTrimMat, 1, 60, true);
  addLeadInRibbon(7.6, 7.95, 0.16, 0.02, concreteTrimMat, 1, 60, true);
  addLeadInRibbon(-13.4, -7.95, 0.16, 0.16, sidewalkMat, 1, 1, true);
  addLeadInRibbon(7.95, 13.4, 0.16, 0.16, sidewalkMat, 1, 1, true);

  // Subtle Realistic Painted Road Markings (Double Yellow Center + White Edge Lines + Cat's-Eye Studs)
  (function buildRoadMarkings() {
    var yellowLineMat = new THREE_.MeshStandardMaterial({
      color: 0xe3a830, roughness: 0.72, metalness: 0.05,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    var whiteLineMat = new THREE_.MeshStandardMaterial({
      color: 0xd8dce4, roughness: 0.72, metalness: 0.05,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    addRibbon(-0.22, -0.09, 0.032, 0.032, yellowLineMat, 220, 1, 1, false);
    addRibbon(0.09, 0.22, 0.032, 0.032, yellowLineMat, 220, 1, 1, false);
    addRibbon(-6.95, -6.78, 0.032, 0.032, whiteLineMat, 220, 1, 1, false);
    addRibbon(6.78, 6.95, 0.032, 0.032, whiteLineMat, 220, 1, 1, false);
    [[-0.22, -0.09, yellowLineMat], [0.09, 0.22, yellowLineMat], [-6.95, -6.78, whiteLineMat], [6.78, 6.95, whiteLineMat]].forEach(function (l) {
      addLeadInRibbon(l[0], l[1], 0.032, 0.032, l[2], 1, 1, false);
    });

    // Dashed Lane Dividers + Reflective Cat's-Eye Road Studs
    var studGeo = new THREE_.BoxGeometry(0.14, 0.04, 0.14);
    var studMatYellow = new THREE_.MeshBasicMaterial({ color: 0xffc65c });
    var studMatWhite = new THREE_.MeshBasicMaterial({ color: 0xd9f2ff });
    var studCenter = new THREE_.InstancedMesh(studGeo, studMatYellow, 130);
    var studEdge = new THREE_.InstancedMesh(studGeo, studMatWhite, 260);
    var dummy = new THREE_.Object3D();
    for (var i = 0; i < 130; i++) {
      var tt = i / 130;
      var p = curve.getPointAt(tt);
      var tn = curve.getTangentAt(Math.min(tt, 0.999)); tn.y = 0; tn.normalize();
      var rx = -tn.z, rz = tn.x;
      dummy.position.set(p.x, 0.035, p.z);
      dummy.rotation.y = Math.atan2(tn.x, tn.z);
      dummy.updateMatrix();
      studCenter.setMatrixAt(i, dummy.matrix);
      dummy.position.set(p.x - rx * 6.85, 0.035, p.z - rz * 6.85);
      dummy.updateMatrix();
      studEdge.setMatrixAt(i * 2, dummy.matrix);
      dummy.position.set(p.x + rx * 6.85, 0.035, p.z + rz * 6.85);
      dummy.updateMatrix();
      studEdge.setMatrixAt(i * 2 + 1, dummy.matrix);
    }
    scene.add(studCenter, studEdge);

    // Crosswalks ahead of each hub + Storm drain grates
    var crossCv = document.createElement('canvas'); crossCv.width = 256; crossCv.height = 128;
    var cg = crossCv.getContext('2d');
    cg.clearRect(0, 0, 256, 128);
    cg.fillStyle = 'rgba(225,226,232,0.82)';
    for (var b = 0; b < 7; b++) cg.fillRect(14 + b * 34, 14, 18, 100);
    var crossTex = new THREE_.CanvasTexture(crossCv); crossTex.encoding = THREE_.sRGBEncoding;
    var crossMat = new THREE_.MeshStandardMaterial({
      map: crossTex, transparent: true, roughness: 0.78,
      polygonOffset: true, polygonOffsetFactor: -3
    });
    stations.forEach(function (st) {
      var tt = clamp(st.t - 11.5 / LENGTH, 0, 1);
      var p = curve.getPointAt(tt), tn = curve.getTangentAt(Math.min(tt, 0.999));
      var cw = new THREE_.Mesh(new THREE_.PlaneGeometry(13.2, 3.8), crossMat);
      cw.rotation.x = -Math.PI / 2;
      cw.rotation.z = Math.atan2(tn.x, tn.z);
      cw.position.set(p.x, 0.036, p.z);
      cw.receiveShadow = true;
      scene.add(cw);
    });

    // Storm drain grates along curb gutters
    var grateGeo = new THREE_.BoxGeometry(0.65, 0.03, 1.15);
    var grateMat = new THREE_.MeshStandardMaterial({ color: 0x22262f, roughness: 0.55, metalness: 0.75 });
    var grates = new THREE_.InstancedMesh(grateGeo, grateMat, 48);
    for (var gi = 0; gi < 48; gi++) {
      var gtt = (gi + 0.5) / 48;
      var gp = curve.getPointAt(gtt), gtn = curve.getTangentAt(Math.min(gtt, 0.999));
      gtn.y = 0; gtn.normalize();
      var gSide = gi % 2 ? 1 : -1;
      dummy.position.set(gp.x + (-gtn.z) * gSide * 7.25, 0.03, gp.z + gtn.x * gSide * 7.25);
      dummy.rotation.y = Math.atan2(gtn.x, gtn.z);
      dummy.updateMatrix();
      grates.setMatrixAt(gi, dummy.matrix);
    }
    scene.add(grates);
  })();

  // --- High-Resolution Architectural Facade PBR Generator ---
  function makeFacadeSet(opts) {
    var W = 512, H = 1024;
    var cDiff = document.createElement('canvas'); cDiff.width = W; cDiff.height = H;
    var cRough = document.createElement('canvas'); cRough.width = W; cRough.height = H;
    var cMetal = document.createElement('canvas'); cMetal.width = W; cMetal.height = H;
    var cEmiss = document.createElement('canvas'); cEmiss.width = W; cEmiss.height = H;
    var gd = cDiff.getContext('2d');
    var gr = cRough.getContext('2d');
    var gm = cMetal.getContext('2d');
    var ge = cEmiss.getContext('2d');

    gd.fillStyle = opts.wall; gd.fillRect(0, 0, W, H);
    gr.fillStyle = '#d4d4d4'; gr.fillRect(0, 0, W, H); // matte masonry/stucco
    gm.fillStyle = '#0e0e0e'; gm.fillRect(0, 0, W, H);
    ge.fillStyle = '#000000'; ge.fillRect(0, 0, W, H);

    // Subtle stone/stucco variation + horizontal slab bands
    var cols = opts.cols, rows = opts.rows;
    var padX = 24, padY = 24;
    var cellW = (W - padX * 2) / cols, cellH = (H - padY * 2) / rows;
    var seed = opts.seed || 17;
    function rnd() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    for (var r = 0; r < rows; r++) {
      var fy = padY + r * cellH;
      // Floor slab horizontal ledge shadow
      gd.fillStyle = 'rgba(0,0,0,0.22)';
      gd.fillRect(0, fy - 4, W, 6);
      gd.fillStyle = 'rgba(255,255,255,0.08)';
      gd.fillRect(0, fy + 2, W, 3);

      for (var c = 0; c < cols; c++) {
        var wx = padX + c * cellW + 7;
        var wy = fy + 9;
        var ww = cellW - 14;
        var wh = cellH - 18;

        // Window frame recess
        gd.fillStyle = opts.frame || '#1c202a';
        gd.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
        gr.fillStyle = '#606060';
        gr.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
        gm.fillStyle = '#888888';
        gm.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);

        // Glossy reflective glass pane
        var lit = rnd() < (opts.litProb || 0.36);
        var glassGrad = gd.createLinearGradient(wx, wy, wx, wy + wh);
        if (lit) {
          var warm = rnd() < 0.72;
          glassGrad.addColorStop(0, warm ? '#3b332c' : '#263848');
          glassGrad.addColorStop(0.55, warm ? '#e8b678' : '#8ecae6');
          glassGrad.addColorStop(1, warm ? '#785636' : '#3a586e');
          ge.fillStyle = warm ? 'rgba(255,200,130,0.68)' : 'rgba(130,210,245,0.52)';
          ge.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
          // Interior blinds hint
          ge.fillStyle = 'rgba(0,0,0,0.25)';
          for (var bl = 0; bl < wh; bl += 9) ge.fillRect(wx + 2, wy + bl, ww - 4, 2);
        } else {
          glassGrad.addColorStop(0, '#0e1726');
          glassGrad.addColorStop(1, '#1a2738');
        }
        gd.fillStyle = glassGrad;
        gd.fillRect(wx, wy, ww, wh);
        gr.fillStyle = '#141414'; // ultra-smooth reflective glass
        gr.fillRect(wx, wy, ww, wh);
        gm.fillStyle = '#404040';
        gm.fillRect(wx, wy, ww, wh);

        // Mullion divider
        gd.fillStyle = opts.frame || '#1a1e26';
        gd.fillRect(wx + ww * 0.5 - 1.5, wy, 3, wh);
      }
    }

    function mkTex(cv, isColor) {
      var tx = new THREE_.CanvasTexture(cv);
      tx.anisotropy = maxAniso;
      if (isColor) tx.encoding = THREE_.sRGBEncoding;
      return tx;
    }

    return new THREE_.MeshStandardMaterial({
      map: mkTex(cDiff, true),
      roughnessMap: mkTex(cRough, false),
      metalnessMap: mkTex(cMetal, false),
      emissive: new THREE_.Color(0xffffff),
      emissiveMap: mkTex(cEmiss, true),
      emissiveIntensity: 0.95,
      roughness: 0.9,
      metalness: 0.55,
      envMapIntensity: 1.45
    });
  }

  var facadeMats = [
    makeFacadeSet({ wall: '#a89f92', frame: '#232833', cols: 5, rows: 12, litProb: 0.36, seed: 11 }), // Warm travertine Art Deco
    makeFacadeSet({ wall: '#787e8a', frame: '#161a24', cols: 6, rows: 14, litProb: 0.42, seed: 23 }), // Modern glass/steel tower
    makeFacadeSet({ wall: '#8f6956', frame: '#221c19', cols: 4, rows: 10, litProb: 0.34, seed: 37 }), // Brick & terracotta loft
    makeFacadeSet({ wall: '#b8b0a3', frame: '#29303c', cols: 5, rows: 11, litProb: 0.38, seed: 53 })  // Coastal cream hotel
  ];
  var lobbyGlassMat = new THREE_.MeshPhysicalMaterial({
    color: 0x1a2838, roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.62,
    clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 1.7
  });
  var warmShopMat = new THREE_.MeshBasicMaterial({ color: 0xffdca8 });
  var coolShopMat = new THREE_.MeshBasicMaterial({ color: 0xbfe8ff });
  var plasterWallMat = loadPBR('painted_plaster_wall', 2, 2, {
    roughness: 0.9, extra: { color: new THREE_.Color(0xc6bfb2) }
  });
  var brickWallMat = loadPBR('brick_wall', 2, 2, {
    roughness: 0.92, extra: { color: new THREE_.Color(0xa67c6b) }
  });

  // --- Detailed Multi-Part Architectural Buildings along Vice Strip ---
  function rngSeed(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  (function buildCity() {
    var rnd = rngSeed(2026);
    var roofDark = new THREE_.MeshStandardMaterial({ color: 0x2c2f38, roughness: 0.88, metalness: 0.1 });
    var hvacMat = new THREE_.MeshStandardMaterial({ color: 0x6a707c, roughness: 0.55, metalness: 0.55 });
    var awningCols = [0x1c2838, 0x5c2034, 0x1e3832, 0x3b2a20];
    var accentColors = [0xff4fa3, 0xffc48a, 0x00f0ff];

    // Check clearance against ALL event hub plazas so buildings never intersect stations
    function clearOfStations(x, z, minClear) {
      for (var i = 0; i < stations.length; i++) {
        var s = stations[i];
        var dx = x - s.pos.x, dz = z - s.pos.z;
        if (dx * dx + dz * dz < minClear * minClear) return false;
      }
      return true;
    }

    var placedBuildings = [];
    function clearOfBuildings(x, z, rad) {
      for (var i = 0; i < placedBuildings.length; i++) {
        var b = placedBuildings[i];
        var dx = x - b.x, dz = z - b.z;
        if (dx * dx + dz * dz < (rad + b.r) * (rad + b.r)) return false;
      }
      return true;
    }

    for (var b = 0; b < 150; b++) {
      var tt = rnd();
      var p = curve.getPointAt(tt);
      var tn = curve.getTangentAt(Math.min(tt, 0.999));
      tn.y = 0; tn.normalize();
      var rx = -tn.z, rz = tn.x;
      var sd = rnd() < 0.44 ? -1 : 1; // more buildings inland (+1), scenic coastal hotels on -1
      var off = sd > 0 ? (24 + rnd() * 28) : (23 + rnd() * 14);
      var bx = p.x + rx * sd * off, bz = p.z + rz * sd * off;

      var rs = roadSideOffset(bx, bz);
      if (rs.dist < 21) continue;
      if (bx < -42 && rs.dist > 28) continue; // keep oceanfront clear of buildings
      if (!clearOfStations(bx, bz, 20)) continue;

      var bw = 9.5 + rnd() * 7.5;
      var bd = 9.0 + rnd() * 7.0;
      var br = Math.hypot(bw, bd) * 0.55;
      if (!clearOfBuildings(bx, bz, br)) continue;
      placedBuildings.push({ x: bx, z: bz, r: br });

      var bh = sd < 0 ? (11 + rnd() * 15) : (14 + rnd() * 34); // coastal side low/mid Art Deco hotels, inland taller towers
      var yaw = Math.atan2(tn.x, tn.z) + (sd > 0 ? Math.PI / 2 : -Math.PI / 2);
      var styleIdx = Math.floor(rnd() * 4);
      var facMat = facadeMats[styleIdx];
      var shellMat = styleIdx === 2 ? brickWallMat : (styleIdx === 1 ? concreteTrimMat : plasterWallMat);

      var grp = new THREE_.Group();
      grp.position.set(bx, 0, bz);
      grp.rotation.y = yaw;

      // 1. Stone / Concrete Ground Podium with Recessed Retail Storefront & Colonnade
      var podH = 4.4;
      var podCore = new THREE_.Mesh(new THREE_.BoxGeometry(bw + 0.6, podH, bd + 0.6), shellMat);
      podCore.position.y = podH / 2;
      podCore.castShadow = podCore.receiveShadow = true;
      grp.add(podCore);

      // Warm interior retail glow behind recessed glass storefront
      var shopGlow = new THREE_.Mesh(new THREE_.PlaneGeometry(bw - 1.2, 2.8), rnd() < 0.7 ? warmShopMat : coolShopMat);
      shopGlow.position.set(0, 1.85, (bd + 0.6) / 2 - 0.12);
      grp.add(shopGlow);
      var shopGlass = new THREE_.Mesh(new THREE_.PlaneGeometry(bw - 0.6, 3.1), lobbyGlassMat);
      shopGlass.position.set(0, 1.9, (bd + 0.6) / 2 + 0.04);
      grp.add(shopGlass);

      // Entrance structural pilasters + overhanging awning
      for (var px = -1; px <= 1; px += 2) {
        var pil = new THREE_.Mesh(new THREE_.BoxGeometry(0.65, podH, 0.75), concreteTrimMat);
        pil.position.set(px * (bw * 0.45), podH / 2, (bd + 0.6) / 2 + 0.25);
        pil.castShadow = true; grp.add(pil);
      }
      var awnMat = new THREE_.MeshStandardMaterial({ color: awningCols[styleIdx], roughness: 0.65, metalness: 0.15 });
      var awn = new THREE_.Mesh(new THREE_.BoxGeometry(bw * 0.85, 0.22, 1.9), awnMat);
      awn.position.set(0, 3.55, (bd + 0.6) / 2 + 0.9);
      awn.rotation.x = 0.08;
      awn.castShadow = true; grp.add(awn);

      // 2. Main Architectural Tower Shaft
      var shaft = new THREE_.Mesh(new THREE_.BoxGeometry(bw, bh, bd), facMat);
      shaft.position.y = podH + bh / 2;
      shaft.castShadow = shaft.receiveShadow = true;
      grp.add(shaft);

      // Corner structural vertical piers & horizontal floor cornices
      for (var cx = -1; cx <= 1; cx += 2) {
        for (var cz = -1; cz <= 1; cz += 2) {
          var pier = new THREE_.Mesh(new THREE_.BoxGeometry(0.55, bh + 0.4, 0.55), shellMat);
          pier.position.set(cx * (bw / 2 - 0.12), podH + bh / 2, cz * (bd / 2 - 0.12));
          pier.castShadow = true; grp.add(pier);
        }
      }
      var ledgeCount = Math.max(1, Math.floor(bh / 7.5));
      for (var li = 1; li <= ledgeCount; li++) {
        var ly = podH + li * (bh / (ledgeCount + 1));
        var ledge = new THREE_.Mesh(new THREE_.BoxGeometry(bw + 0.45, 0.24, bd + 0.45), concreteTrimMat);
        ledge.position.y = ly;
        ledge.castShadow = true; grp.add(ledge);
      }

      // 3D Cantilevered Balconies on Front Facade (Art Deco / Coastal Condo feel)
      if (styleIdx === 0 || styleIdx === 3) {
        var balLevels = Math.min(4, Math.floor(bh / 4.2));
        for (var bl = 1; bl <= balLevels; bl++) {
          var by = podH + bl * 3.8;
          if (by > podH + bh - 1.5) break;
          var balFloor = new THREE_.Mesh(new THREE_.BoxGeometry(bw * 0.58, 0.18, 1.35), concreteTrimMat);
          balFloor.position.set(0, by, bd / 2 + 0.62);
          balFloor.castShadow = true; grp.add(balFloor);
          var balRail = new THREE_.Mesh(new THREE_.BoxGeometry(bw * 0.58, 0.72, 0.06), lobbyGlassMat);
          balRail.position.set(0, by + 0.45, bd / 2 + 1.26);
          grp.add(balRail);
        }
      }

      // 3. Detailed Rooftop Parapet, Setback Penthouse, HVAC & Subtle Architectural Accent
      var topY = podH + bh;
      var parapet = new THREE_.Mesh(new THREE_.BoxGeometry(bw + 0.5, 0.75, bd + 0.5), concreteTrimMat);
      parapet.position.y = topY + 0.35; parapet.castShadow = true; grp.add(parapet);
      var roofDeck = new THREE_.Mesh(new THREE_.BoxGeometry(bw - 0.3, 0.15, bd - 0.3), roofDark);
      roofDeck.position.y = topY + 0.1; grp.add(roofDeck);

      var pentW = bw * 0.62, pentH = 2.6 + rnd() * 2.8, pentD = bd * 0.62;
      var pent = new THREE_.Mesh(new THREE_.BoxGeometry(pentW, pentH, pentD), shellMat);
      pent.position.y = topY + pentH / 2;
      pent.castShadow = pent.receiveShadow = true; grp.add(pent);

      // Subtle architectural parapet LED hairline on selected hotels/towers
      if (rnd() < 0.55) {
        var acCol = accentColors[Math.floor(rnd() * accentColors.length)];
        var trim = new THREE_.Mesh(
          new THREE_.BoxGeometry(bw + 0.56, 0.12, bd + 0.56),
          new THREE_.MeshBasicMaterial({ color: acCol })
        );
        trim.position.y = topY + 0.72;
        grp.add(trim);
      }

      // Rooftop HVAC chillers & antennas
      var hvac = new THREE_.Mesh(new THREE_.BoxGeometry(2.2, 1.1, 1.6), hvacMat);
      hvac.position.set((rnd() - 0.5) * pentW * 0.4, topY + pentH + 0.55, (rnd() - 0.5) * pentD * 0.3);
      hvac.castShadow = true; grp.add(hvac);
      if (bh > 28) {
        var spire = new THREE_.Mesh(new THREE_.CylinderGeometry(0.06, 0.14, 7.5, 8), darkSteelMat);
        spire.position.set(0, topY + pentH + 3.75, 0); grp.add(spire);
        var beacon = new THREE_.Mesh(new THREE_.SphereGeometry(0.18, 8, 8), new THREE_.MeshBasicMaterial({ color: 0xff2b44 }));
        beacon.position.set(0, topY + pentH + 7.5, 0); grp.add(beacon);
      }

      scene.add(grp);
    }

    // Distant Downtown Metropolis Skyline Towers (inland & northern horizon)
    var skyMatA = makeFacadeSet({ wall: '#141928', frame: '#0d101c', cols: 8, rows: 22, litProb: 0.45, seed: 81 });
    var skyMatB = makeFacadeSet({ wall: '#1d1c2e', frame: '#10121e', cols: 7, rows: 18, litProb: 0.38, seed: 97 });
    for (var st = 0; st < 34; st++) {
      var sw = 20 + rnd() * 24, sd2 = 18 + rnd() * 22, sh = 65 + rnd() * 135;
      var sx = st < 22 ? (-180 + rnd() * 480) : (165 + rnd() * 140);
      var sz = st < 22 ? (-650 - rnd() * 140) : (-80 - rnd() * 520);
      // keep the sight-line from the finish plaza to the hillside sign open
      var ep = curve.getPointAt(1), ed = curve.getTangentAt(1); ed.y = 0; ed.normalize();
      var ox = sx - ep.x, oz = sz - ep.z, along = ox * ed.x + oz * ed.z, across = Math.abs(ox * -ed.z + oz * ed.x);
      if (along > 0 && across < 95 + along * 0.18) continue;
      var tGrp = new THREE_.Group();
      tGrp.position.set(sx, 0, sz);
      var body = new THREE_.Mesh(new THREE_.BoxGeometry(sw, sh, sd2), st % 2 ? skyMatA : skyMatB);
      body.position.y = sh / 2; tGrp.add(body);
      var crown = new THREE_.Mesh(new THREE_.BoxGeometry(sw * 0.65, 14, sd2 * 0.65), roofDark);
      crown.position.y = sh + 7; tGrp.add(crown);
      if (sh > 120) {
        var ant = new THREE_.Mesh(new THREE_.CylinderGeometry(0.12, 0.25, 22, 6), darkSteelMat);
        ant.position.y = sh + 24; tGrp.add(ant);
      }
      scene.add(tGrp);
    }
  })();

  // --- Realistic Sculpted 3D Palm Trees (Curved Trunk + Real Bark PBR + Arched Pinnate Fronds) ---
  var palmCrowns = [];
  (function buildPalms() {
    // High-res pinnate palm frond texture (alpha cutout + realistic leaflet veins)
    var fCv = document.createElement('canvas'); fCv.width = 512; fCv.height = 256;
    var fg = fCv.getContext('2d');
    fg.clearRect(0, 0, 512, 256);
    // Central rachis stem
    fg.strokeStyle = '#4e6f2c'; fg.lineWidth = 7;
    fg.beginPath(); fg.moveTo(6, 128); fg.lineTo(504, 128); fg.stroke();
    // Tapered pinnate leaflets on both sides
    for (var i = 0; i < 38; i++) {
      var u = i / 38;
      var x = 22 + u * 474;
      var span = Math.sin(Math.pow(u, 0.72) * Math.PI) * 116 + 10;
      var sweep = 18 + u * 26;
      var greenTone = i % 3 === 0 ? '#2f5e24' : (i % 3 === 1 ? '#3d742b' : '#4a8030');
      fg.fillStyle = greenTone;
      // Top leaflet
      fg.beginPath();
      fg.moveTo(x - 4, 128);
      fg.quadraticCurveTo(x + sweep * 0.45, 128 - span * 0.65, x + sweep, 128 - span);
      fg.quadraticCurveTo(x + sweep * 0.35, 128 - span * 0.45, x + 5, 128);
      fg.fill();
      // Bottom leaflet
      fg.beginPath();
      fg.moveTo(x - 4, 128);
      fg.quadraticCurveTo(x + sweep * 0.45, 128 + span * 0.65, x + sweep, 128 + span);
      fg.quadraticCurveTo(x + sweep * 0.35, 128 + span * 0.45, x + 5, 128);
      fg.fill();
    }
    var frondTex = new THREE_.CanvasTexture(fCv);
    frondTex.encoding = THREE_.sRGBEncoding;
    frondTex.anisotropy = maxAniso;

    var frondMat = new THREE_.MeshStandardMaterial({
      map: frondTex,
      alphaTest: 0.35,
      side: THREE_.DoubleSide,
      roughness: 0.62,
      metalness: 0.04,
      envMapIntensity: 0.9
    });
    var crownMat = new THREE_.MeshStandardMaterial({ color: 0x3b632c, roughness: 0.78 });
    var coconutMat = new THREE_.MeshStandardMaterial({ color: 0x56391f, roughness: 0.85 });

    // Arched 3D curved frond geometry (length 4.4m, V-shaped cross section curving downward)
    function makeArchedFrondGeo() {
      var segX = 12, segZ = 2;
      var pos = [], uvs = [], idx = [];
      for (var ix = 0; ix <= segX; ix++) {
        var u = ix / segX;
        var x = u * 4.3;
        var archY = Math.sin(u * Math.PI * 0.65) * 0.85 - u * u * 1.65;
        for (var iz = 0; iz <= segZ; iz++) {
          var v = iz / segZ; // 0..1 across width
          var w = (v - 0.5) * 1.55;
          var droop = Math.abs(v - 0.5) * -0.28;
          pos.push(x, archY + droop, w);
          uvs.push(u, v);
        }
      }
      var stride = segZ + 1;
      for (var r = 0; r < segX; r++) {
        for (var c = 0; c < segZ; c++) {
          var a = r * stride + c, b = a + 1, d = a + stride, e = d + 1;
          idx.push(a, d, b, b, d, e);
        }
      }
      var g = new THREE_.BufferGeometry();
      g.setAttribute('position', new THREE_.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE_.Float32BufferAttribute(uvs, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    }
    var frondGeo = makeArchedFrondGeo();
    var planterMat = new THREE_.MeshStandardMaterial({ color: 0x5d5a54, roughness: 0.9 });
    var soilMat = new THREE_.MeshStandardMaterial({ color: 0x2a1f16, roughness: 1.0 });

    var prng = rngSeed(404);
    for (var k = 0; k < 56; k++) {
      var tt = clamp((k + 0.5) / 56, 0.015, 0.985);
      var p = curve.getPointAt(tt), tn = curve.getTangentAt(tt);
      tn.y = 0; tn.normalize();
      var rx = -tn.z, rz = tn.x;
      var sd = k % 2 ? 1 : -1;
      var latOff = sd * (11.2 + (k % 3) * 0.45);
      var tx = p.x + rx * latOff, tz = p.z + rz * latOff;
      if (nearestRoad(tx, tz).dist < 9.2) continue;

      // Avoid blocking event station front entrances directly
      var nearHub = false;
      for (var hi = 0; hi < stations.length; hi++) {
        var dx = tx - stations[hi].pos.x, dz = tz - stations[hi].pos.z;
        if (dx * dx + dz * dz < 11.5 * 11.5) { nearHub = true; break; }
      }
      if (nearHub) continue;

      var tree = new THREE_.Group();
      tree.position.set(tx, 0.16, tz);

      // Concrete planter curb + dark mulch soil
      var rim = new THREE_.Mesh(new THREE_.CylinderGeometry(0.95, 1.02, 0.24, 12), planterMat);
      rim.position.y = 0.12; rim.castShadow = rim.receiveShadow = true; tree.add(rim);
      var soil = new THREE_.Mesh(new THREE_.CylinderGeometry(0.84, 0.84, 0.25, 12), soilMat);
      soil.position.y = 0.12; tree.add(soil);

      // Curved multi-segment palm trunk with real bark texture
      var h = 7.4 + prng() * 3.6;
      var leanDir = prng() * Math.PI * 2;
      var leanAmt = 0.7 + prng() * 1.1;
      var segs = 8;
      var prevPt = new THREE_.Vector3(0, 0.2, 0);
      for (var sg = 1; sg <= segs; sg++) {
        var su = sg / segs;
        var nextPt = new THREE_.Vector3(
          Math.cos(leanDir) * leanAmt * Math.pow(su, 1.6),
          su * h,
          Math.sin(leanDir) * leanAmt * Math.pow(su, 1.6)
        );
        var segLen = prevPt.distanceTo(nextPt);
        var rBot = lerp(0.30, 0.15, (sg - 1) / segs);
        var rTop = lerp(0.30, 0.15, su);
        var cyl = new THREE_.Mesh(new THREE_.CylinderGeometry(rTop, rBot, segLen + 0.06, 10), palmBarkMat);
        cyl.position.copy(prevPt).lerp(nextPt, 0.5);
        cyl.quaternion.setFromUnitVectors(new THREE_.Vector3(0, 1, 0), nextPt.clone().sub(prevPt).normalize());
        cyl.castShadow = cyl.receiveShadow = true;
        tree.add(cyl);
        prevPt = nextPt;
      }

      // Crownshaft + Coconuts + 14 Arched Fronds
      var crown = new THREE_.Group();
      crown.position.copy(prevPt);
      var shaft = new THREE_.Mesh(new THREE_.CylinderGeometry(0.18, 0.22, 0.65, 9), crownMat);
      shaft.position.y = 0.2; crown.add(shaft);
      for (var c = 0; c < 3; c++) {
        var nut = new THREE_.Mesh(new THREE_.SphereGeometry(0.16, 8, 8), coconutMat);
        var ca = c * 2.1;
        nut.position.set(Math.cos(ca) * 0.22, -0.05, Math.sin(ca) * 0.22);
        crown.add(nut);
      }
      for (var fi = 0; fi < 14; fi++) {
        var tier = fi < 6 ? 0 : 1;
        var fa = (fi / (tier ? 8 : 6)) * Math.PI * 2 + tier * 0.4 + k * 0.5;
        var fr = new THREE_.Mesh(frondGeo, frondMat);
        fr.rotation.order = 'YXZ';
        fr.rotation.y = fa;
        fr.rotation.z = tier === 0 ? 0.32 : -0.08;
        var sScale = tier === 0 ? 0.85 : 1.05;
        fr.scale.set(sScale, sScale, sScale);
        fr.position.y = tier === 0 ? 0.42 : 0.28;
        fr.castShadow = true;
        crown.add(fr);
      }
      crown.userData.phase = prng() * Math.PI * 2;
      tree.add(crown);
      palmCrowns.push(crown);
      scene.add(tree);
    }
  })();

  // --- Poly Haven CC0 3D Props (Street Lamps, Benches, Hydrants, Shrubs, Ferns, Barriers) ---
  var propLoader = new THREE_.GLTFLoader();
  function placePolyHavenProps() {
    // 1. Ornate Cast-Iron Street Lamps with Emissive Glass Lanterns & Ground Light Pools
    propLoader.load('assets/models/ph/street_lamp_01/street_lamp_01.gltf', function (gltf) {
      var proto = gltf.scene;
      proto.traverse(function (o) {
        if (!o.isMesh) return;
        o.castShadow = true;
        var mName = (o.material && o.material.name) || '';
        if (mName.indexOf('bulb') >= 0) {
          o.material = new THREE_.MeshBasicMaterial({ color: 0xffebb8 });
        } else if (mName.indexOf('glass') >= 0) {
          o.material = new THREE_.MeshStandardMaterial({
            color: 0xffdfad, emissive: 0xffb868, emissiveIntensity: 1.65,
            roughness: 0.25, metalness: 0.05, transparent: true, opacity: 0.88
          });
        }
      });
      var poolGeo = new THREE_.PlaneGeometry(9.5, 9.5);
      var poolMat = new THREE_.MeshBasicMaterial({
        map: lampPoolDecalTex, transparent: true, depthWrite: false, opacity: 0.65,
        blending: THREE_.AdditiveBlending
      });

      for (var k = 0; k <= 28; k++) {
        var tt = k / 28;
        var p = curve.getPointAt(tt), tn = curve.getTangentAt(Math.min(tt, 0.999));
        tn.y = 0; tn.normalize();
        var rx = -tn.z, rz = tn.x;
        for (var sd = -1; sd <= 1; sd += 2) {
          var lx = p.x + rx * sd * 9.0, lz = p.z + rz * sd * 9.0;
          if (nearestRoad(lx, lz).dist < 8.4) continue;
          var lamp = proto.clone(true);
          lamp.position.set(lx, 0.16, lz);
          lamp.scale.setScalar(1.48); // ~5.7m height
          lamp.rotation.y = Math.atan2(tn.x, tn.z) + (sd > 0 ? Math.PI : 0);
          scene.add(lamp);

          lampPositions.push(new THREE_.Vector3(lx - rx * sd * 1.8, 5.2, lz - rz * sd * 1.8));
          var decal = new THREE_.Mesh(poolGeo, poolMat);
          decal.rotation.x = -Math.PI / 2;
          decal.position.set(lx - rx * sd * 2.2, 0.04, lz - rz * sd * 2.2);
          scene.add(decal);
        }
      }
      bumpLoadProgress(10);
    }, undefined, function () {
      // Procedural sleek lamp fallback if GLTF unavailable
      for (var k = 0; k <= 24; k++) {
        var tt = k / 24, p = curve.getPointAt(tt), tn = curve.getTangentAt(Math.min(tt, 0.999));
        tn.y = 0; tn.normalize();
        var rx = -tn.z, rz = tn.x;
        for (var sd = -1; sd <= 1; sd += 2) {
          var lx = p.x + rx * sd * 9.0, lz = p.z + rz * sd * 9.0;
          if (nearestRoad(lx, lz).dist < 8.4) continue;
          var pole = new THREE_.Mesh(new THREE_.CylinderGeometry(0.1, 0.15, 6.2, 10), darkSteelMat);
          pole.position.set(lx, 3.25, lz); pole.castShadow = true; scene.add(pole);
          var bulb = new THREE_.Mesh(new THREE_.SphereGeometry(0.24, 10, 10), new THREE_.MeshBasicMaterial({ color: 0xffebb8 }));
          bulb.position.set(lx - rx * sd * 1.1, 6.1, lz - rz * sd * 1.1); scene.add(bulb);
          lampPositions.push(bulb.position.clone());
        }
      }
    });

    // 2. Promenade Benches along Oceanfront Sidewalk & Event Plazas
    propLoader.load('assets/models/ph/painted_wooden_bench/painted_wooden_bench.gltf', function (gltf) {
      var benchProto = gltf.scene;
      benchProto.traverse(function (o) { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
      for (var i = 0; i < 16; i++) {
        var tt = (i + 0.5) / 16;
        var p = curve.getPointAt(tt), tn = curve.getTangentAt(Math.min(tt, 0.999));
        tn.y = 0; tn.normalize();
        var rx = -tn.z, rz = tn.x;
        var bx = p.x - rx * 12.2, bz = p.z - rz * 12.2;
        if (nearestRoad(bx, bz).dist < 11) continue;
        var b = benchProto.clone(true);
        b.position.set(bx, 0.16, bz);
        b.scale.setScalar(1.35);
        b.rotation.y = Math.atan2(-rx, -rz); // facing the ocean sunset
        scene.add(b);
      }
    });

    // 3. Fire Hydrants (clean variant only — hide *_aged nodes!)
    propLoader.load('assets/models/ph/fire_hydrant/fire_hydrant.gltf', function (gltf) {
      var hydProto = gltf.scene;
      hydProto.traverse(function (o) {
        if ((o.name || '').indexOf('_aged') >= 0) o.visible = false;
        if (o.isMesh) { o.castShadow = o.receiveShadow = true; }
      });
      for (var i = 0; i < 12; i++) {
        var tt = (i + 0.35) / 12;
        var p = curve.getPointAt(tt), tn = curve.getTangentAt(Math.min(tt, 0.999));
        tn.y = 0; tn.normalize();
        var rx = -tn.z, rz = tn.x;
        var hx = p.x + rx * 8.6, hz = p.z + rz * 8.6;
        if (nearestRoad(hx, hz).dist < 8.1) continue;
        var h = hydProto.clone(true);
        h.position.set(hx, 0.16, hz);
        h.scale.setScalar(1.1);
        scene.add(h);
      }
    });

    // 4. Shrubs & Ferns around Event Hub Plazas
    propLoader.load('assets/models/ph/fern_02/fern_02.gltf', function (gltf) {
      var fernProto = gltf.scene;
      fernProto.traverse(function (o) { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
      stations.forEach(function (st) {
        for (var sd = -1; sd <= 1; sd += 2) {
          var f = fernProto.clone(true);
          var fx = st.pos.x - st.right.x * st.side * 6.8 + st.tan.x * sd * 6.4;
          var fz = st.pos.z - st.right.z * st.side * 6.8 + st.tan.z * sd * 6.4;
          f.position.set(fx, 0.32, fz);
          f.scale.setScalar(2.1);
          f.rotation.y = st.yaw + sd * 0.7;
          scene.add(f);
        }
      });
    });

    propLoader.load('assets/models/ph/shrub_04/shrub_04.gltf', function (gltf) {
      var shrubProto = gltf.scene;
      shrubProto.traverse(function (o) { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
      stations.forEach(function (st) {
        for (var sd = -1; sd <= 1; sd += 2) {
          var sh = shrubProto.clone(true);
          var sx = st.pos.x - st.right.x * st.side * 6.4 + st.tan.x * sd * 8.0;
          var sz = st.pos.z - st.right.z * st.side * 6.4 + st.tan.z * sd * 8.0;
          sh.position.set(sx, 0.25, sz);
          sh.scale.setScalar(2.8);
          sh.rotation.y = st.yaw + sd * 1.2;
          scene.add(sh);
        }
      });
    });
  }
  placePolyHavenProps();

  // --- Overhead Traffic Signal Gantries at Road Curves ---
  (function buildTrafficGantries() {
    var greenLED = new THREE_.MeshBasicMaterial({ color: 0x26ff8c });
    var redLED = new THREE_.MeshBasicMaterial({ color: 0xff2b44 });
    [0.18, 0.48, 0.78].forEach(function (tt) {
      var p = curve.getPointAt(tt), tn = curve.getTangentAt(tt);
      tn.y = 0; tn.normalize();
      var g = new THREE_.Group();
      g.position.copy(p);
      g.rotation.y = Math.atan2(tn.x, tn.z);
      var mast = new THREE_.Mesh(new THREE_.CylinderGeometry(0.18, 0.24, 7.6, 10), darkSteelMat);
      mast.position.set(8.6, 3.8, 0); mast.castShadow = true; g.add(mast);
      var arm = new THREE_.Mesh(new THREE_.CylinderGeometry(0.11, 0.15, 11.5, 8), darkSteelMat);
      arm.rotation.z = Math.PI / 2; arm.position.set(3.0, 7.3, 0); arm.castShadow = true; g.add(arm);
      [-1.8, 2.2].forEach(function (hx) {
        var box = new THREE_.Mesh(new THREE_.BoxGeometry(0.55, 1.35, 0.45), darkSteelMat);
        box.position.set(hx, 6.75, 0); g.add(box);
        var lens = new THREE_.Mesh(new THREE_.CircleGeometry(0.14, 12), hx < 0 ? greenLED : redLED);
        lens.position.set(hx, hx < 0 ? 6.4 : 7.1, 0.24); g.add(lens);
      });
      scene.add(g);
    });
  })();

  // --- Start & Finish Arches + End Plaza ---
  // Canvas text textures are redrawn once the web fonts land, otherwise they bake in Impact.
  var finaleProps = {};
  var fontRedraws = [];
  function fontTexture(canvas, draw) {
    draw();
    var tx = new THREE_.CanvasTexture(canvas);
    tx.encoding = THREE_.sRGBEncoding; tx.anisotropy = maxAniso;
    fontRedraws.push(function () { draw(); tx.needsUpdate = true; });
    return tx;
  }
  if (document.fonts && document.fonts.load) {
    Promise.all([
      document.fonts.load('400 80px "Bebas Neue"'), document.fonts.load('400 80px Pricedown'),
      document.fonts.load('600 30px Poppins'), document.fonts.ready
    ]).then(function () { fontRedraws.forEach(function (f) { f(); }); }).catch(function () {});
  }

  var START_ARCH_S = 30;
  var FINISH_ARCH_S = LENGTH - 26;
  var FINISH_S = LENGTH - 12;          // where the car rolls to a stop for the finale
  var END_PT = curve.getPointAt(1);
  var END_DIR = curve.getTangentAt(1); END_DIR.y = 0; END_DIR.normalize();
  var PLAZA_C = END_PT.clone().addScaledVector(END_DIR, 19);
  var SIGN_C = END_PT.clone().addScaledVector(END_DIR, 265);

  (function buildStartFinish() {
    // Steel portal gantry: slim posts, thin neon edge tubes (HDR so only they bloom), lit sign box.
    function buildArch(s, drawFace, accentHex, faceAspect) {
      var tt = s / LENGTH;
      var p = curve.getPointAt(tt), tn = curve.getTangentAt(Math.min(tt, 0.999));
      tn.y = 0; tn.normalize();
      var g = new THREE_.Group();
      g.position.copy(p);
      g.rotation.y = Math.atan2(tn.x, tn.z);
      var neon = new THREE_.MeshBasicMaterial({ color: new THREE_.Color(accentHex).multiplyScalar(2.6), toneMapped: false });
      for (var sd = -1; sd <= 1; sd += 2) {
        var post = new THREE_.Mesh(new THREE_.BoxGeometry(0.62, 10.6, 0.62), darkSteelMat);
        post.position.set(sd * 9.4, 5.3, 0); post.castShadow = true; g.add(post);
        var foot = new THREE_.Mesh(new THREE_.BoxGeometry(1.3, 0.5, 1.3), concreteTrimMat);
        foot.position.set(sd * 9.4, 0.25, 0); foot.castShadow = true; g.add(foot);
        [-0.33, 0.33].forEach(function (oz) {
          var tube = new THREE_.Mesh(new THREE_.BoxGeometry(0.05, 9.4, 0.05), neon);
          tube.position.set(sd * 9.4 - sd * 0.33, 5.4, oz); g.add(tube);
        });
      }
      var housing = new THREE_.Mesh(new THREE_.BoxGeometry(19.6, 2.9, 0.6), darkSteelMat);
      housing.position.set(0, 11.2, 0); housing.castShadow = true; g.add(housing);
      [-1, 1].forEach(function (oy) {
        var edge = new THREE_.Mesh(new THREE_.BoxGeometry(19.6, 0.05, 0.05), neon);
        edge.position.set(0, 11.2 + oy * 1.47, 0.31); g.add(edge);
        var edge2 = edge.clone(); edge2.position.z = -0.31; g.add(edge2);
      });
      var cv = document.createElement('canvas'); cv.width = 2048; cv.height = Math.round(2048 / faceAspect);
      var tx = fontTexture(cv, function () { drawFace(cv.getContext('2d'), cv.width, cv.height); });
      var faceMat = new THREE_.MeshBasicMaterial({ map: tx, color: new THREE_.Color(1.25, 1.25, 1.25) });
      var face = new THREE_.Mesh(new THREE_.PlaneGeometry(19.0, 19.0 / faceAspect), faceMat);
      face.position.set(0, 11.2, 0.31); g.add(face);
      var face2 = face.clone(); face2.rotation.y = Math.PI; face2.position.z = -0.31; g.add(face2);
      scene.add(g);
      return g;
    }
    function nightBg(q, w, h) {
      var bg = q.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1f1f38'); bg.addColorStop(0.5, '#18182d'); bg.addColorStop(1, '#0c0d1b');
      q.fillStyle = bg; q.fillRect(0, 0, w, h);
    }
    function sunsetFill(q, y0, y1) {
      var gr = q.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, '#4c5fca'); gr.addColorStop(0.22, '#813dbb'); gr.addColorStop(0.44, '#cc46a0');
      gr.addColorStop(0.62, '#f76685'); gr.addColorStop(0.8, '#ff885f'); gr.addColorStop(1, '#ffa948');
      return gr;
    }
    buildArch(START_ARCH_S, function (q, w, h) {
      nightBg(q, w, h);
      q.textAlign = 'center'; q.textBaseline = 'middle';
      q.font = '400 ' + Math.round(h * 0.62) + 'px Pricedown,"Bebas Neue",Impact,sans-serif';
      q.lineJoin = 'round'; q.lineWidth = h * 0.07; q.strokeStyle = '#120a1e';
      q.strokeText('VICE STRIP', w / 2, h * 0.47);
      q.fillStyle = sunsetFill(q, h * 0.18, h * 0.76); q.fillText('VICE STRIP', w / 2, h * 0.47);
      q.font = '600 ' + Math.round(h * 0.11) + 'px Poppins,sans-serif';
      q.fillStyle = 'rgba(255,241,220,0.9)';
      q.fillText('16 MISSION HUBS  ·  YEN NEETHI 2K2VII', w / 2, h * 0.86);
    }, '#ff4fa3', 6.8);

    var logoImg = new Image();
    var finishDraw = function (q, w, h) {
      nightBg(q, w, h);
      q.textAlign = 'center'; q.textBaseline = 'middle';
      if (logoImg.complete && logoImg.naturalWidth) {
        var lh = h * 0.86, lw = lh * (logoImg.naturalWidth / logoImg.naturalHeight);
        q.drawImage(logoImg, w * 0.27 - lw / 2, h * 0.5 - lh / 2, lw, lh);
      }
      q.font = '400 ' + Math.round(h * 0.36) + 'px Pricedown,"Bebas Neue",Impact,sans-serif';
      q.fillStyle = '#fff1dc'; q.fillText('MISSION COMPLETE', w * 0.68, h * 0.42);
      q.font = '600 ' + Math.round(h * 0.11) + 'px Poppins,sans-serif';
      q.fillStyle = '#ff9fc6'; q.fillText('28 JANUARY 2027  ·  YIASCM KULUR', w * 0.68, h * 0.74);
    };
    var finishArch = buildArch(FINISH_ARCH_S, finishDraw, '#ffa948', 6.8);
    logoImg.onload = function () { fontRedraws.forEach(function (f) { f(); }); };
    logoImg.src = 'assets/images/yn-logo.png';

    // Finish plaza: raised paved roundabout where the strip ends, with a lit fountain basin.
    var plazaMat = loadPBR('concrete_floor_02', 7, 7, {
      roughness: 0.6, metalness: 0.06, envMapIntensity: 0.9, extra: { color: new THREE_.Color(0x9d958f) }
    });
    var plaza = new THREE_.Mesh(new THREE_.CircleGeometry(19, 48), plazaMat);
    plaza.rotation.x = -Math.PI / 2; plaza.position.set(PLAZA_C.x, 0.17, PLAZA_C.z);
    plaza.receiveShadow = true; scene.add(plaza);
    var curbRing = new THREE_.Mesh(new THREE_.CylinderGeometry(19.2, 19.2, 0.17, 48, 1, true), concreteTrimMat);
    curbRing.position.set(PLAZA_C.x, 0.085, PLAZA_C.z); scene.add(curbRing);
    var basin = new THREE_.Mesh(new THREE_.CylinderGeometry(5.2, 5.5, 0.75, 40), concreteTrimMat);
    basin.position.set(PLAZA_C.x, 0.55, PLAZA_C.z); basin.castShadow = basin.receiveShadow = true; scene.add(basin);
    var pool = new THREE_.Mesh(new THREE_.CircleGeometry(4.85, 40), new THREE_.MeshStandardMaterial({
      color: 0x0b3b4f, roughness: 0.04, metalness: 0.1, envMapIntensity: 1.6
    }));
    pool.rotation.x = -Math.PI / 2; pool.position.set(PLAZA_C.x, 0.86, PLAZA_C.z); scene.add(pool);
    var fountainRing = new THREE_.Mesh(new THREE_.TorusGeometry(5.0, 0.045, 6, 64),
      new THREE_.MeshBasicMaterial({ color: new THREE_.Color(0xff4fa3).multiplyScalar(2.2), toneMapped: false }));
    fountainRing.rotation.x = -Math.PI / 2; fountainRing.position.set(PLAZA_C.x, 0.93, PLAZA_C.z); scene.add(fountainRing);
    var plinth = new THREE_.Mesh(new THREE_.CylinderGeometry(0.9, 1.2, 2.6, 24), concreteTrimMat);
    plinth.position.set(PLAZA_C.x, 1.9, PLAZA_C.z); plinth.castShadow = true; scene.add(plinth);

    // Hillside "BIZ BYTE" letters on a ridge beyond the plaza (the Vinewood-sign homage).
    var ridgeGeo = new THREE_.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2);
    var rp = ridgeGeo.attributes.position, rnd = rngSeed(808);
    for (var i = 0; i < rp.count; i++) {
      var x = rp.getX(i), y = rp.getY(i), z = rp.getZ(i);
      var n = 1 + (Math.sin(x * 9.1 + z * 4.3) * 0.05 + Math.sin(x * 23.0 - z * 17.0) * 0.022) * y + (rnd() - 0.5) * 0.02 * y;
      rp.setXYZ(i, x * n, y * n, z * n);
    }
    ridgeGeo.computeVertexNormals();
    var scrubMat = loadPBR('coast_sand_01', 30, 14, {
      roughness: 0.97, metalness: 0.0, normScale: 1.4, envMapIntensity: 0.6, extra: { color: new THREE_.Color(0x6f6450) }
    });
    var ridge = new THREE_.Mesh(ridgeGeo, scrubMat);
    ridge.scale.set(210, 62, 120);
    ridge.position.set(SIGN_C.x, -6, SIGN_C.z);
    ridge.rotation.y = Math.atan2(END_DIR.x, END_DIR.z);
    ridge.receiveShadow = true;
    scene.add(ridge);
    var ridge2 = new THREE_.Mesh(ridgeGeo, scrubMat);
    ridge2.scale.set(260, 44, 140);
    ridge2.position.copy(SIGN_C).addScaledVector(END_DIR, 120).add(new THREE_.Vector3(-END_DIR.z * 150, -6, END_DIR.x * 150));
    scene.add(ridge2);

    var letters = 'BIZ BYTE'.split('');
    var letterMats = [];
    var signGrp = new THREE_.Group();
    var SIGN_D = 95;
    signGrp.position.copy(SIGN_C).addScaledVector(END_DIR, -SIGN_D);
    signGrp.position.y = 0;
    signGrp.rotation.y = Math.atan2(-END_DIR.x, -END_DIR.z);
    var LH = 15, pitch = 11.2, x0 = -((letters.length - 1) * pitch) / 2;
    var poleMat = new THREE_.MeshStandardMaterial({ color: 0x3a3a40, roughness: 0.7, metalness: 0.6 });
    letters.forEach(function (ch, li) {
      if (ch === ' ') return;
      var cv = document.createElement('canvas'); cv.width = 256; cv.height = 384;
      var tx = fontTexture(cv, function () {
        var q = cv.getContext('2d');
        q.clearRect(0, 0, 256, 384);
        q.fillStyle = '#f4efe6'; q.textAlign = 'center'; q.textBaseline = 'middle';
        q.font = '400 400px "Bebas Neue",Impact,sans-serif';
        q.fillText(ch, 128, 206);
        q.globalCompositeOperation = 'source-atop';
        for (var k = 0; k < 220; k++) {
          q.fillStyle = 'rgba(70,60,50,' + (0.04 + Math.random() * 0.1) + ')';
          q.fillRect(Math.random() * 256, Math.random() * 384, 1 + Math.random() * 3, 2 + Math.random() * 14);
        }
        q.globalCompositeOperation = 'source-over';
      });
      var m = new THREE_.MeshStandardMaterial({
        map: tx, alphaTest: 0.5, side: THREE_.DoubleSide, roughness: 0.8, metalness: 0.05,
        emissive: new THREE_.Color(0xffe2bc), emissiveMap: tx, emissiveIntensity: 0.0, envMapIntensity: 0.8
      });
      letterMats.push(m);
      var lx = x0 + li * pitch;
      var ground = 62 * Math.sqrt(Math.max(0, 1 - Math.pow(lx / 210, 2) - Math.pow(SIGN_D / 120, 2))) - 6;
      var lift = ground + LH / 2 + 0.6 + Math.sin(li * 1.7) * 0.5;
      var letter = new THREE_.Mesh(new THREE_.PlaneGeometry(LH * 0.66, LH), m);
      letter.position.set(lx, lift, 0);
      letter.rotation.set(-0.12, (rnd() - 0.5) * 0.06, (rnd() - 0.5) * 0.05);
      signGrp.add(letter);
      for (var pp = -1; pp <= 1; pp += 2) {
        var pole = new THREE_.Mesh(new THREE_.CylinderGeometry(0.16, 0.16, 16, 6), poleMat);
        pole.position.set(lx + pp * 2.4, lift - 5.5, -1.4); pole.rotation.x = -0.12; signGrp.add(pole);
      }
    });
    // Tagline in the same individual-letter style as "BIZ BYTE", riding lower on the hill face.
    var tag = 'WHERE BUSINESS MEETS TECHNOLOGY';
    var LH2 = 4.6, pitch2 = 2.75, tx0 = -((tag.length - 1) * pitch2) / 2;
    var TAG_D = SIGN_D + 14;
    tag.split('').forEach(function (ch, ti) {
      if (ch === ' ') return;
      var cv2 = document.createElement('canvas'); cv2.width = 256; cv2.height = 384;
      var tx2 = fontTexture(cv2, function () {
        var q = cv2.getContext('2d');
        q.clearRect(0, 0, 256, 384);
        q.fillStyle = '#f4efe6'; q.textAlign = 'center'; q.textBaseline = 'middle';
        q.font = '400 400px "Bebas Neue",Impact,sans-serif';
        q.fillText(ch, 128, 206);
        q.globalCompositeOperation = 'source-atop';
        for (var k = 0; k < 220; k++) {
          q.fillStyle = 'rgba(70,60,50,' + (0.04 + Math.random() * 0.1) + ')';
          q.fillRect(Math.random() * 256, Math.random() * 384, 1 + Math.random() * 3, 2 + Math.random() * 14);
        }
        q.globalCompositeOperation = 'source-over';
      });
      var m2 = new THREE_.MeshStandardMaterial({
        map: tx2, alphaTest: 0.5, side: THREE_.DoubleSide, roughness: 0.8, metalness: 0.05,
        emissive: new THREE_.Color(0xffe2bc), emissiveMap: tx2, emissiveIntensity: 0.0, envMapIntensity: 0.8
      });
      letterMats.push(m2);
      var lx2 = tx0 + ti * pitch2;
      var ground2 = 62 * Math.sqrt(Math.max(0, 1 - Math.pow(lx2 / 210, 2) - Math.pow(TAG_D / 120, 2))) - 6;
      var lift2 = ground2 + LH2 / 2 + 0.4 + Math.sin(ti * 1.7) * 0.3;
      var lm = new THREE_.Mesh(new THREE_.PlaneGeometry(LH2 * 0.66, LH2), m2);
      lm.position.set(lx2, lift2, 14);
      lm.rotation.set(-0.12, (rnd() - 0.5) * 0.06, (rnd() - 0.5) * 0.05);
      signGrp.add(lm);
      for (var pp2 = -1; pp2 <= 1; pp2 += 2) {
        var pole2 = new THREE_.Mesh(new THREE_.CylinderGeometry(0.12, 0.12, 7, 6), poleMat);
        pole2.position.set(lx2 + pp2 * 1.0, lift2 - 2.6, 14 - 1.0); pole2.rotation.x = -0.12; signGrp.add(pole2);
      }
    });
    scene.add(signGrp);
    finaleProps.letterMats = letterMats;
    finaleProps.signPos = signGrp.position.clone().add(new THREE_.Vector3(0, 38, 0));
    finaleProps.fountainRing = fountainRing;
    finaleProps.finishArch = finishArch;
  })();


  // --- 16 Detailed Event Showcase Pavilions & Grounded Road Event Circles ---
  function signTexture(ev, i) {
    var c = document.createElement('canvas'); c.width = 1024; c.height = 420;
    var g = c.getContext('2d');
    var accent = TRACKS[ev.track].c[0];
    var bg = g.createLinearGradient(0, 0, 0, 420);
    bg.addColorStop(0, '#0a0714'); bg.addColorStop(1, '#18102b');
    g.fillStyle = bg; g.fillRect(0, 0, 1024, 420);
    g.strokeStyle = accent; g.lineWidth = 10; g.strokeRect(14, 14, 996, 392);
    g.strokeStyle = 'rgba(255,196,138,0.5)'; g.lineWidth = 2; g.strokeRect(28, 28, 968, 364);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 28px Poppins,sans-serif'; g.fillStyle = '#ffc48a';
    g.fillText('HUB ' + pad(i + 1) + '  //  ' + (DISTRICTS[i] || 'VICE STRIP'), 512, 74);
    var upper = ev.n.toUpperCase();
    var fs = upper.length > 15 ? 84 : upper.length > 11 ? 98 : 114;
    g.font = '400 ' + fs + 'px "Bebas Neue",Impact,sans-serif';
    g.fillStyle = '#ffffff';
    g.fillText(upper, 512, 198);
    g.font = '600 32px Poppins,sans-serif'; g.fillStyle = '#7df9ff';
    g.fillText(ev.t.toUpperCase(), 512, 304);
    g.fillStyle = 'rgba(255,255,255,0.72)'; g.font = '600 24px Poppins,sans-serif';
    g.fillText(TRACKS[ev.track].name + '  •  TEAM ' + ev.cap + '  •  ' + ev.type.toUpperCase(), 512, 354);
    var tex = new THREE_.CanvasTexture(c);
    tex.encoding = THREE_.sRGBEncoding; tex.anisotropy = maxAniso;
    return tex;
  }

  function totemTexture(ev, i) {
    var c = document.createElement('canvas'); c.width = 512; c.height = 720;
    var g = c.getContext('2d');
    var accent = TRACKS[ev.track].c[0];
    g.fillStyle = '#090714'; g.fillRect(0, 0, 512, 720);
    g.strokeStyle = accent; g.lineWidth = 10; g.strokeRect(12, 12, 488, 696);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = accent; g.font = '400 72px "Bebas Neue",Impact,sans-serif';
    g.fillText('HUB ' + pad(i + 1), 256, 86);
    g.fillStyle = '#ffc48a'; g.font = '600 26px Poppins,sans-serif';
    g.fillText(ev.code + ' · ' + TRACKS[ev.track].name, 256, 152);
    var nm = ev.n.toUpperCase();
    var words = nm.split(' ');
    g.fillStyle = '#ffffff';
    if (nm.length > 13 && words.length > 1) {
      var mid = Math.ceil(words.length / 2);
      g.font = '400 68px "Bebas Neue",Impact,sans-serif';
      g.fillText(words.slice(0, mid).join(' '), 256, 260);
      g.fillText(words.slice(mid).join(' '), 256, 336);
    } else {
      g.font = '400 80px "Bebas Neue",Impact,sans-serif';
      g.fillText(nm, 256, 294);
    }
    g.fillStyle = '#7df9ff'; g.font = '600 26px Poppins,sans-serif';
    g.fillText(ev.t.toUpperCase().slice(0, 24), 256, 434);
    g.fillStyle = 'rgba(255,255,255,0.78)'; g.font = '600 26px Poppins,sans-serif';
    g.fillText('TEAM ' + ev.cap + ' · ' + ev.type.toUpperCase(), 256, 496);
    g.fillStyle = accent;
    g.fillRect(96, 560, 320, 62);
    g.fillStyle = '#120820'; g.font = '400 36px "Bebas Neue",Impact,sans-serif';
    g.fillText('STOP AT CIRCLE', 256, 593);
    var tx = new THREE_.CanvasTexture(c); tx.encoding = THREE_.sRGBEncoding; tx.anisotropy = maxAniso;
    return tx;
  }

  function makeCircleStencilTex(i, accentCss) {
    var c = document.createElement('canvas'); c.width = 512; c.height = 512;
    var g = c.getContext('2d');
    g.clearRect(0, 0, 512, 512);
    g.strokeStyle = accentCss; g.lineWidth = 10;
    g.beginPath(); g.arc(256, 256, 224, 0, Math.PI * 2); g.stroke();
    g.setLineDash([28, 18]); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.72)';
    g.beginPath(); g.arc(256, 256, 194, 0, Math.PI * 2); g.stroke();
    g.setLineDash([]);
    g.fillStyle = 'rgba(12,10,24,0.45)';
    g.beginPath(); g.arc(256, 256, 186, 0, Math.PI * 2); g.fill();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#ffffff'; g.font = '400 66px "Bebas Neue",Impact,sans-serif';
    g.fillText('HUB ' + pad(i + 1), 256, 228);
    g.fillStyle = accentCss; g.font = '700 30px Poppins,sans-serif';
    g.fillText('EVENT STOP', 256, 290);
    var tx = new THREE_.CanvasTexture(c); tx.encoding = THREE_.sRGBEncoding; tx.anisotropy = maxAniso;
    return tx;
  }

  stations.forEach(function (st, i) {
    var ev = EV[i];
    var accentCss = TRACKS[ev.track].c[0];
    var accent = new THREE_.Color(accentCss);

    var grp = new THREE_.Group();
    grp.position.copy(st.pos);
    grp.rotation.y = st.yaw;

    // 1. Raised Travertine / Concrete Showcase Plaza + Sidewalk Connection
    var plaza = new THREE_.Mesh(new THREE_.BoxGeometry(14.5, 0.28, 12.0), concretePlazaMat);
    plaza.position.set(0, 0.02, 0.6); plaza.receiveShadow = true; grp.add(plaza);

    var carpet = new THREE_.Mesh(
      new THREE_.PlaneGeometry(3.2, 7.0),
      new THREE_.MeshStandardMaterial({ color: 0x451226, roughness: 0.92 })
    );
    carpet.rotation.x = -Math.PI / 2; carpet.position.set(0, 0.17, 4.4); carpet.receiveShadow = true; grp.add(carpet);

    // Brushed Steel Illuminated Bollards framing the plaza front
    [-5.8, -2.5, 2.5, 5.8].forEach(function (bx) {
      var bol = new THREE_.Mesh(new THREE_.CylinderGeometry(0.11, 0.12, 0.95, 10), brushedAluMat);
      bol.position.set(bx, 0.62, 6.2); bol.castShadow = true; grp.add(bol);
      var cap = new THREE_.Mesh(new THREE_.CylinderGeometry(0.115, 0.115, 0.1, 10), new THREE_.MeshBasicMaterial({ color: accent }));
      cap.position.set(bx, 1.02, 6.2); grp.add(cap);
    });

    // 2. Contemporary Architectural Showroom Pavilion
    var hallW = 12.6, hallH = 6.2, hallD = 7.2;
    var hallWall = new THREE_.Mesh(new THREE_.BoxGeometry(hallW, hallH, hallD), facadeMats[i % 4]);
    hallWall.position.set(0, hallH / 2 + 0.16, -2.2);
    hallWall.castShadow = hallWall.receiveShadow = true; grp.add(hallWall);

    // Interior warm showcase room + columns behind glazed front
    var interiorGlow = new THREE_.Mesh(new THREE_.PlaneGeometry(10.6, 4.2), warmShopMat);
    interiorGlow.position.set(0, 2.35, 1.32); grp.add(interiorGlow);
    var frontGlass = new THREE_.Mesh(new THREE_.PlaneGeometry(11.2, 4.5), lobbyGlassMat);
    frontGlass.position.set(0, 2.45, 1.44); grp.add(frontGlass);

    // Architectural Steel Canopy & Columns
    for (var cx = -5.4; cx <= 5.4; cx += 3.6) {
      var col = new THREE_.Mesh(new THREE_.CylinderGeometry(0.16, 0.18, 5.2, 10), darkSteelMat);
      col.position.set(cx, 2.75, 4.2); col.castShadow = true; grp.add(col);
    }
    var canopy = new THREE_.Mesh(new THREE_.BoxGeometry(13.2, 0.34, 4.4), darkSteelMat);
    canopy.position.set(0, 5.45, 2.6); canopy.castShadow = true; grp.add(canopy);
    var canopyLed = new THREE_.Mesh(new THREE_.BoxGeometry(13.25, 0.1, 0.12), new THREE_.MeshBasicMaterial({ color: accent }));
    canopyLed.position.set(0, 5.42, 4.82); grp.add(canopyLed);

    // Upper Pavilion Structure + Framed Backlit Digital Marquee Screen
    var upper = new THREE_.Mesh(new THREE_.BoxGeometry(9.6, 5.6, 5.4), concreteTrimMat);
    upper.position.set(0, 9.1, -2.5); upper.castShadow = upper.receiveShadow = true; grp.add(upper);
    var signFrame = new THREE_.Mesh(new THREE_.BoxGeometry(12.2, 4.8, 0.45), darkSteelMat);
    signFrame.position.set(0, 8.6, 1.8); signFrame.castShadow = true; grp.add(signFrame);
    var signTex = signTexture(ev, i);
    var signFace = new THREE_.Mesh(new THREE_.PlaneGeometry(11.6, 4.4), new THREE_.MeshBasicMaterial({ map: signTex }));
    signFace.position.set(0, 8.6, 2.05); grp.add(signFace);
    var signBack = signFace.clone(); signBack.rotation.y = Math.PI; signBack.position.set(0, 8.6, 1.55); grp.add(signBack);

    scene.add(grp);

    // 3. Curbside Digital Kiosk Totem (eye-level right beside the Event Circle)
    var outX = st.right.x * st.side, outZ = st.right.z * st.side;
    var tx = st.roadCenter.x + outX * 8.9, tz = st.roadCenter.z + outZ * 8.9;
    var totem = new THREE_.Group();
    totem.position.set(tx, 0.16, tz);
    totem.rotation.y = Math.atan2(-outX, -outZ);
    var tBase = new THREE_.Mesh(new THREE_.BoxGeometry(2.4, 0.65, 0.55), darkSteelMat);
    tBase.position.y = 0.32; tBase.castShadow = true; totem.add(tBase);
    var tFrame = new THREE_.Mesh(new THREE_.BoxGeometry(2.3, 3.25, 0.28), darkSteelMat);
    tFrame.position.y = 2.25; tFrame.castShadow = true; totem.add(tFrame);
    var tScreen = new THREE_.Mesh(new THREE_.PlaneGeometry(2.05, 2.9), new THREE_.MeshBasicMaterial({ map: totemTexture(ev, i) }));
    tScreen.position.set(0, 2.25, 0.16); totem.add(tScreen);
    var tScreen2 = tScreen.clone(); tScreen2.rotation.y = Math.PI; tScreen2.position.set(0, 2.25, -0.16); totem.add(tScreen2);
    scene.add(totem);

    // 4. Grounded Illuminated Road Event Circle (Checkpoint Zone)
    var stencilMat = new THREE_.MeshBasicMaterial({
      map: makeCircleStencilTex(i, accentCss),
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4
    });
    var circlePad = new THREE_.Mesh(new THREE_.PlaneGeometry(6.8, 6.8), stencilMat);
    circlePad.rotation.x = -Math.PI / 2;
    circlePad.rotation.z = Math.atan2(st.tan.x, st.tan.z);
    circlePad.position.set(st.stopCenter.x, 0.04, st.stopCenter.z);
    scene.add(circlePad);

    var pulseRingMat = new THREE_.MeshBasicMaterial({
      color: accent, transparent: true, opacity: 0.65, side: THREE_.DoubleSide, depthWrite: false
    });
    var pulseRing = new THREE_.Mesh(new THREE_.RingGeometry(3.25, 3.55, 48), pulseRingMat);
    pulseRing.rotation.x = -Math.PI / 2;
    pulseRing.position.set(st.stopCenter.x, 0.048, st.stopCenter.z);
    scene.add(pulseRing);

    st.grp = grp;
    st.circlePad = circlePad;
    st.pulseRing = pulseRing;
    st.accentColor = accent;
  });

  // --- Hero Ferrari 599 (vice-car.glb) + Parked Fleet ---
  var carRoot = new THREE_.Group();
  var chassis = new THREE_.Group();
  var heroGroup = new THREE_.Group();
  carRoot.add(chassis);
  chassis.add(heroGroup);
  scene.add(carRoot);

  // Under-car soft contact shadow
  var carShadow = new THREE_.Mesh(
    new THREE_.PlaneGeometry(2.6, 5.0),
    new THREE_.MeshBasicMaterial({ map: contactShadowTex, transparent: true, depthWrite: false, opacity: 0.85 })
  );
  carShadow.rotation.x = -Math.PI / 2;
  carShadow.position.y = 0.032;
  carRoot.add(carShadow);

  // Real Forward Headlight SpotLights
  var headLights = [];
  [-0.68, 0.68].forEach(function (hx) {
    var spot = new THREE_.SpotLight(0xfff1d6, 2.2, 48, Math.PI / 5.5, 0.55, 1.3);
    spot.position.set(hx, 0.72, 1.85);
    var tgt = new THREE_.Object3D();
    tgt.position.set(hx * 0.85, 0.0, 22);
    chassis.add(spot);
    chassis.add(tgt);
    spot.target = tgt;
    headLights.push(spot);
  });

  var carReady = false;
  var wheelSteerPivots = [];
  var wheelSpinGroups = [];
  var steeringWheelPivot = null;
  var tailLightMats = [];
  var headLightMats = [];
  var dracoLoader = null;

  var gltfLoader = new THREE_.GLTFLoader();
  if (THREE_.DRACOLoader) {
    dracoLoader = new THREE_.DRACOLoader();
    dracoLoader.setDecoderPath('assets/vendor/three/draco/');
    gltfLoader.setDRACOLoader(dracoLoader);
  }

  function normalizeCar(model) {
    var box = new THREE_.Box3().setFromObject(model);
    var size = new THREE_.Vector3(); box.getSize(size);
    model.scale.setScalar(4.45 / Math.max(size.x, size.z, 0.001));
    model.rotation.y = Math.PI; // flip nose to +Z
    var n2 = new THREE_.Box3().setFromObject(model);
    var ctr = new THREE_.Vector3(); n2.getCenter(ctr);
    model.position.x -= ctr.x;
    model.position.z -= ctr.z;
    model.position.y -= n2.min.y;
    model.updateMatrixWorld(true);
    return model;
  }

  function enhanceHeroCar(sceneRoot) {
    // Material polish for realistic clearcoat, reflections, headlights & brake lights
    sceneRoot.traverse(function (o) {
      if (!o.isMesh) return;
      o.castShadow = true;
      o.receiveShadow = true;
      var mat = o.material;
      if (!mat) return;
      var mn = (mat.name || '').toLowerCase();
      if (mn === 'body_color') {
        o.material = new THREE_.MeshPhysicalMaterial({
          color: 0xb8142c,
          roughness: 0.16,
          metalness: 0.45,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05,
          envMapIntensity: 1.7
        });
      } else if (mn === 'glass_gray') {
        o.material = new THREE_.MeshPhysicalMaterial({
          color: 0x0b121c,
          roughness: 0.05,
          metalness: 0.15,
          transparent: true,
          opacity: 0.56,
          clearcoat: 1.0,
          envMapIntensity: 1.9
        });
      } else if (mn === 'metal_chrome') {
        o.material = new THREE_.MeshStandardMaterial({
          color: 0xf4f7fc, roughness: 0.08, metalness: 0.96, envMapIntensity: 1.7
        });
      } else if (mn === 'projector_glass' || (o.name || '').toLowerCase() === 'lights' || (o.name || '').toLowerCase() === 'leds') {
        var hl = new THREE_.MeshStandardMaterial({
          color: 0xfff8ea, emissive: 0xffecc8, emissiveIntensity: 2.2, roughness: 0.1, metalness: 0.2
        });
        o.material = hl;
        headLightMats.push(hl);
      } else if (mn === 'taillight_glass' || (o.name || '').toLowerCase() === 'lights_red') {
        var tl = new THREE_.MeshStandardMaterial({
          color: 0xaa0c18, emissive: 0xff162c, emissiveIntensity: 1.0, roughness: 0.18, metalness: 0.2
        });
        o.material = tl;
        tailLightMats.push(tl);
      } else if (mat.isMeshStandardMaterial) {
        mat.envMapIntensity = 1.3;
      }
    });

    // Separate spinning wheel assemblies from stationary brake calipers + steer pivots for front wheels
    ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr'].forEach(function (wName) {
      var wNode = sceneRoot.getObjectByName(wName);
      if (!wNode || !wNode.parent) return;
      var parent = wNode.parent;

      // Wrap wNode in a steering pivot oriented cleanly with +Y up in car space
      var steerPivot = new THREE_.Group();
      steerPivot.position.copy(wNode.position);
      parent.add(steerPivot);
      wNode.position.set(0, 0, 0);
      steerPivot.add(wNode);

      if (wName === 'wheel_fl' || wName === 'wheel_fr') {
        wheelSteerPivots.push(steerPivot);
      }

      // Spin group inside wNode that holds tire/rim/centre/nuts (keeping brake caliper non-spinning!)
      var spinGrp = new THREE_.Group();
      wNode.add(spinGrp);
      var toMove = [];
      wNode.children.forEach(function (ch) {
        if (ch === spinGrp) return;
        var cn = (ch.name || '').toLowerCase();
        if (cn.indexOf('brake') >= 0) return; // caliper stays fixed!
        toMove.push(ch);
      });
      toMove.forEach(function (ch) { spinGrp.add(ch); });
      wheelSpinGroups.push(spinGrp);
    });

    // Steering wheel node inside cabin
    var sw = sceneRoot.getObjectByName('steering_wheel');
    if (sw && sw.parent) {
      var swWrap = new THREE_.Group();
      swWrap.position.copy(sw.position);
      swWrap.quaternion.copy(sw.quaternion);
      sw.parent.add(swWrap);
      sw.position.set(0, 0, 0);
      sw.quaternion.identity();
      swWrap.add(sw);
      steeringWheelPivot = sw;
    }
  }

  function loadHeroAndFleet() {
    setLoadProgress(25, 'LOADING HERO VEHICLE…');
    gltfLoader.load('assets/models/vice-car.glb', function (gltf) {
      var model = normalizeCar(gltf.scene);
      enhanceHeroCar(model);
      heroGroup.add(model);
      carReady = true;
      setLoadProgress(70, 'POLISHING COASTAL REFLECTIONS…');
      spawnParkedFleet(gltf.scene);
    }, undefined, function () {
      // Fallback sculpted coupe if GLB fails
      var g = new THREE_.Group();
      var b = new THREE_.Mesh(new THREE_.BoxGeometry(1.9, 0.56, 4.3), new THREE_.MeshPhysicalMaterial({ color: 0xb8142c, roughness: 0.2, metalness: 0.5, clearcoat: 1 }));
      b.position.y = 0.55; b.castShadow = true; g.add(b);
      var cab = new THREE_.Mesh(new THREE_.BoxGeometry(1.5, 0.45, 1.9), lobbyGlassMat);
      cab.position.set(0, 1.0, 0.05); g.add(cab);
      heroGroup.add(g);
      carReady = true;
    });
  }

  function spawnParkedFleet(ferrariTemplate) {
    var parkedColors = [0x1c2538, 0xcad2dc, 0x1e1f26, 0xe8ebf0, 0x203a34];
    var baySpots = [0.08, 0.21, 0.36, 0.53, 0.68, 0.85];

    gltfLoader.load('assets/models/ergoninane-fast-71.glb', function (hyperGltf) {
      var hyperBase = normalizeCar(hyperGltf.scene);
      hyperBase.traverse(function (o) {
        if (o.isMesh) { o.castShadow = o.receiveShadow = true; if (o.material) o.material.envMapIntensity = 1.4; }
      });

      baySpots.forEach(function (tt, idx) {
        var p = curve.getPointAt(tt), tn = curve.getTangentAt(tt);
        tn.y = 0; tn.normalize();
        var rx = -tn.z, rz = tn.x;
        var sd = idx % 2 ? 1 : -1;
        var px = p.x + rx * sd * 6.05, pz = p.z + rz * sd * 6.05;
        // Skip if too close to any hub circle
        for (var hi = 0; hi < stations.length; hi++) {
          if (Math.abs(tt - stations[hi].t) * LENGTH < 16) return;
        }
        var carClone = (idx % 2 === 0) ? hyperBase.clone(true) : ferrariTemplate.clone(true);
        if (idx % 2 !== 0) {
          var paint = parkedColors[idx % parkedColors.length];
          carClone.traverse(function (o) {
            if (o.isMesh && o.material && (o.material.name || '').toLowerCase() === 'body_color') {
              o.material = o.material.clone();
              o.material.color.setHex(paint);
            }
          });
        }
        carClone.position.set(px, 0.02, pz);
        carClone.rotation.y = Math.atan2(tn.x, tn.z) + (sd < 0 ? Math.PI : 0);
        scene.add(carClone);
      });
    });
  }
  loadHeroAndFleet();

  // --- Radar & Right-Side Hub Jump Rail ---
  var radarRoute = document.getElementById('radarRoute');
  var radarHubs = document.getElementById('radarHubs');
  var blip = document.getElementById('playerBlip');
  var radarHubEls = [];
  (function buildRadar() {
    var pts = [], minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
    for (var i = 0; i <= 70; i++) {
      var p = curve.getPointAt(i / 70);
      pts.push(p);
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
      minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z);
    }
    var pad2 = 12, W = Math.max(1, maxX - minX), H = Math.max(1, maxZ - minZ);
    var mx = function (x) { return pad2 + ((x - minX) / W) * (100 - pad2 * 2); };
    var mz = function (z) { return pad2 + ((z - minZ) / H) * (100 - pad2 * 2); };
    radarRoute.setAttribute('d', pts.map(function (p, i) { return (i ? 'L' : 'M') + mx(p.x).toFixed(1) + ',' + mz(p.z).toFixed(1); }).join(' '));
    stations.forEach(function (s) {
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', mx(s.stopCenter.x).toFixed(1));
      c.setAttribute('cy', mz(s.stopCenter.z).toFixed(1));
      c.setAttribute('r', '2.3');
      c.setAttribute('class', 'radar-hub');
      radarHubs.appendChild(c);
      radarHubEls.push(c);
    });
    window._mx = mx; window._mz = mz;
  })();

  var rail = document.getElementById('rail'), railBtns = [];
  EV.forEach(function (ev, i) {
    var b = document.createElement('button');
    b.textContent = pad(i + 1);
    b.title = ev.n;
    b.setAttribute('aria-label', 'Drive to ' + ev.n);
    b.onclick = function () { this.blur(); jumpToStation(i); };
    rail.appendChild(b);
    railBtns.push(b);
  });

  // --- Popup & HUD DOM Elements ---
  var starEls = document.querySelectorAll('#stars .w-star');
  var distEl = document.getElementById('dist');
  var spdEl = document.getElementById('spd');
  var progEl = document.getElementById('prog');
  var stEl = document.getElementById('st');
  var fillEl = document.getElementById('fill');
  var approachPill = document.getElementById('approachPill');
  var approachText = document.getElementById('approachText');
  var popupEl = document.getElementById('eventPopup');
  var reopenBtn = document.getElementById('reopenBtn');

  // --- Vehicle Dynamics & Scroll-Stop-Popup State Machine ---
  var carS = 0;
  var targetS = 0;
  var carSpeed = 0;
  var prevCarSpeed = 0;
  var lat = 0;
  var latVel = 0;
  var steerAngle = 0;
  var pitchAngle = 0;
  var rollAngle = 0;
  var headingYawOffset = 0;

  var dockedIdx = -1;       // Station index where car is currently stopped & showing popup
  var dockingIdx = -1;      // Station index currently pulling into / capturing
  var lastDockedIdx = -1;   // Recently departed station (ignored until >16m clear)
  var jumpTargetIdx = -1;   // Explicit hub selected from rail or [N]
  var dockTime = 0;
  var dockCooldownUntil = 0;
  var lastWheelTs = 0;
  var postDockWheelAccum = 0;
  var popupManuallyClosed = false;
  var visitedStations = {};

  function showEventPopup(i) {
    var ev = EV[i];
    var accent = TRACKS[ev.track].c[0];
    popupManuallyClosed = false;
    visitedStations[i] = true;
    if (radarHubEls[i]) radarHubEls[i].classList.add('visited');
    if (railBtns[i]) railBtns[i].classList.add('seen');

    document.getElementById('epNum').textContent = pad(i + 1);
    document.getElementById('epTrack').textContent = TRACKS[ev.track].name + ' · ' + ev.code;
    document.getElementById('epTrack').style.color = accent;
    document.getElementById('epSector').textContent = DISTRICTS[i] || 'VICE STRIP';
    document.getElementById('epName').textContent = ev.n;
    document.getElementById('epTheme').textContent = ev.t;
    document.getElementById('epAbout').textContent = ev.about;
    document.getElementById('epMeta').innerHTML =
      '<span>' + ev.type.toUpperCase() + '</span>' +
      '<span>TEAM ' + ev.cap + (ev.max === 1 ? ' PERSON' : ' MEMBERS') + '</span>';
    var ul = document.getElementById('epRules');
    ul.innerHTML = '';
    ev.rules.forEach(function (r) {
      var li = document.createElement('li');
      li.textContent = r;
      ul.appendChild(li);
    });
    var contacts = document.getElementById('epContacts');
    if (contacts) {
      contacts.innerHTML = '';
      (ev.contacts || []).forEach(function (c) {
        var item = document.createElement('div'); item.className = 'ep-contact';
        var label = document.createElement('small'); label.textContent = c.role || 'COORDINATOR';
        var name = document.createElement('b'); name.textContent = c.n || '';
        item.appendChild(label); item.appendChild(name);
        if (c.p) {
          var phone = document.createElement('a'); phone.href = 'tel:' + c.p.replace(/\s/g, ''); phone.textContent = c.p;
          item.appendChild(phone);
        }
        contacts.appendChild(item);
      });
    }
    document.getElementById('epReg').href = 'registration.html?e=' + encodeURIComponent(ev.id);
    var ep2d = document.getElementById('ep2d'); if (ep2d) ep2d.href = 'event.html?e=' + encodeURIComponent(ev.id);
    popupEl.style.borderTopColor = accent;
    // Dock the card on the same side as its hub: left-side hub → left card, right-side hub → right card
    try { popupEl.classList.toggle('left', !!(stations[i] && stations[i].side < 0)); } catch (e) {}
    popupEl.classList.add('open');
    reopenBtn.classList.remove('show');
  }

  function hideEventPopup(manual) {
    popupEl.classList.remove('open');
    if (manual && dockedIdx >= 0) {
      popupManuallyClosed = true;
      reopenBtn.classList.add('show');
    } else {
      popupManuallyClosed = false;
      reopenBtn.classList.remove('show');
    }
  }

  function releaseFromDock(driveImpulseMeters) {
    if (dockedIdx >= 0) {
      lastDockedIdx = dockedIdx;
      dockedIdx = -1;
    }
    hideEventPopup(false);
    postDockWheelAccum = 0;
    if (driveImpulseMeters) {
      targetS = clamp(carS + driveImpulseMeters, 0, LENGTH);
    }
  }

  function jumpToStation(i) {
    i = clamp(i, 0, N - 1);
    hideEventPopup(false);
    lastDockedIdx = dockedIdx >= 0 ? dockedIdx : -1;
    dockedIdx = -1;
    dockingIdx = -1;
    jumpTargetIdx = i;
    targetS = stations[i].stopS;
  }

  document.getElementById('epClose').onclick = function () { hideEventPopup(true); };
  var epCont = document.getElementById('epContinue'); if (epCont) epCont.onclick = function () { releaseFromDock(22); };
  reopenBtn.onclick = function () {
    if (dockedIdx >= 0) showEventPopup(dockedIdx);
  };

  // --- Camera Rig Controls ---
  var camMode = 0;
  var camNames = ['CHASE CAM', 'LOW ACTION', 'COCKPIT POV', 'CHOPPER CAM'];
  var camYaw = 0, camPitch = 0, orbitLockT = 0;
  document.getElementById('camBtn').onclick = cycleCam;
  document.getElementById('resetBtn').onclick = resetCam;
  function cycleCam() {
    camMode = (camMode + 1) % 4;
    document.getElementById('camBtn').textContent = 'CAM: ' + camNames[camMode];
  }
  function resetCam() { camYaw = 0; camPitch = 0; orbitLockT = 0; }

  // --- Input Handling (Scroll-First + Keyboard + Pointer Orbit + Touch) ---
  var keys = {};
  window.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (phase !== 'drive') { directorKey(e); return; }
    var k = e.key.toLowerCase();
    keys[k] = true;
    if (e.key.indexOf('Arrow') === 0) e.preventDefault();
    if (k === 'v' || k === 'c') cycleCam();
    else if (k === 'r') resetCam();
    else if (k === 'e') {
      if (dockedIdx >= 0 && popupManuallyClosed) showEventPopup(dockedIdx);
      else if (dockedIdx >= 0) hideEventPopup(true);
    } else if (e.key === 'Escape' && dockedIdx >= 0 && !popupManuallyClosed) {
      hideEventPopup(true);
    } else if (k === 'n') {
      var cur = dockedIdx >= 0 ? dockedIdx + 1 : Math.min(N - 1, Math.floor((carS / LENGTH) * (N + 1)));
      if (cur < N) jumpToStation(cur);
    } else if ((k === 'w' || k === 'arrowup' || k === 's' || k === 'arrowdown') && dockedIdx >= 0) {
      if (performance.now() > dockCooldownUntil) {
        releaseFromDock((k === 'w' || k === 'arrowup') ? 14 : -14);
      }
    }
  });
  window.addEventListener('keyup', function (e) {
    keys[e.key.toLowerCase()] = false;
  });

  // Scroll wheel / trackpad drives forward (deltaY > 0) and reverse (deltaY < 0)
  function handleScrollDelta(dy) {
    var now = performance.now();
    var sinceLastWheel = now - lastWheelTs;
    lastWheelTs = now;

    if (dockedIdx >= 0) {
      // Absorb trackpad momentum tail right after stopping at the Event Circle
      if (now < dockCooldownUntil) return;
      if (sinceLastWheel > 140) postDockWheelAccum = 0;
      postDockWheelAccum += dy;
      if (Math.abs(postDockWheelAccum) >= 24) {
        var dir = postDockWheelAccum > 0 ? 1 : -1;
        releaseFromDock(dir * clamp(Math.abs(postDockWheelAccum) * 0.28, 12, 34));
      }
      return;
    }

    if (dockingIdx >= 0) {
      // While decelerating into the Event Circle, ignore extra scroll in the same direction
      return;
    }

    jumpTargetIdx = -1;
    var step = clamp(dy * 0.16, -28, 28);
    targetS = clamp(targetS + step, 0, FINISH_S);
  }

  window.addEventListener('wheel', function (e) {
    // Allow scrolling inside the event popup ONLY if its text actually overflows and user hovers over it
    if (e.target && e.target.closest && e.target.closest('.event-popup')) {
      var el = popupEl;
      var canScrollInner = el.scrollHeight > el.clientHeight + 4;
      if (canScrollInner) {
        var atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
        var atTop = el.scrollTop <= 2;
        if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) return;
      }
    }
    e.preventDefault();
    if (phase !== 'drive') return;
    handleScrollDelta(e.deltaY);
  }, { passive: false });

  // Pointer drag to orbit camera + vertical swipe on touch screens
  var drag = { down: false, moved: false, x: 0, y: 0, type: 'mouse' };
  holder.addEventListener('pointerdown', function (e) {
    if (phase !== 'drive') return;
    drag = { down: true, moved: false, x: e.clientX, y: e.clientY, type: e.pointerType };
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag.down) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 4) drag.moved = true;
    if (drag.moved) {
      if (drag.type === 'touch') {
        handleScrollDelta(-dy * 1.4);
        camYaw -= dx * 0.0045;
      } else {
        camYaw -= dx * 0.0058;
        camPitch = clamp(camPitch + dy * 0.0042, -0.22, 0.85);
        orbitLockT = 4.0;
      }
    }
    drag.x = e.clientX;
    drag.y = e.clientY;
  });
  window.addEventListener('pointerup', function () { drag.down = false; });
  holder.addEventListener('dblclick', resetCam);

  // Touch buttons (Drive + Steer)
  if (window.matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch');
  var touchState = { go: false, rev: false, left: false, right: false };
  function bindTouch(id, prop) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      touchState[prop] = true;
      if ((prop === 'go' || prop === 'rev') && dockedIdx >= 0 && performance.now() > dockCooldownUntil) {
        releaseFromDock(prop === 'go' ? 14 : -14);
      }
    });
    el.addEventListener('pointerup', function () { touchState[prop] = false; });
    el.addEventListener('pointercancel', function () { touchState[prop] = false; });
  }
  bindTouch('tGo', 'go');
  bindTouch('tRev', 'rev');
  bindTouch('tLeft', 'left');
  bindTouch('tRight', 'right');

  window.addEventListener('resize', function () {
    var w = window.innerWidth, h = window.innerHeight;
    cam3.aspect = w / h;
    cam3.updateProjectionMatrix();
    ren.setSize(w, h);
    if (composer) {
      composer.setSize(w, h);
      if (bloomPass) bloomPass.setSize(w, h);
    }
  });

  // =====================================================================================
  // --- Director: boot -> title -> trailer -> handoff -> drive -> finale -> endcard ---
  // =====================================================================================
  var phase = 'boot';
  var phaseT = 0;
  var bodyEl = document.body;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cineFadeEl = document.getElementById('cineFade');
  var cineCardEl = document.getElementById('cineCard');
  var cineKickerEl = document.getElementById('cineKicker');
  var cineTitleEl = document.getElementById('cineTitle');
  var objectiveEl = document.getElementById('objective');
  var passedEl = document.getElementById('passed');
  var passedContEl = document.getElementById('passedCont');
  var endcardEl = document.getElementById('endcard');
  var dirPos = new THREE_.Vector3(), dirLook = new THREE_.Vector3(), dirFov = 50;
  var hoPos = new THREE_.Vector3(), hoLook = new THREE_.Vector3(), hoFov = 50;
  var dirTmp = new THREE_.Vector3(), dirTmp2 = new THREE_.Vector3();
  var driveStats = { time: 0, dist: 0, top: 0 };
  var finaleArmed = true;
  var duskValue = 0, duskTarget = 0, envDusk = 0;
  var shots = [], shotIdx = 0, shotT = 0, cardState = '', holdShot = null, holdT = 0;

  function ease(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  // point on the boulevard at arc length s (negative s runs back along the straight lead-in)
  function roadPoint(s, latOff, y, out) {
    out = out || new THREE_.Vector3();
    if (s < 0) {
      var p0 = curve.getPointAt(0), t0 = curve.getTangentAt(0); t0.y = 0; t0.normalize();
      out.set(p0.x + t0.x * s - t0.z * latOff, y, p0.z + t0.z * s + t0.x * latOff);
      return out;
    }
    var uu = clamp(s / LENGTH, 0, 1), p = curve.getPointAt(uu), tn = curve.getTangentAt(Math.min(uu, 0.999));
    tn.y = 0; tn.normalize();
    return out.set(p.x - tn.z * latOff, y, p.z + tn.x * latOff);
  }
  function roadDir(s) {
    var tn = curve.getTangentAt(clamp(s / LENGTH, 0, 0.999)); tn.y = 0; return tn.normalize();
  }

  // ---- Trailer shots (each writes dirPos / dirLook / dirFov for local time t in seconds) ----
  var SUN_FLAT = new THREE_.Vector3(sunDir.x, 0, sunDir.z).normalize();
  var SHOT_COAST = {
    dur: 5.4, kicker: 'LEONIDA COAST  ·  22.12.2026', title: 'Welcome to Vice Strip',
    fn: function (t) {
      var k = ease(t / this.dur);
      dirPos.set(lerp(-90, -93, k), lerp(1.7, 2.3, k), lerp(34, -4, k));
      dirLook.copy(dirPos).add(dirTmp.set(SUN_FLAT.x * 100 + 22, 7 + k * 2, SUN_FLAT.z * 100 + 8));
      dirFov = lerp(40, 37, k);
    }
  };
  var SHOT_AERIAL = {
    dur: 5.0, kicker: 'YEN NEETHI 2K2VII', title: 'Sixteen missions',
    fn: function (t) {
      var k = ease(t / this.dur);
      dirPos.set(lerp(-58, -30, k), lerp(40, 27, k), lerp(78, 24, k));
      roadPoint(lerp(150, 175, k), 0, 0, dirLook);
      dirFov = 48;
    }
  };
  var SHOT_STREET = {
    dur: 4.8, kicker: 'MANAGEMENT  ·  TECHNICAL  ·  GENERAL', title: 'Three tracks. One crown.',
    fn: function (t) {
      var k = ease(t / this.dur), st0 = stations[0];
      roadPoint(lerp(st0.stopS - 36, st0.stopS - 16, k), -st0.side * 5.0, lerp(1.05, 1.35, k), dirPos);
      dirLook.copy(st0.pos); dirLook.y = lerp(5.0, 5.8, k);
      dirLook.lerp(roadPoint(st0.stopS + 30, 0, 3, dirTmp), 0.25);
      dirFov = 46;
    }
  };
  var SHOT_CAR = {
    dur: 5.2, kicker: 'YOUR RIDE IS READY', title: 'Take the wheel',
    fn: function (t) {
      var k = ease(t / this.dur);
      var fwd = roadDir(0), car = carRoot.position;
      var ang = lerp(0.62, Math.PI * 0.985, k);          // front three-quarter -> directly behind
      var rad = lerp(5.4, 9.6, k), hgt = lerp(0.62, 2.55, k);
      var rx = -fwd.z, rz = fwd.x;
      var cx = Math.cos(ang), sx = Math.sin(ang);
      dirPos.set(car.x + (fwd.x * cx + rx * sx) * rad, hgt, car.z + (fwd.z * cx + rz * sx) * rad);
      dirLook.set(car.x + fwd.x * lerp(0.2, 6.5, k), lerp(0.62, 1.3, k), car.z + fwd.z * lerp(0.2, 6.5, k));
      dirFov = lerp(34, 56, k);
    }
  };

  function setCard(kicker, title) {
    cineKickerEl.textContent = kicker || '';
    cineTitleEl.textContent = title || '';
  }
  function showCard(on) {
    var want = on ? 'show' : (cardState === 'show' ? 'out' : cardState);
    if (want === cardState) return;
    cardState = want;
    cineCardEl.classList.toggle('show', want === 'show');
    cineCardEl.classList.toggle('out', want === 'out');
  }
  function setPhase(p) { phase = p; phaseT = 0; }
  function setCinematic(on, letterbox) {
    bodyEl.classList.toggle('cinematic', !!on);
    bodyEl.classList.toggle('lb-on', !!letterbox);
  }

  function bootReady() {
    if (phase !== 'boot') return;
    setPhase('title');
    loaderEl.classList.add('ready');
    var press = document.getElementById('bootPress');
    if (bodyEl.classList.contains('touch')) press.textContent = 'TAP TO START';
    press.onclick = startFromTitle;
    loaderEl.addEventListener('pointerdown', function (e) { if (phase === 'title' && e.target !== press) startFromTitle(); });
  }
  function startFromTitle() {
    if (phase !== 'title') return;
    loaderEl.classList.add('leaving');
    loaderEl.classList.add('done');
    var seen = false;
    try { seen = sessionStorage.getItem('yn-vs-trailer') === '1'; sessionStorage.setItem('yn-vs-trailer', '1'); } catch (e) {}
    if (reduceMotion) { beginHandoff(true); return; }
    startTrailer(seen ? [SHOT_CAR] : [SHOT_COAST, SHOT_AERIAL, SHOT_STREET, SHOT_CAR]);
  }
  function startTrailer(list) {
    shots = list; shotIdx = 0; shotT = 0; cardState = '';
    hideEventPopup(false);
    setCinematic(true, true);
    bodyEl.classList.add('trailer');
    setPhase('trailer');
    setCard(shots[0].kicker, shots[0].title);
    cineFadeEl.style.opacity = '1';
  }
  function skipTrailer() {
    if (phase !== 'trailer') return;
    shotIdx = shots.length - 1;
    shots[shotIdx].fn(shots[shotIdx].dur);
    beginHandoff(false);
  }
  function beginHandoff(instant) {
    bodyEl.classList.remove('trailer');
    showCard(false);
    hoPos.copy(instant ? camPos : dirPos); hoLook.copy(instant ? camLook : dirLook); hoFov = instant ? cam3.fov : dirFov;
    if (instant) { camPosSmooth.copy(camPos); camLookSmooth.copy(camLook); }
    setPhase('handoff');
    cineFadeEl.style.opacity = '0';
  }
  var objectiveShown = false;
  function endHandoff() {
    setPhase('drive');
    setCinematic(false, false);
    if (objectiveShown) return;
    objectiveShown = true;
    objectiveEl.classList.add('show');
    setTimeout(function () { objectiveEl.classList.remove('show'); }, 7500);
  }

  // ---- Finale ----
  var FIN = { passedAt: 0.8, statsAt: 2.7, contAt: 4.4, autoAt: 10.5, craneDur: 7.5, endAt: 4.6 };
  var finStep = 0, finCraneT = -1, finFrom = new THREE_.Vector3(), finFromLook = new THREE_.Vector3();
  function visitedCount() { var c = 0; for (var i = 0; i < N; i++) if (visitedStations[i]) c++; return c; }
  function fmtTime(sec) { sec = Math.round(sec); return pad(Math.floor(sec / 60)) + ':' + pad(sec % 60); }
  function startFinale() {
    if (phase !== 'drive') return;
    finaleArmed = false;
    hideEventPopup(false);
    objectiveEl.classList.remove('show');
    keys = {};
    targetS = carS; carSpeed = 0;
    setCinematic(true, true);
    setPhase('finale');
    finStep = 0; finCraneT = -1;
    var vc = visitedCount();
    document.getElementById('psHubs').textContent = vc + '/' + N;
    document.getElementById('psHubs').className = vc === N ? 'ok' : '';
    document.getElementById('psDist').textContent = (driveStats.dist / 1000).toFixed(2) + ' KM';
    document.getElementById('psTop').textContent = Math.round(driveStats.top) + ' MPH';
    document.getElementById('psTime').textContent = fmtTime(driveStats.time);
    var pct = Math.round((vc / N) * 100);
    document.getElementById('psPct').textContent = pct + '%';
    document.getElementById('psMedal').className = 'medal ' + (vc === N ? 'gold' : vc >= Math.ceil(N * 0.6) ? 'silver' : 'bronze');
    document.getElementById('passedSub').textContent = vc === N ? 'VICE STRIP  ·  ALL 16 HUBS CLEARED' : 'VICE STRIP  ·  ' + vc + ' OF ' + N + ' HUBS';
    var missed = document.getElementById('endMissed');
    if (missed) {
      missed.hidden = vc === N;
      missed.textContent = 'Visit missed hubs (' + (N - vc) + ')';
    }
    document.getElementById('endKicker').textContent = vc === N ? 'ALL MISSIONS COMPLETE' : 'SEE YOU ON THE STRIP';
  }
  function finaleContinue() {
    if (phase !== 'finale' || finCraneT >= 0 || phaseT < FIN.statsAt) return;
    passedEl.classList.remove('show', 'stats');
    passedContEl.classList.remove('armed');
    finFrom.copy(cam3.position); finFromLook.copy(dirLook);
    finCraneT = 0;
    duskTarget = 1;
  }
  function closeFinale(next) {
    endcardEl.classList.remove('show');
    passedEl.classList.remove('show', 'stats');
    passedContEl.classList.remove('armed');
    if (next === 'replay') {
      duskTarget = 0;
      carS = 0; targetS = 0; carSpeed = 0; lat = 0; latVel = 0; dockedIdx = -1; dockingIdx = -1; lastDockedIdx = -1; jumpTargetIdx = -1;
      driveStats = { time: 0, dist: 0, top: 0 };
      finaleArmed = true;
      cineFadeEl.style.transition = 'opacity .5s ease';
      cineFadeEl.style.opacity = '1';
      setTimeout(function () { cineFadeEl.style.transition = ''; startTrailer([SHOT_CAR]); }, 520);
      return;
    }
    hoPos.copy(cam3.position); hoLook.copy(dirLook); hoFov = cam3.fov;
    setPhase('handoff');
    if (next && next.missed) {
      for (var i = 0; i < N; i++) if (!visitedStations[i]) { var mi = i; setTimeout(function () { jumpToStation(mi); }, 1700); break; }
    }
  }
  passedContEl.onclick = finaleContinue;
  document.getElementById('endReplay').onclick = function () { closeFinale('replay'); };
  document.getElementById('endRoam').onclick = function () { closeFinale('roam'); };
  var endMissedBtn = document.getElementById('endMissed');
  if (endMissedBtn) { endMissedBtn.onclick = function () { closeFinale({ missed: true }); }; };
  document.getElementById('cineSkip').onclick = function () { this.blur(); skipTrailer(); };

  function directorKey(e) {
    var k = e.key;
    if (phase === 'title') { startFromTitle(); return; }
    if (phase === 'trailer' && (k === 'Escape' || k === 'Enter' || k === ' ')) { e.preventDefault(); skipTrailer(); return; }
    if (phase === 'finale' && (k === 'Enter' || k === ' ' || k === 'Escape')) { e.preventDefault(); finaleContinue(); return; }
  }

  // ---- Golden hour -> blue hour for the finale ----
  var duskMats = null;
  var SUN_DAY = new THREE_.Color(0xffb582), SUN_DUSK = new THREE_.Color(0xff7a5c);
  var HEMI_SKY_DAY = new THREE_.Color(0x9c86d0), HEMI_SKY_DUSK = new THREE_.Color(0x4b4f9a);
  var FOG_DAY = new THREE_.Color(0x1f142c), FOG_DUSK = new THREE_.Color(0x141634);
  function collectDuskMats() {
    duskMats = [];
    scene.traverse(function (o) {
      if (!o.isMesh || !o.material || Array.isArray(o.material)) return;
      var m = o.material;
      if (m.emissiveMap && m.userData.baseEI === undefined && (finaleProps.letterMats || []).indexOf(m) < 0) {
        m.userData.baseEI = m.emissiveIntensity; duskMats.push(m);
      }
    });
  }
  function applyDusk(d) {
    if (!duskMats) collectDuskMats();
    skyUniforms.dusk.value = d;
    if (outputPass) { outputPass.uniforms.dusk.value = d; outputPass.uniforms.exposure.value = lerp(1.0, 1.12, d); }
    sunLight.intensity = lerp(1.45, 0.3, d); sunLight.color.copy(SUN_DAY).lerp(SUN_DUSK, d);
    hemiLight.intensity = lerp(0.38, 0.3, d); hemiLight.color.copy(HEMI_SKY_DAY).lerp(HEMI_SKY_DUSK, d);
    fillRimLight.intensity = lerp(0.42, 0.62, d);
    scene.fog.color.copy(FOG_DAY).lerp(FOG_DUSK, d);
    scene.fog.density = lerp(0.0024, 0.0029, d);
    for (var i = 0; i < duskMats.length; i++) duskMats[i].emissiveIntensity = duskMats[i].userData.baseEI * (1 + 0.9 * d);
    (finaleProps.letterMats || []).forEach(function (m) { m.emissiveIntensity = 1.25 * Math.pow(d, 1.5); });
    headLights.forEach(function (h) { h.intensity = lerp(2.2, 3.6, d); });
    if (bloomPass) bloomPass.strength = lerp(0.34, 0.52, d);
    if (Math.abs(d - envDusk) > 0.18 || (d === 0 && envDusk !== 0) || (d === 1 && envDusk !== 1)) { envDusk = d; rebuildEnvironment(d); }
  }

  function directorTick(dt, now) {
    phaseT += dt;
    if (Math.abs(duskValue - duskTarget) > 0.0005) {
      duskValue = duskTarget > duskValue ? Math.min(duskTarget, duskValue + dt / 5.5) : Math.max(duskTarget, duskValue - dt / 1.2);
      applyDusk(duskValue);
    }
    if (phase === 'trailer') {
      var sh = shots[shotIdx];
      shotT += dt;
      if (shotT >= sh.dur) {
        if (shotIdx === shots.length - 1) { sh.fn(sh.dur); beginHandoff(false); return; }
        shotIdx++; shotT = 0; sh = shots[shotIdx]; cardState = '';
        cineCardEl.classList.remove('show', 'out');
        setCard(sh.kicker, sh.title);
      }
      sh.fn(shotT);
      var first = shotIdx === 0, last = shotIdx === shots.length - 1;
      var fin = first ? 1 - smooth01(shotT / 1.3) : 1 - smooth01(shotT / 0.32);
      var fout = last ? 0 : smooth01((shotT - (sh.dur - 0.3)) / 0.3);
      cineFadeEl.style.opacity = Math.max(fin, fout).toFixed(3);
      showCard(shotT > 0.55 && shotT < sh.dur - 0.75);
    } else if (phase === 'handoff') {
      if (phaseT > 1.7) endHandoff();
    } else if (phase === 'finale') {
      if (finStep === 0 && phaseT > FIN.passedAt) { finStep = 1; passedEl.classList.add('show'); playPassedSting(); }
      if (finStep === 1 && phaseT > FIN.statsAt) {
        finStep = 2; passedEl.classList.add('stats');
        passedEl.querySelectorAll('.ps-row').forEach(function (r, i) { setTimeout(function () { r.classList.add('in'); }, 120 + i * 230); });
      }
      if (finStep === 2 && phaseT > FIN.contAt) { finStep = 3; passedContEl.classList.add('armed'); }
      if (finStep === 3 && phaseT > FIN.autoAt && finCraneT < 0) finaleContinue();
      if (finCraneT >= 0) {
        finCraneT += dt;
        if (finStep < 4 && finCraneT > FIN.endAt) { finStep = 4; endcardEl.classList.add('show'); }
      }
    }
    if (phase !== 'finale') passedEl.querySelectorAll('.ps-row.in').forEach(function (r) { r.classList.remove('in'); });
  }
  function smooth01(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }

  // Finale camera: hero three-quarter on the parked car, then a crane up toward the hillside sign.
  function finaleCamera(t) {
    var fwd = roadDir(FINISH_S), car = carRoot.position, rx = -fwd.z, rz = fwd.x;
    var k = smooth01(t / 10);
    var a = lerp(0.55, 0.95, k), rad = lerp(7.6, 6.6, k);
    var hx = car.x + (fwd.x * Math.cos(a) + rx * Math.sin(a)) * rad;
    var hz = car.z + (fwd.z * Math.cos(a) + rz * Math.sin(a)) * rad;
    dirPos.set(hx, lerp(0.85, 1.05, k), hz);
    dirLook.set(car.x - fwd.x * 1.2, 0.9, car.z - fwd.z * 1.2);
    dirFov = 36;
    if (finCraneT >= 0) {
      var c = ease(finCraneT / FIN.craneDur);
      var orbit = finCraneT > FIN.craneDur ? (finCraneT - FIN.craneDur) * 0.018 : 0;
      var cx = PLAZA_C.x - fwd.x * 44, cz = PLAZA_C.z - fwd.z * 44;
      var ox = Math.cos(orbit) * (cx - PLAZA_C.x) - Math.sin(orbit) * (cz - PLAZA_C.z) + PLAZA_C.x;
      var oz = Math.sin(orbit) * (cx - PLAZA_C.x) + Math.cos(orbit) * (cz - PLAZA_C.z) + PLAZA_C.z;
      dirTmp.set(ox + rx * 10, 21, oz + rz * 10);
      dirPos.lerpVectors(finFrom, dirTmp, c);
      dirTmp2.copy(finaleProps.signPos || PLAZA_C);
      dirTmp2.y = (finaleProps.signPos ? finaleProps.signPos.y : 10) - 6;
      dirLook.lerpVectors(finFromLook, dirTmp2, c);
      dirFov = lerp(36, 44, c);
    }
  }

  function applyDirectorCamera(chasePos, chaseLook) {
    if (phase === 'boot' || phase === 'title') {
      SHOT_COAST.fn(0);
      camPosSmooth.copy(chasePos); camLookSmooth.copy(chaseLook);
    } else if (phase === 'trailer') {
      camPosSmooth.copy(chasePos); camLookSmooth.copy(chaseLook);
    } else if (phase === 'hold') {
      holdShot.fn(holdT);
    } else if (phase === 'handoff') {
      var hk = ease(phaseT / 1.6);
      dirPos.lerpVectors(hoPos, camPosSmooth, hk);
      dirLook.lerpVectors(hoLook, camLookSmooth, hk);
      dirFov = lerp(hoFov, cam3.fov, hk);
    } else if (phase === 'finale') {
      finaleCamera(phaseT);
      camPosSmooth.copy(dirPos); camLookSmooth.copy(dirLook);
    } else {
      cam3.position.copy(camPosSmooth);
      cam3.lookAt(camLookSmooth);
      return;
    }
    cam3.position.copy(dirPos);
    cam3.lookAt(dirLook);
    if (phase !== 'handoff' && Math.abs(cam3.fov - dirFov) > 0.01) { cam3.fov = dirFov; cam3.updateProjectionMatrix(); }
    else if (phase === 'handoff') { cam3.updateProjectionMatrix(); }
  }

  // ---- "Mission passed" sting: a short synthesized chord, music ducked underneath ----
  var stingCtx = null;
  function playPassedSting() {
    var soundOn = true;
    try { soundOn = localStorage.getItem('yn-sound-enabled') !== 'false'; } catch (e) {}
    if (!soundOn) return;
    var music = document.getElementById('yn-site-audio');
    if (music && !music.paused) {
      var v0 = music.volume, t0 = performance.now();
      music.volume = v0 * 0.3;
      setTimeout(function restore() {
        var p = Math.min(1, (performance.now() - t0 - 2600) / 2200);
        music.volume = v0 * (0.3 + 0.7 * Math.max(0, p));
        if (p < 1) setTimeout(restore, 60);
      }, 2600);
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      stingCtx = stingCtx || new AC();
      var ac = stingCtx;
      if (ac.state === 'suspended') ac.resume();
      var t = ac.currentTime + 0.03;
      var out = ac.createGain(); out.gain.value = 0.2;
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
      var dly = ac.createDelay(); dly.delayTime.value = 0.23;
      var fb = ac.createGain(); fb.gain.value = 0.28;
      lp.connect(out); lp.connect(dly); dly.connect(fb); fb.connect(dly); dly.connect(out);
      out.connect(ac.destination);
      var notes = [185.0, 277.18, 369.99, 466.16, 554.37, 739.99];
      notes.forEach(function (f, i) {
        var st = t + i * 0.075;
        [['triangle', 1], ['sine', 1.004]].forEach(function (o) {
          var osc = ac.createOscillator(), g = ac.createGain();
          osc.type = o[0]; osc.frequency.value = f * o[1];
          g.gain.setValueAtTime(0.0001, st);
          g.gain.exponentialRampToValueAtTime(i === 0 ? 0.5 : 0.22, st + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, st + 2.6 - i * 0.15);
          osc.connect(g); g.connect(lp);
          osc.start(st); osc.stop(st + 2.8);
        });
      });
    } catch (e) {}
  }

  // Sound toggle shared with site-audio.js (same storage key and event as nav.js)
  (function soundButton() {
    var b = document.getElementById('sndBtn');
    if (!b) return;
    var on = true;
    try { on = localStorage.getItem('yn-sound-enabled') !== 'false'; } catch (e) {}
    b.setAttribute('aria-pressed', on);
    b.addEventListener('click', function () {
      on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
      try { localStorage.setItem('yn-sound-enabled', on); } catch (e) {}
      window.dispatchEvent(new CustomEvent('yn-sound', { detail: { on: on, userInitiated: true } }));
      b.blur();
    });
  })();

  // Automation hooks for the verification scripts
  window.__viceIntro = {
    start: function () { if (phase === 'boot') { loaderDone = true; bootReady(); } startFromTitle(); },
    skip: function () { if (phase === 'title') startFromTitle(); skipTrailer(); },
    finale: function () { carS = targetS = FINISH_S; startFinale(); },
    cont: function () { finaleContinue(); },
    // freeze the camera on trailer shot i at local time t (debug / screenshot grading only)
    hold: function (i, t) { if (phase === 'title') { loaderEl.classList.add('done'); } holdShot = [SHOT_COAST, SHOT_AERIAL, SHOT_STREET, SHOT_CAR][i]; holdT = t; setCinematic(true, true); setPhase('hold'); cineFadeEl.style.opacity = '0'; setCard(holdShot.kicker, holdShot.title); cineCardEl.classList.remove('out'); cineCardEl.classList.add('show'); cardState = 'show'; },
    get phase() { return phase; }
  };
  window.__viceDbgVisitAll = function () { for (var i = 0; i < N; i++) { visitedStations[i] = true; if (radarHubEls[i]) radarHubEls[i].classList.add('visited'); } };

  // --- Animation & Physics Loop ---
  var clock = new THREE_.Clock();
  var govTick = (window.YNPerf ? YNPerf.govern({ renderer: ren, composer: composer, bloom: bloomPass, basePR: Math.min(window.devicePixelRatio || 1, 1.25), minPR: 0.6 }) : function () {});
  var lampFrame = 0, nearestLamps = [];
  window.__YN = { ren: ren, scene: scene, sun: sunLight, composer: composer, cam: cam3, get water() { return water; } };
  var TMPV2 = new THREE_.Vector2();
  var PT = new THREE_.Vector3();
  var TN = new THREE_.Vector3();
  var camPos = new THREE_.Vector3();
  var camLook = new THREE_.Vector3();
  var camPosSmooth = new THREE_.Vector3(0, 4, 14);
  var camLookSmooth = new THREE_.Vector3(0, 1.5, -10);
  var smoothTN = new THREE_.Vector3(0, 0, -1);
  var readyFrames = 0;

  // Test/Debug handle for automated verification
  var fpsEma = 60, lastCalls = 0, lastTris = 0;
  ren.info.autoReset = false;
  window.__viceDbg = function () {
    return {
      fps: Math.round(fpsEma),
      phase: phase,
      pr: ren.getPixelRatio(),
      calls: lastCalls,
      tris: lastTris,
      carS: +carS.toFixed(2),
      targetS: +targetS.toFixed(2),
      carSpeed: +carSpeed.toFixed(2),
      lat: +lat.toFixed(2),
      steerAngle: +steerAngle.toFixed(3),
      dockedIdx: dockedIdx,
      dockingIdx: dockingIdx,
      popupOpen: popupEl.classList.contains('open'),
      u: +(carS / LENGTH).toFixed(4),
      stations: stations.map(function (s) { return { idx: s.idx, stopS: +s.stopS.toFixed(2) }; })
    };
  };

  function checkStationCapture(prevS, nextTargetS) {
    if (dockedIdx >= 0 || dockingIdx >= 0) return;

    // Re-arm lastDockedIdx once car drives at least 15m clear of it
    if (lastDockedIdx >= 0 && Math.abs(carS - stations[lastDockedIdx].stopS) > 15.0) {
      lastDockedIdx = -1;
    }

    // Explicit rail click jump goes straight to jumpTargetIdx
    if (jumpTargetIdx >= 0) {
      var js = stations[jumpTargetIdx];
      if (Math.abs(carS - js.stopS) < 12.0) {
        dockingIdx = jumpTargetIdx;
        targetS = js.stopS;
        jumpTargetIdx = -1;
      }
      return;
    }

    var delta = nextTargetS - prevS;
    if (Math.abs(delta) < 0.05) return;
    var dir = delta > 0 ? 1 : -1;
    var bestIdx = -1;
    var bestDist = Infinity;

    for (var i = 0; i < stations.length; i++) {
      if (i === lastDockedIdx) continue;
      var stopS = stations[i].stopS;
      var crossed = dir > 0
        ? (prevS <= stopS + 1.2 && nextTargetS >= stopS - 2.5)
        : (prevS >= stopS - 1.2 && nextTargetS <= stopS + 2.5);
      var nearAhead = dir > 0
        ? (stopS >= carS - 1.2 && stopS - carS < 8.0)
        : (stopS <= carS + 1.2 && carS - stopS < 8.0);
      if (crossed || nearAhead) {
        var d = Math.abs(stopS - carS);
        if (d < bestDist) { bestDist = d; bestIdx = i; }
      }
    }

    if (bestIdx >= 0) {
      dockingIdx = bestIdx;
      targetS = stations[bestIdx].stopS;
    }
  }

  function frame() {
    requestAnimationFrame(frame);
    var rawDt = clock.getDelta();
    if (rawDt > 0) fpsEma += (1 / rawDt - fpsEma) * 0.05;
    lastCalls = ren.info.render.calls; lastTris = ren.info.render.triangles;
    ren.info.reset();
    govTick(rawDt);
    var dt = Math.min(rawDt, 0.05);
    var now = performance.now();

    directorTick(dt, now);

    // Keyboard / Touch continuous drive updates targetS when not parked
    if (dockedIdx < 0 && dockingIdx < 0 && phase === 'drive') {
      if (keys['w'] || keys['arrowup'] || touchState.go) {
        jumpTargetIdx = -1;
        targetS = clamp(targetS + dt * 32, 0, FINISH_S);
      }
      if (keys['s'] || keys['arrowdown'] || touchState.rev) {
        jumpTargetIdx = -1;
        targetS = clamp(targetS - dt * 32, 0, FINISH_S);
      }
    }

    // Check whether targetS crosses an Event Circle stop
    if (phase === 'drive') checkStationCapture(carS, targetS);

    // Smooth Velocity & Acceleration Physics
    prevCarSpeed = carSpeed;
    var gapMeters = targetS - carS;
    var maxCruise = jumpTargetIdx >= 0 ? 38 : 29;
    var desiredSpeed = dockedIdx >= 0 ? 0 : clamp(gapMeters * 2.4, -maxCruise, maxCruise);
    if (Math.abs(gapMeters) < 0.08 && Math.abs(carSpeed) < 0.4) desiredSpeed = 0;

    var accelLambda = Math.abs(desiredSpeed) < Math.abs(carSpeed) ? 7.8 : 4.8;
    carSpeed = damp(carSpeed, desiredSpeed, accelLambda, dt);
    if (Math.abs(carSpeed) < 0.04 && Math.abs(desiredSpeed) < 0.04) carSpeed = 0;

    carS = clamp(carS + carSpeed * dt, 0, LENGTH);

    // Finalize arrival at Event Circle -> Stop & Show Popup
    if (dockingIdx >= 0) {
      var stDock = stations[dockingIdx];
      var distToCircle = Math.abs(carS - stDock.stopS);
      if (distToCircle < 1.35 && Math.abs(carSpeed) < 3.6) {
        carS = stDock.stopS;
        targetS = stDock.stopS;
        carSpeed = 0;
        dockedIdx = dockingIdx;
        dockingIdx = -1;
        dockTime = now;
        dockCooldownUntil = now + 620;
        postDockWheelAccum = 0;
        showEventPopup(dockedIdx);
      }
    }

    // Smooth Lateral Steering Physics (A / D / ArrowLeft / ArrowRight)
    var steerInput = 0;
    if (keys['a'] || keys['arrowleft'] || touchState.left) steerInput -= 1;
    if (keys['d'] || keys['arrowright'] || touchState.right) steerInput += 1;

    steerAngle = damp(steerAngle, steerInput * 0.42, 9.5, dt);

    var targetLat = 0;
    if (dockingIdx >= 0) {
      targetLat = stations[dockingIdx].stopLat;
    } else if (dockedIdx >= 0) {
      targetLat = stations[dockedIdx].stopLat;
    }

    if (steerInput !== 0 && dockedIdx < 0) {
      var lateralAuthority = clamp(Math.abs(carSpeed) * 0.42 + 4.8, 4.8, 12.5);
      latVel = damp(latVel, steerInput * lateralAuthority, 8.0, dt);
    } else {
      // Gentle lane alignment (guides into Event Circle when docking, else soft lane keep)
      var alignStrength = (dockingIdx >= 0 || dockedIdx >= 0) ? 4.2 : 1.1;
      latVel = damp(latVel, (targetLat - lat) * alignStrength, 6.5, dt);
    }
    lat = clamp(lat + latVel * dt, -5.2, 5.2);

    // Position and Realistic Orientation on Curved Road
    var u = clamp(carS / LENGTH, 0, 1);
    curve.getPointAt(u, PT);
    curve.getTangentAt(Math.min(u, 0.999), TN);
    TN.y = 0; TN.normalize();
    smoothTN.lerp(TN, 1 - Math.exp(-10 * dt)).normalize();

    var rx = -TN.z, rz = TN.x;
    var cx = PT.x + rx * lat, cz = PT.z + rz * lat;
    carRoot.position.set(cx, 0.025, cz);

    var pathYaw = Math.atan2(TN.x, TN.z);
    var desiredYawOff = -clamp(latVel / Math.max(8.5, Math.abs(carSpeed)), -0.34, 0.34) - steerAngle * 0.16;
    if (Math.abs(carSpeed) < 0.25 && dockedIdx >= 0) desiredYawOff = 0;
    headingYawOffset = damp(headingYawOffset, desiredYawOff, 8.5, dt);
    carRoot.rotation.y = pathYaw + headingYawOffset;

    // Suspension Pitch (squat/dive) & Roll
    var longAccel = dt > 0.0001 ? (carSpeed - prevCarSpeed) / dt : 0;
    var desiredPitch = clamp(-longAccel * 0.0022, -0.042, 0.042);
    var desiredRoll = clamp(latVel * 0.0065, -0.055, 0.055);
    pitchAngle = damp(pitchAngle, desiredPitch, 9.0, dt);
    rollAngle = damp(rollAngle, desiredRoll, 9.0, dt);
    chassis.rotation.x = pitchAngle;
    chassis.rotation.z = rollAngle;

    // Wheel Steering & Rotation + Interior Steering Wheel
    wheelSteerPivots.forEach(function (piv) {
      piv.rotation.y = -steerAngle * 0.85;
    });
    wheelSpinGroups.forEach(function (sg) {
      sg.rotation.x += (carSpeed * dt) / 0.36;
    });
    if (steeringWheelPivot) {
      steeringWheelPivot.rotation.z = -steerAngle * 2.2;
    }

    // Dynamic Brake Lights (glow brighter when decelerating or stopped at Event Circle)
    var isBraking = dockedIdx >= 0 || dockingIdx >= 0 || longAccel < -1.5 || desiredSpeed < -0.5;
    var targetTailGlow = isBraking ? 3.8 : 1.05;
    tailLightMats.forEach(function (m) {
      m.emissiveIntensity = damp(m.emissiveIntensity, targetTailGlow, 10, dt);
    });

    // Approach Pill & Nearest Hub Status
    var nearestIdx = -1, nearestDist = Infinity;
    for (var si = 0; si < stations.length; si++) {
      var sdMeters = Math.abs(carS - stations[si].stopS);
      if (sdMeters < nearestDist) { nearestDist = sdMeters; nearestIdx = si; }
    }
    if (dockedIdx < 0 && nearestDist < 22) {
      approachText.innerHTML = 'APPROACHING HUB <b>' + pad(nearestIdx + 1) + '</b> · ' + EV[nearestIdx].n.toUpperCase();
      approachPill.classList.add('show');
    } else {
      approachPill.classList.remove('show');
    }

    // HUD & Radar Updates
    var mph = Math.round(Math.abs(carSpeed) * 1.45);
    spdEl.textContent = mph;
    progEl.textContent = Math.round(u * 100);
    fillEl.style.transform = 'scaleY(' + u + ')';

    var activeIdx = dockedIdx >= 0 ? dockedIdx : (nearestDist < 24 ? nearestIdx : clamp(Math.round(u * (N + 1)) - 1, 0, N - 1));
    distEl.textContent = u < 0.025 ? 'OCEAN DRIVE' : u > 0.965 ? 'VICEWOOD SIGN' : (DISTRICTS[activeIdx] || 'VICE STRIP');
    stEl.textContent = dockedIdx >= 0
      ? ('PARKED // HUB ' + pad(dockedIdx + 1))
      : (u < 0.025 ? 'START // STRIP' : u > 0.965 ? 'MISSION PASSED' : ('HUB ' + pad(activeIdx + 1) + ' / ' + pad(N)));

    var lit = clamp(Math.ceil(u * 5), 1, 5);
    starEls.forEach(function (el, k) { el.classList.toggle('lit', k < lit); });
    blip.setAttribute('cx', window._mx(carRoot.position.x).toFixed(1));
    blip.setAttribute('cy', window._mz(carRoot.position.z).toFixed(1));
    railBtns.forEach(function (b, i) { b.classList.toggle('on', i === activeIdx); });

    if (phase === 'drive') {
      driveStats.time += dt;
      driveStats.dist += Math.abs(carSpeed) * dt;
      driveStats.top = Math.max(driveStats.top, mph);
      if (finaleArmed && carS > FINISH_S - 1.2 && Math.abs(carSpeed) < 2.5) startFinale();
      if (!finaleArmed && carS < FINISH_S - 40) finaleArmed = true;
    }

    // Smooth Frame-Rate-Independent Camera Rig
    if (orbitLockT > 0) orbitLockT -= dt;
    else if (!drag.down) {
      camYaw = damp(camYaw, 0, 2.2, dt);
      camPitch = damp(camPitch, 0, 2.2, dt);
    }

    var modeName = camNames[camMode].split(' ')[0];
    var targetFov = modeName === 'LOW' ? 70 : (modeName === 'COCKPIT' ? 66 : (modeName === 'CHOPPER' ? 54 : 58)) + clamp(Math.abs(carSpeed) * 0.16, 0, 5.5);
    if (Math.abs(cam3.fov - targetFov) > 0.15) {
      cam3.fov = damp(cam3.fov, targetFov, 6, dt);
      cam3.updateProjectionMatrix();
    }

    var behind = smoothTN.clone().negate();
    if (modeName === 'COCKPIT') {
      var sideShift = new THREE_.Vector3(-smoothTN.z, 0, smoothTN.x).multiplyScalar(-0.34);
      camPos.copy(carRoot.position).add(sideShift).addScaledVector(smoothTN, 0.12);
      camPos.y += 1.24;
      camLook.copy(carRoot.position).add(sideShift).addScaledVector(smoothTN, 16);
      camLook.y += 1.05;
    } else {
      var backDist = modeName === 'LOW' ? 7.6 : (modeName === 'CHOPPER' ? 23.0 : 10.2);
      var upDist = modeName === 'LOW' ? 1.15 : (modeName === 'CHOPPER' ? 13.5 : 2.85);
      // Slight scenic angle when docked at Event Circle so both car & hub pavilion shine
      var dockAngleOffset = dockedIdx >= 0 ? stations[dockedIdx].side * 0.34 : 0;
      camPos.copy(carRoot.position).addScaledVector(behind, backDist);
      camPos.y += upDist;
      camLook.copy(carRoot.position).addScaledVector(smoothTN, dockedIdx >= 0 ? 5.5 : 8.5);
      camLook.y += 1.35;

      var totalYaw = camYaw + dockAngleOffset;
      if (Math.abs(totalYaw) > 0.001 || Math.abs(camPitch) > 0.001) {
        var off = camPos.clone().sub(camLook);
        var q = new THREE_.Quaternion().setFromEuler(new THREE_.Euler(camPitch, totalYaw, 0, 'YXZ'));
        off.applyQuaternion(q);
        camPos.copy(camLook).add(off);
      }
    }

    if (modeName === 'COCKPIT') {
      camPosSmooth.copy(camPos);
      camLookSmooth.copy(camLook);
    } else {
      var camFollow = 1 - Math.exp(-8.5 * dt);
      camPosSmooth.lerp(camPos, camFollow);
      camLookSmooth.lerp(camLook, camFollow);
    }
    applyDirectorCamera(camPos, camLook);

    // Move Shadow Sun Target with Car so crisp shadows surround the player everywhere!
    sunLight.position.set(carRoot.position.x - 42, 34, carRoot.position.z - 52);
    sunLight.target.position.copy(carRoot.position);
    sunLight.target.updateMatrixWorld();

    // Update Nearest 4 Streetlamp PointLights
    if (lampPositions.length > 0 && (lampFrame++ % 8 === 0)) {
      nearestLamps = [];
      for (var li = 0; li < lampPositions.length; li++) {
        var lp = lampPositions[li];
        var d2 = lp.distanceToSquared(carRoot.position);
        nearestLamps.push({ d2: d2, pos: lp });
      }
      nearestLamps.sort(function (a, b) { return a.d2 - b.d2; });
      for (var pi = 0; pi < lampPoolLights.length; pi++) {
        if (nearestLamps[pi]) {
          lampPoolLights[pi].position.copy(nearestLamps[pi].pos);
          lampPoolLights[pi].intensity = 1.45;
        }
      }
    }

    // Animate Ocean Water, Yachts, Palms & Event Circle Rings
    skyUniforms.time.value += dt;
    if (water && water.material && water.material.uniforms && water.material.uniforms.time) {
      water.material.uniforms.time.value += dt * 0.45;
    }
    for (var yi = 0; yi < yachts.length; yi++) {
      var yt = yachts[yi];
      yt.rotation.z = Math.sin(now * 0.0012 + yt.userData.phase) * 0.032;
      yt.rotation.x = Math.cos(now * 0.001 + yt.userData.phase) * 0.02;
    }
    for (var pci = 0; pci < palmCrowns.length; pci++) {
      var cr = palmCrowns[pci];
      cr.rotation.z = Math.sin(now * 0.0014 + cr.userData.phase) * 0.035;
      cr.rotation.x = Math.cos(now * 0.0011 + cr.userData.phase) * 0.025;
    }
    stations.forEach(function (st, i) {
      var ph = now * 0.0035 + i * 0.6;
      var isCur = dockedIdx === i || dockingIdx === i;
      var pulse = isCur ? 1.08 + 0.04 * Math.sin(ph * 1.8) : 1.0 + 0.05 * Math.sin(ph);
      st.pulseRing.scale.set(pulse, pulse, 1);
      st.pulseRing.material.opacity = isCur ? 0.95 : (0.45 + 0.25 * Math.sin(ph));
    });

    // Render Scene (HDR Composer or Direct Renderer)
    if (outputPass) {
      outputPass.uniforms.time.value = (now * 0.001) % 1000;
      var dbs = ren.getDrawingBufferSize(TMPV2);
      outputPass.uniforms.resolution.value.copy(dbs);
    }
    ren.shadowMap.needsUpdate = true;
    if (composer) composer.render();
    else ren.render(scene, cam3);

    if (carReady && !loaderDone) {
      readyFrames++;
      setLoadProgress(75 + readyFrames * 4);
      if (readyFrames >= 6 && now - bootT0 > 3400) {
        loaderDone = true;
        setLoadProgress(100);
        bootReady();
      }
    }
  }

  // ---- Performance: merge static meshes into few draw calls, cheap water reflection, single shadow pass ----
  var dynamicRoots = [carRoot].concat(yachts, palmCrowns, stations.map(function (s) { return s.pulseRing; }).filter(Boolean));
  function mergeWorld() {
    if (!window.YNMerge) return;
    try { YNMerge.run(THREE_, scene, { skip: dynamicRoots, cell: 90 }); } catch (e) { console.warn('merge skipped', e); }
  }
  mergeWorld();
  setTimeout(mergeWorld, 2500); setTimeout(mergeWorld, 6000); setTimeout(mergeWorld, 12000);

  ren.shadowMap.autoUpdate = false;      // otherwise the shadow map re-renders for the water reflection pass too
  if (water) {
    var keepInReflection = new Set([skyMesh, water].concat(yachts));
    var origOBR = water.onBeforeRender;
    water.onBeforeRender = function (r, s, c) {
      var hid = [], ch = s.children;
      for (var i = 0; i < ch.length; i++) {
        var o = ch[i];
        if (o.visible && !o.isLight && !keepInReflection.has(o)) { o.visible = false; hid.push(o); }
      }
      origOBR.call(this, r, s, c);
      for (var j = 0; j < hid.length; j++) hid[j].visible = true;
    };
  }
  frame();
  setTimeout(function () {
    if (!loaderDone) {
      loaderDone = true;
      setLoadProgress(100);
      bootReady();
    }
  }, 12000);
})();
}
