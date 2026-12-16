// BSIT E-Learning Hub - client-side interactions
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation toggle
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuButton.textContent = isOpen ? "×" : "☰";
    });
  }

  // 2. Light/dark theme toggle (preference is kept in localStorage)
  const themeButton = document.querySelector(".theme-toggle");
  if (localStorage.getItem("bsit-hub-theme") === "dark") document.body.classList.add("dark-mode");
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      localStorage.setItem("bsit-hub-theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  // 3. Course search and category filtering
  const searchInput = document.querySelector("#course-search");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const courseCards = document.querySelectorAll(".course-card");
  const noResults = document.querySelector("#no-results");
  let activeFilter = "all";
  function filterCourses() {
    if (!courseCards.length) return;
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;
    courseCards.forEach(card => {
      const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
      const matchesText = card.textContent.toLowerCase().includes(query);
      const show = matchesCategory && matchesText;
      card.hidden = !show;
      if (show) visibleCount++;
    });
    if (noResults) noResults.hidden = visibleCount !== 0;
  }
  searchInput?.addEventListener("input", filterCourses);
  filterButtons.forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(btn => btn.classList.toggle("active", btn === button));
    filterCourses();
  }));

  // 4. Gallery lightbox
  const lightbox = document.querySelector("#lightbox");
  const lightboxTitle = document.querySelector("#lightbox-title");
  const closeLightbox = document.querySelector(".lightbox-close");
  document.querySelectorAll("[data-lightbox]").forEach(item => item.addEventListener("click", () => {
    if (!lightbox) return;
    lightboxTitle.textContent = item.dataset.lightbox;
    lightbox.hidden = false;
    closeLightbox?.focus();
  }));
  function hideLightbox() { if (lightbox) lightbox.hidden = true; }
  closeLightbox?.addEventListener("click", hideLightbox);
  lightbox?.addEventListener("click", event => { if (event.target === lightbox) hideLightbox(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") hideLightbox(); });

  // 5. Contact form validation - front-end demonstration only
  const form = document.querySelector("#contact-form");
  if (form) {
    const fields = ["name", "email", "subject", "message"];
    const status = document.querySelector("#form-status");
    form.addEventListener("submit", event => {
      event.preventDefault();
      let valid = true;
      fields.forEach(id => {
        const input = document.getElementById(id);
        const error = document.getElementById(`${id}-error`);
        let message = "";
        if (!input.value.trim()) message = "This field is required.";
        else if (id === "name" && input.value.trim().length < 2) message = "Please enter at least 2 characters.";
        else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) message = "Please enter a valid email address.";
        else if (id === "message" && input.value.trim().length < 10) message = "Please enter at least 10 characters.";
        input.classList.toggle("invalid", Boolean(message));
        input.setAttribute("aria-invalid", String(Boolean(message)));
        if (error) error.textContent = message;
        if (message) valid = false;
      });
      status.textContent = valid ? "Your form is valid! This is a demonstration; no message was sent." : "Please review the highlighted fields.";
      status.className = `form-status ${valid ? "success" : "failure"}`;
      if (valid) form.reset();
    });
    fields.forEach(id => document.getElementById(id)?.addEventListener("input", () => {
      const input = document.getElementById(id);
      input.classList.remove("invalid");
      input.setAttribute("aria-invalid", "false");
      document.getElementById(`${id}-error`).textContent = "";
    }));
  }
});