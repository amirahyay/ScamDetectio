# ScamDetectio

## Pages and owners

| Page            | File              | Owner   |
| --------------- | ----------------- | ------- |
| Home            | `index.html`    | Nuoling |
| Check a message | `analyse.html`  | Brian   |
| Learn and quiz  | `learn.html`    | Lana    |
| Chatbot         | `chatbot.html`  | Amirah  |
| About us        | `about.html`    | Nuoling |
| Feedback        | `feedback.html` | Pei En  |

### Requirements for each page owner

1. Build your feature inside the assigned page’s `<main>` section.
2. Reuse the shared classes from `css/style.css`.
3. Put feature-specific JavaScript files inside the `js/` folder.
4. Add your script after the shared scripts at the bottom of your page.
5. Do not edit the shared header, footer, CSS or scripts.

## Chatbot (Amirah)

The website has two ways to access the chatbot:

1. **Full chatbot page**
   Users can open `chatbot.html` from the navigation bar and use the chatbot on a full page.
2. **Floating chatbot button**
   A chatbot button appears at the bottom-right corner of other pages. Users can click it to open the chatbot or expand it to the full `chatbot.html` page.

The Botpress embed URL should be added to: `window.BOTPRESS_EMBED_URL` in `js/chat-config.js`

>>>>>>> 6834476 (Update website pages, layout and README)
>>>>>>>
>>>>>>
>>>>>
>>>>
>>>
>>
