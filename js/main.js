/* ==========================================================================
   SAVEUR — main.js
   Vanilla JS only. Modules: nav drawer, menu tabs, scroll reveal,
   gallery lightbox, reviews carousel, footer year.
   ========================================================================== */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Mobile nav drawer ---------- */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  function closeNav() {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    siteNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) { closeNav(); }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* ---------- 2. Menu tabs (ARIA tab pattern, roving tabindex) ---------- */
  var tablist = document.querySelector("[role='tablist']");
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll("[role='tab']"));

    function selectTab(tab, focus) {
      tabs.forEach(function (other) {
        var selected = other === tab;
        other.setAttribute("aria-selected", String(selected));
        other.tabIndex = selected ? 0 : -1;
        document.getElementById(other.getAttribute("aria-controls")).hidden = !selected;
      });
      if (focus) { tab.focus(); }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { selectTab(tab, false); });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight") { next = tabs[(index + 1) % tabs.length]; }
        if (event.key === "ArrowLeft") { next = tabs[(index - 1 + tabs.length) % tabs.length]; }
        if (event.key === "Home") { next = tabs[0]; }
        if (event.key === "End") { next = tabs[tabs.length - 1]; }
        if (next) {
          event.preventDefault();
          selectTab(next, true);
        }
      });
    });
  }

  /* ---------- 3. Scroll reveal (Intersection Observer) ---------- */
  var revealTargets = document.querySelectorAll(".reveal");
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(function (target) { revealObserver.observe(target); });
  } else {
    revealTargets.forEach(function (target) { target.classList.add("is-visible"); });
  }

  /* ---------- 4. Gallery lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCap = document.getElementById("lightboxCap");
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll(".gallery__item"));
  var currentIndex = 0;
  var lastTrigger = null;

  function showImage(index) {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    var img = galleryItems[currentIndex].querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCap.textContent = img.alt;
  }

  if (lightbox && typeof lightbox.showModal === "function" && galleryItems.length) {
    galleryItems.forEach(function (item, index) {
      item.addEventListener("click", function () {
        lastTrigger = item;
        showImage(index);
        lightbox.showModal();
      });
    });
    document.getElementById("lightboxClose").addEventListener("click", function () { lightbox.close(); });
    document.getElementById("lightboxPrev").addEventListener("click", function () { showImage(currentIndex - 1); });
    document.getElementById("lightboxNext").addEventListener("click", function () { showImage(currentIndex + 1); });
    lightbox.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") { showImage(currentIndex - 1); }
      if (event.key === "ArrowRight") { showImage(currentIndex + 1); }
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) { lightbox.close(); } /* backdrop click */
    });
    lightbox.addEventListener("close", function () {
      lightboxImg.src = "";
      if (lastTrigger) { lastTrigger.focus(); }
    });
  }

  /* ---------- 5. Reviews carousel ---------- */
  var track = document.getElementById("reviewTrack");
  var prevBtn = document.getElementById("reviewPrev");
  var nextBtn = document.getElementById("reviewNext");
  var dotsWrap = document.getElementById("reviewDots");

  if (track && prevBtn && nextBtn && dotsWrap) {
    var cards = Array.prototype.slice.call(track.children);
    var autoTimer = null;
    var autoStopped = false;

    function perView() {
      if (window.innerWidth >= 1024) { return 3; }
      if (window.innerWidth >= 768) { return 2; }
      return 1;
    }
    function pageCount() { return Math.ceil(cards.length / perView()); }
    function currentPage() {
      var pageWidth = track.scrollWidth / pageCount();
      return Math.round(track.scrollLeft / pageWidth);
    }
    function goToPage(page) {
      var total = pageCount();
      var target = ((page % total) + total) % total;
      track.scrollTo({
        left: (track.scrollWidth / total) * target,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    }

    function renderDots() {
      dotsWrap.innerHTML = "";
      var active = currentPage();
      for (var page = 0; page < pageCount(); page += 1) {
        var dot = document.createElement("button");
        dot.className = "carousel__dot";
        dot.setAttribute("aria-label", "Go to reviews page " + (page + 1));
        if (page === active) { dot.setAttribute("aria-current", "true"); }
        (function (targetPage) {
          dot.addEventListener("click", function () {
            stopAuto();
            goToPage(targetPage);
          });
        }(page));
        dotsWrap.appendChild(dot);
      }
    }

    function stopAuto() {
      autoStopped = true;
      if (autoTimer) { window.clearInterval(autoTimer); autoTimer = null; }
    }
    function pauseAuto() {
      if (autoTimer) { window.clearInterval(autoTimer); autoTimer = null; }
    }
    function resumeAuto() {
      if (!autoStopped && !autoTimer && !prefersReducedMotion) {
        autoTimer = window.setInterval(function () { goToPage(currentPage() + 1); }, 6000);
      }
    }

    prevBtn.addEventListener("click", function () { stopAuto(); goToPage(currentPage() - 1); });
    nextBtn.addEventListener("click", function () { stopAuto(); goToPage(currentPage() + 1); });

    /* Pause on hover/focus/touch; stop permanently on manual scroll */
    var carousel = track.closest(".carousel");
    carousel.addEventListener("mouseenter", pauseAuto);
    carousel.addEventListener("mouseleave", resumeAuto);
    carousel.addEventListener("focusin", pauseAuto);
    carousel.addEventListener("focusout", resumeAuto);
    track.addEventListener("touchstart", stopAuto, { passive: true });
    track.addEventListener("wheel", stopAuto, { passive: true });

    var scrollDebounce = null;
    track.addEventListener("scroll", function () {
      window.clearTimeout(scrollDebounce);
      scrollDebounce = window.setTimeout(renderDots, 100);
    }, { passive: true });

    window.addEventListener("resize", function () {
      window.clearTimeout(scrollDebounce);
      scrollDebounce = window.setTimeout(renderDots, 150);
    });

    renderDots();
    resumeAuto();
  }

  /* ---------- 6. Footer year ---------- */
  var yearTarget = document.getElementById("year");
  if (yearTarget) { yearTarget.textContent = String(new Date().getFullYear()); }
}());
