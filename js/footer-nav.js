(() => {
  const links = [
    ["Inicio", "corrosion-labs.html"],
    ["Erosion Records", "erosion/"],
    ["Colecciones", "pages/collections.html"],
    ["Herramientas", "tools/"],
    ["Corrosion Strategies", "strategies/"],
    ["Idea Collider", "idea-collider/"],
    ["Condiciones", "pages/condiciones.html"],
    ["Hub", "pages/hub.html"],
    ["Contacto", "pages/contacto.html"]
  ];

  const script = document.currentScript;
  const root = new URL("../", script.src);
  const currentPage = new URL(window.location.href);

  function appendLinks(container) {
    links.forEach(([name, destination]) => {
      const link = document.createElement("a");
      const url = new URL(destination, root);
      link.href = url.href;
      link.textContent = name;

      if (url.pathname === currentPage.pathname) {
        link.setAttribute("aria-current", "page");
      }

      container.appendChild(link);
    });
  }

  function buildNavigation(className, label) {
    const navigation = document.createElement("nav");
    navigation.className = className;
    navigation.setAttribute("aria-label", label);
    appendLinks(navigation);

    return navigation;
  }

  function buildSiteNavigation(panelId) {
    const navigation = document.createElement("nav");
    const brand = document.createElement("img");
    const toggle = document.createElement("button");
    const panel = document.createElement("div");

    navigation.className = "site-nav";
    navigation.setAttribute("aria-label", "Índice principal");

    brand.className = "site-nav-brand";
    brand.src = new URL("../img/branding/corrosion-c-animated.webp", script.src).href;
    brand.alt = "Corrosion Labs";
    brand.width = 40;
    brand.height = 40;
    brand.decoding = "async";

    toggle.className = "site-nav-toggle";
    toggle.type = "button";
    toggle.textContent = "☰";
    toggle.setAttribute("aria-label", "Abrir navegación");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", panelId);

    panel.className = "site-nav-panel";
    panel.id = panelId;
    panel.setAttribute("aria-hidden", "true");
    panel.setAttribute("inert", "");
    appendLinks(panel);

    navigation.append(brand, toggle, panel);

    function setOpen(open) {
      navigation.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar navegación" : "Abrir navegación");
      panel.setAttribute("aria-hidden", String(!open));
      panel.toggleAttribute("inert", !open);
    }

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("click", (event) => {
      if (toggle.getAttribute("aria-expanded") === "true" && !navigation.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    return navigation;
  }

  document.querySelectorAll(".site-nav").forEach((navigation, index) => {
    navigation.replaceWith(buildSiteNavigation(`site-nav-panel-${index + 1}`));
  });

  document.querySelectorAll(".footer").forEach((footer) => {
    if (footer.querySelector(".footer-nav")) {
      return;
    }

    const navigation = buildNavigation("footer-nav", "Navegación inferior");
    const firstActions = footer.querySelector(".footer-actions");
    footer.insertBefore(navigation, firstActions || null);
  });
})();
