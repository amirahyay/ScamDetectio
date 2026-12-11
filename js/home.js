// Homepage: "Try an example" switcher for the demo card
const examples = [
  { tab: "Parcel SMS", steps: ["Do not click the link or reply.", "Open the postal service's official website or app yourself and look up your parcel.", "Delete the message. If you shared card details, call your bank."], label: "Example: a text message", pill: ["Likely scam", "pill-danger"],
    text: 'Your parcel is on hold. <mark>Pay $2.10 within 12 hours</mark> or it will be returned. Confirm your NRIC and card number at <mark>sg-post-delivery.top/pay</mark>',
    reasons: ["Creates pressure with a short deadline", "The link is not an official postal website", "Asks for your ID and card details"],
    verdict: ["Do not click the link.", "danger"] },
  { tab: "Bank email", steps: ["Do not use the link in the email.", "Open your bank's app, or type its website address yourself.", "Call the number on the back of your card to ask if the alert is real."], label: "Example: an email", pill: ["Likely scam", "pill-danger"],
    text: 'Dear customer, we noticed an unusual login. <mark>Your account will be locked in 24 hours</mark> unless you verify at <mark>bank-secure-login.xyz</mark>',
    reasons: ["Threatens to lock your account", "Generic greeting, no name", "The link is not your bank's real website"],
    verdict: ["Open your bank's app yourself instead of using the link.", "danger"] },
  { tab: "Family chat", steps: ["Do not send any money yet.", "Call your family member on the number you already have.", "Ask something only they would know, or check with another family member."], label: "Example: a chat message", pill: ["Likely scam", "pill-danger"],
    text: 'Hi mum, <mark>this is my new number</mark>. I am in some trouble. Can you <mark>transfer $800</mark> to this account? <mark>Please do not tell dad.</mark>',
    reasons: ["Claims to be a family member on a new number", "Asks for money urgently", "Asks you to keep it secret"],
    verdict: ["Call your family member on their old number first.", "danger"] },
  { tab: "Clinic reminder", steps: ["Check that the clinic name matches your booking.", "Use the number on your appointment card if you need to change it.", "No payment or details were asked, so you can reply or ignore it."], label: "Example: a text message", pill: ["Looks safe", "pill-safe"],
    text: 'Hi Sam, a reminder of your dental check-up tomorrow at 3pm. Reply C to confirm or call the clinic on the number on your appointment card.',
    reasons: ["No payment or personal details requested", "No links to click", "Points you to a number you already have"],
    verdict: ["Nothing suspicious found. If unsure, still call the clinic.", "safe"] }
];

const tabs = document.getElementById("demo-tabs");
const sms = document.getElementById("demo-sms");
const label = document.getElementById("demo-title");
const pill = document.getElementById("demo-pill");
const reasons = document.getElementById("demo-reasons");
const verdict = document.getElementById("demo-verdict");
const stepList = document.getElementById("demo-steps");
const whyTitle = document.getElementById("demo-why-title");

function show(i) {
  const e = examples[i];
  label.textContent = e.label;
  pill.textContent = e.pill[0];
  pill.className = "pill " + e.pill[1];
  sms.innerHTML = "\u201C" + e.text + "\u201D";
  reasons.innerHTML = e.reasons.map(r => "<li>" + r + "</li>").join("");
  whyTitle.textContent = e.pill[1] === "pill-safe" ? "Why it looks safe" : "Why it looks like a scam";
  stepList.innerHTML = e.steps.map(t => "<li><div><p>" + t + "</p></div></li>").join("");
  verdict.textContent = e.verdict[0];
  verdict.className = "verdict" + (e.verdict[1] === "safe" ? " verdict-safe" : "");
  [...tabs.children].forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
}

if (tabs && sms) {
  tabs.innerHTML = examples.map((e, i) => '<button type="button" class="chip" aria-pressed="false">' + e.tab + "</button>").join("");
  tabs.addEventListener("click", ev => {
    const b = ev.target.closest("button");
    if (b) show([...tabs.children].indexOf(b));
  });
  show(0);
}

// Quick red flag check
const flagList = document.getElementById("flag-list");
if (flagList) {
  const pillEl = document.getElementById("flag-pill");
  const textEl = document.getElementById("flag-text");
  const update = () => {
    const n = flagList.querySelectorAll("input:checked").length;
    pillEl.textContent = n + (n === 1 ? " red flag" : " red flags");
    if (n === 0) {
      pillEl.className = "pill pill-safe";
      textEl.textContent = "Tick anything that matches the message you received.";
    } else if (n === 1) {
      pillEl.className = "pill pill-warn";
      textEl.textContent = "Be careful. Check with the organisation using its official website or number before you do anything.";
    } else {
      pillEl.className = "pill pill-danger";
      textEl.textContent = "This looks like a scam. Do not click, pay or reply. Contact the organisation using its official website or number.";
    }
  };
  flagList.addEventListener("change", update);
  document.getElementById("flag-reset").addEventListener("click", () => {
    flagList.querySelectorAll("input").forEach(i => { i.checked = false; });
    update();
  });
}