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
// in-page links such as "Hire me" (#contact) switch sections too
window.addEventListener("hashchange", () => showPage(location.hash.slice(1), true));
showPage(location.hash.slice(1), false);


// ---------- resume modal ----------
const resumeModal = document.querySelector("[data-resume-modal]");
const resumeOpenBtn = document.querySelector("[data-resume-open]");
const resumeCloseBtn = document.querySelector("[data-resume-close]");

const openResume = function () {
  resumeModal.hidden = false;
  document.body.style.overflow = "hidden";
  resumeCloseBtn.focus();
};

const closeResume = function () {
  resumeModal.hidden = true;
  document.body.style.overflow = "";
  resumeOpenBtn.focus();
};

resumeOpenBtn.addEventListener("click", openResume);
resumeCloseBtn.addEventListener("click", closeResume);
resumeModal.addEventListener("click", (event) => { if (event.target === resumeModal) closeResume(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !resumeModal.hidden) closeResume();
});


// ---------- portfolio filter ----------
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtns = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (category) {
  filterItems.forEach((item) => {
    item.classList.toggle("active", category === "all" || item.dataset.category === category);
  });
  filterBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.filterBtn === category));
};

select.addEventListener("click", function () { this.classList.toggle("active"); });

selectItems.forEach((item) => {
  item.addEventListener("click", function () {
    selectValue.innerText = this.innerText;
    select.classList.remove("active");
    filterFunc(this.dataset.selectItem);
  });
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    selectValue.innerText = this.innerText;
    filterFunc(this.dataset.filterBtn);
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
