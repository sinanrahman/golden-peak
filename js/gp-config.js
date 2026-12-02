/**
 * Golden Peak Markets — Centralized Brand & Development Placeholder Configuration
 * All contact, portal, legal, and integration values marked null or *.example
 * are provisional development-stage placeholders awaiting official confirmation.
 */
const GOLDEN_PEAK_CONFIG = {
  brandName: "Golden Peak Markets",
  shortName: "Golden Peak",
  websiteUrl: "https://goldenpeak.example",
  email: "info@goldenpeak.example",
  supportEmail: "support@goldenpeak.example",
  phone: "+971 XX XXX XXXX",
  address: {
    line1: "Sample Business Centre",
    city: "Dubai",
    country: "United Arab Emirates",
  },
  legal: {
    companyLegalName: "Pending confirmation.",
    registrationNumber: "Pending confirmation.",
    regulatoryAuthority: "Pending confirmation.",
    registeredOffice: "Pending confirmation.",
    licenceNumber: "Pending confirmation.",
  },
  clientPortalUrl: null,
  registrationUrl: null,
  ibPortalUrl: null,
  demoAccountUrl: null,
  tradingPlatformUrl: null,
  socialLinks: {
    instagram: null,
    facebook: null,
    linkedin: null,
    x: null,
    youtube: null,
  },
  isDemo: true,
};

(function () {
  "use strict";

  function ensureModal() {
    var existing = document.getElementById("gp-notice-modal");
    if (existing) return existing;

    var overlay = document.createElement("div");
    overlay.id = "gp-notice-modal";
    overlay.className = "gp-modal-backdrop";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "gp-modal-title");
    overlay.setAttribute("hidden", "");

    overlay.innerHTML =
      '<div class="gp-modal-dialog" role="document">' +
      '  <div class="gp-modal-accent"></div>' +
      '  <h2 id="gp-modal-title" class="gp-modal-title">Coming Soon</h2>' +
      '  <p id="gp-modal-desc" class="gp-modal-desc">The Golden Peak Markets client portal is currently under development.</p>' +
      '  <div class="gp-modal-actions">' +
      '    <button type="button" class="gp-btn gp-btn-primary gp-modal-close" id="gp-modal-close-btn">Close</button>' +
      "  </div>" +
      "</div>";

    document.body.appendChild(overlay);

    var closeBtn = document.getElementById("gp-modal-close-btn");
    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !overlay.hasAttribute("hidden")) {
        closeModal();
      }
    });

    return overlay;
  }

  var lastFocused = null;

  function openModal(title, message) {
    var modal = ensureModal();
    var titleEl = document.getElementById("gp-modal-title");
    var descEl = document.getElementById("gp-modal-desc");
    titleEl.textContent = title || "Coming Soon";
    descEl.textContent =
      message ||
      "The Golden Peak Markets client portal is currently under development.";
    lastFocused = document.activeElement;
    modal.removeAttribute("hidden");
    document.body.classList.add("gp-modal-open");
    var closeBtn = document.getElementById("gp-modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var modal = document.getElementById("gp-notice-modal");
    if (!modal) return;
    modal.setAttribute("hidden", "");
    document.body.classList.remove("gp-modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function initPortalTriggers() {
    var triggers = document.querySelectorAll("[data-gp-portal]");
    for (var i = 0; i < triggers.length; i++) {
      (function (el) {
        el.addEventListener("click", function (e) {
          var kind = el.getAttribute("data-gp-portal");
          var targetUrl = null;
          var title = "Coming Soon";
          var msg =
            "The Golden Peak Markets client portal is currently under development.";

          if (kind === "login") {
            targetUrl = GOLDEN_PEAK_CONFIG.clientPortalUrl;
          } else if (kind === "register") {
            targetUrl = GOLDEN_PEAK_CONFIG.registrationUrl;
          } else if (kind === "ib") {
            targetUrl = GOLDEN_PEAK_CONFIG.ibPortalUrl;
            msg =
              "The Golden Peak Markets IB portal is currently under development.";
          } else if (kind === "demo") {
            targetUrl = GOLDEN_PEAK_CONFIG.demoAccountUrl;
            msg =
              "Golden Peak Markets demo account access is currently under development.";
          } else if (kind === "platform") {
            targetUrl = GOLDEN_PEAK_CONFIG.tradingPlatformUrl;
            msg =
              "Golden Peak Markets platform integration and licensing are pending confirmation.";
          } else if (kind === "social") {
            var network = el.getAttribute("data-gp-social");
            targetUrl =
              network && GOLDEN_PEAK_CONFIG.socialLinks
                ? GOLDEN_PEAK_CONFIG.socialLinks[network]
                : null;
            msg =
              "Official Golden Peak Markets social media channels are pending publication.";
          } else if (kind === "whatsapp") {
            targetUrl = null;
            msg =
              "Golden Peak Markets messaging support channels are currently under development.";
          }

          if (!targetUrl) {
            e.preventDefault();
            openModal(title, msg);
          }
        });
      })(triggers[i]);
    }
  }

  function initDevForms() {
    var forms = document.querySelectorAll("form[data-gp-dev-form]");
    for (var i = 0; i < forms.length; i++) {
      (function (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          if (typeof form.checkValidity === "function" && !form.checkValidity()) {
            if (typeof form.reportValidity === "function") {
              form.reportValidity();
            }
            return;
          }
          var kind = form.getAttribute("data-gp-dev-form");
          var msg =
            kind === "careers"
              ? "Development notice: The Golden Peak Markets careers application backend is not yet connected. No application data has been transmitted."
              : "Development notice: The Golden Peak Markets contact backend is currently under development. No personal data has been transmitted.";
          openModal("Development Environment Notice", msg);
        });
      })(forms[i]);
    }
  }

  function initCopyrightYear() {
    var year = String(new Date().getFullYear());
    var els = document.querySelectorAll("[data-gp-year]");
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = year;
    }
  }

  function initNavigation() {
    var header = document.getElementById("gp-header");
    if (header) {
      var onScroll = function () {
        if (window.scrollY > 12) {
          header.classList.add("is-scrolled");
        } else {
          header.classList.remove("is-scrolled");
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    var menuItems = document.querySelectorAll("[data-gp-menu-item]");
    function closeAllMenus(except) {
      for (var i = 0; i < menuItems.length; i++) {
        if (menuItems[i] !== except) {
          menuItems[i].classList.remove("is-open");
          var trig = menuItems[i].querySelector(".gp-nav-trigger");
          if (trig) trig.setAttribute("aria-expanded", "false");
        }
      }
    }

    for (var i = 0; i < menuItems.length; i++) {
      (function (item) {
        var trigger = item.querySelector(".gp-nav-trigger");
        if (!trigger) return;
        trigger.addEventListener("click", function (e) {
          e.preventDefault();
          var wasOpen = item.classList.contains("is-open");
          closeAllMenus(wasOpen ? null : item);
          if (!wasOpen) {
            item.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
          }
        });
      })(menuItems[i]);
    }

    document.addEventListener("click", function (e) {
      if (!e.target.closest("[data-gp-menu-item]")) {
        closeAllMenus(null);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeAllMenus(null);
        closeDrawer();
      }
    });

    var drawer = document.getElementById("gp-mobile-drawer");
    var openBtns = document.querySelectorAll("[data-gp-drawer-open]");
    var closeBtns = document.querySelectorAll("[data-gp-drawer-close]");
    var lastDrawerTrigger = null;

    function openDrawer() {
      if (!drawer) return;
      lastDrawerTrigger = document.activeElement;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.classList.add("gp-nav-open");
      var closeEl = drawer.querySelector("[data-gp-drawer-close]");
      if (closeEl) closeEl.focus();
    }

    function closeDrawer() {
      if (!drawer || !drawer.classList.contains("is-open")) return;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.classList.remove("gp-nav-open");
      if (lastDrawerTrigger && typeof lastDrawerTrigger.focus === "function") {
        lastDrawerTrigger.focus();
      }
    }

    for (var j = 0; j < openBtns.length; j++) {
      openBtns[j].addEventListener("click", openDrawer);
    }
    for (var k = 0; k < closeBtns.length; k++) {
      closeBtns[k].addEventListener("click", closeDrawer);
    }
    if (drawer) {
      drawer.addEventListener("click", function (e) {
        if (e.target === drawer) closeDrawer();
        var anchor = e.target.closest("a[href]");
        if (anchor && anchor.getAttribute("href") !== "#") {
          closeDrawer();
        }
      });
    }

    var mobileGroups = document.querySelectorAll("[data-gp-mobile-group]");
    for (var g = 0; g < mobileGroups.length; g++) {
      (function (grp) {
        var btn = grp.querySelector(".gp-mobile-group-btn");
        if (!btn) return;
        btn.addEventListener("click", function () {
          var expanded = grp.classList.toggle("is-open");
          btn.setAttribute("aria-expanded", expanded ? "true" : "false");
        });
      })(mobileGroups[g]);
    }
  }

  function initTabsAndAccordions() {
    var tabGroups = document.querySelectorAll("[data-gp-tab-group]");
    for (var i = 0; i < tabGroups.length; i++) {
      (function (group) {
        var buttons = group.querySelectorAll("[data-gp-tab-target]");
        var targetSelector = group.getAttribute("data-gp-tab-scope");
        var scope = targetSelector ? document.querySelector(targetSelector) : document;
        if (!scope) scope = document;

        for (var j = 0; j < buttons.length; j++) {
          (function (btn) {
            btn.addEventListener("click", function () {
              var val = btn.getAttribute("data-gp-tab-target");
              for (var b = 0; b < buttons.length; b++) {
                buttons[b].classList.remove("is-active");
                buttons[b].setAttribute("aria-selected", "false");
              }
              btn.classList.add("is-active");
              btn.setAttribute("aria-selected", "true");

              var items = scope.querySelectorAll("[data-gp-tab-item]");
              for (var k = 0; k < items.length; k++) {
                var cat = items[k].getAttribute("data-gp-tab-item");
                if (val === "all" || cat === val) {
                  items[k].removeAttribute("hidden");
                  items[k].classList.remove("gp-tab-animated");
                  void items[k].offsetWidth;
                  items[k].classList.add("gp-tab-animated");
                } else {
                  items[k].setAttribute("hidden", "");
                  items[k].classList.remove("gp-tab-animated");
                }
              }
            });
          })(buttons[j]);
        }
      })(tabGroups[i]);
    }

    var accTriggers = document.querySelectorAll("[data-gp-accordion-trigger]");
    for (var a = 0; a < accTriggers.length; a++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var item = btn.closest(".gp-accordion-item");
          if (!item) return;
          var isOpen = item.classList.toggle("is-open");
          btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
      })(accTriggers[a]);
    }

    var viewSwitches = document.querySelectorAll("[data-gp-view-switch]");
    for (var v = 0; v < viewSwitches.length; v++) {
      (function (sw) {
        var btns = sw.querySelectorAll("[data-gp-view-target]");
        var groupSel = sw.getAttribute("data-gp-view-scope");
        var scope = groupSel ? document.querySelector(groupSel) : document;
        if (!scope) scope = document;

        for (var b = 0; b < btns.length; b++) {
          (function (btn) {
            btn.addEventListener("click", function () {
              var mode = btn.getAttribute("data-gp-view-target");
              for (var k = 0; k < btns.length; k++) {
                btns[k].classList.remove("is-active");
                btns[k].setAttribute("aria-pressed", "false");
              }
              btn.classList.add("is-active");
              btn.setAttribute("aria-pressed", "true");

              var panels = scope.querySelectorAll("[data-gp-view-panel]");
              for (var p = 0; p < panels.length; p++) {
                var panelName = panels[p].getAttribute("data-gp-view-panel");
                if (panelName === mode || mode === "both") {
                  panels[p].removeAttribute("hidden");
                  panels[p].classList.remove("gp-tab-animated");
                  void panels[p].offsetWidth;
                  panels[p].classList.add("gp-tab-animated");
                } else {
                  panels[p].setAttribute("hidden", "");
                }
              }
            });
          })(btns[b]);
        }
      })(viewSwitches[v]);
    }
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function initSubnavSpy() {
    var subnav = document.querySelector(".gp-subnav");
    if (!subnav) return;

    document.body.classList.add("gp-has-subnav");

    var links = subnav.querySelectorAll('.gp-subnav-list a[href^="#"]');
    if (!links.length) return;

    var pairs = [];
    for (var i = 0; i < links.length; i++) {
      var hash = links[i].getAttribute("href");
      if (hash && hash.length > 1) {
        var section = document.getElementById(hash.slice(1));
        if (section) {
          pairs.push({ link: links[i], section: section });
        }
      }
    }

    function setActive(activeLink) {
      for (var k = 0; k < links.length; k++) {
        links[k].classList.remove("is-active");
      }
      if (activeLink) activeLink.classList.add("is-active");
    }

    for (var j = 0; j < links.length; j++) {
      (function (lnk) {
        lnk.addEventListener("click", function () {
          setActive(lnk);
        });
      })(links[j]);
    }

    if ("IntersectionObserver" in window && pairs.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          for (var e = 0; e < entries.length; e++) {
            if (entries[e].isIntersecting) {
              for (var p = 0; p < pairs.length; p++) {
                if (pairs[p].section === entries[e].target) {
                  setActive(pairs[p].link);
                  break;
                }
              }
            }
          }
        },
        { rootMargin: "-140px 0px -55% 0px", threshold: 0.05 }
      );
      for (var s = 0; s < pairs.length; s++) {
        observer.observe(pairs[s].section);
      }
    }
  }

  function initHeroSlider() {
    if (!window.jQuery || !window.jQuery.fn || !window.jQuery.fn.owlCarousel) {
      return;
    }
    var $slider = window.jQuery(".gp-hero-slider.slider-ban");
    if (!$slider.length || $slider.hasClass("owl-loaded")) return;

    var reduced = prefersReducedMotion();
    var userPaused = reduced;

    $slider.owlCarousel({
      loop: true,
      margin: 0,
      dots: true,
      dotsContainer: ".gp-hero-dots",
      nav: false,
      mouseDrag: true,
      touchDrag: true,
      responsiveRefreshRate: 100,
      smartSpeed: reduced ? 0 : 550,
      animateIn: false,
      animateOut: false,
      autoplay: !reduced,
      autoplayTimeout: 6500,
      autoplayHoverPause: true,
      items: 1,
    });

    function cleanSliderChrome() {
      $slider.find(".owl-nav").remove();
      var dots = document.querySelectorAll(".gp-hero-dots .owl-dot");
      for (var i = 0; i < dots.length; i++) {
        dots[i].setAttribute("aria-label", "Go to slide " + (i + 1));
      }
    }
    cleanSliderChrome();
    $slider.on("refreshed.owl.carousel changed.owl.carousel", cleanSliderChrome);

    var heroRegion = $slider[0].closest(".gp-hero") || $slider[0];
    if (heroRegion && !reduced) {
      heroRegion.addEventListener("focusin", function () {
        $slider.trigger("stop.owl.autoplay");
      });

      heroRegion.addEventListener("focusout", function (e) {
        if (
          !userPaused &&
          (!e.relatedTarget || !heroRegion.contains(e.relatedTarget))
        ) {
          $slider.trigger("play.owl.autoplay", [6500]);
        }
      });

      heroRegion.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          userPaused = true;
          $slider.trigger("stop.owl.autoplay");
        } else if (
          e.target &&
          e.target.classList &&
          e.target.classList.contains("owl-dot")
        ) {
          if (e.key === "ArrowRight") {
            $slider.trigger("next.owl.carousel", [500]);
          } else if (e.key === "ArrowLeft") {
            $slider.trigger("prev.owl.carousel", [500]);
          }
        }
      });
    }
  }
  function initMotion() {
    if (prefersReducedMotion()) {
      return;
    }

    var targets = [];
    var seen = new Set();

    function addTarget(el, delayMs) {
      if (!el || seen.has(el) || el.closest(".gp-hero") || el.closest("header")) {
        return;
      }
      seen.add(el);
      if (el.hasAttribute("data-aos")) {
        el.removeAttribute("data-aos");
      }
      el.setAttribute("data-gp-reveal", "");
      if (typeof delayMs === "number" && delayMs > 0) {
        el.style.setProperty("--gp-delay", delayMs + "ms");
      }
      targets.push(el);
    }

    var blocks = document.querySelectorAll(
      "[data-gp-reveal], [data-aos], .gp-section-head, .gp-showcase-banner, .gp-platform-stage, .gp-cta-inner, .gp-table-wrap, .gp-form-card, .gp-legal-doc, .gp-funding-strip, .gp-conditions-row, .gp-visual-frame, .gp-card-visual-inset"
    );
    for (var i = 0; i < blocks.length; i++) {
      addTarget(blocks[i], 0);
    }

    var grids = document.querySelectorAll(".gp-grid");
    for (var g = 0; g < grids.length; g++) {
      var children = grids[g].children;
      for (var c = 0; c < children.length; c++) {
        var stepDelay = Math.min(c, 3) * 70;
        addTarget(children[c], stepDelay);
      }
    }

    if (!targets.length) return;

    document.documentElement.classList.add("gp-motion-ready");

    if (!("IntersectionObserver" in window)) {
      for (var t = 0; t < targets.length; t++) {
        targets[t].classList.add("is-revealed");
      }
      return;
    }

    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var observer = new IntersectionObserver(
      function (entries) {
        for (var e = 0; e < entries.length; e++) {
          if (entries[e].isIntersecting) {
            entries[e].target.classList.add("is-revealed");
            observer.unobserve(entries[e].target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    for (var k = 0; k < targets.length; k++) {
      var rect = targets[k].getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        targets[k].classList.add("is-revealed");
      } else {
        observer.observe(targets[k]);
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCopyrightYear();
    initNavigation();
    initSubnavSpy();
    initTabsAndAccordions();
    initPortalTriggers();
    initDevForms();
    initHeroSlider();
    initMotion();
  });
})();
