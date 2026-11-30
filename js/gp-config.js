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

  document.addEventListener("DOMContentLoaded", function () {
    initCopyrightYear();
    initPortalTriggers();
    initDevForms();
  });
})();
