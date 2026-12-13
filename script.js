document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  let animationsActive = true;
  const toggleMotionBtn = document.getElementById("toggle-motion");
  if (toggleMotionBtn) {
    toggleMotionBtn.addEventListener("click", () => {
      animationsActive = !animationsActive;
      document.body.classList.toggle("paused-motion", !animationsActive);
      toggleMotionBtn.textContent = animationsActive ? "Pause animations" : "Reprendre animations";
    });
  }

  // Phrases lumineuses qui changent automatiquement
  const phrases = [
    "faire grandir votre activité.",
    "donner vie à votre marque en ligne.",
    "transformer vos visites en clients."
  ];
  const rotatingEl = document.getElementById("rotating-phrase");
  let phraseIdx = 0;

  if (rotatingEl) {
    setInterval(() => {
      if (!animationsActive) return;
      rotatingEl.classList.add("fade");
      setTimeout(() => {
        phraseIdx = (phraseIdx + 1) % phrases.length;
        rotatingEl.textContent = phrases[phraseIdx];
        rotatingEl.classList.remove("fade");
      }, 280);
    }, 3400);
  }

  // Carrousel interactif de solutions numériques
  const slides = [
    {
      pill: "MODULE 01 / 04",
      metric: "⚡ Rapide & Mobile",
      heading: "Vitrine Haute Conversion",
      text: "Un design moderne, des zones lumineuses et des boutons d'action clairs pour capter l'attention dès les premières secondes.",
      tags: ["Responsive", "Appel direct", "Sur mesure"]
    },
    {
      pill: "MODULE 02 / 04",
      metric: "🛒 Parcours Fluide",
      heading: "Boutique E-Commerce Sur Mesure",
      text: "Mettez vos produits en avant avec une structure claire, des visuels soignés et une navigation simple sur téléphone.",
      tags: ["Catalogue", "Fiches produits", "Conversion"]
    },
    {
      pill: "MODULE 03 / 04",
      metric: "✨ Identité Forte",
      heading: "Design & Mouvement Maîtrisés",
      text: "Bannières animées, badges dynamiques et mise en page aérée pour éviter l'effet page figée ou bloc de texte.",
      tags: ["Visuels vivants", "Marges propres", "Contrôle pause"]
    },
    {
      pill: "MODULE 04 / 04",
      metric: "📈 Visibilité",
      heading: "SEO & Présence Locale",
      text: "Structure propre et messages ciblés pour aider vos futurs clients à vous trouver et vous contacter sans friction.",
      tags: ["Référencement", "WhatsApp & E-mail", "7j/7"]
    }
  ];

  const screenEl = document.querySelector(".carousel-screen");
  const pillEl = document.getElementById("slide-pill");
  const metricEl = document.getElementById("slide-metric");
  const headingEl = document.getElementById("slide-heading");
  const textEl = document.getElementById("slide-text");
  const tagsEl = document.getElementById("slide-tags");
  const dotsEl = document.getElementById("carousel-dots");
  const prevBtn = document.getElementById("prev-slide");
  const nextBtn = document.getElementById("next-slide");

  let activeSlide = 0;

  function showSlide(index) {
    activeSlide = (index + slides.length) % slides.length;
    const item = slides[activeSlide];

    if (screenEl) screenEl.classList.add("switching");
    setTimeout(() => {
      if (pillEl) pillEl.textContent = item.pill;
      if (metricEl) metricEl.textContent = item.metric;
      if (headingEl) headingEl.textContent = item.heading;
      if (textEl) textEl.textContent = item.text;
      if (tagsEl) {
        tagsEl.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join("");
      }
      if (dotsEl) {
        Array.from(dotsEl.children).forEach((d, idx) => {
          d.classList.toggle("active", idx === activeSlide);
        });
      }
      if (screenEl) screenEl.classList.remove("switching");
    }, 160);
  }

  if (dotsEl) {
    slides.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dot-btn" + (idx === 0 ? " active" : "");
      btn.setAttribute("aria-label", `Voir le module ${idx + 1}`);
      btn.addEventListener("click", () => showSlide(idx));
      dotsEl.appendChild(btn);
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => showSlide(activeSlide - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showSlide(activeSlide + 1));

  setInterval(() => {
    if (animationsActive) {
      showSlide(activeSlide + 1);
    }
  }, 4000);

  // Pré-remplissage sujet e-mail par offre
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
