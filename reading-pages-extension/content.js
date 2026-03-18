let countedElements = new Set();
let totalWords = 0;

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// Hauptartikel finden
function getMainContent() {

  const candidates = [
    "article",
    "main",
    "#content",
    ".content",
    "#mw-content-text" // Wikipedia
  ];

  for (let selector of candidates) {
    const el = document.querySelector(selector);
    if (el) return el;
  }

  return document.body;
}

// prüfen ob Text sichtbar und gelesen ist
function isRead(el) {

  const rect = el.getBoundingClientRect();

  const midpoint = window.innerHeight / 2;

  if (rect.bottom < 0) return false;

  if (rect.top > midpoint) return false;

  return true;
}

// irrelevante Bereiche ignorieren
function isValid(el) {

  if (el.closest("nav")) return false;
  if (el.closest("header")) return false;
  if (el.closest("footer")) return false;
  if (el.closest("aside")) return false;

  if (el.closest(".infobox")) return false;
  if (el.closest(".sidebar")) return false;
  if (el.closest(".navbox")) return false;

  const text = el.innerText;

  if (!text) return false;

  if (text.length < 40) return false;

  return true;
}

function scanPage() {

  const container = getMainContent();

  const elements = container.querySelectorAll("p, li");

  elements.forEach(el => {

    if (countedElements.has(el)) return;

    if (!isValid(el)) return;

    if (!isRead(el)) return;

    const words = countWords(el.innerText);

    totalWords += words;

    countedElements.add(el);

  });

  chrome.storage.local.set({
    words: totalWords
  });

}

window.addEventListener("scroll", scanPage);

// beim Laden einmal scannen
window.addEventListener("load", () => {
  setTimeout(scanPage, 500);
});