// Floating AI chat, shared by every page. Add <script src="js/chat-widget.js"></script> before </body>.
// The Botpress embed is configured in js/chat-config.js (load that file first).

(function () {
  if (document.querySelector("[data-no-chat]")) return; // chatbot.html already is the chat
  const root = document.createElement("div");
  root.className = "chat";
  root.innerHTML = `
    <section class="chat-panel" id="chat-panel" role="dialog" aria-labelledby="chat-title" hidden>
      <header class="chat-head">
        <h2 id="chat-title">AI chatbot</h2>
        <div class="chat-tools">
          <a class="chat-btn" id="chat-expand" href="chatbot.html">Expand</a>
          <button type="button" class="chat-btn" id="chat-close">Close</button>
        </div>
      </header>
      <div class="chat-body chat-webchat" id="bp-embedded-webchat" aria-busy="false"></div>
      <p class="chat-foot">AI can make mistakes. Check with the official organisation before you act.</p>
    </section>
    <button type="button" class="chat-fab" id="chat-fab" aria-expanded="false" aria-controls="chat-panel" aria-label="Chat with AI">
      <span class="chat-tip" aria-hidden="true">Chat with AI</span>
      <svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M24 8v6"/><circle cx="24" cy="6" r="2" fill="currentColor"/>
        <rect x="9" y="14" width="30" height="24" rx="8"/>
        <path d="M4 25v6M44 25v6"/>
        <circle cx="18" cy="26" r="2.5" fill="currentColor"/><circle cx="30" cy="26" r="2.5" fill="currentColor"/>
        <path d="M19 33h10"/>
      </svg>
    </button>`;
  document.body.appendChild(root);

  const panel = root.querySelector("#chat-panel");
  const fab = root.querySelector("#chat-fab");
  const slot = root.querySelector("#bp-embedded-webchat");
  let webchatReady = false;
  let webchatLoading = false;

  function showLoadError(error) {
    webchatLoading = false;
    slot.setAttribute("aria-busy", "false");
    const message = document.createElement("p");
    message.className = "chat-bubble chat-bubble-note";
    message.setAttribute("role", "alert");
    message.textContent = "The chatbot could not be loaded. Close and reopen the chat to try again.";
    slot.replaceChildren(message);
    console.error("Failed to load Botpress Webchat.", error);
  }

  function loadWebchat() {
    if (webchatReady || webchatLoading) return;
    webchatLoading = true;
    slot.setAttribute("aria-busy", "true");
    slot.replaceChildren();

    if (typeof window.loadBotpressWebchat !== "function") {
      showLoadError(new Error("Botpress Webchat loader is unavailable."));
      return;
    }

    window.loadBotpressWebchat().then(() => {
      webchatReady = true;
      webchatLoading = false;
      slot.setAttribute("aria-busy", "false");
    }).catch(showLoadError);
  }

  function open() {
    document.dispatchEvent(new Event("chat-open"));
    panel.hidden = false; fab.setAttribute("aria-expanded", "true"); root.classList.add("is-open");
    root.querySelector("#chat-close").focus();
    loadWebchat();
  }
  function close() {
    panel.hidden = true; fab.setAttribute("aria-expanded", "false"); root.classList.remove("is-open"); fab.focus();
  }
  fab.addEventListener("click", open);
  root.querySelector("#chat-close").addEventListener("click", close);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) close(); });
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open-chat]");
    if (t) { e.preventDefault(); open(); }
  });
})();