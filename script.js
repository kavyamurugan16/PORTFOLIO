/* ==========================================================================
   KAVYA M — PORTFOLIO CONFIGURATION, ANIMATIONS & EMAIL DELIVERY
   Edit PORTFOLIO_CONFIG below to customize your links or certificate files.
   ========================================================================== */

const PORTFOLIO_CONFIG = {
  // 1. Personal Files
  photoPath: "assets/profile-photo.jpg",
  resumePath: "assets/Kavya_M_Resume.pdf",

  // 2. Contact Email (receives messages submitted via the contact form)
  email: "kavyamurugan@gmail.com",

  // 3. Profile Links
  links: {
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
  },

  // 4. Certifications (previewFile supports .jpg, .png, .webp, .svg, or .pdf)
  certificates: {
    nptel: {
      issuer: "NPTEL",
      title: "Analytics for Decision Making",
      previewFile: "assets/certificates/nptel-analytics.svg",
      credentialUrl: "",
    },
    infosys: {
      issuer: "Infosys",
      title: "HTML5, CSS3 and JavaScript",
      previewFile: "assets/certificates/infosys-web.svg",
      credentialUrl: "",
    },
    microsoft: {
      issuer: "Microsoft",
      title: "Introduction to Generative AI and Agents",
      previewFile: "assets/certificates/microsoft-genai.svg",
      credentialUrl: "",
    },
  },
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyPortfolioConfig();
  initNavbar();
  initScrollSpy();
  initScrollReveal();
  initAmbientParticles();
  initInteractiveTilt();
  initCertificateModal();
  initContactForm();
});

/* ==================== APPLY EDITABLE CONFIG ==================== */
function applyPortfolioConfig() {
  const photoEl = document.querySelector("[data-config-photo]");
  if (photoEl && PORTFOLIO_CONFIG.photoPath) {
    photoEl.src = PORTFOLIO_CONFIG.photoPath;
  }

  document.querySelectorAll("[data-config-resume]").forEach((link) => {
    link.setAttribute("href", PORTFOLIO_CONFIG.resumePath);
  });

  document.querySelectorAll("[data-config-link]").forEach((el) => {
    const key = el.getAttribute("data-config-link");
    const url = PORTFOLIO_CONFIG.links[key];
    if (url) {
      el.setAttribute("href", url);
    }
  });

  const emailLink = document.querySelector("[data-config-email]");
  const footerEmailIcon = document.querySelector("[data-config-email-icon]");
  const configuredEmail = PORTFOLIO_CONFIG.email.trim();

  if (emailLink && configuredEmail) {
    emailLink.textContent = configuredEmail;
    emailLink.setAttribute("href", `mailto:${configuredEmail}`);
  }

  if (footerEmailIcon && configuredEmail) {
    footerEmailIcon.setAttribute("href", `mailto:${configuredEmail}`);
  }

  Object.entries(PORTFOLIO_CONFIG.certificates).forEach(([id, cert]) => {
    const cardImg = document.querySelector(
      `[data-cert-id="${id}"] .certificate-thumb`
    );
    if (cardImg && cert.previewFile && !cert.previewFile.toLowerCase().endsWith(".pdf")) {
      cardImg.src = cert.previewFile;
    }

    const credLink = document.querySelector(`[data-cert-link="${id}"]`);
    if (credLink) {
      if (cert.credentialUrl) {
        credLink.setAttribute("href", cert.credentialUrl);
        credLink.setAttribute("target", "_blank");
        credLink.setAttribute("rel", "noopener noreferrer");
      } else {
        credLink.setAttribute("href", cert.previewFile || "#certifications");
        credLink.addEventListener("click", (event) => {
          event.preventDefault();
          openCertificateModal(id);
        });
      }
    }
  });
}

/* ==================== FIXED NAVBAR & MOBILE MENU ==================== */
function initNavbar() {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  const setMenuOpen = (isOpen) => {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const nextState = !navMenu.classList.contains("is-open");
      setMenuOpen(nextState);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }
}

/* ==================== ACTIVE SECTION SCROLL SPY ==================== */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const matches = link.getAttribute("href") === `#${activeId}`;
          link.classList.toggle("is-active", matches);
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0.01,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==================== SUBTLE SCROLL REVEAL ==================== */
function initScrollReveal() {
  const revealNodes = document.querySelectorAll(".reveal");
  if (!revealNodes.length) return;

  if (!("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

/* ==================== COLOURFUL FLOATING PARTICLES ==================== */
function initAmbientParticles() {
  const canvas = document.getElementById("ambientParticles");
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const colors = ["#38BDF8", "#A855F7", "#EC4899", "#34D399", "#FBBF24"];
  const particleCount = Math.min(42, Math.max(20, Math.floor(window.innerWidth / 34)));
  let width = 0;
  let height = 0;
  let particles = [];

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const createParticles = () => {
    particles = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.15 - Math.random() * 0.35,
      alpha: 0.28 + Math.random() * 0.5,
      color: colors[idx % colors.length],
    }));
  };

  const animate = () => {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  };

  resize();
  createParticles();
  animate();
  window.addEventListener("resize", resize, { passive: true });
}

/* ==================== 3D INTERACTIVE CARD TILT ==================== */
function initInteractiveTilt() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (prefersReduced || !finePointer) return;

  const cards = document.querySelectorAll(".tilt-card, .quality-card, .certificate-card");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 8;
      const rotateX = (0.5 - py) * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* ==================== CERTIFICATE PREVIEW MODAL ==================== */
let lastFocusedElement = null;

function initCertificateModal() {
  const modal = document.getElementById("certificateModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const triggers = document.querySelectorAll("[data-cert-id]");

  if (!modal) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const certId = trigger.getAttribute("data-cert-id");
      if (certId) openCertificateModal(certId);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeCertificateModal);
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeCertificateModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeCertificateModal();
    }
  });
}

function openCertificateModal(certId) {
  const modal = document.getElementById("certificateModal");
  const modalIssuer = document.getElementById("modalIssuer");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCredLink = document.getElementById("modalCredentialLink");
  const cert = PORTFOLIO_CONFIG.certificates[certId];

  if (!modal || !cert || !modalBody) return;

  lastFocusedElement = document.activeElement;
  modalIssuer.textContent = cert.issuer;
  modalTitle.textContent = cert.title;

  modalBody.innerHTML = "";
  const filePath = cert.previewFile || "";

  if (filePath.toLowerCase().endsWith(".pdf")) {
    const iframe = document.createElement("iframe");
    iframe.src = filePath;
    iframe.title = `${cert.issuer} - ${cert.title} certificate PDF`;
    modalBody.appendChild(iframe);
  } else {
    const img = document.createElement("img");
    img.src = filePath;
    img.alt = `${cert.issuer} - ${cert.title} certificate`;
    modalBody.appendChild(img);
  }

  if (modalCredLink) {
    if (cert.credentialUrl) {
      modalCredLink.href = cert.credentialUrl;
      modalCredLink.target = "_blank";
      modalCredLink.rel = "noopener noreferrer";
      modalCredLink.querySelector("span").textContent = "Open Credential Link";
    } else {
      modalCredLink.href = filePath || "#certifications";
      modalCredLink.target = "_blank";
      modalCredLink.rel = "noopener noreferrer";
      modalCredLink.querySelector("span").textContent = "Open Certificate File";
    }
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modalCloseBtn")?.focus();
}

function closeCertificateModal() {
  const modal = document.getElementById("certificateModal");
  const modalBody = document.getElementById("modalBody");
  if (!modal) return;

  modal.hidden = true;
  if (modalBody) modalBody.innerHTML = "";
  document.body.style.overflow = "";

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

/* ==================== CONTACT FORM (DIRECT INBOX DELIVERY) ==================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("contactSubmitBtn");
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const senderEmail = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !senderEmail || !subject || !message) {
      showFormStatus("Please fill in your name, email, subject, and message.", true);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail)) {
      showFormStatus("Please enter a valid email address.", true);
      return;
    }

    const recipient = PORTFOLIO_CONFIG.email.trim();
    if (!recipient) {
      showFormStatus(
        "Destination email is not configured yet. Please set PORTFOLIO_CONFIG.email in script.js.",
        true
      );
      return;
    }

    const btnLabel = submitBtn.querySelector("span");
    const originalLabel = btnLabel ? btnLabel.textContent : "Send Message";
    submitBtn.disabled = true;
    if (btnLabel) btnLabel.textContent = "Sending...";

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email: senderEmail,
            _replyto: senderEmail,
            _subject: `Portfolio Contact: ${subject}`,
            subject,
            message,
            _template: "table",
          }),
        }
      );

      const result = await response.json().catch(() => ({}));
      if (response.ok && (result.success === true || result.success === "true")) {
        form.reset();
        showFormStatus(
          `Thank you, ${name}! Your message has been sent to ${recipient}.`,
          false
        );
      } else {
        throw new Error(result.message || "Form submission service returned an error.");
      }
    } catch (error) {
      const fallbackBody = `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`;
      const mailtoUrl = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(fallbackBody)}`;

      showFormStatus(
        `Direct web delivery could not complete right now (for example, if opened directly as a local file:// or offline). Opening your email app addressed to ${recipient} instead.`,
        true
      );
      window.location.href = mailtoUrl;
    } finally {
      submitBtn.disabled = false;
      if (btnLabel) btnLabel.textContent = originalLabel;
    }
  });

  function showFormStatus(text, isError) {
    statusEl.textContent = text;
    statusEl.classList.toggle("is-error", Boolean(isError));
    statusEl.hidden = false;
  }
}
