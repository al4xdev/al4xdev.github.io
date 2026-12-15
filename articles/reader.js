(() => {
  const parameters = new URLSearchParams(window.location.search);
  const articles = window.ARTICLE_CONTENT;
  const requestedId = parameters.get('article');
  const articleId = Object.hasOwn(articles, requestedId) ? requestedId : 'token-economics';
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

  const requestedLanguage = parameters.get('lang');
  let language = ['en', 'pt-BR'].includes(requestedLanguage)
    ? requestedLanguage
    : detectPreferredLanguage();
  const container = document.querySelector('#article');
  let revealObserver = null;

  const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  // Full-text articles: escape first, then allow only `code` and **bold** inline.
  const inline = (value) => escapeHtml(value)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  function renderBlock(block) {
    if (typeof block === 'string') return `<p>${inline(block)}</p>`;
    if (block.h) return `<h2>${inline(block.h)}</h2>`;
    // Scrollable on narrow screens, so it must be reachable by keyboard (axe: scrollable-region-focusable).
    if (block.code) return `<pre tabindex="0"><code>${escapeHtml(block.code)}</code></pre>`;
    if (block.table) {
      const head = block.table.head.map((cell) => `<th scope="col">${inline(cell)}</th>`).join('');
      const rows = block.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join('')}</tr>`).join('');
      return `<div class="table-scroll" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    return '';
  }

  function labels() {
    return language === 'pt-BR'
      ? {
          back: 'Voltar ao portfólio',
          source: 'Inspecionar fonte original',
          edition: 'EDIÇÃO CURADA DO PORTFÓLIO',
          fullText: 'TEXTO INTEGRAL',
          author: 'AUTORIA',
          status: 'STATUS METODOLÓGICO',
          updated: 'ATUALIZADO EM',
          method: 'MÉTODO',
          evidence: 'EVIDÊNCIAS EM RESUMO',
          provenance: 'Fonte sincronizada no SHA',
        }
      : {
          back: 'Back to portfolio',
          source: 'Inspect original source',
          edition: 'CURATED PORTFOLIO EDITION',
          fullText: 'FULL TEXT',
          author: 'AUTHOR',
          status: 'METHODOLOGICAL STATUS',
          updated: 'UPDATED',
          method: 'METHOD',
          evidence: 'EVIDENCE AT A GLANCE',
          provenance: 'Source synchronized at SHA',
        };
  }

  function initializeArticleMotion() {
    revealObserver?.disconnect();
    const targets = [...container.querySelectorAll('.evidence-panel, .article-body section, .article-full, .article-footer')];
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
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach((element) => revealObserver.observe(element));
  }

  function render() {
    const article = articles[articleId];
    const copy = article[language];
    const ui = labels();
    const portfolioUrl = `../?lang=${encodeURIComponent(language)}#notes`;

    document.documentElement.lang = language;
    document.title = `${copy.title} — Alexsandro Pessoa`;
    document.querySelector('[data-back]').href = portfolioUrl;
    document.querySelectorAll('[data-language]').forEach((button) => {
      const active = button.dataset.language === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    container.innerHTML = `
      <article class="field-note">
        <header class="article-hero">
          <p class="article-type">${escapeHtml(copy.type)} / ${escapeHtml(copy.updated)}</p>
          <h1>${escapeHtml(copy.title)}</h1>
          <p class="article-deck">${escapeHtml(copy.deck)}</p>
          <div class="article-top-actions">
            <a href="${portfolioUrl}">← ${escapeHtml(ui.back)}</a>
            <a href="${escapeHtml(article.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.source)} ↗</a>
          </div>
          <p class="edition-label">${escapeHtml(copy.full ? ui.fullText : ui.edition)}${article.sourceSha
            ? ` · ${escapeHtml(ui.provenance)} <code>${escapeHtml(article.sourceSha)}</code>`
            : ''}</p>
          <dl class="article-metadata">
            <div><dt>${escapeHtml(ui.author)}</dt><dd>${escapeHtml(copy.author)}</dd></div>
            <div><dt>${escapeHtml(ui.status)}</dt><dd>${escapeHtml(copy.status)}</dd></div>
            <div><dt>${escapeHtml(ui.updated)}</dt><dd><time datetime="${escapeHtml(copy.updated)}">${escapeHtml(copy.updated)}</time></dd></div>
            <div class="method-record"><dt>${escapeHtml(ui.method)}</dt><dd>${escapeHtml(copy.method)}</dd></div>
          </dl>
        </header>
        <section class="evidence-panel" aria-labelledby="evidence-title">
          <h2 id="evidence-title">${escapeHtml(ui.evidence)}</h2>
          <div class="evidence-grid">
            ${copy.evidence.map((item) => `
              <article>
                <span>${escapeHtml(item.label)}</span>
                <strong>${escapeHtml(item.value)}</strong>
                <p>${escapeHtml(item.note)}</p>
              </article>
            `).join('')}
          </div>
        </section>
        ${copy.figure ? `
          <figure class="article-figure">
            <img src="${escapeHtml(copy.figure.src)}" alt="${escapeHtml(copy.figure.alt)}" loading="lazy" decoding="async">
            <figcaption>${escapeHtml(copy.figure.caption)}</figcaption>
          </figure>
        ` : ''}
        ${copy.full ? `
          <div class="article-full">${copy.full.map(renderBlock).join('')}</div>
        ` : `
        <div class="article-body">
          ${copy.sections.map((section, index) => `
            <section>
              <span>${String(index + 1).padStart(2, '0')}</span>
              <div><h2>${escapeHtml(section.heading)}</h2><p>${escapeHtml(section.body)}</p></div>
            </section>
          `).join('')}
        </div>
        `}
        <footer class="article-footer">
          <a href="${portfolioUrl}">← ${escapeHtml(ui.back)}</a>
          <a href="${escapeHtml(article.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.source)} ↗</a>
        </footer>
      </article>
    `;
    initializeArticleMotion();
    const url = new URL(window.location.href);
    url.searchParams.set('article', articleId);
    url.searchParams.set('lang', language);
    window.history.replaceState(null, '', url);
  }

  document.querySelectorAll('[data-language]').forEach((button) => {
    button.addEventListener('click', () => {
      language = button.dataset.language === 'pt-BR' ? 'pt-BR' : 'en';
      render();
    });
  });

  const readerHeader = document.querySelector('.reader-header');
  let headerFrameRequested = false;
  const updateHeader = () => {
    headerFrameRequested = false;
    readerHeader?.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', () => {
    if (headerFrameRequested) return;
    headerFrameRequested = true;
    window.requestAnimationFrame(updateHeader);
  }, { passive: true });

  render();
})();
