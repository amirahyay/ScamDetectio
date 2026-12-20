// Shared Botpress Webchat v3 embed for the floating chat and chatbot.html.
window.BOTPRESS_WEBCHAT_ELEMENT_ID = "bp-embedded-webchat";

(function () {
  const injectUrl = "https://cdn.botpress.cloud/webchat/v3.7/inject.js";
  const botConfigUrl = "https://files.bpcontent.cloud/2026/12/20/14/20261220141036-AD1CE95W.js";
  const scriptPromises = new Map();
  let webchatPromise;
  let appearanceObserver;

  function loadScript(src) {
    if (scriptPromises.has(src)) return scriptPromises.get(src);

    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Unable to load Botpress script: ${src}`));
      document.head.appendChild(script);
    });

    scriptPromises.set(src, promise);
    promise.catch(() => scriptPromises.delete(src));
    return promise;
  }

  function syncAppearance() {
    if (!window.botpress || typeof window.botpress.config !== "function") {
      console.error("Botpress Webchat appearance could not be updated: configuration API is unavailable.");
      return;
    }

    const root = document.documentElement;
    const color = getComputedStyle(root).getPropertyValue("--primary").trim();
    const themeMode = root.dataset.theme === "dark" ? "dark" : "light";
    if (!color) {
      console.error("Botpress Webchat appearance could not be updated: the site primary color is unavailable.");
      return;
    }

    window.botpress.config({ configuration: { color, themeMode } });
  }

  function watchAppearance() {
    if (appearanceObserver) return;
    appearanceObserver = new MutationObserver(syncAppearance);
    appearanceObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-contrast"]
    });
  }

  function loadBotConfig() {
    return new Promise((resolve, reject) => {
      let unsubscribe;
      const timeout = window.setTimeout(() => {
        if (typeof unsubscribe === "function") unsubscribe();
        reject(new Error("Botpress Webchat did not finish initializing within 20 seconds."));
      }, 20000);

      try {
        unsubscribe = window.botpress.on("webchat:initialized", () => {
          window.clearTimeout(timeout);
          if (typeof unsubscribe === "function") unsubscribe();
          syncAppearance();
          watchAppearance();
          resolve();
        });
      } catch (error) {
        window.clearTimeout(timeout);
        reject(error);
        return;
      }

      loadScript(botConfigUrl).catch(error => {
        window.clearTimeout(timeout);
        if (typeof unsubscribe === "function") unsubscribe();
        reject(error);
      });
    });
  }

  window.loadBotpressWebchat = function () {
    if (!document.getElementById(window.BOTPRESS_WEBCHAT_ELEMENT_ID)) {
      return Promise.reject(new Error(`Botpress target #${window.BOTPRESS_WEBCHAT_ELEMENT_ID} was not found.`));
    }
    if (webchatPromise) return webchatPromise;

    webchatPromise = loadScript(injectUrl)
      .then(() => {
        if (!window.botpress || typeof window.botpress.on !== "function") {
          throw new Error("Botpress Webchat API was not available after loading inject.js.");
        }
        return loadBotConfig();
      })
      .catch(error => {
        webchatPromise = undefined;
        throw error;
      });

    return webchatPromise;
  };
})();
