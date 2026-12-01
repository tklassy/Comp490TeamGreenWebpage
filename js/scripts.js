for (const wrapper of document.querySelectorAll(".table-wrap, .table-scroll")) {
  const caption = wrapper.querySelector("caption")?.textContent.trim();
  if (caption) {
    wrapper.tabIndex = 0;
    wrapper.setAttribute("role", "region");
    wrapper.setAttribute("aria-label", caption);
  }
}

const sliders = document.querySelector("[data-slide-controls]");
if (sliders) {
  const slides = [...document.querySelectorAll("[data-slide]")];
  const select = sliders.querySelector("select");
  const previous = sliders.querySelector("[data-previous]");
  const next = sliders.querySelector("[data-next]");
  const all = sliders.querySelector("[data-all]");
  const count = sliders.querySelector("output");
  let active = 0;
  let showAll = false;

  slides.forEach((slide, index) => {
    const heading = slide.querySelector("h2, h3");
    const title = heading?.textContent.trim() || "Slide";
    select.add(new Option(String(index + 1).padStart(2, "0") + " · " + title, index));
  });

  function renderSlides() {
    slides.forEach((slide, index) => { slide.hidden = !showAll && index !== active; });
    select.value = String(active);
    previous.disabled = showAll || active === 0;
    next.disabled = showAll || active === slides.length - 1;
    all.setAttribute("aria-pressed", String(showAll));
    all.textContent = showAll ? "View one slide" : "View all slides";
    count.value = showAll ? slides.length + " slides" : "Slide " + (active + 1) + " of " + slides.length;
  }

  function selectSlide(index, syncUrl) {
    active = Math.min(slides.length - 1, Math.max(0, index));
    showAll = false;
    renderSlides();
    if (syncUrl) history.replaceState(null, "", "#" + slides[active].id);
  }

  function readHash() {
    const index = slides.findIndex((slide) => "#" + slide.id === location.hash);
    if (index >= 0) selectSlide(index, false);
  }

  previous.addEventListener("click", () => selectSlide(active - 1, true));
  next.addEventListener("click", () => selectSlide(active + 1, true));
  select.addEventListener("change", () => selectSlide(Number(select.value), true));
  all.addEventListener("click", () => {
    showAll = !showAll;
    renderSlides();
  });
  addEventListener("hashchange", readHash);
  if (slides.length > 0) {
    readHash();
    renderSlides();
    sliders.hidden = false;
  }
}

const archive = document.querySelector("[data-reference-archive]");
const archiveTools = document.querySelector("[data-archive-controls]");
if (archive && archiveTools) {
  const entries = [...archive.querySelectorAll("details")];
  const input = archiveTools.querySelector("input");
  const toggle = archiveTools.querySelector("button");
  const count = archiveTools.querySelector("output");

  function shownEntries() { return entries.filter((entry) => !entry.hidden); }

  function updateToggle() {
    const visible = shownEntries();
    const allOpen = visible.length > 0 && visible.every((entry) => entry.open);
    toggle.textContent = allOpen ? "Collapse visible entries" : "Expand visible entries";
    toggle.disabled = visible.length === 0;
    count.value = visible.length + (visible.length === 1 ? " entry" : " entries");
  }

  input.addEventListener("input", () => {
    const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    entries.forEach((entry) => {
      const text = entry.textContent.toLowerCase();
      entry.hidden = !terms.every((term) => text.includes(term));
    });
    updateToggle();
  });
  entries.forEach((entry) => entry.addEventListener("toggle", updateToggle));
  toggle.addEventListener("click", () => {
    const visible = shownEntries();
    const open = !visible.every((entry) => entry.open);
    visible.forEach((entry) => { entry.open = open; });
    updateToggle();
  });
  updateToggle();
  archiveTools.hidden = false;
}
