(() => {
  "use strict";

  const doc = document;
  const header = doc.getElementById("topbar");
  const menuToggle = doc.getElementById("menu-toggle");
  const mobileMenu = doc.getElementById("mobile-menu");
  const brand = doc.querySelector(".brand");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopQuery = window.matchMedia("(min-width: 900px)");
  const pageRegions = [
    doc.getElementById("conteudo"),
    doc.querySelector(".footer"),
    doc.querySelector(".mobile-bar"),
  ].filter(Boolean);

  /* ---------- Mobile menu ---------- */
  function setMenu(open, restoreFocus = false) {
    if (!menuToggle || !mobileMenu) return;

    menuToggle.classList.toggle("is-open", open);
    mobileMenu.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mobileMenu.toggleAttribute("inert", !open);
    pageRegions.forEach((region) => region.toggleAttribute("inert", open));
    doc.body.classList.toggle("menu-open", open);

    if (open) {
      window.setTimeout(() => {
        const firstLink = mobileMenu.querySelector("a");
        if (firstLink) firstLink.focus({ preventScroll: true });
      }, 80);
    } else if (restoreFocus) {
      menuToggle.focus({ preventScroll: true });
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      setMenu(!menuToggle.classList.contains("is-open"));
    });

    mobileMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    if (brand) {
      brand.addEventListener("click", () => setMenu(false));
    }

    doc.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.classList.contains("is-open")) {
        setMenu(false, true);
      }
    });

    desktopQuery.addEventListener("change", (event) => {
      if (event.matches) setMenu(false);
    });
  }

  /* ---------- Header on scroll ---------- */
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 6);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Current year ---------- */
  doc.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  /* ---------- Opening status (10:00 – 23:00) ---------- */
  function updateStatus() {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const isOpen = minutes >= 10 * 60 && minutes < 23 * 60;

    doc.querySelectorAll("[data-status]").forEach((badge) => {
      badge.classList.toggle("is-open", isOpen);
      badge.classList.toggle("is-closed", !isOpen);

      const label = badge.querySelector("[data-status-text]");
      if (label) {
        label.textContent = isOpen
          ? "Aberto agora • 10:00 – 23:00"
          : minutes < 10 * 60
            ? "Fechado agora • abre às 10:00"
            : "Fechado agora • abre amanhã às 10:00";
      }
    });
  }

  updateStatus();
  window.setInterval(updateStatus, 60 * 1000);

  /* ---------- Menu filtering ---------- */
  const filterButtons = Array.from(doc.querySelectorAll("[data-filter]"));
  const menuItems = Array.from(doc.querySelectorAll(".menu-item"));
  const menuCount = doc.querySelector("[data-menu-count]");

  function applyFilter(filter, animate = true) {
    let visible = 0;

    menuItems.forEach((item) => {
      const show = filter === "all" || item.dataset.category === filter;

      if (show) {
        item.hidden = false;
        visible += 1;

        if (animate) {
          item.classList.remove("is-enter");
          void item.offsetWidth;
          item.classList.add("is-enter");
        }
      } else {
        item.hidden = true;
        item.classList.remove("is-enter");
      }
    });

    filterButtons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (menuCount) menuCount.textContent = String(visible);
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });

  doc.querySelectorAll("[data-filter-link]").forEach((link) => {
    link.addEventListener("click", () => {
      const target = filterButtons.find(
        (button) => button.dataset.filter === link.dataset.filterLink
      );
      if (target) applyFilter(target.dataset.filter);
    });
  });

  /* ---------- Mobile highlights carousel dots ---------- */
  const carousel = doc.querySelector("[data-carousel]");
  const dotsWrap = doc.querySelector("[data-carousel-dots]");

  if (carousel && dotsWrap) {
    const cards = Array.from(carousel.querySelectorAll(".destaque-card"));
    const dots = [];

    const centerCard = (card) => {
      const carouselRect = carousel.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const left =
        carousel.scrollLeft +
        (cardRect.left - carouselRect.left) -
        (carousel.clientWidth - cardRect.width) / 2;

      carousel.scrollTo({
        left,
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
    };

    cards.forEach((card, index) => {
      const dot = doc.createElement("button");
      dot.type = "button";
      dot.className = `carousel-dot${index === 0 ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `Ver destaque ${index + 1} de ${cards.length}`);
      dot.addEventListener("click", () => centerCard(card));
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    let frame = 0;

    const syncDots = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const carouselRect = carousel.getBoundingClientRect();
        const center = carouselRect.left + carouselRect.width / 2;
        let nearest = 0;
        let nearestDistance = Infinity;

        cards.forEach((card, index) => {
          const rect = card.getBoundingClientRect();
          const distance = Math.abs(rect.left + rect.width / 2 - center);

          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearest = index;
          }
        });

        dots.forEach((dot, index) => {
          dot.classList.toggle("is-active", index === nearest);
        });
      });
    };

    carousel.addEventListener("scroll", syncDots, { passive: true });
    window.addEventListener("resize", syncDots);
  }

  /* ---------- Reveal on scroll ---------- */
  const revealItems = Array.from(doc.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ---------- Active section in desktop nav ---------- */
  const navLinks = Array.from(doc.querySelectorAll(".nav__link"));
  const sectionIds = ["destaques", "ementa", "take-away", "localizacao"];
  const sections = sectionIds
    .map((id) => doc.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => {
            const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
            if (isCurrent) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
