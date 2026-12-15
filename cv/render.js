(() => {
  const content = window.CV_CONTENT;
  function detectPreferredLanguage() {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
    for (const locale of candidates) {
      if (typeof locale !== 'string') continue;
      const normalized = locale.trim().toLowerCase();
      if (normalized === 'pt' || normalized.startsWith('pt-')) return 'pt-BR';
      if (normalized === 'en' || normalized.startsWith('en-')) return 'en';
    }
    return 'en';
  }

  const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
  let language = ['en', 'pt-BR'].includes(requestedLanguage)
    ? requestedLanguage
    : detectPreferredLanguage();
  let revealObserver = null;

  const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  const renderLinks = (links) => links.map((link) => (
    `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`
  )).join('');

  const renderProjects = (projects) => projects.map((project) => `
    <article class="cv-entry">
      <h4>${escapeHtml(project.title)}</h4>
      <p>${escapeHtml(project.body)}</p>
    </article>
  `).join('');

  const renderExperience = (roles) => roles.map((role, index) => `
    <li class="cv-role">
      <div class="cv-role-head">
        <span class="cv-role-period">${escapeHtml(role.period)}</span>
        <h3 class="cv-role-title">${escapeHtml(role.role)}${role.tag ? ` <span class="cv-role-tag">${escapeHtml(role.tag)}</span>` : ''}</h3>
      </div>
      <div class="cv-role-projects">${renderProjects(role.projects)}</div>
    </li>
    ${index < roles.length - 1 && roles[index + 1].tag !== role.tag ? '<li class="cv-timeline-end cv-timeline-company-break" aria-hidden="true"></li>' : ''}
  `).join('');

  const renderSystemName = (system) => (/^https:\/\//.test(system.url || '')
    ? `<a href="${escapeHtml(system.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(system.name)}</a>`
    : escapeHtml(system.name));

  const renderSystems = (systems) => systems.map((system) => `
    <li><strong>${renderSystemName(system)}</strong><span>${escapeHtml(system.body)}</span></li>
  `).join('');

  // Research titles link to the published evidence; only HTTPS targets become anchors.
  const renderResearchTitle = (study) => (/^https:\/\//.test(study.url || '')
    ? `<a href="${escapeHtml(study.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(study.title)}</a>`
    : escapeHtml(study.title));

  const renderResearch = (studies) => studies.map((study) => `
    <li class="research-record">
      <h3>${renderResearchTitle(study)}</h3>
      <p>${escapeHtml(study.body)}</p>
    </li>
  `).join('');

  const renderTags = (tags) => tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('');
  const renderLanguages = (languages) => languages.map((item) => `
    <li class="language-record">
      <div class="language-primary">
        <strong>${escapeHtml(item.name)}</strong>
        <span>${escapeHtml(item.level)}</span>
      </div>
      ${item.certification ? `
        <small class="language-credential">
          ${item.url
            ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.certification)}</a>`
            : `<span>${escapeHtml(item.certification)}</span>`}
          <time>${escapeHtml(item.date)}</time>
        </small>
      ` : ''}
    </li>
  `).join('');
  const renderEducation = (education) => education
    .split(' · ')
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');
  const renderMentors = () => (window.MENTOR_CONTENT || []).map((mentor) => {
    const copy = mentor[language];
    const portrait = mentor.photo
      ? `<img src="${escapeHtml(mentor.photo)}" alt="">`
      : escapeHtml(mentor.initials);
    const record = `
      <span class="cv-mentor-portrait" aria-hidden="true">${portrait}</span>
      <span><strong>${escapeHtml(copy.name)}</strong><small>${escapeHtml(copy.note)}</small></span>
    `;
    return `
      <a class="cv-mentor cv-mentor-screen" href="${escapeHtml(mentor.linkedin)}" target="_blank" rel="noopener noreferrer">${record}</a>
      <a class="cv-mentor cv-mentor-print" href="${escapeHtml(mentor.linkedin)}" target="_blank" rel="noopener noreferrer">${record}</a>
    `;
  }).join('');

  function toolbarLabels() {
    return language === 'pt-BR'
      ? {
          aria: 'Ações do currículo',
          back: 'Voltar ao portfólio',
          download: 'Baixar PDF',
        }
      : {
          aria: 'CV actions',
          back: 'Back to portfolio',
          download: 'Download PDF',
        };
  }

  function updateUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState(null, '', url);
  }

  function initializeCvMotion() {
    revealObserver?.disconnect();
    const targets = [...document.querySelectorAll('.main-column > .cv-block, .side-column > .cv-block, .cv-footnote')];
    targets.forEach((element) => { element.dataset.reveal = ''; });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((element) => element.classList.add('is-revealed'));
      return;
    }

    document.documentElement.classList.add('motion-ready');
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver?.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    targets.forEach((element) => revealObserver.observe(element));
  }

  function updateDocument(nextLanguage = language) {
    language = nextLanguage === 'pt-BR' ? 'pt-BR' : 'en';
    const cv = content[language];
    const toolbar = toolbarLabels();
    const suffix = language === 'pt-BR' ? 'pt-BR' : 'en';
    const pdfName = `alexsandro-pessoa-cv-${suffix}.pdf`;

    document.documentElement.lang = language;
    document.title = cv.documentTitle;
    document.body.innerHTML = `
      <header class="cv-toolbar" aria-label="${escapeHtml(toolbar.aria)}">
        <a class="toolbar-back" href="../?lang=${encodeURIComponent(language)}#cv">← ${escapeHtml(toolbar.back)}</a>
        <div class="toolbar-languages" role="group" aria-label="Language / Idioma">
          <button type="button" data-cv-language="pt-BR" aria-pressed="${String(language === 'pt-BR')}">PT</button>
          <span aria-hidden="true">·</span>
          <button type="button" data-cv-language="en" aria-pressed="${String(language === 'en')}">EN</button>
        </div>
        <a class="toolbar-download" href="${escapeHtml(pdfName)}" download="${escapeHtml(pdfName)}">${escapeHtml(toolbar.download)} ↓</a>
      </header>
      <main class="cv-page">
        <header class="cv-header">
          <div>
            <h1>${escapeHtml(cv.name)}</h1>
            <p>${escapeHtml(cv.role)}</p>
          </div>
          <nav class="public-links" aria-label="Public links">
            <span class="screen-public-links">${renderLinks(cv.links)}</span>
            <a class="print-public-link" href="${escapeHtml(cv.portfolioLink.url)}">${escapeHtml(cv.portfolioLink.label)}</a>
          </nav>
        </header>

        <div class="cv-body">
          <div class="main-column">
            <section class="cv-block">
              <h2>${escapeHtml(cv.profile.label)}</h2>
              <p>${escapeHtml(cv.profile.body)}</p>
            </section>
            <section class="cv-block">
              <h2>${escapeHtml(cv.experienceLabel)}</h2>
              <ol class="cv-timeline">${renderExperience(cv.experience)}<li class="cv-timeline-end" aria-hidden="true"></li></ol>
            </section>
            <section class="cv-block">
              <h2>${escapeHtml(cv.selectedWorkLabel)}</h2>
              <ul class="system-list">${renderSystems(cv.selectedWork)}</ul>
            </section>
            ${cv.selectedResearch.length > 0 ? `
            <section class="cv-block cv-research">
              <h2>${escapeHtml(cv.selectedResearchLabel)}</h2>
              <ol class="research-list">${renderResearch(cv.selectedResearch)}</ol>
            </section>` : ''}
          </div>

          <aside class="side-column">
            <section class="cv-block">
              <h2>${escapeHtml(cv.focusLabel)}</h2>
              <ul class="tag-list">${renderTags(cv.focus)}</ul>
            </section>
            <section class="cv-block">
              <h2>${escapeHtml(cv.languagesLabel)}</h2>
              <ul class="language-list">${renderLanguages(cv.languages)}</ul>
            </section>
            ${cv.mentorsNote ? `
            <section class="cv-block cv-mentors">
              <h2>${language === 'pt-BR' ? 'Mentorado por' : 'Mentored by'}</h2>
              <div class="cv-mentor-list">${renderMentors()}</div>
              <p class="cv-mentor-note">${escapeHtml(cv.mentorsNote)}</p>
            </section>` : ''}
            <section class="cv-block cv-education-block">
              <h2>${escapeHtml(cv.educationLabel)}</h2>
              <ul class="edu-list">${renderEducation(cv.education)}</ul>
            </section>
            ${cv.footnote ? `<p class="cv-footnote">${escapeHtml(cv.footnote)}</p>` : ''}
          </aside>
        </div>
      </main>
    `;

    document.querySelectorAll('[data-cv-language]').forEach((button) => {
      button.addEventListener('click', () => updateDocument(button.dataset.cvLanguage));
    });
    initializeCvMotion();
    updateUrl();
  }

  let toolbarFrameRequested = false;
  const updateToolbar = () => {
    toolbarFrameRequested = false;
    document.querySelector('.cv-toolbar')?.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', () => {
    if (toolbarFrameRequested) return;
    toolbarFrameRequested = true;
    window.requestAnimationFrame(updateToolbar);
  }, { passive: true });

  updateDocument(language);
})();
