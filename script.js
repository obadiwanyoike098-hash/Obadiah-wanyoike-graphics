/* Obadiah Wanyoike Graphics Design — site interactions */
"use strict";
const WHATSAPP_NUMBER = "254790461325";
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  navMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  }));
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioCards = document.querySelectorAll(".portfolio-card");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    const filter = button.dataset.filter;
    portfolioCards.forEach(card => {
      const categories = (card.dataset.category || "").split(" ");
      card.hidden = filter !== "all" && !categories.includes(filter);
    });
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxClose = document.getElementById("lightboxClose");
let lastFocusedElement = null;

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  if (lightboxImage) lightboxImage.src = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}
portfolioCards.forEach(card => card.addEventListener("click", () => {
  if (!lightbox || !lightboxImage) return;
  lastFocusedElement = card;
  lightboxImage.src = card.dataset.image;
  lightboxImage.alt = card.querySelector("img")?.alt || card.dataset.title || "Portfolio design";
  if (lightboxTitle) lightboxTitle.textContent = card.dataset.title || "Portfolio sample";
  lightbox.hidden = false;
  if (lightboxClose) lightboxClose.focus();
}));
if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox) lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLightbox();
});

const contactForm = document.getElementById("contactForm");
if (contactForm) contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName")?.value.trim() || "";
  const service = document.getElementById("serviceSelect")?.value || "";
  const selectedPackage = document.getElementById("packageSelect")?.value || "Not selected";
  const details = document.getElementById("projectDetails")?.value.trim() || "";
  const note = document.getElementById("formNote");
  if (!name || !service || !details) {
    if (note) note.textContent = "Please complete your name, service and project details.";
    return;
  }
  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    if (note) note.textContent = "The WhatsApp contact is not configured correctly. Please use the direct contact link.";
    return;
  }
  const serviceMessage = service === "Social Media Management"
    ? "Hello Obadiah, I would like a social media management quotation."
    : service === "Both Graphic Design and Social Media Management"
      ? "Hello Obadiah, I would like a quotation for both graphic design and social media management."
      : "Hello Obadiah, I would like a graphic design quotation.";
  const message = [
    serviceMessage,
    "Name: " + name,
    "Service required: " + service,
    "Package or design service: " + selectedPackage,
    "Project details: " + details
  ].join("\n");
  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened && note) note.textContent = "If WhatsApp did not open automatically, please use the green WhatsApp button on this page. Your form details were not stored.";
});
