document.addEventListener("DOMContentLoaded", () => {
  // Année automatique
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Ligne de titre qui change toute seule pour attirer l'œil
  const phrases = [
    "qui attire le regard et inspire confiance.",
    "qui tourne avec des visuels vivants.",
    "conçu pour transformer vos visites en clients."
  ];
  const rotatingEl = document.getElementById("rotating-text");
  let phraseIndex = 0;

  if (rotatingEl) {
    setInterval(() => {
      rotatingEl.classList.add("fade-out");
      setTimeout(() => {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        rotatingEl.textContent = phrases[phraseIndex];
        rotatingEl.classList.remove("fade-out");
      }, 320);
    }, 3400);
  }

  // Carrousel automatique de visuels/offres (avec bouton pause/lecture et points)
  const slides = [
    {
      badge: "Aperçu 01 • Site Vitrine",
      title: "Une présentation claire qui retient l'attention",
      desc: "Mise en page aérée, marges propres et boutons d'action visibles pour que personne ne quitte la page en diagonale."
    },
    {
      badge: "Aperçu 02 • Boutique E-Commerce",
      title: "Un parcours d'achat fluide et rassurant",
      desc: "Mettez vos produits en avant avec des fiches lisibles, des visuels mis en valeur et un contact direct."
    },
    {
      badge: "Aperçu 03 • Mouvement & Vie",
      title: "Des éléments animés qui guident le regard",
      desc: "Défilement automatique des vitrines, transitions douces et appels à l'action mis en lumière au bon moment."
    }
  ];

  const badgeEl = document.getElementById("slide-badge");
  const titleEl = document.getElementById("slide-title");
  const descEl = document.getElementById("slide-desc");
  const dotsContainer = document.getElementById("slide-dots");
  const toggleBtn = document.getElementById("toggle-autoplay");

  let currentSlide = 0;
  let autoplay = true;

  function renderSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    const item = slides[currentSlide];
    if (badgeEl) badgeEl.textContent = item.badge;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;

    if (dotsContainer) {
      Array.from(dotsContainer.children).forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentSlide);
      });
    }
  }

  if (dotsContainer && badgeEl && titleEl && descEl) {
    slides.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dot-btn" + (idx === 0 ? " active" : "");
      btn.setAttribute("aria-label", `Diapositive ${idx + 1}`);
      btn.addEventListener("click", () => renderSlide(idx));
      dotsContainer.appendChild(btn);
    });

    setInterval(() => {
      if (autoplay) {
        renderSlide(currentSlide + 1);
      }
    }, 3600);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      autoplay = !autoplay;
      toggleBtn.textContent = autoplay ? "Pause" : "Lecture";
    });
  }

  // Apparition fluide des blocs quand on fait défiler
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Pré-remplissage du sujet d'e-mail par offre
  document.querySelectorAll("[data-offer]").forEach((link) => {
    link.addEventListener("click", () => {
      const offer = link.getAttribute("data-offer");
      if (offer) {
        link.setAttribute(
          "href",
          `mailto:contact@afr-digital.fr?subject=${encodeURIComponent("Devis " + offer + " - AFR DIGITAL")}`
        );
      }
    });
  });
});
