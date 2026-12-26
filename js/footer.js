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

  const css = `
  #yn-footer{position:relative;z-index:5;overflow:hidden;padding:48px 0 0;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
    background:radial-gradient(60% 70% at 85% 0%,rgba(255,79,163,.22),transparent 70%),radial-gradient(50% 60% at 5% 100%,rgba(122,92,201,.3),transparent 70%),linear-gradient(180deg,#150e30,#0d0820)}
  #yn-footer::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#ff4fa3,#ff9a6e,#ffc48a);box-shadow:0 0 18px rgba(255,79,163,.7)}
  #yn-footer a{text-decoration:none;color:inherit}
  .ynf-big{margin-bottom:28px;text-align:center;white-space:nowrap;font:400 clamp(48px,11vw,150px)/.9 "Bebas Neue",Impact,"Arial Narrow",sans-serif;letter-spacing:.04em;
    color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.22);transform:skewX(-8deg);user-select:none}
  .ynf-year-suffix{color:#ff4fa3}
  .ynf-big .ynf-year-suffix{color:transparent;-webkit-text-stroke-color:rgba(255,79,163,.75)}
  .ynf-grid{width:min(1280px,94vw);margin:0 auto;display:grid;grid-template-columns:2.2fr .7fr;gap:40px;align-items:start}
  .ynf-brand{display:flex;align-items:center}
  .ynf-brand img{display:block;width:auto;height:72px;max-width:100%;object-fit:contain}
  .ynf-logos{display:flex;align-items:center;gap:22px;width:fit-content;max-width:100%}
  .ynf-logos img{display:block;object-fit:contain;filter:drop-shadow(0 0 12px rgba(255,255,255,.35))}
  .ynf-logos .ynf-yen{height:118px;width:auto;max-width:340px}
  .ynf-uni{margin-top:12px;font-size:15px;line-height:1.65;color:rgba(255,255,255,.85)}
  .ynf-tag{margin-top:16px;max-width:300px;font-size:16px;line-height:1.7;color:rgba(255,255,255,.75)}
  #yn-footer h5{margin-bottom:12px;font:400 22px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:.32em;color:#ff4fa3}
  .ynf-explore{justify-self:end}
  .ynf-links{list-style:none;display:grid;grid-template-columns:1fr;gap:7px}
  .ynf-links a{display:inline-block;font-size:16px;color:rgba(255,255,255,.8);transition:color .2s,transform .2s}
  .ynf-links a:hover{color:#ffc48a;transform:translateX(5px)}
  .ynf-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:18px}
  .ynf-btn{display:inline-flex;align-items:center;gap:10px;padding:10px 20px;font:600 15px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1b0f2e;
    background:linear-gradient(90deg,#ff4fa3,#ff9a6e,#ffc48a);clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);transition:filter .2s,transform .2s}
  .ynf-btn svg{width:18px;height:18px;flex:none}
  .ynf-btn:hover{filter:brightness(1.12) drop-shadow(0 0 8px rgba(255,79,163,.8));transform:translateY(-3px)}
  .ynf-bar{width:min(1280px,94vw);margin:36px auto 0;padding:16px 0 20px;border-top:1px solid rgba(255,255,255,.12);
    display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;font-size:14px;color:rgba(255,255,255,.6)}
  .ynf-bar-text{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px}
  .ynf-credit{color:rgba(255,196,138,.9);letter-spacing:.08em;white-space:nowrap}
  .ynf-top{display:flex;align-items:center;gap:10px;padding:8px 18px;background:none;border:1px solid rgba(255,255,255,.35);border-radius:2px;cursor:pointer;
    font:400 18px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:.2em;color:#fff;transition:border-color .2s,color .2s,background .2s}
  .ynf-top:hover{border-color:#ff4fa3;color:#ffc48a;background:rgba(255,79,163,.12)}
  .ynf-top svg{width:14px;height:14px}
  @media (max-width:780px){
    #yn-footer{padding-top:40px}
    .ynf-grid{grid-template-columns:1fr;gap:28px}
    .ynf-explore{justify-self:start}
    .ynf-logos .ynf-yen{height:96px;max-width:280px}
    .ynf-bar{flex-direction:column;align-items:flex-start}
  }`;

  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);
  if (!document.querySelector('link[href*="Bebas"]')) {
    const font = document.createElement("link"); font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"; document.head.appendChild(font);
  }

  const f = document.createElement("footer"); f.id = "yn-footer"; f.setAttribute("data-nofire", "");
  f.innerHTML = `
    <div class="ynf-big" aria-hidden="true">YEN NEETHI 2K2<span class="ynf-year-suffix">VII</span></div>
    <div class="ynf-grid">
      <div>
        <div class="ynf-logos"><img class="ynf-yen" src="/assets/images/yenepoya_logo_V.svg" alt="Yenepoya"></div>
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