'use strict';

// ---------- sidebar toggle (mobile) ----------
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", function () {
  const open = sidebar.classList.toggle("active");
  sidebarBtn.setAttribute("aria-expanded", String(open));
  sidebarBtn.querySelector("span").textContent = open ? "Hide Contacts" : "Show Contacts";
});


// ---------- page navigation (with #hash deep links) ----------
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");
const pageNames = Array.from(pages, (page) => page.dataset.page);

const showPage = function (name, scroll) {
  if (!pageNames.includes(name)) name = "about";
  pages.forEach((page) => page.classList.toggle("active", page.dataset.page === name));
  navigationLinks.forEach((link) => {
    const isActive = link.dataset.navLink === name;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (scroll) window.scrollTo(0, 0);
};

navigationLinks.forEach((link) => {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    const name = this.dataset.navLink;
    history.pushState(null, "", "#" + name);
    showPage(name, true);
    // count each section as its own page in GoatCounter
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: location.pathname + "#" + name, title: this.textContent.trim() });
    }
  });
});

window.addEventListener("popstate", () => showPage(location.hash.slice(1), true));
// plain #section links switch sections too
window.addEventListener("hashchange", () => showPage(location.hash.slice(1), true));
showPage(location.hash.slice(1), false);


// ---------- image pop-ups (resume + certificates) ----------
let lastTrigger = null;

const openModal = function (modal, trigger) {
  lastTrigger = trigger;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modal.querySelector(".close").focus();
};

const closeModal = function (modal) {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastTrigger) lastTrigger.focus();
};

document.querySelectorAll(".modal").forEach((modal) => {
  modal.querySelector(".close").addEventListener("click", () => closeModal(modal));
  modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(modal); });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  document.querySelectorAll(".modal:not([hidden])").forEach(closeModal);
});

// resume
const resumeModal = document.querySelector("[data-resume-modal]");
document.querySelector("[data-resume-open]").addEventListener("click", function () { openModal(resumeModal, this); });

// certificates: one viewer, filled with whichever thumbnail was clicked
const certModal = document.querySelector("[data-cert-modal]");
const certImg = document.querySelector("[data-cert-modal-img]");
const certCaption = document.querySelector("[data-cert-modal-caption]");

document.querySelectorAll("[data-cert-open]").forEach((btn) => {
  btn.addEventListener("click", function () {
    certImg.src = this.dataset.certSrc;
    certImg.alt = this.dataset.certTitle + " certificate";
    certCaption.textContent = this.dataset.certTitle;
    openModal(certModal, this);
  });
});


// ---------- contact form ----------
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");
const formStatus = document.querySelector("[data-form-status]");

const checkFormValidation = function () {
  formBtn.disabled = !form.checkValidity();
};

formInputs.forEach((input) => input.addEventListener("input", checkFormValidation));
checkFormValidation();

// FormSubmit redirects back with ?sent=1 after a successful submission
if (new URLSearchParams(location.search).has("sent")) {
  formStatus.hidden = false;
  history.replaceState(null, "", location.pathname + "#contact");
}
