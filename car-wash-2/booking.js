(function () {
  const config = window.SITE_CONFIG || {};
  const contact = config.contact || {};
  const whatsappNumber = contact.whatsappNumber || "526861352440";

  const form = document.querySelector("#bookCar");
  if (!(form instanceof HTMLFormElement)) return;

  const moreLink = document.querySelector("#wash-more-link");
  if (moreLink instanceof HTMLAnchorElement) {
    const facebookUrl = (config.moreLink && config.moreLink.url) || contact.facebookUrl;
    if (facebookUrl) moreLink.href = facebookUrl;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const selected = form.querySelector('input[name="wash_packages"]:checked');
    const packageName = selected instanceof HTMLInputElement ? selected.value.trim() : "";

    const message = packageName
      ? `Hola, me interesa el ${packageName} de lavado a domicilio. ¿Me pueden dar más información?`
      : "Hola, me interesa el servicio de lavado a domicilio. ¿Me pueden dar información de sus paquetes?";

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
})();
