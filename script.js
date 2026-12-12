document.getElementById("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
}

const lightbox = document.querySelector(".lightbox");
if (lightbox) {
  const lightboxImg = lightbox.querySelector("img");
  const lightboxTitle = lightbox.querySelector(".lightbox-title");
  document.querySelectorAll("[data-image]").forEach(button => {
    button.addEventListener("click", () => {
      lightboxImg.src = button.dataset.image;
      lightboxImg.alt = button.dataset.title || "Portfolio project image";
      lightboxTitle.textContent = button.dataset.title || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });
}

// 21-slide browser viewer; the original .pptx is also provided as a download.
const slideImage = document.getElementById("glacier-slide-image");
if (slideImage) {
  const totalSlides = 21;
  let currentSlide = 1;
  const count = document.getElementById("slide-count");
  const dots = document.getElementById("slide-dots");
  const prev = document.getElementById("slide-prev");
  const next = document.getElementById("slide-next");

  function showSlide(n) {
    currentSlide = Math.max(1, Math.min(totalSlides, n));
    const number = String(currentSlide).padStart(2, "0");
    slideImage.src = `assets/glacier-slides/slide-${number}.jpg`;
    slideImage.alt = `Slide ${currentSlide} of the Himalayan glacier retreat analysis presentation`;
    count.textContent = `Slide ${currentSlide} of ${totalSlides}`;
    dots.querySelectorAll(".slide-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i + 1 === currentSlide);
      dot.setAttribute("aria-current", i + 1 === currentSlide ? "true" : "false");
    });
    prev.disabled = currentSlide === 1;
    next.disabled = currentSlide === totalSlides;
  }

  for (let i = 1; i <= totalSlides; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slide-dot";
    dot.setAttribute("aria-label", `Go to slide ${i}`);
    dot.addEventListener("click", () => showSlide(i));
    dots.appendChild(dot);
  }
  prev.addEventListener("click", () => showSlide(currentSlide - 1));
  next.addEventListener("click", () => showSlide(currentSlide + 1));
  showSlide(1);
}

// Use the bundled local illustration if the remote Chasing Salt image is unavailable.
document.querySelectorAll("img[data-fallback]").forEach((img) => {
  img.addEventListener("error", () => {
    if (img.dataset.fallbackUsed) return;
    img.dataset.fallbackUsed = "true";
    img.src = img.dataset.fallback;
    img.alt = img.dataset.fallbackAlt || img.alt;
  });
});
