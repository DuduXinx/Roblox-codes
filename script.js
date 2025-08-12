document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const navToggleButton = document.getElementById("nav-toggle");
  const menuList = document.getElementById("menu-list");

  function setMenuOpen(isOpen) {
    if (!navToggleButton || !menuList) return;
    navToggleButton.setAttribute("aria-expanded", String(isOpen));
    menuList.classList.toggle("open", isOpen);
  }

  if (navToggleButton && menuList) {
    navToggleButton.addEventListener("click", () => {
      const isExpanded = navToggleButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isExpanded);
    });

    // Fecha o menu ao clicar em um link de navegação (em telas pequenas)
    menuList.addEventListener("click", (event) => {
      const target = event.target;
      if (target instanceof HTMLAnchorElement && target.getAttribute("href")?.startsWith("#")) {
        setMenuOpen(false);
      }
    });
  }

  // Rolagem suave para âncoras internas
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.matches('a[href^="#"]')) {
      const href = target.getAttribute("href");
      const id = href?.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (el) {
        event.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.pushState(null, "", `#${id}`);
      }
    }
  });
});