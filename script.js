document.addEventListener("DOMContentLoaded", () => {
  // Mise à jour automatique de l'année dans le pied de page
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Pré-remplissage du sujet d'e-mail quand un visiteur clique sur une offre
  const offerLinks = document.querySelectorAll("[data-offer]");
  offerLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const offerName = link.getAttribute("data-offer");
      if (offerName) {
        const subject = encodeURIComponent(`Demande de devis - ${offerName} (AFR DIGITAL)`);
        link.setAttribute("href", `mailto:contact@afr-digital.fr?subject=${subject}`);
      }
    });
  });
});
