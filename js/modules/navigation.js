const pageNames = {
  overview: "Übersicht",
  stations: "Bahnhöfe",
  changes: "Änderungen",
  announcements: "Durchsagen",
  displays: "Anzeiger"
};

export function initNavigation() {
  const links = document.querySelectorAll("[data-view]");
  const title = document.querySelector("#page-title");

  links.forEach((link) => {
    link.addEventListener("click", () => {
      links.forEach((item) => item.classList.remove("is-active"));
      link.classList.add("is-active");

      const view = link.dataset.view;
      if (title && pageNames[view]) title.textContent = pageNames[view];

      if (view !== "overview") {
        const root = document.querySelector("#view-root");
        if (root) {
          root.innerHTML = `
            <div class="welcome-row">
              <div>
                <h2>${pageNames[view]}</h2>
                <p>Dieses Modul ist in der Grundstruktur vorbereitet und wird in einem späteren Entwicklungsschritt umgesetzt.</p>
              </div>
              <span class="state-label"><span class="status-dot"></span> Noch nicht eingerichtet</span>
            </div>
          `;
        }
      } else {
        window.location.hash = "overview";
        window.location.reload();
      }
    });
  });
}
