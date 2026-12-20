// chatbot.html: mount the shared Botpress Webchat in the page.
const slot = document.getElementById(window.BOTPRESS_WEBCHAT_ELEMENT_ID);
if (slot) {
  if (typeof window.loadBotpressWebchat !== "function") {
    slot.setAttribute("aria-busy", "false");
    const message = document.createElement("p");
    message.className = "chat-bubble chat-bubble-note";
    message.setAttribute("role", "alert");
    message.textContent = "The chatbot could not be loaded. Please try again later.";
    slot.appendChild(message);
    console.error("Botpress Webchat loader is unavailable.");
  } else {
    window.loadBotpressWebchat().then(() => {
      slot.setAttribute("aria-busy", "false");
    }).catch(error => {
      slot.setAttribute("aria-busy", "false");
      const message = document.createElement("p");
      message.className = "chat-bubble chat-bubble-note";
      message.setAttribute("role", "alert");
      message.textContent = "The chatbot could not be loaded. Please try again later.";
      slot.replaceChildren(message);
      console.error("Failed to load Botpress Webchat.", error);
    });
  }
}