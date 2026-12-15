const works = {
  "everything-at-once": {
    title: "Everything at Once",
    medium: "Digital collage",
    year: "2025",
    format: "Mixed digital images",
    image: "assets/work/everything-at-once.jpg",
    alt: "Dense digital collage of music, travel, sport, animals, personal interests and internet culture",
    description:
      "A portrait built from interests rather than a face. Music, sport, travel, animals, logos and personal memories crowd the frame until identity becomes an ecosystem: playful, overstimulating and completely specific to one person.",
  },
  "self-portrait": {
    title: "Self-Portrait, Unfinished",
    medium: "Digital illustration",
    year: "2025",
    format: "1344 × 1792 px",
    image: "assets/work/self-portrait.jpg",
    alt: "Clean-line digital cartoon portrait of Jason",
    description:
      "A clean-line self-portrait that borrows the confidence of a comic cover and the blank space of a character sheet. The unfinished title is intentional: a public self is always a work in progress.",
  },
  "impossible-swing": {
    title: "The Impossible Swing",
    medium: "Surreal photo collage",
    year: "2025",
    format: "4000 × 6000 px source",
    image: "assets/work/impossible-swing.jpg",
    alt: "Surreal photographic composite of a golfer and a horse-and-rider leaping from a rocky hillside",
    description:
      "A tourist photograph, a sports image and a sudden gravitational failure are stitched into one impossible event. The work treats photography as evidence that can be edited, exaggerated and made to lie beautifully.",
  },
  "vision-board": {
    title: "Vision Board: 2026",
    medium: "Digital mixed-media collage",
    year: "2026",
    format: "1920 × 1080 px",
    image: "assets/work/vision-board.jpg",
    alt: "Vision board combining notes, travel, sport, food, study and personal goals",
    description:
      "A plan for a year assembled as a field of possible lives. Study, travel, exercise, friendship and quiet space sit beside one another without ranking them. The board becomes a map of what feels balanced, ambitious and worth protecting.",
  },
  "archive-portrait": {
    title: "A Place in the Archive",
    medium: "Photo intervention",
    year: "2025",
    format: "1000 × 1496 px",
    image: "assets/work/archive-portrait.jpg",
    alt: "Black-and-white historical portrait with a contemporary face inserted beside Queen Elizabeth II",
    description:
      "A contemporary portrait is inserted into a formal historical photograph. The edit is deliberately visible: memory is not a sealed document but something people enter, question and rearrange.",
  },
  "four-ways": {
    title: "Four Ways of Seeing",
    medium: "Digital photo montage",
    year: "2025",
    format: "1257 × 837 px",
    image: "assets/work/four-ways.jpg",
    alt: "Four-part photomontage featuring cars, a dune, a horse and a sepia portrait",
    description:
      "Four scenes share one image. Warm gold, cool blue, monochrome and sepia turn the same basic language of cars, motion and people into different periods and moods. The grid asks how color changes the story we think we see.",
  },
  "pixel-signal": {
    title: "Pixel Signal",
    medium: "Digital pixel art",
    year: "2025",
    format: "144 × 144 px / animated GIF",
    image: "assets/work/pixel-signal.gif",
    alt: "A small orange and acid green pixel-art graphic",
    description:
      "A compact experiment with stepped edges, restricted color and recognizable silhouettes. Working at 144 pixels removes detail until shape and rhythm do all the storytelling.",
  },
};

const workIds = Object.keys(works);
const workTriggers = document.querySelectorAll("[data-work]");
const galleryCards = [...document.querySelectorAll(".work-card")];
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const galleryStatus = document.querySelector(".gallery-status");

const lightbox = document.querySelector("#work-lightbox");
const lightboxPanel = lightbox.querySelector(".lightbox__panel");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxDescription = document.querySelector("#lightbox-description");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxIndex = document.querySelector("#lightbox-index");
const lightboxMedium = document.querySelector("#lightbox-medium");
const lightboxYear = document.querySelector("#lightbox-year");
const lightboxFormat = document.querySelector("#lightbox-format");
const previousButton = lightbox.querySelector("[data-lightbox-prev]");
const nextButton = lightbox.querySelector("[data-lightbox-next]");
const closeButtons = lightbox.querySelectorAll("[data-close-lightbox]");

let activeWorkId = null;
let lastFocusedElement = null;

function findVisibleWork(direction) {
  const visibleCards = galleryCards.filter((card) => !card.hidden);
  const visibleIds = visibleCards
    .map((card) => card.querySelector("[data-work]")?.dataset.work)
    .filter(Boolean);
  const list = visibleIds.length ? visibleIds : workIds;
  const currentIndex = list.indexOf(activeWorkId);
  const nextIndex =
    (currentIndex + direction + list.length) % Math.max(list.length, 1);
  return list[nextIndex];
}

function populateLightbox(id) {
  const work = works[id];
  if (!work) return;

  activeWorkId = id;
  lightboxImage.src = work.image;
  lightboxImage.alt = work.alt;
  lightboxTitle.textContent = work.title;
  lightboxDescription.textContent = work.description;
  lightboxMedium.textContent = work.medium;
  lightboxYear.textContent = work.year;
  lightboxFormat.textContent = work.format;
  lightboxIndex.textContent = `Work ${String(workIds.indexOf(id) + 1).padStart(
    2,
    "0",
  )} / ${String(workIds.length).padStart(2, "0")}`;
}

function openLightbox(id) {
  if (!works[id]) return;
  lastFocusedElement = document.activeElement;
  populateLightbox(id);
  if (!lightbox.open) lightbox.showModal();
  document.body.classList.add("is-locked");
  lightboxPanel.scrollTop = 0;
}

function closeLightbox() {
  if (lightbox.open) lightbox.close();
  document.body.classList.remove("is-locked");
  activeWorkId = null;
  if (lastFocusedElement) lastFocusedElement.focus();
}

function showAdjacentWork(direction) {
  const nextId = findVisibleWork(direction);
  if (!nextId) return;
  populateLightbox(nextId);
  lightboxTitle.focus({ preventScroll: true });
}

workTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => openLightbox(trigger.dataset.work));
});

closeButtons.forEach((button) => {
  button.addEventListener("click", closeLightbox);
});

lightbox.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeLightbox();
});

previousButton.addEventListener("click", () => showAdjacentWork(-1));
nextButton.addEventListener("click", () => showAdjacentWork(1));

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;

  if (event.key === "Escape") {
    closeLightbox();
    return;
  }

  if (event.key === "ArrowLeft") previousButton.click();
  if (event.key === "ArrowRight") nextButton.click();

  if (event.key === "Tab") {
    const focusable = [
      ...lightbox.querySelectorAll(
        'button, a[href], [tabindex]:not([tabindex="-1"])',
      ),
    ];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    galleryCards.forEach((card) => {
      const matches =
        filter === "all" || card.dataset.category === filter;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    galleryStatus.textContent = `${visibleCount} ${
      visibleCount === 1 ? "work" : "works"
    } shown`;
  });
});

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".nav-link")];

function closeMobileNav() {
  navToggle.setAttribute("aria-expanded", "false");
  siteNav.classList.remove("is-open");
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav.classList.toggle("is-open", !isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeMobileNav));

document.addEventListener("click", (event) => {
  if (
    siteNav.classList.contains("is-open") &&
    !siteNav.contains(event.target) &&
    !navToggle.contains(event.target)
  ) {
    closeMobileNav();
  }
});

const sections = [...document.querySelectorAll("main section[id]")];
const header = document.querySelector("[data-header]");
const progress = document.querySelector(".scroll-progress");

function updateScrollState() {
  const scrollTop = window.scrollY;
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${
    scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0
  })`;
  header.classList.toggle("is-scrolled", scrollTop > 20);

  const marker = scrollTop + window.innerHeight * 0.32;
  let activeId = "home";
  sections.forEach((section) => {
    if (marker >= section.offsetTop) activeId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "is-active",
      link.getAttribute("href") === `#${activeId}`,
    );
  });
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -4% 0px" },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const copyButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector(".copy-status");
const email = "jason.portfolio@example.com";

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email copied";
  } catch {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = email;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";
    document.body.append(temporaryInput);
    temporaryInput.select();
    document.execCommand("copy");
    temporaryInput.remove();
    copyStatus.textContent = "Email copied";
  }

  window.setTimeout(() => {
    copyStatus.textContent = "";
  }, 2200);
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
