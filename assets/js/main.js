/**
 * ============================================================================
 *  Ritika — Portfolio Main JavaScript
 * ============================================================================
 *  Handles:
 *  - Config hydration (editable links, email, college details)
 *  - Sticky navbar glass transition & active section scroll-spy
 *  - Accessible mobile navigation menu
 *  - Smooth reveal-on-scroll animations (IntersectionObserver)
 *  - Subtle cursor spotlight glow on glass cards
 *  - Project category filtering
 *  - Interactive Project Preview modal (prevents broken/fake links)
 *  - Working resume download with confirmation toast
 *  - Contact form validation + pre-filled mailto helper
 *  - Copy email to clipboard & dynamic footer copyright year
 */

(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};

  // ---------- Toast Notification Helper ----------
  const toastEl = document.getElementById("toast");
  const toastTextEl = document.getElementById("toast-message");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3400);
  }

  // ---------- Hydrate Editable Details from config.js ----------
  function hydrateConfig() {
    const textBindings = {
      "cfg-college": config.college,
      "cfg-year": config.academicYear,
      "cfg-degree": config.degree,
      "cfg-location": config.location,
      "cfg-email-text": config.email,
      "cfg-github-text": config.githubDisplay,
      "cfg-linkedin-text": config.linkedinDisplay
    };

    Object.entries(textBindings).forEach(([id, value]) => {
      if (!value) return;
      document.querySelectorAll(`[data-bind="${id}"]`).forEach((el) => {
        el.textContent = value;
      });
    });

    // Update email mailto links
    if (config.email) {
      document.querySelectorAll("[data-email-link]").forEach((el) => {
        el.setAttribute("href", `mailto:${config.email}`);
      });
    }

    // Update GitHub & LinkedIn links (if configured, open externally; otherwise scroll smoothly to contact with helpful toast)
    const socialPairs = [
      { selector: "[data-social='github']", url: config.githubUrl, label: "GitHub" },
      { selector: "[data-social='linkedin']", url: config.linkedinUrl, label: "LinkedIn" }
    ];

    socialPairs.forEach(({ selector, url, label }) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (url && /^https?:\/\//i.test(url)) {
          el.setAttribute("href", url);
          el.setAttribute("target", "_blank");
          el.setAttribute("rel", "noopener noreferrer");
        } else {
          el.setAttribute("href", "#contact");
          el.addEventListener("click", (e) => {
            e.preventDefault();
            showToast(`Add your ${label} URL in assets/js/config.js to enable this link.`);
          });
        }
      });
    });

    // Dynamic copyright year
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // ---------- Working Resume Download ----------
  function setupResumeDownload() {
    const resumeButtons = document.querySelectorAll("[data-resume-download]");
    const resumeUrl = config.resumeUrl || "assets/resume/Ritika-Resume.pdf";
    const resumeFileName = config.resumeFileName || "Ritika-Resume.pdf";

    resumeButtons.forEach((btn) => {
      btn.setAttribute("href", resumeUrl);
      btn.setAttribute("download", resumeFileName);
      btn.addEventListener("click", () => {
        showToast(`Downloading ${resumeFileName}...`);
      });
    });
  }

  // ---------- Sticky Navbar & Scroll-Spy ----------
  function setupNavigation() {
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link[href^='#']");
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const backToTopBtn = document.getElementById("back-to-top");

    function handleScroll() {
      const scrollY = window.scrollY;
      if (navbar) {
        navbar.classList.toggle("scrolled", scrollY > 36);
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle("opacity-100", scrollY > 520);
        backToTopBtn.classList.toggle("pointer-events-auto", scrollY > 520);
        backToTopBtn.classList.toggle("opacity-0", scrollY <= 520);
        backToTopBtn.classList.toggle("pointer-events-none", scrollY <= 520);
      }

      // Determine active section
      const checkpoint = scrollY + 180;
      let currentId = "home";

      for (const section of sections) {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (checkpoint >= top && checkpoint < top + height) {
          currentId = section.id;
          break;
        }
      }

      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  // ---------- Mobile Navigation Drawer ----------
  function setupMobileMenu() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const openIcon = document.getElementById("menu-icon-open");
    const closeIcon = document.getElementById("menu-icon-close");

    if (!toggleBtn || !drawer) return;

    function setOpen(isOpen) {
      drawer.classList.toggle("open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      if (openIcon && closeIcon) {
        openIcon.classList.toggle("hidden", isOpen);
        closeIcon.classList.toggle("hidden", !isOpen);
      }
    }

    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.contains("open");
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });

    document.addEventListener("click", (e) => {
      if (
        drawer.classList.contains("open") &&
        !drawer.contains(e.target) &&
        !toggleBtn.contains(e.target)
      ) {
        setOpen(false);
      }
    });
  }

  // ---------- Reveal on Scroll ----------
  function setupScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // ---------- Subtle Spotlight Hover on Cards ----------
  function setupCardSpotlights() {
    const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!supportsHover) return;

    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${x.toFixed(1)}%`);
        card.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    });
  }

  // ---------- Project Category Filtering ----------
  function setupProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
    const cards = document.querySelectorAll(".project-card[data-category]");
    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

        cards.forEach((card) => {
          const matches = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !matches);
          if (matches) {
            card.classList.add("in-view");
          }
        });
      });
    });
  }

  // ---------- Project Preview Modal (No Broken/Fake Links) ----------
  function setupProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal) return;

    const modalImg = document.getElementById("modal-image");
    const modalCategory = document.getElementById("modal-category");
    const modalTitle = document.getElementById("modal-title");
    const modalSummary = document.getElementById("modal-summary");
    const modalHighlights = document.getElementById("modal-highlights");
    const modalTech = document.getElementById("modal-tech");
    const modalLiveBtn = document.getElementById("modal-live-btn");
    const modalGithubBtn = document.getElementById("modal-github-btn");
    const modalNote = document.getElementById("modal-config-note");
    const closeTriggers = modal.querySelectorAll("[data-close-modal]");

    function closeModal() {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.classList.remove("overflow-hidden");
    }

    function openModal(projectKey) {
      const project = config.projects && config.projects[projectKey];
      if (!project) return;

      modalImg.src = project.image;
      modalImg.alt = `${project.title} preview`;
      modalCategory.textContent = project.category;
      modalTitle.textContent = project.title;
      modalSummary.textContent = project.summary;

      modalHighlights.innerHTML = "";
      (project.highlights || []).forEach((item) => {
        const li = document.createElement("li");
        li.className = "flex items-start gap-2.5 text-sm text-[#c7c4e6]";
        li.innerHTML = `<span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"></span><span>${item}</span>`;
        modalHighlights.appendChild(li);
      });

      modalTech.innerHTML = "";
      (project.tech || []).forEach((tag) => {
        const span = document.createElement("span");
        span.className =
          "rounded-full border border-violet-300/20 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200";
        span.textContent = tag;
        modalTech.appendChild(span);
      });

      const hasLive = project.liveUrl && /^https?:\/\//i.test(project.liveUrl);
      const hasGithub = project.githubUrl && /^https?:\/\//i.test(project.githubUrl);

      if (hasLive) {
        modalLiveBtn.href = project.liveUrl;
        modalLiveBtn.target = "_blank";
        modalLiveBtn.rel = "noopener noreferrer";
        modalLiveBtn.classList.remove("hidden");
      } else {
        modalLiveBtn.classList.add("hidden");
      }

      if (hasGithub) {
        modalGithubBtn.href = project.githubUrl;
        modalGithubBtn.target = "_blank";
        modalGithubBtn.rel = "noopener noreferrer";
        modalGithubBtn.classList.remove("hidden");
      } else {
        modalGithubBtn.classList.add("hidden");
      }

      modalNote.classList.toggle("hidden", hasLive && hasGithub);

      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.classList.add("overflow-hidden");
    }

    // Wire Live Demo & GitHub buttons on every project card
    document.querySelectorAll("[data-project-action]").forEach((btn) => {
      const key = btn.dataset.projectKey;
      const action = btn.dataset.projectAction; // "live" | "github" | "preview"
      const project = config.projects && config.projects[key];
      if (!project) return;

      const targetUrl =
        action === "live" ? project.liveUrl : action === "github" ? project.githubUrl : "";

      if (targetUrl && /^https?:\/\//i.test(targetUrl)) {
        btn.setAttribute("href", targetUrl);
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener noreferrer");
      } else {
        btn.setAttribute("href", "#projects");
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          openModal(key);
        });
      }
    });

    closeTriggers.forEach((el) => el.addEventListener("click", closeModal));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });
  }

  // ---------- Copy Email Button ----------
  function setupCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    if (!copyBtn) return;

    copyBtn.addEventListener("click", async () => {
      const email = config.email || "ritika.deshmukh@example.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email copied: ${email}`);
      } catch {
        // Fallback for restricted clipboard contexts
        const temp = document.createElement("textarea");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast(`Email copied: ${email}`);
      }
    });
  }

  // ---------- Contact Form Validation & Mailto Helper ----------
  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    const statusText = document.getElementById("form-status-text");
    const mailtoFallback = document.getElementById("form-mailto-link");

    if (!form) return;

    const fields = {
      name: document.getElementById("contact-name"),
      email: document.getElementById("contact-email"),
      subject: document.getElementById("contact-subject"),
      message: document.getElementById("contact-message")
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setError(input, hasError) {
      if (!input) return;
      input.classList.toggle("input-error", hasError);
      const errEl = document.getElementById(`${input.id}-error`);
      if (errEl) {
        errEl.classList.toggle("hidden", !hasError);
      }
    }

    Object.values(fields).forEach((input) => {
      if (!input) return;
      input.addEventListener("input", () => setError(input, false));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const subject = fields.subject.value.trim();
      const message = fields.message.value.trim();

      let isValid = true;

      if (name.length < 2) {
        setError(fields.name, true);
        isValid = false;
      }
      if (!emailRegex.test(email)) {
        setError(fields.email, true);
        isValid = false;
      }
      if (subject.length < 3) {
        setError(fields.subject, true);
        isValid = false;
      }
      if (message.length < 10) {
        setError(fields.message, true);
        isValid = false;
      }

      if (!isValid) {
        showToast("Please check the highlighted fields before sending.");
        return;
      }

      // Build a real pre-filled mailto link so static hosting works reliably
      const recipient = config.email || "ritika.deshmukh@example.com";
      const mailBody = `Hi Ritika,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
      const mailtoHref = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(mailBody)}`;

      if (mailtoFallback) {
        mailtoFallback.setAttribute("href", mailtoHref);
      }
      if (statusText) {
        statusText.textContent = `Thanks, ${name}! Your message is ready. Since this portfolio runs as a static site, click below to send it directly through your email app.`;
      }
      if (statusBox) {
        statusBox.classList.remove("hidden");
      }

      showToast("Message validated! Ready to send via email.");
      form.reset();
    });
  }

  // ---------- Initialize Everything ----------
  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    setupResumeDownload();
    setupNavigation();
    setupMobileMenu();
    setupScrollReveal();
    setupCardSpotlights();
    setupProjectFilters();
    setupProjectModal();
    setupCopyEmail();
    setupContactForm();
  });
})();
