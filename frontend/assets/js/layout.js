/* =========================================================
   layout.js - shared navbar + footer for every page
   Edit the SITE settings and MENU list below ONCE and every
   page picks up the change.
   ========================================================= */

const SITE = {
  title: "Mason's Portfolio Website",          // text shown in the middle of the navbar
  footerText: "My Website",     // name shown in the footer
};

// Dropdown menu items (left side of the navbar)
const MENU = [
  { label: "Home",    href: "index.html" },
  { label: "About",   href: "about.html" },
  { label: "Contact", href: "contact.html" },
  // { label: "New Page", href: "new-page.html" },
];

// build header
function buildHeader() {
  const current = location.pathname.split("/").pop() || "index.html";
  const links = MENU.map(item => {
    const active = item.href === current ? ' class="active" aria-current="page"' : "";
    return `<li><a href="${item.href}"${active}>${item.label}</a></li>`;
  }).join("");

  return `
    <nav class="navbar" aria-label="Main">
      <div class="nav-left">
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menuList">
          <span class="menu-icon" aria-hidden="true">&#9776;</span> Menu
        </button>
        <ul class="dropdown" id="menuList" hidden>${links}</ul>
      </div>
      <div class="nav-title"><a href="index.html">${SITE.title}</a></div>
      <div class="nav-right"></div>
    </nav>`;
}

// Building the footer
function buildFooter() {
  const year = new Date().getFullYear();
  return `
    <div class="footer-inner">
      <p>
        <a data-link="linkedin">LinkedIn |</a>
        <a data-link="email">Email Me</a>
      </p>
      <p>&copy; ${year} ${SITE.footerText}. All rights reserved.</p>
    </div>`;
}

function wireDropdown() {
  const btn = document.getElementById("menuBtn");
  const list = document.getElementById("menuList");
  if (!btn || !list) return;

  const close = () => { list.hidden = true; btn.setAttribute("aria-expanded", "false"); };
  const open  = () => { list.hidden = false; btn.setAttribute("aria-expanded", "true"); };

  btn.addEventListener("click", e => {
    e.stopPropagation();
    list.hidden ? open() : close();
  });
  document.addEventListener("click", e => { if (!list.contains(e.target)) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

/* fill in any <data-link="..."> on the page using LINKS from links.js */
function fillLinks() {
  if (typeof LINKS === "undefined") {
    console.warn("link.js did not load - check it is in <head> before layout.js");
    return;
  }
  document.querySelectorAll("[data-link]").forEach(a => {
    const url = LINKS[a.dataset.link];
    if (!url) {
      console.warn("No link named '" + a.dataset.link + "' in link.js");
      return;
    }
    a.href = url;
    if (!url.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } 
  }); 
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (header) header.innerHTML = buildHeader();
  if (footer) footer.innerHTML = buildFooter();
  wireDropdown();
  fillLinks(); //used to fill links
});

