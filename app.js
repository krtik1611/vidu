const pages = [...document.querySelectorAll(".page")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const nav = document.querySelector(".main-nav");
const menuToggle = document.querySelector(".menu-toggle");
const toast = document.querySelector("#toast");
const sparkles = document.querySelector(".sparkle-layer");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function showPage(id) {
  const target = document.getElementById(id);
  if (!target || !target.classList.contains("page")) return;
  pages.forEach(page => {
    const active = page === target;
    page.classList.toggle("active", active);
    page.setAttribute("aria-hidden", String(!active));
  });
  navLinks.forEach(link => link.classList.toggle("active", link.dataset.page === id));
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  observeReveals();
}

document.querySelectorAll("[data-page]").forEach(control => {
  control.addEventListener("click", event => {
    event.preventDefault();
    showPage(control.dataset.page);
    if (control.matches("a")) history.replaceState(null, "", `#${control.dataset.page}`);
  });
});
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

const dontClickLines = [
  "Areyyy Vidhuuu, itna curiosity bhi achha nahi hota!",
  "Ab click kar hi diya hai toh ek smile bhi de do!"
];
let dontClickIndex = 0;
document.querySelector("#dont-click").addEventListener("click", () => {
  showToast(dontClickLines[dontClickIndex % dontClickLines.length]);
  dontClickIndex += 1;
});

const notifications = [
  "Breaking News: Jaipur ka ek ladka Mumbai ki ek ladki ke pyaar mein officially pagal ho chuka hai.",
  "Vidhi online hai! Kartik ka heartbeat automatically increase ho gaya.",
  "Alert: Aapke boyfriend ko attention ki emergency hai.",
  "Madam, aapki smile dekhne ke liye banda apna sleep schedule bhi sacrifice kar sakta hai."
];
let notificationIndex = 0;
setInterval(() => {
  const el = document.querySelector("#love-notification");
  if (!el) return;
  notificationIndex = (notificationIndex + 1) % notifications.length;
  el.animate([{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 450 });
  el.textContent = notifications[notificationIndex];
}, 6500);

// Keep the real relationship date configurable rather than guessing it.
const startInput = document.querySelector("#start-date");
const storedDate = localStorage.getItem("vidhuRelationshipStart");
if (storedDate) startInput.value = storedDate;
function updateCounter() {
  const start = startInput.value ? new Date(`${startInput.value}T00:00:00`) : null;
  const now = new Date();
  if (!start || Number.isNaN(start.getTime()) || start > now) {
    ["days", "hours", "minutes", "seconds"].forEach(id => document.getElementById(id).textContent = "—");
    document.querySelector("#months").textContent = "10";
    document.querySelector("#counter-hint").textContent = start && start > now
      ? "That date is in the future — choose the real day your story began. ♡"
      : "Add your real start date to see every second together. I won't guess it. ♡";
    return;
  }
  let months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
  const monthAnchor = new Date(now.getFullYear(), now.getMonth(), Math.min(start.getDate(), new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()));
  if (monthAnchor > now) months -= 1;
  const anchor = new Date(start);
  anchor.setDate(1);
  anchor.setMonth(start.getMonth() + months);
  anchor.setDate(Math.min(start.getDate(), new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0).getDate()));
  const elapsed = now - anchor;
  document.querySelector("#months").textContent = String(months);
  document.querySelector("#days").textContent = String(Math.floor(elapsed / 86400000));
  document.querySelector("#hours").textContent = String(Math.floor(elapsed / 3600000) % 24).padStart(2, "0");
  document.querySelector("#minutes").textContent = String(Math.floor(elapsed / 60000) % 60).padStart(2, "0");
  document.querySelector("#seconds").textContent = String(Math.floor(elapsed / 1000) % 60).padStart(2, "0");
  document.querySelector("#counter-hint").textContent = "Counting every lovely second since your real start date. ♡";
}
startInput.addEventListener("change", () => {
  if (startInput.value) localStorage.setItem("vidhuRelationshipStart", startInput.value);
  else localStorage.removeItem("vidhuRelationshipStart");
  updateCounter();
});
updateCounter();
setInterval(updateCounter, 1000);

let foundHearts = new Set(JSON.parse(localStorage.getItem("vidhuFoundHearts") || "[]"));
const heartButtons = [...document.querySelectorAll(".hidden-heart")];
function updateHearts() {
  document.querySelector("#heart-count").textContent = String(foundHearts.size);
  document.querySelector("#heart-progress").style.width = `${foundHearts.size * 20}%`;
  heartButtons.forEach((heart, index) => {
    if (foundHearts.has(index)) {
      heart.disabled = true;
      heart.classList.add("found");
      heart.textContent = "♡";
      heart.style.opacity = ".25";
    }
  });
}
heartButtons.forEach((heart, index) => heart.addEventListener("click", () => {
  if (foundHearts.has(index)) return;
  foundHearts.add(index);
  localStorage.setItem("vidhuFoundHearts", JSON.stringify([...foundHearts]));
  updateHearts();
  if (foundHearts.size === heartButtons.length) document.querySelector("#secret-modal").hidden = false;
  else showToast(["Ek chhota sa heart mil gaya! 💗", "Aap toh full detective nikli! ✨", "Heart collection: going strong! ♡"][foundHearts.size % 3]);
}));
updateHearts();
document.querySelector(".modal-close").addEventListener("click", () => document.querySelector("#secret-modal").hidden = true);
document.querySelector("#secret-modal").addEventListener("click", event => {
  if (event.target.id === "secret-modal") event.currentTarget.hidden = true;
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") document.querySelector("#secret-modal").hidden = true;
});

document.querySelectorAll(".nail-option").forEach(option => option.addEventListener("click", () => {
  document.querySelectorAll(".nail-option").forEach(item => item.classList.remove("selected"));
  option.classList.add("selected");
  document.querySelector("#nail-message").textContent = `${option.dataset.nail} — absolutely, ridiculously, you. ✨`;
}));
document.querySelector("#jewel-box").addEventListener("click", event => {
  const box = event.currentTarget;
  const open = box.classList.toggle("open");
  box.setAttribute("aria-expanded", String(open));
  document.querySelector("#jewel-message").textContent = open
    ? "A ring, a necklace, a bracelet and earrings — all lovely, but still not as lovely as you."
    : "Tap the box to reveal its treasures.";
});
document.querySelector("#shopping-button").addEventListener("click", () => {
  showToast("Item added successfully. Payment will be handled by your future husband. 😂");
});

const memoryFields = [...document.querySelectorAll(".timeline-card textarea")];
memoryFields.forEach((field, index) => {
  const key = `vidhuMemory${index}`;
  field.value = localStorage.getItem(key) || "";
  field.addEventListener("input", () => localStorage.setItem(key, field.value));
});

const letterText = `I don't know if words will ever be enough to explain what you mean to me, but I still want to try.

These 10 months with you have become some of the most special moments of my life. Even though Jaipur and Mumbai are separated by distance, you have always found a way to make my heart feel close to yours.

You make ordinary days feel a little brighter, and I love the little things that make you so wonderfully you — your smile, your love for all things pretty, and the way you can stay on my mind from miles away.

I also want to say I'm sorry for upsetting you last night. I understand that my words or actions hurt you, and I don't want to brush that aside. You deserve patience, care, and a sincere apology. I'm sorry, Vidhi. You don't have to reply before you're ready, and I don't want this letter to put any pressure on you. I just wanted you to know that I care, and I'm willing to listen.

I love you deeply. I dream of the day the distance between Jaipur and Mumbai is behind us, and of building a beautiful life together — but I want us to get there gently, one honest, happy day at a time.

Thank you for being you, and for sharing these 10 months with me. Whatever today feels like, please know that you matter to me so much.

With all my love,
Kartik`;
let letterOpened = false;
document.querySelector("#open-letter").addEventListener("click", () => {
  if (letterOpened) return;
  letterOpened = true;
  document.querySelector("#envelope").classList.add("open");
  const button = document.querySelector("#open-letter");
  button.textContent = "Take all the time you need ♡";
  button.disabled = true;
  let index = 0;
  const output = document.querySelector("#letter-content");
  const type = () => {
    output.textContent = letterText.slice(0, index);
    index = Math.min(index + 3, letterText.length);
    if (index < letterText.length) setTimeout(type, 18);
  };
  setTimeout(type, 500);
});

let lastSparkle = 0;
document.addEventListener("pointermove", event => {
  if (event.pointerType === "touch" || Date.now() - lastSparkle < 75) return;
  lastSparkle = Date.now();
  const sparkle = document.createElement("span");
  sparkle.className = "cursor-spark";
  sparkle.textContent = Math.random() > .5 ? "✦" : "♡";
  sparkle.style.left = `${event.clientX}px`;
  sparkle.style.top = `${event.clientY}px`;
  sparkles.append(sparkle);
  setTimeout(() => sparkle.remove(), 800);
});

let revealObserver;
function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".page.active .reveal:not(.is-visible)").forEach(element => revealObserver.observe(element));
}
observeReveals();

const chaosQuotes = [
  "Bunty: “Main toh bas yahan cookies ke liye aaya tha... phir Vidhi ki smile dekh li.”",
  "Hop-Hop: “Shopping ka plan? Main ready hoon. Kartik ko bas wallet aur courage lana hai.”",
  "Kartik: “Main cool hoon... main cool hoon... Vidhi ne message kiya, main bilkul normal hoon.”",
  "Chotu: “Breaking: Vidhi spotted being adorable again. Jaipur boy temporarily speechless.”",
  "Bunty: “Aap dono ki love story itni cute hai ki meri honey bhi jealous ho gayi.”",
  "Hop-Hop: “Madam ka ‘bas 5 minute’ aur Jaipur se Mumbai ka distance — dono ka estimate mushkil hai.”"
];
let chaosQuoteIndex = 0;
const chaosStage = document.querySelector("#chaos-stage");
document.querySelector("#chaos-button").addEventListener("click", () => {
  chaosStage.classList.remove("party");
  void chaosStage.offsetWidth;
  chaosStage.classList.add("party");
  chaosQuoteIndex = (chaosQuoteIndex + 1) % chaosQuotes.length;
  document.querySelector("#chaos-speech").textContent = chaosQuotes[chaosQuoteIndex];
  showToast("Cuteness released! Bunty has requested a snack break. 😂");
  setTimeout(() => chaosStage.classList.remove("party"), 2600);
});
document.querySelectorAll(".rollcall-button").forEach(button => button.addEventListener("click", () => {
  document.querySelector("#chaos-speech").textContent = button.dataset.quote;
  chaosStage.classList.add("party");
  setTimeout(() => chaosStage.classList.remove("party"), 1800);
}));
document.querySelectorAll(".quiz-buttons button").forEach(button => button.addEventListener("click", () => {
  const result = document.querySelector("#quiz-result");
  const verdicts = {
    Vidhi: "Correct! Bunty stamps this answer with 1000 heart stickers. 💗",
    Kartik: "Kartik says thank you. Bunty says: “Nice try, bhai. Vidhi wins.” 😂",
    "The teddy": "Bunty is flattered, but he respectfully votes for Vidhi. 🐻"
  };
  result.textContent = verdicts[button.dataset.answer];
}));
document.querySelector("#hug-button").addEventListener("click", event => {
  event.currentTarget.textContent = "Hug delivered! Keep it forever ♡";
  chaosStage.classList.add("party");
  showToast("Virtual hug delivered from Jaipur to Mumbai. 🫂");
  setTimeout(() => chaosStage.classList.remove("party"), 1800);
});

const initialPage = window.location.hash.slice(1);
if (["home", "beauty", "journey", "letter", "chaos"].includes(initialPage)) showPage(initialPage);

let meterStep = 0;
const meterFill = document.querySelector("#meter-fill");
const meterLabel = document.querySelector("#meter-label");
const meterLabels = ["calculating...", "measuring the smile...", "consulting the stars...", "results: off the charts!"];
setInterval(() => {
  meterStep = (meterStep + 1) % meterLabels.length;
  meterFill.style.width = `${[32, 58, 83, 100][meterStep]}%`;
  meterLabel.textContent = meterLabels[meterStep];
}, 2100);
