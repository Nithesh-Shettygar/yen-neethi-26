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
    // footer is injected by js/footer.js — retry until it exists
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
