// chatbot.html: show the Botpress chatbot in the page
const slot = document.getElementById("chatbot-slot");
const url = window.BOTPRESS_EMBED_URL;
if (slot && url) {
  slot.innerHTML = '<iframe class="chat-page-frame" title="AI chatbot" src="' + url + '"></iframe>';
}