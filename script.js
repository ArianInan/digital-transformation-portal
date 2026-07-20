"use strict";

const portals = [
  {
    name: "UCube",
    href: "https://reports.unileverservices.com/",
    logo: "portal-logos/portal-1.png",
    theme: "blue"
  },
  {
    name: "DCODE",
    href: "https://dcode.unilever.com/ngui/",
    logo: "portal-logos/portal-2.png",
    theme: "cyan"
  },
  {
    name: "DUNAMIS",
    href: "https://ubl.barikoi.com/",
    logo: "portal-logos/portal-3.png",
    theme: "purple"
  },
  {
    name: "SalesXlens",
    href: "https://unileverump.cloud.looker.com/",
    logo: "portal-logos/portal-4.png",
    theme: "blue"
  }
];

const portalGrid = document.getElementById("portal-grid");
const teamModal = document.getElementById("team-modal");
const modalDialog = teamModal.querySelector(".modal__dialog");
const leadershipGrid = document.getElementById("leadership-grid");
const executionCardContainer = document.getElementById("execution-card");
let lastFocusedElement = null;

function createPortalCard(portal) {
  const article = document.createElement("article");
  article.className = `portal-card portal-card--${portal.theme}`;

  const logoLink = document.createElement("a");
  logoLink.className = "portal-logo-link";
  logoLink.href = portal.href;
  logoLink.target = "_blank";
  logoLink.rel = "noopener noreferrer";
  logoLink.setAttribute("aria-label", `Open ${portal.name} portal`);

  const orbit = document.createElement("span");
  orbit.className = "logo-orbit";
  orbit.setAttribute("aria-hidden", "true");

  const logoSurface = document.createElement("span");
  logoSurface.className = "logo-surface";

  const image = document.createElement("img");
  image.src = portal.logo;
  image.alt = `${portal.name} logo`;
  image.loading = "eager";

  logoSurface.appendChild(image);
  logoLink.append(orbit, logoSurface);

  const title = document.createElement("h2");
  title.className = "portal-name";
  title.textContent = portal.name;

  const portalButton = document.createElement("a");
  portalButton.className = "portal-link";
  portalButton.href = portal.href;
  portalButton.target = "_blank";
  portalButton.rel = "noopener noreferrer";
  portalButton.setAttribute("aria-label", `Go to ${portal.name}`);
  portalButton.textContent = 'Go to Portal';

  article.append(logoLink, title, portalButton);
  return article;
}

function createLeadershipCard(member) {
  const article = document.createElement("article");
  article.className = "leader-card";

  const photo = document.createElement("img");
  photo.className = "member-photo";
  photo.src = member.photo;
  photo.alt = `${member.name} profile photo`;

  const copy = document.createElement("div");
  copy.className = "member-copy";

  const name = document.createElement("h4");
  name.textContent = member.name;

  const designation = document.createElement("p");
  designation.className = "member-designation";
  designation.textContent = member.designation;

  const divider = document.createElement("div");
  divider.className = "member-divider";

  const role = document.createElement("p");
  role.className = "member-role";
  role.innerHTML = `
    <span class="role-icon" aria-hidden="true">${lightbulbIcon()}</span>
    <span>Product Vision &amp;<br />Business Leadership</span>
  `;

  copy.append(name, designation, divider, role);
  article.append(photo, copy);
  return article;
}

function createExecutionCard(member) {
  const article = document.createElement("article");
  article.className = "execution-card";

  const identity = document.createElement("div");
  identity.className = "execution-identity";

  const photo = document.createElement("img");
  photo.className = "member-photo member-photo--large";
  photo.src = member.photo;
  photo.alt = `${member.name} profile photo`;

  const copy = document.createElement("div");
  copy.className = "member-copy";

  const name = document.createElement("h4");
  name.textContent = member.name;

  const designation = document.createElement("p");
  designation.className = "member-designation";
  designation.textContent = member.designation;

  const team = document.createElement("p");
  team.className = "member-team";
  team.textContent = "Customer Development COE Team";

  copy.append(name, designation, team);
  identity.append(photo, copy);

  const divider = document.createElement("div");
  divider.className = "execution-divider";

  const skills = document.createElement("div");
  skills.className = "skills-grid";
  skills.innerHTML = `
    ${skillItem("design", "UX / UI Design")}
    ${skillItem("document", "Content Integration")}
    ${skillItem("code", "Front-End Development")}
    ${skillItem("shield", "Testing & Quality Assurance")}
    ${skillItem("settings", "Portal Architecture & Configuration")}
    ${skillItem("cloud", "Deployment & Maintenance")}
  `;

  article.append(identity, divider, skills);
  return article;
}

function skillItem(icon, label) {
  return `
    <div class="skill-item">
      <span class="skill-icon" aria-hidden="true">${skillIcon(icon)}</span>
      <span>${label}</span>
    </div>
  `;
}

function lightbulbIcon() {
  return `
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="M9 18h6M10 22h4" />
      <path d="M8.1 14.8A7 7 0 1 1 15.9 14.8C14.7 15.6 14 16.5 14 18h-4c0-1.5-.7-2.4-1.9-3.2Z" />
      <path d="M12 2V0M4.9 4.9 3.5 3.5M19.1 4.9l1.4-1.4" />
    </svg>
  `;
}

function skillIcon(name) {
  const icons = {
    design: '<svg viewBox="0 0 24 24"><path d="m3 21 3.5-1 11-11-2.5-2.5-11 11L3 21Z"/><path d="m14 4 2.5-2.5L19 4l-2.5 2.5"/><path d="M14 18h7M17.5 14.5V21"/></svg>',
    document: '<svg viewBox="0 0 24 24"><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-3.7 8-10V5l-8-3-8 3v7c0 6.3 8 10 8 10Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg>',
    settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3v-4h.1A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.1A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.2.4.6.8 1 1 .3.2.7.3 1.1.3h.1v4h-.1c-.4 0-.8.1-1.1.3-.4.2-.8.6-1 1Z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24"><path d="M16 16l-4-4-4 4M12 12v9"/><path d="M20.4 17.5A5 5 0 0 0 18 8.2 7 7 0 0 0 4.4 10.5 4.5 4.5 0 0 0 5 19h3"/></svg>'
  };
  return icons[name] || icons.code;
}

function renderPage() {
  portals.forEach((portal) => portalGrid.appendChild(createPortalCard(portal)));

  TEAM_MEMBERS.leadership.forEach((member) => {
    leadershipGrid.appendChild(createLeadershipCard(member));
  });

  executionCardContainer.appendChild(createExecutionCard(TEAM_MEMBERS.execution));
}

function getFocusableElements() {
  return [...modalDialog.querySelectorAll(
    'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )];
}

function openTeamModal() {
  lastFocusedElement = document.activeElement;
  teamModal.classList.add("is-open");
  teamModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => modalDialog.focus());
}

function closeTeamModal() {
  teamModal.classList.remove("is-open");
  teamModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

function handleModalKeys(event) {
  if (!teamModal.classList.contains("is-open")) return;

  if (event.key === "Escape") {
    closeTeamModal();
    return;
  }

  if (event.key !== "Tab") return;

  const focusable = getFocusableElements();
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

renderPage();

document.querySelectorAll("[data-open-team]").forEach((button) => {
  button.addEventListener("click", openTeamModal);
});

document.querySelectorAll("[data-close-team]").forEach((button) => {
  button.addEventListener("click", closeTeamModal);
});

document.addEventListener("keydown", handleModalKeys);
