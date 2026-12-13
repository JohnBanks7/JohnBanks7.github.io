/* Portfolio interactions: project lightbox, navigation, and Himalayan slideshow.
   This file is mirrored inline at the end of index.html so the controls still
   work if script.js is accidentally omitted when the site is uploaded. */
(function () {
  "use strict";

  function initializePortfolio() {
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    // Mobile navigation.
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");
    if (menuToggle && nav) {
      menuToggle.addEventListener("click", function () {
        const isOpen = nav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      });
      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.setAttribute("aria-label", "Open navigation");
        });
      });
    }

    // Project image lightbox.
    const lightbox = document.querySelector(".lightbox");
    const lightboxImage = lightbox ? lightbox.querySelector("img") : null;
    const lightboxTitle = lightbox ? lightbox.querySelector(".lightbox-title") : null;
    const lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      if (lightboxImage) lightboxImage.removeAttribute("src");
    }

    if (lightbox && lightboxImage && lightboxTitle) {
      document.querySelectorAll(".image-button[data-image]").forEach(function (button) {
        button.type = "button";
        button.addEventListener("click", function (event) {
          event.preventDefault();
          const imagePath = button.getAttribute("data-image");
          if (!imagePath) return;
          lightboxImage.src = imagePath;
          lightboxImage.alt = button.getAttribute("data-title") || "Portfolio project image";
          lightboxTitle.textContent = button.getAttribute("data-title") || "";
          lightbox.classList.add("open");
          lightbox.setAttribute("aria-hidden", "false");
        });
      });

      if (lightboxClose) {
        lightboxClose.type = "button";
        lightboxClose.addEventListener("click", closeLightbox);
      }
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeLightbox();
      });
    }

    // Himalayan glacier slideshow.
    const slideImage = document.getElementById("glacier-slide-image");
    const slideCount = document.getElementById("slide-count");
    const slideDots = document.getElementById("slide-dots");
    const previousButton = document.getElementById("slide-prev");
    const nextButton = document.getElementById("slide-next");

    if (slideImage && slideCount && slideDots && previousButton && nextButton) {
      const totalSlides = 21;
      let currentSlide = 1;

      function showSlide(requestedSlide) {
        currentSlide = Math.min(totalSlides, Math.max(1, requestedSlide));
        const slideNumber = String(currentSlide).padStart(2, "0");
        slideImage.src = "assets/glacier-slides/slide-" + slideNumber + ".jpg";
        slideImage.alt = "Slide " + currentSlide + " of " + totalSlides + " of the Himalayan glacier retreat analysis presentation";
        slideCount.textContent = "Slide " + currentSlide + " of " + totalSlides;
        slideImage.dataset.currentSlide = String(currentSlide);

        slideDots.querySelectorAll(".slide-dot").forEach(function (dot, index) {
          const active = index + 1 === currentSlide;
          dot.classList.toggle("active", active);
          if (active) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });

        previousButton.disabled = currentSlide === 1;
        nextButton.disabled = currentSlide === totalSlides;
      }

      // Build the numbered navigation dots exactly once.
      if (!slideDots.querySelector(".slide-dot")) {
        for (let slide = 1; slide <= totalSlides; slide += 1) {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "slide-dot";
          dot.setAttribute("aria-label", "Go to slide " + slide);
          dot.title = "Go to slide " + slide;
          dot.addEventListener("click", function () { showSlide(slide); });
          slideDots.appendChild(dot);
        }
      }

      previousButton.type = "button";
      nextButton.type = "button";
      previousButton.addEventListener("click", function () { showSlide(currentSlide - 1); });
      nextButton.addEventListener("click", function () { showSlide(currentSlide + 1); });
      showSlide(1);
    }

    // Use the bundled Chasing Salt image if an external image fails to load.
    document.querySelectorAll("img[data-fallback]").forEach(function (image) {
      image.addEventListener("error", function () {
        if (image.dataset.fallbackUsed === "true") return;
        image.dataset.fallbackUsed = "true";
        image.src = image.dataset.fallback;
        image.alt = image.dataset.fallbackAlt || image.alt;
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePortfolio, { once: true });
  } else {
    initializePortfolio();
  }
})();
