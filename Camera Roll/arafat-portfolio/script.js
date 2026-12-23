(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  const safeUrl = (value = "") => {
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };

  const initials = (name = "Arafat Hossain") => name.trim().split(/\s+/).slice(0, 2).map(part => part[0] || "").join("").toUpperCase();
  const name = data.name || "Arafat Hossain";
  const linkedin = safeUrl(data.linkedin) || "https://www.linkedin.com/in/arafat-hossain-9a4a20457/";

  document.title = `${name} | Portfolio`;
  $("#heroName").innerHTML = `${escapeHTML(name)}<span class="hero-period">.</span>`;
  $("#cardName").textContent = name;
  $("#avatarInitials").textContent = initials(name);
  $("#heroHeadline").textContent = data.headline || "A portfolio of ideas, projects, and progress.";
  $("#heroIntro").textContent = data.intro || "Welcome to my portfolio. Explore my background, technical interests, projects, and ways to connect.";
  $("#cardRole").textContent = data.role || "Personal portfolio";
  $("#aboutLead").textContent = data.aboutLead || "This is my space to share the work I create, the things I learn, and the ideas I explore.";
  $("#aboutBody").textContent = data.about || "Use this section to introduce yourself in your own words.";
  $("#heroLocation").textContent = data.location ? `Based in ${data.location}` : "Based online";
  $("#linkedinButton").href = linkedin;
  $$("a[href*='linkedin.com/in/arafat-hossain-9a4a20457']").forEach(link => link.href = linkedin);

  const renderEmpty = (title, body) => `<div class="empty-state"><span class="empty-mark">✳</span><div><h3>${escapeHTML(title)}</h3><p>${escapeHTML(body)}</p></div></div>`;

  const skills = Array.isArray(data.skills) ? data.skills.filter(Boolean) : [];
  const skillsGrid = $("#skillsGrid");
  if (skills.length) {
    skillsGrid.innerHTML = `<div class="skill-card skill-card-wide"><div class="skill-card-top"><span class="skill-number">01</span><span class="skill-symbol">✳</span></div><h3>My toolkit</h3><p>Technologies and tools I work with.</p><div class="skill-tags">${skills.map(skill => `<span>${escapeHTML(skill)}</span>`).join("")}</div></div>`;
  } else {
    skillsGrid.innerHTML = renderEmpty("Your skills will appear here", "Open site-data.js and add the technologies, tools, and topics you actually use.");
  }

  const projects = Array.isArray(data.projects) ? data.projects.filter(project => project && project.title) : [];
  const projectsGrid = $("#projectsGrid");
  if (projects.length) {
    projectsGrid.innerHTML = projects.map((project, index) => {
      const projectUrl = safeUrl(project.link);
      const codeUrl = safeUrl(project.code);
      const tags = Array.isArray(project.tags) ? project.tags : [];
      return `<article class="project-card reveal"><div class="project-visual project-visual-${index % 3}"><span class="project-index">${escapeHTML(project.number || String(index + 1).padStart(2, "0"))} / PROJECT</span><span class="project-visual-symbol">${["⌘", "◈", "✳"][index % 3]}</span><span class="project-visual-caption">SELECTED WORK</span></div><div class="project-info"><div><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description || "Project description coming soon.")}</p></div><div class="project-footer"><div class="project-tags">${tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div><div class="project-links">${projectUrl ? `<a href="${escapeHTML(projectUrl)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHTML(project.title)}">Live ↗</a>` : ""}${codeUrl ? `<a href="${escapeHTML(codeUrl)}" target="_blank" rel="noopener noreferrer" aria-label="View source code for ${escapeHTML(project.title)}">Code ↗</a>` : ""}</div></div></div></article>`;
    }).join("");
    observeReveals();
  } else {
    projectsGrid.innerHTML = renderEmpty("Your work deserves the spotlight", "Add your real projects in site-data.js with a title, short description, technology tags, and links.");
  }

  const renderTimeline = (items, type) => {
    const valid = Array.isArray(items) ? items.filter(item => item && (item.role || item.qualification || item.organization || item.institution)) : [];
    if (!valid.length) return renderEmpty(`Add your ${type.toLowerCase()} details`, `Your ${type.toLowerCase()} timeline will appear here after you update site-data.js.`);
    return valid.map(item => {
      const title = item.role || item.qualification || "";
      const organization = item.organization || item.institution || "";
      return `<article class="timeline-item"><span class="timeline-dot"></span><p class="timeline-period">${escapeHTML(item.period || "")}</p><h4>${escapeHTML(title)}</h4><p class="timeline-org">${escapeHTML(organization)}</p>${item.description ? `<p class="timeline-description">${escapeHTML(item.description)}</p>` : ""}</article>`;
    }).join("");
  };
  $("#experienceList").innerHTML = renderTimeline(data.experience, "Experience");
  $("#educationList").innerHTML = renderTimeline(data.education, "Education");

  const facts = Array.isArray(data.facts) ? data.facts.filter(fact => fact && fact.label && fact.value) : [];
  if (facts.length) {
    $("#aboutFacts").innerHTML = facts.map(fact => `<div class="fact-item"><span>${escapeHTML(fact.label)}</span><strong>${escapeHTML(fact.value)}</strong></div>`).join("");
  }

  const contactActions = $("#contactActions");
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const actions = [];
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    actions.push(`<a class="button button-light" href="mailto:${escapeHTML(email)}">Email me <span aria-hidden="true">↗</span></a>`);
  }
  actions.push(`<a class="button button-outline-light" href="${escapeHTML(linkedin)}" target="_blank" rel="noopener noreferrer">Message me on LinkedIn <span aria-hidden="true">↗</span></a>`);
  if (data.resume) {
    const resumeUrl = safeUrl(data.resume);
    if (resumeUrl) actions.push(`<a class="button button-outline-light" href="${escapeHTML(resumeUrl)}" target="_blank" rel="noopener noreferrer">View résumé <span aria-hidden="true">↗</span></a>`);
  }
  contactActions.innerHTML = actions.join("");
  $("#currentYear").textContent = new Date().getFullYear();

  const menuToggle = $("#menuToggle");
  const primaryNav = $("#primaryNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });
  $$("#primaryNav a").forEach(link => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }));

  function observeReveals() {
    const revealElements = $$(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach(el => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach(el => observer.observe(el));
  }
  observeReveals();
})();
