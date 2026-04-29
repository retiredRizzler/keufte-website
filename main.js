/* ======================================================================
   KEUFTÉ — main.js (rev. b)
   ====================================================================== */

(() => {
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  /* ---------------------------------------------------------------
     LANGUAGE
     --------------------------------------------------------------- */
  const STORAGE_LANG = "keufte:lang";
  const html = document.documentElement;

  function setLang(lang) {
    if (lang !== "en" && lang !== "fr") lang = "en";
    html.lang = lang;
    try { localStorage.setItem(STORAGE_LANG, lang); } catch {}
    $$("[data-lang-btn]").forEach(btn => {
      btn.setAttribute("aria-pressed", btn.dataset.langBtn === lang ? "true" : "false");
    });
  }

  function initLang() {
    let saved;
    try { saved = localStorage.getItem(STORAGE_LANG); } catch {}
    setLang(saved || html.lang || "en");
    $$("[data-lang-btn]").forEach(btn => {
      btn.addEventListener("click", () => setLang(btn.dataset.langBtn));
    });
  }

  /* ---------------------------------------------------------------
     SCROLL PROGRESS — fills the top line as you scroll
     --------------------------------------------------------------- */
  function initScrollProgress() {
    const bar = $(".scroll-progress");
    if (!bar) return;
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.setProperty("--scroll-progress", `${Math.min(100, Math.max(0, pct))}%`);
      raf = 0;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  /* ---------------------------------------------------------------
     NAV — sticky
     --------------------------------------------------------------- */
  function initNav() {
    const nav = $(".nav");
    if (!nav) return;
    const update = () => nav.classList.toggle("is-stuck", window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ---------------------------------------------------------------
     SCROLL REVEAL
     --------------------------------------------------------------- */
  let revealObserver = null;

  function initReveals() {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    observeReveals(document);
  }

  function observeReveals(root) {
    if (!revealObserver || !root || typeof root.querySelectorAll !== "function") return;
    root.querySelectorAll("[data-reveal]").forEach(el => revealObserver.observe(el));
  }

  // Force-show any data-reveal elements inside a root (for dynamically injected content)
  function revealAll(root) {
    if (!root || typeof root.querySelectorAll !== "function") return;
    root.querySelectorAll("[data-reveal]").forEach(el => el.classList.add("is-visible"));
  }

  /* ---------------------------------------------------------------
     LIVE OPEN STATUS
     --------------------------------------------------------------- */
  function getStatus(now = new Date()) {
    const day = now.getDay();
    const h = now.getHours();
    const m = now.getMinutes();
    const mins = h * 60 + m;
    const openMins = 11 * 60 + 30;
    const closeWeek = 3 * 60;
    const closeWknd = 4 * 60 + 30;

    if (mins < closeWknd) {
      const prevDay = (day + 6) % 7;
      const isPrevFriSat = prevDay === 5 || prevDay === 6;
      const prevClose = isPrevFriSat ? closeWknd : closeWeek;
      if (mins < prevClose) return { open: true, closesAt: prevClose };
      return { open: false };
    }

    if (mins >= openMins) {
      const close = (day === 5 || day === 6) ? (24 * 60 + closeWknd) : (24 * 60 + closeWeek);
      return { open: true, closesAt: close - 24 * 60 };
    }

    return { open: false };
  }

  function initStatus() {
    const tag = $(".hero-stage-tag");
    const hoursStatus = $("[data-hours-status]");
    const render = () => {
      const st = getStatus();
      const lang = html.lang || "en";
      if (tag) {
        tag.classList.toggle("is-closed", !st.open);
        const txtEn = st.open ? "open now · closes at 3am" : "closed · reopens at 11:30";
        const txtFr = st.open ? "ouvert · ferme à 3h" : "fermé · rouvre à 11:30";
        tag.innerHTML = `<span data-lang="en">${txtEn}</span><span data-lang="fr">${txtFr}</span>`;
      }
      if (hoursStatus) {
        hoursStatus.classList.toggle("is-closed", !st.open);
        const txtEn = st.open ? "open now" : "closed";
        const txtFr = st.open ? "ouvert" : "fermé";
        hoursStatus.innerHTML = `<span data-lang="en">${txtEn}</span><span data-lang="fr">${txtFr}</span>`;
      }
      // highlight current hours row
      const today = new Date().getDay();
      $$("[data-hours-row]").forEach(row => {
        const days = row.dataset.hoursRow.split(",").map(Number);
        row.classList.toggle("is-active", days.includes(today));
      });
    };
    render();
    setInterval(render, 30_000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
  }

  /* ---------------------------------------------------------------
     PRICE FORMAT — Belgian style
     --------------------------------------------------------------- */
  function priceHTML(price) {
    if (price == null) return `<span class="menu-row-price" style="color:var(--mute)"><span class="pnum">??</span><span class="pcur">€</span></span>`;
    const s = Number.isInteger(price) ? String(price) : price.toFixed(2).replace(".", ",");
    return `<span class="menu-row-price"><span class="pnum">${s}</span><span class="pcur">€</span></span>`;
  }

  /* ---------------------------------------------------------------
     MENU TEASER (home) — simple editorial list
     --------------------------------------------------------------- */
  function initMenuTeaser() {
    const list = $("[data-menu-teaser]");
    if (!list) return;
    const data = window.KEUFTE_MENU;
    if (!data) {
      list.innerHTML = '<p style="padding:24px;text-align:center;color:var(--mute)">Menu unavailable</p>';
      return;
    }
    const items = pickTeaser(data);
    const render = () => {
      const lang = html.lang || "en";
      list.innerHTML = items.map((it, i) => rowHTML(it, i, lang)).join("");
      revealAll(list);
    };
    render();
    new MutationObserver(render).observe(html, { attributes: true, attributeFilter: ["lang"] });
  }

  function pickTeaser(data) {
    const picks = [
      ["sandwiches", "sandwich-keufte"],
      ["sandwiches", "sandwich-mixte"],
      ["assiettes", "assiette-keufte"],
      ["soupes", "soupe-lentilles"],
      ["desserts", "baklava"]
    ];
    return picks.map(([cat, id]) => {
      const c = data.categories.find(c => c.id === cat);
      return c ? c.items.find(i => i.id === id) : null;
    }).filter(Boolean);
  }

  function rowHTML(item, i, lang) {
    const name = item.name[lang] || item.name.en;
    const desc = item.description && (item.description[lang] || item.description.en);
    const tags = [];
    if (item.hero) tags.push(`<span class="tag tag-hero">signature</span>`);
    if (item.vegan) tags.push(`<span class="tag tag-vegan">vegan</span>`);
    return `
      <div class="menu-row" data-reveal style="--rd:${i * 80}ms">
        <span class="menu-row-num">0${i + 1}</span>
        <div>
          <span class="menu-row-name">${name}</span>
          ${tags.length ? `<span class="menu-row-tags">${tags.join("")}</span>` : ""}
          ${desc ? `<div class="menu-row-desc">${desc}</div>` : ""}
        </div>
        ${priceHTML(item.price)}
      </div>`;
  }

  /* ---------------------------------------------------------------
     CARD HELPERS — shared by full-menu page
     --------------------------------------------------------------- */
  function cardItemHTML(item, lang) {
    const name = item.name[lang] || item.name.en;
    const desc = item.description && (item.description[lang] || item.description.en);
    const vegan = item.vegan ? `<span class="mci-tag">vegan</span>` : "";
    const tbc = item.tbc || item.price == null;
    const priceNum = tbc ? "??" : (Number.isInteger(item.price) ? item.price : String(item.price).replace(".", ","));
    const priceStyle = tbc ? ` style="color:var(--mute)"` : "";
    return `
      <li class="mci">
        <span class="mci-name">${name}${vegan}</span>
        <span class="mci-desc">${desc || ""}</span>
        <span class="mci-price"${priceStyle}><span class="pnum">${priceNum}</span><span class="pcur">€</span></span>
      </li>
    `;
  }

  /* ---------------------------------------------------------------
     FULL MENU PAGE — printed diner-menu artifact
     --------------------------------------------------------------- */
  function initMenuPage() {
    const root = $("[data-menu-full]");
    if (!root) return;
    const data = window.KEUFTE_MENU;
    if (!data) {
      root.innerHTML = '<p style="padding:60px;text-align:center;color:var(--mute)">Menu data unavailable.</p>';
      return;
    }
    const render = () => {
      const lang = html.lang || "en";
      root.innerHTML = buildFullMenuCard(data, lang);
      revealAll(root);
    };
    render();
    new MutationObserver(render).observe(html, { attributes: true, attributeFilter: ["lang"] });
  }

  function buildFullMenuCard(data, lang) {
    const T = (en, fr) => lang === "fr" ? fr : en;
    const getCat = id => data.categories.find(c => c.id === id);
    const sandwiches = getCat("sandwiches");
    const plates = getCat("assiettes");
    const sides = getCat("accompagnements");
    const soups = getCat("soupes");
    const desserts = getCat("desserts");
    const drinks = getCat("boissons");

    return `
      <section class="menu-card-wrap">
        <div class="wrap">
          <article class="menu-card menu-card-full" data-reveal>
            <span class="menu-card-stamp">${T("SINCE 2022", "DEPUIS 2022")}</span>

            <header class="menu-card-head">
              <span class="menu-card-kicker">${T("THE FULL MENU · NO. 001", "LA CARTE · NO. 001")}</span>
              <h1 class="menu-card-title">Keufté<span class="dot">.</span></h1>
              <div class="menu-card-strap">
                <span class="bar" aria-hidden="true"></span>
                <span class="star">★</span>
                <span>${T("Served daily · 11:30 till late", "Tous les jours · 11:30 jusque tard")}</span>
                <span class="star">★</span>
                <span class="bar" aria-hidden="true"></span>
              </div>
            </header>

            ${pairRowHTML(sandwiches, plates, lang, T("FROM 9 €", "DÈS 9 €"), T("FROM 15 €", "DÈS 15 €"))}

            ${ruleHTML(T("TO GO WITH IT", "POUR ACCOMPAGNER"))}

            ${pairRowHTML(sides, soups, lang)}

            ${ruleHTML(T("SWEETS & DRINKS", "DOUCEURS & BOISSONS"))}

            ${pairRowHTML(desserts, drinks, lang)}

            ${supplementsHTML(data.supplements, lang, T)}

            <footer class="menu-card-foot">
              <span class="menu-card-foot-meta">${T("Brussels · Flagey · Alsemberg", "Bruxelles · Flagey · Alsemberg")}</span>
              <button type="button" class="btn btn-ember btn-arrow" data-open-reserve>
                ${T("Book a table", "Réserver")}
              </button>
            </footer>
          </article>
        </div>
      </section>
    `;
  }

  function pairRowHTML(left, right, lang, leftFrom, rightFrom) {
    return `
      <div class="menu-card-body">
        ${catColHTML(left, lang, leftFrom)}
        ${catColHTML(right, lang, rightFrom)}
      </div>
    `;
  }

  function catColHTML(cat, lang, priceFrom) {
    if (!cat) return "<div></div>";
    const title = cat.name[lang] || cat.name.en;
    const note = cat.note ? (cat.note[lang] || cat.note.en) : "";
    const items = cat.items.map(it => cardItemHTML(it, lang)).join("");
    return `
      <div class="menu-card-col" data-theme="${cat.id}">
        <h3 class="menu-card-col-title">
          <span>${title}</span>
          ${priceFrom ? `<span class="price-from">${priceFrom}</span>` : ""}
        </h3>
        ${note ? `<p class="menu-card-col-note">${note}</p>` : ""}
        <ul class="menu-card-items">${items}</ul>
      </div>
    `;
  }

  function ruleHTML(text) {
    return `
      <div class="menu-card-rule" aria-hidden="true">
        <span class="star">★</span>
        <span>${text}</span>
        <span class="star">★</span>
      </div>
    `;
  }

  function supplementsHTML(supp, lang, T) {
    if (!supp) return "";
    const title = supp.name[lang] || supp.name.en;
    const note = supp.note ? (supp.note[lang] || supp.note.en) : "";
    const items = supp.items.map(it => {
      const n = it.name[lang] || it.name.en;
      const p = it.price === 0 ? "—" : `${it.price} €`;
      return `<div class="menu-card-extra-item"><span>${n}</span><span class="num">${p}</span></div>`;
    }).join("");
    return `
      ${ruleHTML(title.toUpperCase())}
      <div class="menu-card-extras">
        ${note ? `<p class="menu-card-col-note" style="text-align:center">${note}</p>` : ""}
        <div class="menu-card-extras-grid">${items}</div>
      </div>
    `;
  }

  /* ---------------------------------------------------------------
     MENU MODAL
     --------------------------------------------------------------- */
  function initMenuModal() {
    const modal = $("#menu-modal");
    if (!modal) return;

    const open = () => {
      modal.classList.add("is-open");
      document.body.classList.add("no-scroll");
      // reset scroll to top of modal on open
      const panel = $(".modal-panel", modal);
      if (panel) panel.scrollTop = 0;
    };

    const close = () => {
      modal.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
    };

    $$("[data-open-menu]").forEach(btn => btn.addEventListener("click", open));
    $$("[data-close-menu]", modal).forEach(el => el.addEventListener("click", close));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) close();
    });

    // deep link: /#menu auto-opens
    if (location.hash === "#menu") {
      setTimeout(open, 150);
    }
  }

  /* ---------------------------------------------------------------
     RESERVE MODAL
     --------------------------------------------------------------- */
  function initReserveModal() {
    const modal = $("#reserve-modal");
    if (!modal) return;

    const open = () => {
      modal.classList.add("is-open");
      document.body.classList.add("no-scroll");
      const firstInput = $("input, button, [tabindex]", modal);
      setTimeout(() => firstInput?.focus(), 50);
    };

    const close = () => {
      modal.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
    };

    $$("[data-open-reserve]").forEach(btn => btn.addEventListener("click", open));
    $$("[data-close-reserve]", modal).forEach(el => el.addEventListener("click", close));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) close();
    });

    // auto-open if URL hash requests it (for /reserve.html fallback)
    if (location.hash === "#reserve" || document.body.dataset.autoOpen === "reserve") {
      setTimeout(open, 200);
    }

    initReserveForm(modal, close);
  }

  function initReserveForm(root, close) {
    const form = $("[data-reserve-form]", root);
    if (!form) return;
    const success = $("[data-reserve-success]", root);

    const partyMinus = $("[data-party-minus]", form);
    const partyPlus = $("[data-party-plus]", form);
    const partyValue = $("[data-party-value]", form);
    let party = 6;

    const updateParty = () => {
      partyValue.textContent = party;
      partyMinus.disabled = party <= 6;
      partyPlus.disabled = party >= 12;
      const input = $("[name=party]", form);
      if (input) input.value = party;
    };

    partyMinus?.addEventListener("click", () => { if (party > 6) { party--; updateParty(); } });
    partyPlus?.addEventListener("click", () => { if (party < 12) { party++; updateParty(); } });
    updateParty();

    const dateInput = $("[name=date]", form);
    if (dateInput) {
      const iso = new Date().toISOString().slice(0, 10);
      dateInput.min = iso;
      if (!dateInput.value) dateInput.value = iso;
    }

    $$(".form-radio", form).forEach(card => {
      card.addEventListener("click", () => {
        const input = $("input", card);
        if (!input) return;
        input.checked = true;
        $$(".form-radio", form).forEach(c => {
          const ci = $("input", c);
          if (ci && ci.name === input.name) c.classList.toggle("is-selected", c === card);
        });
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateReserve(form)) return;

      const submitBtn = $("[data-submit]", form);
      submitBtn.disabled = true;
      const lang = html.lang || "en";
      const origLabel = submitBtn.innerHTML;
      submitBtn.textContent = lang === "fr" ? "On garde la table…" : "Holding your table…";

      await wait(1400);

      const data = new FormData(form);
      const payload = Object.fromEntries(data.entries());
      payload.code = makeCode();
      payload.party = party;

      renderSuccess(success, payload, close);

      submitBtn.disabled = false;
      submitBtn.innerHTML = origLabel;
      form.hidden = true;
      success.hidden = false;
    });
  }

  function validateReserve(form) {
    let ok = true;
    const lang = html.lang || "en";
    const required = ["location", "date", "time", "name", "email", "phone"];
    required.forEach(n => {
      const input = $(`[name=${n}]`, form);
      if (!input) return;
      const wrap = input.closest(".form-field") || input.closest(".form-radio-group")?.parentElement;
      const err = wrap?.querySelector(".form-field-error");
      const val = (input.value || "").trim();
      const isChecked = input.type === "radio" ? $$(`[name=${n}]:checked`, form).length > 0 : true;
      if (!val || !isChecked) {
        if (err) err.textContent = lang === "fr" ? "Il nous faut celui-là." : "We need this one.";
        wrap?.classList.add("has-error");
        ok = false;
      } else if (err) {
        err.textContent = "";
        wrap?.classList.remove("has-error");
      }
    });
    const email = $("[name=email]", form);
    if (email && email.value.trim()) {
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      const w = email.closest(".form-field");
      const e = w?.querySelector(".form-field-error");
      if (!valid) {
        if (e) e.textContent = lang === "fr" ? "Cet email n'a pas l'air bon." : "That email doesn't look right.";
        w?.classList.add("has-error");
        ok = false;
      }
    }
    return ok;
  }

  function makeCode() {
    const y = new Date().getFullYear();
    const r = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `KF-${y}-${r}`;
  }

  function renderSuccess(el, p, close) {
    if (!el) return;
    const lang = html.lang || "en";
    const locLabel = p.location === "ixelles" ? "Ixelles · Flagey" : "Saint-Gilles · Alsemberg";
    const when = `${formatDate(p.date, lang)} · ${p.time}`;
    const peopleWord = lang === "fr" ? "personnes" : "people";
    el.innerHTML = `
      <div class="reserve-code">${p.code}</div>
      <h2>${lang === "fr" ? "C'est noté," : "We've got you,"} ${escapeHTML(p.name)}.</h2>
      <p style="color:var(--mute);margin-top:6px;max-width:38ch">${lang === "fr" ? "Une confirmation vous a été envoyée. À très vite." : "Confirmation on its way. See you soon."}</p>
      <dl class="reserve-recap">
        <div><dt>${lang === "fr" ? "Adresse" : "Shop"}</dt><dd>${locLabel}</dd></div>
        <div><dt>${lang === "fr" ? "Quand" : "When"}</dt><dd>${when}</dd></div>
        <div><dt>${lang === "fr" ? "Personnes" : "Party"}</dt><dd>${p.party} ${peopleWord}</dd></div>
        <div><dt>${lang === "fr" ? "Au nom de" : "Booked by"}</dt><dd>${escapeHTML(p.name)}</dd></div>
      </dl>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <a class="btn btn-sun" href="${icsHref(p)}" download="keufte-reservation.ics">${lang === "fr" ? "Ajouter au calendrier" : "Add to calendar"}</a>
        <button type="button" class="btn btn-outline" data-close-here>${lang === "fr" ? "Fermer" : "Done"}</button>
      </div>
    `;
    el.querySelector("[data-close-here]")?.addEventListener("click", close);
  }

  function icsHref(p) {
    const [y, m, d] = p.date.split("-");
    const [hh, mm] = p.time.split(":");
    const start = `${y}${m}${d}T${hh}${mm}00`;
    const endMins = (parseInt(hh) + 2) * 60 + parseInt(mm);
    const eh = String(Math.floor(endMins / 60)).padStart(2, "0");
    const em = String(endMins % 60).padStart(2, "0");
    const end = `${y}${m}${d}T${eh}${em}00`;
    const summary = `Keufté — ${p.location === "ixelles" ? "Ixelles" : "Saint-Gilles"} (${p.party})`;
    const loc = p.location === "ixelles" ? "Rue de la Brasserie 111, 1050 Ixelles" : "Chaussée d'Alsemberg 168, 1060 Saint-Gilles";
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Keufté//Booking Demo//EN",
      "BEGIN:VEVENT", `UID:${p.code}@keufte.be`,
      `DTSTAMP:${start}Z`, `DTSTART:${start}`, `DTEND:${end}`,
      `SUMMARY:${summary}`, `LOCATION:${loc}`,
      `DESCRIPTION:Confirmation ${p.code}. Table held for ${p.party} guests.`,
      "END:VEVENT", "END:VCALENDAR"
    ].join("\n");
    return "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
  }

  function formatDate(iso, lang) {
    try {
      const d = new Date(iso + "T00:00:00");
      return d.toLocaleDateString(lang === "fr" ? "fr-BE" : "en-GB", {
        weekday: "short", day: "numeric", month: "short"
      });
    } catch { return iso; }
  }

  function escapeHTML(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  /* ---------------------------------------------------------------
     BOOT
     --------------------------------------------------------------- */
  function boot() {
    initLang();
    initScrollProgress();
    initNav();
    initReveals();
    initStatus();
    initMenuTeaser();
    initMenuPage();
    initMenuModal();
    initReserveModal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
