/**
 * Personal Portfolio Interactive Features
 * CpE Elective 1 - Final Project
 */

document.addEventListener("DOMContentLoaded", () => {
  initBrandLogo();
  initCardMouseGlow();
  initDynamicGreeting();
  initThemeToggle();
  initMobileNavigation();
  initActiveNavOnScroll();
  initSkillProgressBars();
  initProjectFilter();
  initContactForm();
  initScrollToTop();
  updateFooterYear();
  initLabActivitiesDrawer();
});

/* Subtle cursor-tracking glow on cards */
function initCardMouseGlow() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });
}

/* 0. Interactive Brand Logo Pop-Up */
function initBrandLogo() {
  const brandLogo = document.getElementById("brandLogo");
  if (!brandLogo) return;

  brandLogo.addEventListener("click", () => {
    brandLogo.classList.toggle("expanded");
  });

  document.addEventListener("click", (e) => {
    if (!brandLogo.contains(e.target)) {
      brandLogo.classList.remove("expanded");
    }
  });
}

/* 1. Dynamic Greeting based on time of day */
function initDynamicGreeting() {
  const greetingEl = document.getElementById("dynamicGreeting");
  if (!greetingEl) return;

  const hour = new Date().getHours();
  let greeting = "Good evening! Welcome to my portfolio";
  if (hour < 12) {
    greeting = "Good morning! Welcome to my portfolio";
  } else if (hour < 18) {
    greeting = "Good afternoon! Welcome to my portfolio";
  }
  greetingEl.textContent = greeting;
}

/* 2. Dark Mode and Light Mode Toggle */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const root = document.documentElement;

  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  applyTheme(savedTheme);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("portfolio-theme", next);
  });

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeIcon && themeLabel) {
      if (theme === "dark") {
        themeIcon.innerHTML = "&#9728;"; // Sun
        themeLabel.textContent = "Light";
      } else {
        themeIcon.innerHTML = "&#9790;"; // Moon
        themeLabel.textContent = "Dark";
      }
    }
  }
}

/* 3. Interactive Navigation Dropdown */
function initMobileNavigation() {
  const navDropdown = document.getElementById("navDropdown");
  const trigger = document.getElementById("dropdownTrigger");
  const navMenu = document.getElementById("navMenu");
  const dropdownLabel = document.getElementById("dropdownLabel");
  if (!navDropdown || !trigger || !navMenu) return;

  const setOpen = (isOpen) => {
    navDropdown.classList.toggle("open", isOpen);
    trigger.setAttribute("aria-expanded", String(isOpen));
  };

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!navDropdown.classList.contains("open"));
  });

  navMenu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (dropdownLabel) dropdownLabel.textContent = link.textContent.trim();
      setOpen(false);
    });
  });

  document.addEventListener("click", (e) => {
    if (!navDropdown.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

/* Highlight active navigation link and update dropdown label while scrolling */
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const dropdownLabel = document.getElementById("dropdownLabel");
  if (!sections.length || !navLinks.length) return;

  const setActive = () => {
    const scrollPos = window.scrollY + 120;
    let currentId = sections[0].id;

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      const isActive = target === `#${currentId}`;
      link.classList.toggle("active", isActive);
      if (isActive && dropdownLabel) {
        dropdownLabel.textContent = link.textContent.trim();
      }
    });
  };

  window.addEventListener("scroll", setActive, { passive: true });
  setActive();
}

/* 4. Animated Skill Progress Bars */
function initSkillProgressBars() {
  const skillBars = document.querySelectorAll(".progress-fill");
  const skillsSection = document.getElementById("skills");
  if (!skillBars.length || !skillsSection) return;

  const animateBars = () => {
    skillBars.forEach((bar) => {
      const targetWidth = bar.getAttribute("data-width") || "0%";
      bar.style.width = targetWidth;
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateBars();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(skillsSection);
  } else {
    animateBars();
  }
}

/* 5. Interactive Project Filtering */
function initProjectFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });
}

function validateRealEmail(rawEmail) {
  const email = rawEmail.trim().toLowerCase();
  const basicRegex = /^[a-z0-9](?:[a-z0-9._+-]{1,62}[a-z0-9])?@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z]{2,10})+$/;
  if (!basicRegex.test(email)) {
    return "Please enter a valid email address (e.g. name@gmail.com).";
  }

  const [local, domain] = email.split("@");
  const domainParts = domain.split(".");
  const sld = domainParts[0];
  const tld = domainParts[domainParts.length - 1];

  const blockedLocals = new Set([
    "test", "testing", "asdf", "qwerty", "fake", "random", "sample",
    "example", "none", "null", "admin", "user", "abc", "xyz", "123", "1234"
  ]);
  const blockedDomains = new Set([
    "example.com", "example.org", "example.net", "test.com", "fake.com",
    "asdf.com", "qwerty.com", "random.com", "mailinator.com", "tempmail.com",
    "yopmail.com", "guerrillamail.com", "123.com", "abc.com", "xyz.com"
  ]);

  if (
    local.length < 3 ||
    /^\d+$/.test(local) ||
    /^(.)\1{2,}$/.test(local) ||
    blockedLocals.has(local)
  ) {
    return "Please use a real email username, not a random or placeholder one.";
  }

  if (
    sld.length < 2 ||
    /^\d+$/.test(sld) ||
    /^(.)\1{2,}$/.test(sld) ||
    blockedDomains.has(domain) ||
    /^(xx|zz|aa|bb|cc)$/.test(tld)
  ) {
    return "Please enter a real email domain (e.g. gmail.com, yahoo.com, or .edu.ph).";
  }

  return "";
}

/* 6. Contact Form Validation & Front-End Demonstration Confirmation */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your full name (at least 2 characters).")
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: (val) => validateRealEmail(val)
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subjectError"),
      validate: (val) => (val.trim().length >= 3 ? "" : "Please enter a subject (at least 3 characters).")
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate: (val) => (val.trim().length >= 10 ? "" : "Please enter a message (at least 10 characters).")
    }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    statusEl.className = "form-status";
    statusEl.textContent = "";

    let isValid = true;
    Object.values(fields).forEach(({ input, error, validate }) => {
      if (!input || !error) return;
      const msg = validate(input.value);
      error.textContent = msg;
      if (msg) isValid = false;
    });

    if (!isValid) {
      statusEl.classList.add("error");
      statusEl.textContent = "Please fix the highlighted fields above before submitting.";
      return;
    }

    const senderName = fields.name.input.value.trim();
    statusEl.classList.add("success");
    statusEl.textContent =
      `Thank you, ${senderName}! Your inquiry has been validated. ` +
      `(Note: This contact form is a front-end demonstration and does not send emails to a server.)`;

    form.reset();
  });
}

/* 7. Scroll-to-Top Button */
function initScrollToTop() {
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (!scrollBtn) return;

  window.addEventListener(
    "scroll",
    () => {
      scrollBtn.classList.toggle("visible", window.scrollY > 360);
    },
    { passive: true }
  );

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function updateFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* 8. Expandable Chronological Lab Activities Category */
function initLabActivitiesDrawer() {
  const header = document.getElementById("labArchiveHeader");
  const toggleBtn = document.getElementById("toggleLabActivitiesBtn");
  const panel = document.getElementById("labActivitiesList");
  if (!toggleBtn || !panel) return;

  const setExpanded = (expand) => {
    if (expand) {
      panel.removeAttribute("hidden");
      toggleBtn.setAttribute("aria-expanded", "true");
      if (header) header.setAttribute("aria-expanded", "true");
      toggleBtn.textContent = "Hide Lab Activities";
    } else {
      panel.setAttribute("hidden", "");
      toggleBtn.setAttribute("aria-expanded", "false");
      if (header) header.setAttribute("aria-expanded", "false");
      toggleBtn.textContent = "Open Lab Activities (10)";
    }
  };

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setExpanded(panel.hasAttribute("hidden"));
  });

  if (header) {
    header.addEventListener("click", () => {
      setExpanded(panel.hasAttribute("hidden"));
    });

    header.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setExpanded(panel.hasAttribute("hidden"));
      }
    });
  }
}
