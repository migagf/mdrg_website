// ============================================================
// main.js — Renders data from data.js and handles interactions
// ============================================================

document.addEventListener("DOMContentLoaded", () => {

  // ---- Populate hero stats ----
  document.getElementById("stat-pubs").textContent    = LAB.stats.publications;
  document.getElementById("stat-projects").textContent = LAB.stats.projects;
  document.getElementById("stat-members").textContent  = LAB.stats.members;

  // ---- Research projects ----
  const projectsGrid = document.getElementById("projectsGrid");
  PROJECTS.forEach(p => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-tag">${p.tag}</div>
      <div class="project-name">${p.name}</div>
      <div class="project-desc">${p.description}</div>
    `;
    projectsGrid.appendChild(card);
  });

  // ---- Publications ----
  const pubList = document.getElementById("pubList");

  function renderPubs(filter) {
    pubList.innerHTML = "";
    const filtered = filter === "all" ? PUBLICATIONS : PUBLICATIONS.filter(p => p.type === filter);
    filtered.forEach(p => {
      const item = document.createElement("div");
      item.className = "pub-item";
      const badgeClass = p.type === "journal" ? "badge-journal" : "badge-conference";
      const badgeLabel = p.type === "journal" ? "Journal" : "Conference";
      const titleEl = p.doi
        ? `<a href="${p.doi}" target="_blank" rel="noopener" class="pub-title" style="color:inherit;">${p.title}</a>`
        : `<div class="pub-title">${p.title}</div>`;
      item.innerHTML = `
        <div class="pub-year">${p.year}</div>
        <div>
          ${titleEl}
          <div class="pub-authors">${p.authors}</div>
          <div class="pub-journal">${p.venue}</div>
        </div>
        <span class="pub-badge ${badgeClass}">${badgeLabel}</span>
      `;
      pubList.appendChild(item);
    });
  }

  renderPubs("all");

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPubs(btn.dataset.filter);
    });
  });

  // ---- News ----
  const newsGrid = document.getElementById("newsGrid");
  NEWS.forEach(n => {
    const card = document.createElement("div");
    card.className = "news-card";
    card.innerHTML = `
      <div class="news-date">${n.date}</div>
      <div class="news-headline">${n.headline}</div>
      <div class="news-body">${n.body}</div>
    `;
    newsGrid.appendChild(card);
  });

  // ---- Team ----
  const teamGrid = document.getElementById("teamGrid");
  TEAM.forEach(m => {
    const initials = m.initials || m.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    const card = document.createElement("div");
    card.className = "member-card";
    card.innerHTML = `
      <div class="member-avatar ${m.role === 'pi' ? 'pi' : ''}">${initials}</div>
      <div class="member-name">${m.name}</div>
      <div class="member-role">${m.title}</div>
    `;
    teamGrid.appendChild(card);
  });

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll("section[id], div[id='home']");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  document.querySelectorAll("section[id]").forEach(sec => observer.observe(sec));

  // ---- Mobile nav toggle ----
  const toggle = document.getElementById("navToggle");
  const navLinksEl = document.getElementById("navLinks");
  toggle.addEventListener("click", () => navLinksEl.classList.toggle("open"));
  navLinksEl.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => navLinksEl.classList.remove("open"));
  });

});
