(function () {
  var menuBtn = document.querySelector(".menu-btn");
  var drawer = document.querySelector(".nav-drawer");

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll("[data-enquire]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      var btn = document.getElementById("sg-sticky-enquire");
      if (btn) btn.click();
    });
  });

  var main = document.querySelector("[data-gallery-main]");
  var caption = document.querySelector("[data-gallery-caption]");
  document.querySelectorAll("[data-gallery-thumb]").forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      if (main) {
        main.src = thumb.getAttribute("data-src");
        main.alt = thumb.getAttribute("data-caption") || "Gallery";
      }
      if (caption) caption.textContent = thumb.getAttribute("data-caption") || "";
      document.querySelectorAll("[data-gallery-thumb]").forEach(function (item) {
        item.classList.toggle("is-active", item === thumb);
      });
    });
  });

  var track = document.querySelector("[data-amenity-track]");
  var amenityIndex = 0;

  function amenityStep() {
    return window.innerWidth < 800 ? 1 : 2;
  }

  function renderAmenities() {
    if (!track || !track.children.length) return;
    var max = Math.max(0, track.children.length - amenityStep());
    if (amenityIndex > max) amenityIndex = max;
    if (amenityIndex < 0) amenityIndex = 0;
    var slide = track.children[0];
    var gap = 14;
    var width = slide.getBoundingClientRect().width + gap;
    track.style.transform = "translateX(" + -amenityIndex * width + "px)";
  }

  var prev = document.querySelector("[data-amenity-prev]");
  var next = document.querySelector("[data-amenity-next]");
  if (prev) {
    prev.addEventListener("click", function () {
      amenityIndex -= 1;
      renderAmenities();
    });
  }
  if (next) {
    next.addEventListener("click", function () {
      amenityIndex += 1;
      renderAmenities();
    });
  }
  window.addEventListener("resize", renderAmenities);
  renderAmenities();

  document.querySelectorAll("[data-plan]").forEach(function (button) {
    button.addEventListener("click", function () {
      var photo = document.querySelector("[data-plan-image]");
      if (photo) {
        photo.src = button.getAttribute("data-src");
        photo.alt = button.textContent.trim();
      }
      document.querySelectorAll("[data-plan]").forEach(function (item) {
        item.classList.toggle("is-active", item === button);
      });
    });
  });
})();
