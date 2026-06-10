const portals = [
  {
    name: "UCube",
    href: "https://reports.unileverservices.com/",
    logo: "portal-logos/portal-1.png"
  },
  {
    name: "DCODE",
    href: "https://dcode.unilever.com/ngui/",
    logo: "portal-logos/portal-2.png"
  },
  {
    name: "DUNAMIS",
    href: "https://ubl.barikoi.com/",
    logo: "portal-logos/portal-3.png"
  },
  {
    name: "SalesXlens",
    href: "https://unileverump.cloud.looker.com/",
    logo: "portal-logos/portal-4.png"
  }
];

const portalGrid = document.getElementById("portal-grid");

portals.forEach((portal) => {
  const item = document.createElement("a");
  item.className = "portal-item";
  item.href = portal.href;
  item.target = "_blank";
  item.rel = "noopener noreferrer";
  item.setAttribute("aria-label", portal.name);

  item.innerHTML = `
    <div class="logo-circle">
      <img src="${portal.logo}" alt="${portal.name} logo" />
    </div>
    <div class="portal-name">${portal.name}</div>
    <div class="portal-button">→</div>
  `;

  portalGrid.appendChild(item);
});
