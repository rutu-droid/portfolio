(function () {
  "use strict";

  const data = window.portfolioData;
  const content = document.querySelector("#portfolio-content");

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  const sectionHeading = (number, label, title, description = "", id = "") => `
    <div class="section-heading reveal">
      <p class="section-kicker"><span>${number}</span> / ${label}</p>
      <h2${id ? ` id="${id}"` : ""}>${title}</h2>
      ${description ? `<p class="section-description">${description}</p>` : ""}
    </div>`;

  const renderAbout = () => `
    <section class="content-section about-section" id="about" aria-labelledby="about-title">
      <div class="container about-layout">
        <div class="about-main">
          <p class="section-kicker reveal"><span>01</span> / ${escapeHtml(data.about.kicker)}</p>
          <h2 class="about-title reveal" id="about-title">${data.about.heading}</h2>
          <div class="about-copy reveal">${data.about.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>
          <a class="inline-link reveal" href="#experience">A little more about my journey <span aria-hidden="true">↘</span></a>
        </div>
        <div class="about-side reveal">
          <div class="about-side-label"><span class="status-dot" aria-hidden="true"></span> THE SHORT VERSION</div>
          <div class="fact-list">${data.about.facts.map((fact, index) => `
            <div class="fact">
              <span class="fact-index">0${index + 1}</span>
              <strong>${escapeHtml(fact.value)}</strong>
              <span>${escapeHtml(fact.label)}</span>
            </div>`).join("")}
          </div>
          <div class="about-signoff">Curious by nature. <span>Engineer by choice.</span></div>
        </div>
      </div>
    </section>`;

  const renderSkills = () => `
    <section class="content-section skills-section" id="skills" aria-labelledby="skills-title">
      <div class="container">
        ${sectionHeading("02", "TOOLKIT", "The tools behind<br />the <em>work.</em>", "A practical toolkit for taking ideas from protocol design to production.", "skills-title")}
        <div class="skills-grid">
          ${data.skills.map((group, index) => `
            <article class="skill-card reveal" style="--reveal-delay:${index * 70}ms">
              <div class="skill-card-top"><span class="skill-icon" aria-hidden="true">${escapeHtml(group.icon)}</span><span class="skill-count">0${index + 1}</span></div>
              <h3>${escapeHtml(group.title)}</h3>
              <ul class="skill-tags">${group.items.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}</ul>
            </article>`).join("")}
        </div>
      </div>
    </section>`;

  const renderExperience = () => `
    <section class="content-section experience-section" id="experience" aria-labelledby="experience-title">
      <div class="container experience-layout">
        <div class="experience-intro">
          ${sectionHeading("03", "WHERE I'VE WORKED", "Experience<br />in <em>motion.</em>", "A mix of product teams and independent work, all focused on building useful things on-chain.", "experience-title")}
          <div class="timeline-note"><span class="status-dot" aria-hidden="true"></span> Currently building at Jaisvik</div>
        </div>
        <div class="timeline">
          ${data.experience.map((job, index) => `
            <article class="timeline-item reveal" style="--reveal-delay:${index * 90}ms">
              <span class="timeline-marker${job.current ? " is-current" : ""}" aria-hidden="true"></span>
              <div class="timeline-meta"><span>${escapeHtml(job.dates)}</span>${job.current ? '<span class="current-label">CURRENT</span>' : ""}</div>
              <h3>${escapeHtml(job.role)}</h3>
              <p class="timeline-company">${escapeHtml(job.company)} <span>·</span> ${escapeHtml(job.location)}</p>
              <ul class="timeline-details">${job.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}</ul>
              <div class="timeline-tags">${job.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
            </article>`).join("")}
        </div>
      </div>
    </section>`;

  const renderProjects = () => `
    <section class="content-section projects-section" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <div class="projects-heading-row">
          ${sectionHeading("04", "SELECTED WORK", "A few things I've<br />helped <em>bring to life.</em>", "A selection of blockchain products and experiments across protocols, DeFi and digital ownership.", "projects-title")}
          <span class="project-total">10 PROJECTS<br /><span>AND COUNTING ↗</span></span>
        </div>
        <div class="projects-grid">
          ${data.projects.map((project, index) => `
            <article class="project-card reveal${project.featured ? " project-featured" : ""}" style="--reveal-delay:${(index % 3) * 70}ms">
              <div class="project-card-top">
                <span class="project-number">PROJECT / ${String(index + 1).padStart(2, "0")}</span>
                <span class="project-arrow" aria-hidden="true">↗</span>
              </div>
              <div class="project-visual" aria-hidden="true">
                <span class="visual-orbit orbit-a"></span><span class="visual-orbit orbit-b"></span>
                <span class="visual-node visual-node-a"></span><span class="visual-node visual-node-b"></span>
                <span class="visual-core">${project.featured ? "L1" : String(index + 1).padStart(2, "0")}</span>
                <span class="visual-cross">+</span>
              </div>
              <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
              <h3>${escapeHtml(project.title)}</h3>
              <p class="project-description">${escapeHtml(project.description)}</p>
              <div class="project-tags">${project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
              <div class="project-links" aria-label="${escapeHtml(project.title)} links">
                ${project.links
                  ? project.links.map((link) => `<a class="project-link" href="${escapeHtml(link.href)}" title="${escapeHtml(link.address || link.label)}" aria-label="${escapeHtml(link.label)}${link.address ? `: ${escapeHtml(link.address)}` : ""}" target="_blank" rel="noreferrer">${escapeHtml(link.label)} <span aria-hidden="true">↗</span></a>`).join("")
                  : '<span class="project-placeholder" title="Project links will be added when available">GitHub <span aria-hidden="true">↗</span></span><span class="project-placeholder" title="Project links will be added when available">Live demo <span aria-hidden="true">↗</span></span>'}
              </div>
            </article>`).join("")}
        </div>
      </div>
    </section>`;

  const renderEducation = () => `
    <section class="content-section education-section" id="education" aria-labelledby="education-title">
      <div class="container education-layout">
        ${sectionHeading("05", "THE FOUNDATION", "Learning is part<br />of the <em>build.</em>", "", "education-title")}
        <div class="education-list">
          ${data.education.map((item, index) => `
            <article class="education-item reveal" style="--reveal-delay:${index * 100}ms">
              <span class="education-index">0${index + 1}</span>
              <div><h3>${escapeHtml(item.qualification)}</h3><p>${escapeHtml(item.institution)}${item.mark ? ` <span>· ${escapeHtml(item.mark)}</span>` : ""}</p></div>
              <span class="education-year">${escapeHtml(item.year)}</span>
            </article>`).join("")}
        </div>
      </div>
    </section>`;

  const renderContact = () => {
    const github = data.contact.github
      ? `<a href="${escapeHtml(data.contact.github)}" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>`
      : "";
    return `
      <section class="content-section contact-section" id="contact" aria-labelledby="contact-title">
        <div class="container contact-layout">
          <div class="contact-copy">
            ${sectionHeading("06", "SAY HELLO", "Have a good one<br />in <em>mind?</em>", "Have a project, a protocol problem, or just want to talk about what’s next? My inbox is open.", "contact-title")}
            <a class="contact-email" href="mailto:${escapeHtml(data.contact.email)}">${escapeHtml(data.contact.email)} <span aria-hidden="true">↗</span></a>
            <div class="social-links">
              <a href="${escapeHtml(data.contact.linkedin)}" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              ${github}
              <span class="contact-location">${escapeHtml(data.contact.location)}</span>
            </div>
          </div>
          <form class="contact-form reveal" id="contact-form">
            <p class="form-heading">SEND A NOTE <span>— I’LL GET BACK TO YOU</span></p>
            <label for="contact-name">Your name</label>
            <input id="contact-name" name="name" autocomplete="name" placeholder="How should I call you?" required />
            <label for="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required />
            <label for="contact-message">What's on your mind?</label>
            <textarea id="contact-message" name="message" rows="3" placeholder="A little about your project..." required></textarea>
            <button class="button button-primary form-submit" type="submit">Open email app <span aria-hidden="true">↗</span></button>
            <p class="form-note">This opens your email app with your message ready to send.</p>
          </form>
        </div>
      </section>`;
  };

  content.innerHTML = [
    renderAbout(),
    renderSkills(),
    renderExperience(),
    renderProjects(),
    renderEducation(),
    renderContact()
  ].join("");

  document.querySelector("#hero-specialty").textContent = data.profile.specialty;
  document.querySelector("#hero-location").textContent = `— ${data.profile.location}`;
  document.querySelector("#hero-title").innerHTML = `${escapeHtml(data.profile.firstName)}<br /><span>${escapeHtml(data.profile.lastName)}</span><span class="hero-period">.</span>`;
  document.querySelector("#hero-role").textContent = data.profile.role;
  document.querySelector("#hero-intro").textContent = data.profile.introduction;
  document.querySelector("#hero-availability").textContent = data.profile.availability;
  const typedTagline = document.querySelector(".typed-tagline");
  typedTagline.setAttribute("aria-label", data.profile.tagline);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typedTagline.textContent = data.profile.tagline;
  } else {
    let typedCharacters = 0;
    const typeNextCharacter = () => {
      typedTagline.textContent = data.profile.tagline.slice(0, typedCharacters);
      typedCharacters += 1;
      if (typedCharacters <= data.profile.tagline.length) {
        window.setTimeout(typeNextCharacter, 34);
      }
    };
    typeNextCharacter();
  }

  const themeToggle = document.querySelector(".theme-toggle");
  const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#0b0d0e" : "#f4f4ef";
    localStorage.setItem("portfolio-theme", theme);
  };
  const savedTheme = localStorage.getItem("portfolio-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  setTheme(savedTheme || preferredTheme);
  themeToggle.addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("is-open", !expanded);
  });
  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    }
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

  const contactForm = document.querySelector("#contact-form");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const subject = `Portfolio hello from ${formData.get("name")}`;
    const body = `${formData.get("message")}\n\nFrom: ${formData.get("name")}\nReply to: ${formData.get("email")}`;
    window.location.href = `mailto:${encodeURIComponent(data.contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  document.querySelector("#copyright-year").textContent = new Date().getFullYear();
})();
