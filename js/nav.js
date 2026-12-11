// Mobile menu toggle shared by all pages
const toggle = document.querySelector(".nav-toggle");
const list = document.getElementById("nav-list");

toggle.addEventListener("click", () => {
  const open = list.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && list.classList.contains("open")) {
    list.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }
});

// ---- Shared extras: settings panel, favicon, scroll fade-in ----
(function () {
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const sizes = [100, 115, 130];
  const sizeNames = ["Normal", "Large", "Extra large"];
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const osReduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const savedTheme = store.get("sd-theme");
  const savedSize = Number(store.get("sd-size"));
  const savedMotion = store.get("sd-motion");
  const state = {
    theme: ["light", "dark", "auto"].includes(savedTheme) ? savedTheme : "auto",
    size: savedSize >= 0 && savedSize < sizes.length ? savedSize : 0,
    motion: savedMotion === null ? osReduce : savedMotion === "1",
    contrast: store.get("sd-contrast") === "1"
  };

  // ----- build the settings button and panel -----
  const wrap = document.createElement("div");
  wrap.className = "set";
  wrap.innerHTML = `
    <section class="set-panel" id="set-panel" role="dialog" aria-labelledby="set-title" hidden>
      <header class="set-head">
        <h2 id="set-title">Settings</h2>
        <button type="button" class="chat-btn" id="set-close">Close</button>
      </header>
      <div class="set-body">
        <div class="set-row">
          <p class="set-label">Text size</p>
          <div class="set-inline">
            <button type="button" class="tool-btn" id="set-smaller" aria-label="Make text smaller">A\u2212</button>
            <span id="set-size-name" aria-live="polite">Normal</span>
            <button type="button" class="tool-btn" id="set-larger" aria-label="Make text larger">A+</button>
          </div>
        </div>
        <div class="set-row">
          <p class="set-label" id="set-theme-label">Theme</p>
          <div class="chips" role="group" aria-labelledby="set-theme-label">
            <button type="button" class="chip" data-theme-choice="light" aria-pressed="false">Light</button>
            <button type="button" class="chip" data-theme-choice="dark" aria-pressed="false">Dark</button>
            <button type="button" class="chip" data-theme-choice="auto" aria-pressed="false">Auto</button>
          </div>
        </div>
        <label class="set-check"><input type="checkbox" id="set-motion"><span>Reduce animations</span></label>
        <label class="set-check"><input type="checkbox" id="set-contrast"><span>High contrast</span></label>
        <button type="button" class="btn btn-outline" id="set-reset">Reset to default</button>
      </div>
    </section>
    <button type="button" class="set-fab" id="set-fab" aria-expanded="false" aria-controls="set-panel" aria-label="Settings">
      <span class="set-tip" aria-hidden="true">Settings</span>
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 6h8M16 6h4M4 12h2M10 12h10M4 18h10M18 18h2"/><circle cx="14" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>
      </svg>
    </button>`;
  document.body.appendChild(wrap);

  const $ = (id) => wrap.querySelector(id);
  const panel = $("#set-panel"), fab = $("#set-fab");
  const smaller = $("#set-smaller"), larger = $("#set-larger"), sizeName = $("#set-size-name");
  const motionBox = $("#set-motion"), contrastBox = $("#set-contrast");
  const themeBtns = wrap.querySelectorAll("[data-theme-choice]");
  let opener = fab;

  // ----- shared footer (one place to edit, every page gets it) -----
  const footWrap = document.querySelector(".site-footer .wrap");
  if (footWrap) {
    const ext = (href, text) => '<a href="' + href + '" target="_blank" rel="noopener">' + text + '<span class="sr-only"> (opens in new tab)</span></a>';
    footWrap.innerHTML = `
      <div class="foot-grid">
        <div>
          <p class="foot-title">ScamDetection</p>
          <p>Check suspicious messages, learn the warning signs and know what to do next.</p>
        </div>
        <nav aria-label="Explore">
          <p class="foot-title">Explore</p>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="analyse.html">Check a message</a></li>
            <li><a href="learn.html">Learn</a></li>
            <li><a href="chatbot.html">Ask the chatbot</a></li>
            <li><a href="about.html">About ScamDetection</a></li>
            <li><a href="feedback.html">Feedback</a></li>
          </ul>
        </nav>
        <nav aria-label="Get help">
          <p class="foot-title">Get help</p>
          <ul>
            <li><a href="index.html#scammed">I think I\u2019ve been scammed</a></li>
            <li>${ext("https://www.scamshield.gov.sg/i-have-been-scammed/", "ScamShield: getting help")}</li>
            <li>ScamShield helpline: 1799 (24/7)</li>
          </ul>
        </nav>
      </div>
      <div class="foot-bottom">
        <p>Results are guidance only, not professional advice.</p>
        <p>\u00A9 2026 ScamDetection \u00B7 <a href="about.html#privacy">Privacy and limits</a></p>
      </div>`;
  }

  function apply() {
    root.dataset.theme = state.theme === "auto" ? (dark.matches ? "dark" : "light") : state.theme;
    root.dataset.size = String(state.size);
    root.style.fontSize = sizes[state.size] + "%";
    if (state.motion) root.setAttribute("data-motion", "reduce"); else root.removeAttribute("data-motion");
    if (state.contrast) root.setAttribute("data-contrast", "high"); else root.removeAttribute("data-contrast");
    sizeName.textContent = sizeNames[state.size];
    smaller.disabled = state.size === 0;
    larger.disabled = state.size === sizes.length - 1;
    themeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeChoice === state.theme)));
    motionBox.checked = state.motion;
    contrastBox.checked = state.contrast;
  }

  function openPanel(from) {
    const chatOpen = document.querySelector(".chat.is-open");
    if (chatOpen) document.getElementById("chat-close").click();
    opener = from || fab;
    panel.hidden = false;
    wrap.classList.add("is-open");
    fab.setAttribute("aria-expanded", "true");
    $("#set-close").focus();
  }
  function closePanel(returnFocus) {
    if (panel.hidden) return;
    panel.hidden = true;
    wrap.classList.remove("is-open");
    fab.setAttribute("aria-expanded", "false");
    if (returnFocus) opener.focus();
  }

  fab.addEventListener("click", () => openPanel(fab));
  $("#set-close").addEventListener("click", () => closePanel(true));
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open-settings]");
    if (t) openPanel(t);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePanel(true); });
  document.addEventListener("chat-open", () => closePanel(false));

  smaller.addEventListener("click", () => { state.size--; store.set("sd-size", state.size); apply(); });
  larger.addEventListener("click", () => { state.size++; store.set("sd-size", state.size); apply(); });
  themeBtns.forEach((b) => b.addEventListener("click", () => { state.theme = b.dataset.themeChoice; store.set("sd-theme", state.theme); apply(); }));
  motionBox.addEventListener("change", () => { state.motion = motionBox.checked; store.set("sd-motion", state.motion ? "1" : "0"); apply(); });
  contrastBox.addEventListener("change", () => { state.contrast = contrastBox.checked; store.set("sd-contrast", state.contrast ? "1" : "0"); apply(); });
  $("#set-reset").addEventListener("click", () => {
    ["sd-theme", "sd-size", "sd-motion", "sd-contrast"].forEach((k) => store.del(k));
    state.theme = "auto"; state.size = 0; state.motion = osReduce; state.contrast = false;
    apply();
  });
  dark.addEventListener("change", () => { if (state.theme === "auto") apply(); });
  apply();

  // ----- back to top button (shows after scrolling down) -----
  const top = document.createElement("button");
  top.type = "button";
  top.className = "to-top";
  top.hidden = true;
  top.setAttribute("aria-label", "Back to top");
  top.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(top);
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: state.motion ? "auto" : "smooth" }));
  const toggleTop = () => { top.hidden = window.scrollY < 500; };
  window.addEventListener("scroll", toggleTop, { passive: true });
  toggleTop();

  // ----- favicon (only if the page has none) -----
  if (!document.querySelector('link[rel~="icon"]')) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140"><path d="M60 8 108 26v40c0 34-22 56-48 66C34 122 12 100 12 66V26L60 8Z" fill="#0b5f5a"/><path d="m40 68 14 14 28-30" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = "data:image/svg+xml," + encodeURIComponent(svg);
    document.head.appendChild(link);
  }

  // ----- fade sections in as they scroll into view (not when animations are reduced) -----
  if (!state.motion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll("main .section:not(:first-of-type) .wrap > *").forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }
})();