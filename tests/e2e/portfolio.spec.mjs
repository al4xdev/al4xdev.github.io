import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PDFDocument } from 'pdf-lib';
import { readFile } from 'node:fs/promises';

const siteMetadata = JSON.parse(await readFile(new URL('../../site-meta.json', import.meta.url), 'utf8'));
const projects = ['PromptNest', 'Alex Tavern', 'Tavern Plugins', 'Crime Alley CV', 'SceneQueue', 'ReImagineX'];
const sourcePaths = {
  'token-economics': '10-token-economics-agentic-architecture-2026-07-16.md',
  'speech-audience': '08-speech-audience-model-2026-07-15.md',
  'secret-guard': '09-character-output-guard-2026-07-15.md',
  'memory-retention': '07-multi-character-memory-retention-2026-07-14.md',
  'agent-trajectories': 'linkedin.com/in/al4xdev',
  'ninfer-5060ti': 'ninfer-all/issues/140',
};
// Only the repository case studies are pinned to a source commit.
const pinnedSha = new Set(['token-economics', 'speech-audience', 'secret-guard', 'memory-retention']);

function visibleSmallTargets(page) {
  return page.locator('a, button').evaluateAll((elements) => elements
    .filter((element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return style.display !== 'none'
        && style.visibility !== 'hidden'
        && rect.width > 0
        && rect.height > 0;
    })
    .filter((element) => {
      const rect = element.getBoundingClientRect();
      return rect.width < 44 || rect.height < 44;
    })
    .map((element) => ({
      text: element.textContent.trim(),
      width: element.getBoundingClientRect().width,
      height: element.getBoundingClientRect().height,
    })));
}

function horizontalOverflow(page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

test('browser locale sets default language across routes, URL overrides it, and legacy storage is removed', async ({ browser }) => {
  const ptContext = await browser.newContext({ locale: 'pt-BR' });
  const ptPage = await ptContext.newPage();
  await ptPage.goto('/');
  await ptPage.evaluate(() => localStorage.setItem('ap-portfolio-language', 'en'));
  await ptPage.reload();
  await expect(ptPage.locator('.site-shell')).toBeVisible();
  await expect(ptPage.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(ptPage.locator('#notes-title')).toHaveText('Pesquisa faz parte da construção.');
  expect(await ptPage.evaluate(() => localStorage.getItem('ap-portfolio-language'))).toBeNull();

  await ptPage.goto('/?lang=en');
  await expect(ptPage.locator('html')).toHaveAttribute('lang', 'en');
  await expect(ptPage.locator('#notes-title')).toHaveText('Research is part of the build.');

  await ptPage.goto('/articles/?article=token-economics');
  await expect(ptPage.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(ptPage.locator('[data-language="pt-BR"]')).toHaveAttribute('aria-pressed', 'true');

  await ptPage.goto('/cv/index.html');
  await expect(ptPage.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(ptPage.locator('[data-cv-language="pt-BR"]')).toHaveAttribute('aria-pressed', 'true');
  await ptContext.close();

  const frContext = await browser.newContext({ locale: 'fr-FR' });
  const frPage = await frContext.newPage();
  await frPage.goto('/');
  await expect(frPage.locator('html')).toHaveAttribute('lang', 'en');
  await expect(frPage.locator('#notes-title')).toHaveText('Research is part of the build.');
  await frContext.close();
});

test('valid URL enters directly and language changes preserve the hash', async ({ page }) => {
  await page.goto('/?lang=en#notes');
  await expect(page.locator('.site-shell')).toBeVisible();
  await page.locator('[data-set-language="pt-BR"]').click();
  await expect(page).toHaveURL(/\?lang=pt-BR#notes$/);
  await expect(page.locator('#notes-title')).toHaveText('Pesquisa faz parte da construção.');
  await expect(page.locator('[data-article-id="token-economics"]')).toHaveAttribute(
    'href',
    'articles/?article=token-economics&lang=pt-BR',
  );
  await expect(page.locator('[data-cv-link]').first()).toHaveAttribute('href', 'cv/index.html?lang=pt-BR');

  await page.locator('[data-toggle-language]').click();
  await expect(page).toHaveURL(/\?lang=en#notes$/);
  await expect(page.locator('#notes-title')).toHaveText('Research is part of the build.');
});

test('constellation cases are actionable by mouse and keyboard', async ({ page }) => {
  await page.goto('/?lang=en#systems');
  await expect(page.locator('.selection-instruction')).toContainText('SELECT A SYSTEM');
  await expect(page.locator('#systems-instruction')).toContainText('Select a system');
  await expect(page.locator('[data-project]')).toHaveCount(6);
  for (const node of await page.locator('[data-project]').all()) {
    await expect(node).toHaveAttribute('aria-controls', 'inspection-panel');
  }

  for (const name of projects) {
    await page.getByRole('button', { name: new RegExp(name) }).click();
    await expect(page.locator('#project-name')).toHaveText(name);
    await expect(page.locator('.project-links a').first()).toBeVisible();
  }

  const crimeAlley = page.locator('[data-project="crime-alley"]');
  await crimeAlley.focus();
  await crimeAlley.press('ArrowRight');
  await expect(page.locator('[data-project="tavern-plugins"]')).toBeFocused();
  await expect(page.locator('#project-name')).toHaveText('Tavern Plugins');
});

test('constellation selection exposes actions immediately on touch', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 393, height: 852 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  await page.goto('/?lang=en#systems');
  await page.locator('[data-project="scenequeue"]').tap();
  await expect(page.locator('#project-name')).toHaveText('SceneQueue');
  await expect(page.locator('.project-links')).toBeInViewport();
  await context.close();
});

test('identity, contextual mentors, and live quality proof close the portfolio', async ({ page }) => {
  await page.route('https://api.github.com/repos/al4xdev/al4xdev.github.io/actions/runs?*', async (route) => {
    await route.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({
        workflow_runs: [{
          name: 'pages-build-deployment',
          path: 'dynamic/pages/pages-build-deployment',
          html_url: 'https://github.com/al4xdev/al4xdev.github.io/actions/runs/123456',
        }],
      }),
    });
  });
  await page.goto('/?lang=en');
  await expect(page.locator('.identity-name')).toHaveText('Alexsandro Pessoa');
  await expect(page.locator('.mentor-index-link')).toHaveCount(0);
  await expect(page.locator('.mentor-record')).toHaveCount(2);
  await expect(page.locator('.mentor-record').first()).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\//);
  const mentorHeights = await page.locator('.mentor-record').evaluateAll((records) => (
    records.map((record) => record.getBoundingClientRect().height)
  ));
  mentorHeights.forEach((height) => expect(height).toBeLessThan(140));
  await page.locator('[data-quality-proof]').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-test-count]')).toHaveText(String(siteMetadata.totalTests));
  await expect(page.locator('[data-latest-deploy]')).toHaveAttribute(
    'href',
    'https://github.com/al4xdev/al4xdev.github.io/actions/runs/123456',
  );
});

test('all field notes expose numbered provenance and structured evidence', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [articleId, path] of Object.entries(sourcePaths)) {
    await page.goto(`/articles/?article=${articleId}&lang=pt-BR`);
    await expect(page.locator('.article-top-actions a')).toHaveCount(2);
    await expect(page.getByRole('link', { name: /fonte original/i }).first()).toHaveAttribute(
      'href',
      new RegExp(`${path.replaceAll('.', '\\.')}$$`),
    );
    if (pinnedSha.has(articleId)) await expect(page.locator('.edition-label code')).toHaveText('91d63ef');
    else await expect(page.locator('.edition-label code')).toHaveCount(0);
    await expect(page.locator('.article-metadata')).toContainText('Alexsandro Pessoa');
    await expect(page.locator('.evidence-grid article')).toHaveCount(articleId === 'token-economics' ? 5 : 4);
    expect(await horizontalOverflow(page)).toBe(0);
  }

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(results.violations).toEqual([]);

  for (const viewport of [
    { width: 1920, height: 1080 },
    { width: 2560, height: 1440 },
  ]) {
    await page.setViewportSize(viewport);
    for (const articleId of Object.keys(sourcePaths)) {
      await page.goto(`/articles/?article=${articleId}&lang=pt-BR`);
      const paintedOverflows = await page.locator('.evidence-grid article').evaluateAll((cards) => (
        cards.flatMap((card) => {
          const value = card.querySelector('strong');
          const range = new Range();
          range.selectNodeContents(value);
          const style = getComputedStyle(card);
          const safeRight = card.getBoundingClientRect().right - Number.parseFloat(style.paddingRight) - 8;
          const overflow = Math.max(0, ...[...range.getClientRects()].map((line) => line.right - safeRight));
          return overflow > 0.5 ? [{ value: value.textContent.trim(), overflow, articleId, viewport }] : [];
        })
      ));
      expect(paintedOverflows).toEqual([]);
    }
  }
});

test('anchor headings land fully below the shared sticky header', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/?lang=en');
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('smooth');
  for (const [section, heading] of [
    ['systems', 'systems-title'],
    ['principles', 'principles-title'],
    ['notes', 'notes-title'],
    ['cv', 'cv-title'],
  ]) {
    const navigationLink = page.locator(`.site-nav a[href="#${section}"]`);
    await navigationLink.click();
    await expect(page).toHaveURL(new RegExp(`#${section}$`));
    await expect(navigationLink).toHaveAttribute('aria-current', 'location');
    await expect.poll(() => page.locator(`#${heading}`).evaluate((element) => {
      const header = document.querySelector('.site-header').getBoundingClientRect();
      const bounds = element.getBoundingClientRect();
      return bounds.top >= header.bottom - 1 && bounds.bottom <= innerHeight;
    })).toBe(true);
  }
});

for (const viewport of [
  { width: 393, height: 852 },
  { width: 1920, height: 1080 },
]) {
  test(`hero thesis, role, CTA, and contact fit the first fold at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const language of ['en', 'pt-BR']) {
      await page.goto(`/?lang=${language}`);
      for (const selector of ['#hero-title', '.hero-role', '.hero-actions .primary-action', '.hero-actions a[href*="linkedin"]']) {
        const bounds = await page.locator(selector).boundingBox();
        expect(bounds).toBeTruthy();
        expect(bounds.y).toBeGreaterThanOrEqual(0);
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewport.height);
      }
    }
  });
}

test('hero painted words stay inside their column and CV name words never fragment', async ({ page }) => {
  for (const viewport of [
    { width: 393, height: 852 },
    { width: 801, height: 900 },
    { width: 1001, height: 900 },
    { width: 1536, height: 1217 },
    { width: 1920, height: 1080 },
    { width: 2560, height: 1440 },
  ]) {
    await page.setViewportSize(viewport);
    for (const language of ['en', 'pt-BR']) {
      await page.goto(`/?lang=${language}`);
      const paintedOverflows = await page.locator('#hero-title').evaluate((element) => {
        const copy = element.closest('.hero-copy').getBoundingClientRect();
        const safeLeft = copy.left;
        const safeRight = copy.right - 8;
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const overflows = [];
        let node;

        while ((node = walker.nextNode())) {
          for (const match of node.data.matchAll(/\S+/gu)) {
            const range = new Range();
            range.setStart(node, match.index);
            range.setEnd(node, match.index + match[0].length);
            const rects = [...range.getClientRects()];
            if (rects.length !== 1 || rects.some((rect) => rect.left < safeLeft - 0.5 || rect.right > safeRight)) {
              overflows.push({
                word: match[0],
                rects: rects.map((rect) => ({ left: rect.left, right: rect.right })),
                safeLeft,
                safeRight,
              });
            }
          }
        }

        return overflows;
      });
      expect(paintedOverflows).toEqual([]);
      expect(await horizontalOverflow(page)).toBe(0);
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/cv/index.html?lang=pt-BR');
  const nameWords = await page.locator('.cv-header h1').evaluate((element) => {
    const node = element.firstChild;
    return node.textContent.split(' ').map((word) => {
      const start = node.textContent.indexOf(word);
      const range = new Range();
      range.setStart(node, start);
      range.setEnd(node, start + word.length);
      return range.getClientRects().length;
    });
  });
  expect(nameWords).toEqual([1, 1]);
});

test('all visible controls meet the 44 by 44 target on home, article, and CV', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const url of [
    '/?lang=en',
    '/articles/?article=token-economics&lang=en',
    '/cv/index.html?lang=en',
  ]) {
    await page.goto(url);
    expect(await visibleSmallTargets(page)).toEqual([]);
  }
});

test('field notes form a stable 2 by 3 grid on desktop and one column on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/?lang=en#notes');
  await expect(page.locator('.publication')).toHaveCount(6);
  await expect(page.locator('.publication-list')).toHaveCSS('grid-template-columns', /.+ .+/);
  await expect(page.locator('.publication-list')).toHaveClass(/is-revealed/);
  await expect.poll(() => page.locator('.publication').evaluateAll((cards) => cards.every((card) => {
    const style = getComputedStyle(card);
    return style.opacity === '1' && style.transform === 'none';
  }))).toBe(true);
  const desktopPositions = await page.locator('.publication').evaluateAll((cards) => cards.map((card) => {
    const rect = card.getBoundingClientRect();
    const style = getComputedStyle(card);
    return { x: rect.x, y: rect.y, opacity: style.opacity, transform: style.transform };
  }));
  expect(new Set(desktopPositions.map(({ x }) => Math.round(x))).size).toBe(2);
  expect(new Set(desktopPositions.map(({ y }) => Math.round(y))).size).toBe(3);
  desktopPositions.forEach(({ opacity, transform }) => {
    expect(opacity).toBe('1');
    expect(transform).toBe('none');
  });

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileX = await page.locator('.publication').evaluateAll((cards) => cards.map((card) => Math.round(card.getBoundingClientRect().x)));
  expect(new Set(mobileX).size).toBe(1);
});

test('home CV summary is populated directly from canonical CV content', async ({ page }) => {
  await page.goto('/?lang=en#cv');
  await expect(page.locator('iframe, portfolio-cv')).toHaveCount(0);
  await expect(page.locator('[data-cv-role]')).toContainText('Senior Platform Engineer');
  await expect(page.locator('[data-cv-profile]')).toContainText('multi-tenant agent platforms');
  await expect(page.locator('[data-cv-evidence] li')).toHaveCount(3);
  await expect(page.locator('[data-cv-current-role]')).toContainText('Accenture');
  await expect(page.locator('[data-cv-link]').first()).toHaveAttribute('href', 'cv/index.html?lang=en');
  await expect(page.locator('[data-download-cv]')).toHaveAttribute('href', 'cv/alexsandro-pessoa-cv-en.pdf');

  await page.locator('[data-set-language="pt-BR"]').click();
  await expect(page.locator('[data-cv-profile]')).toContainText('plataformas de agentes');
  await expect(page.locator('[data-download-cv]')).toHaveAttribute('href', 'cv/alexsandro-pessoa-cv-pt-BR.pdf');
});

test('standalone CV is single-column and overflow-free on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/cv/index.html?lang=en');
  expect(await horizontalOverflow(page)).toBe(0);
  await expect(page.locator('.cv-toolbar')).toBeVisible();
  await expect(page.locator('.toolbar-back')).toHaveAttribute('href', '../?lang=en#cv');
  const nameBounds = await page.locator('.cv-header h1').boundingBox();
  expect(nameBounds.x).toBeGreaterThanOrEqual(0);
  expect(nameBounds.x + nameBounds.width).toBeLessThanOrEqual(390);
  const projectColumns = await page.locator('.system-list li').evaluateAll((items) => (
    items.map((item) => getComputedStyle(item).gridTemplateColumns)
  ));
  projectColumns.forEach((columns) => expect(columns.trim().split(/\s+/)).toHaveLength(1));
});

test('standalone CV toolbar changes locale and canonical download', async ({ page }) => {
  await page.goto('/cv/index.html?lang=en');
  await expect(page.locator('.toolbar-download')).toHaveAttribute('href', 'alexsandro-pessoa-cv-en.pdf');
  await page.locator('[data-cv-language="pt-BR"]').click();
  await expect(page).toHaveURL(/\?lang=pt-BR$/);
  await expect(page.locator('.cv-block').first()).toContainText('Perfil');
  await expect(page.locator('.toolbar-back')).toHaveAttribute('href', '../?lang=pt-BR#cv');
  await expect(page.locator('.toolbar-download')).toHaveAttribute('href', 'alexsandro-pessoa-cv-pt-BR.pdf');
});

test('CV timeline markers share one vertical axis', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/cv/index.html?lang=en');
  const offsets = await page.locator('.cv-timeline').evaluate((timeline) => {
    const markerCenter = (element, pseudo) => {
      const bounds = element.getBoundingClientRect();
      const style = getComputedStyle(element, pseudo);
      const transform = new DOMMatrixReadOnly(style.transform);
      return bounds.left
        + Number.parseFloat(style.left)
        + Number.parseFloat(style.width) / 2
        + Number.parseFloat(style.borderLeftWidth)
        + transform.e;
    };
    return [...timeline.querySelectorAll('.cv-role, .cv-timeline-end:not(.cv-timeline-company-break)')]
      .map((item) => {
        const bounds = item.getBoundingClientRect();
        const lineCenter = bounds.left + Number.parseFloat(getComputedStyle(item).borderLeftWidth) / 2;
        return Math.abs(markerCenter(item, '::before') - lineCenter);
      });
  });
  expect(Math.max(...offsets)).toBeLessThan(0.1);
});

for (const language of ['en', 'pt-BR']) {
  test(`standalone ${language} CV exports as up to two A4 pages`, async ({ page }) => {
    // PDF tests must never export personal CV facts or real mentor identities.
    const fixture = JSON.parse(await readFile(new URL('../fixtures/cv-content.json', import.meta.url), 'utf8'));
    await page.route('**/cv/content.js', (route) => route.fulfill({
      contentType: 'text/javascript',
      body: `window.CV_CONTENT = Object.freeze(${JSON.stringify(fixture)});`,
    }));
    const mentors = ['A', 'B'].map((suffix) => ({
      id: `fixture-${suffix}`, initials: `F${suffix}`, photo: '', linkedin: 'https://example.com/mentor',
      en: { name: `Fixture Mentor ${suffix}`, note: 'Synthetic mentor record for testing only.' },
      'pt-BR': { name: `Mentor Fictício ${suffix}`, note: 'Registro sintético exclusivo para testes.' },
    }));
    await page.route('**/mentors/content.js', (route) => route.fulfill({
      contentType: 'text/javascript', body: `window.MENTOR_CONTENT = ${JSON.stringify(mentors)};`,
    }));
    await page.goto(`/cv/index.html?lang=${language}`);
    await expect(page.locator('.cv-header h1')).toHaveText(fixture[language].name);
    await expect(page.locator('.cv-toolbar')).toBeVisible();
    await expect(page.locator('.screen-public-links')).toBeVisible();
    await expect(page.locator('.print-public-link')).toBeHidden();
    await expect(page.locator('.language-record')).toHaveCount(2);
    await expect(page.locator('.cv-role-tag')).toHaveText(['Fixture Company', 'Fixture Company']);
    await expect(page.locator('.research-record')).toHaveCount(2);
    await expect(page.locator('.research-record').first()).toContainText('7/13');
    await expect(page.locator('.research-record').last()).toContainText('3/3');
    await expect(page.locator('.cv-mentors')).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('.cv-mentors')).toBeHidden();
    await page.setViewportSize({ width: 1280, height: 720 });
    const accessibility = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(accessibility.violations).toEqual([]);
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('.cv-toolbar')).toBeHidden();
    await expect(page.locator('.cv-mentors')).toBeVisible();
    await expect(page.locator('.cv-mentor-screen').first()).toBeHidden();
    await expect(page.locator('.cv-mentor-print').first()).toBeVisible();
    await expect(page.locator('.screen-public-links')).toBeHidden();
    await expect(page.locator('.print-public-link')).toBeVisible();
    const bytes = await page.pdf({ format: 'A4', printBackground: true });
    const document = await PDFDocument.load(bytes);
    expect(document.getPageCount()).toBeGreaterThanOrEqual(1);
    expect(document.getPageCount()).toBeLessThanOrEqual(2);
    const { width, height } = document.getPage(0).getSize();
    expect(Math.abs(width - 595.28)).toBeLessThan(2);
    expect(Math.abs(height - 841.89)).toBeLessThan(2);
  });
}

test('mobile, 1080p, and 2K layouts have no horizontal overflow', async ({ page }) => {
  for (const viewport of [
    { width: 393, height: 852 },
    { width: 1920, height: 1080 },
    { width: 2560, height: 1440 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('/?lang=en');
    expect(await horizontalOverflow(page)).toBe(0);
    const heroWidth = await page.locator('.hero').evaluate((element) => element.getBoundingClientRect().width);
    expect(heroWidth).toBeLessThanOrEqual(1472);
  }
});

test('reduced motion renders all editorial content immediately', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  for (const url of [
    '/?lang=en#notes',
    '/articles/?article=token-economics&lang=en',
    '/cv/index.html?lang=en',
  ]) {
    await page.goto(url);
    const states = await page.locator('[data-reveal]').evaluateAll((elements) => elements.map((element) => ({
      opacity: getComputedStyle(element).opacity,
      visibility: getComputedStyle(element).visibility,
      transform: getComputedStyle(element).transform,
    })));
    expect(states.length).toBeGreaterThan(0);
    states.forEach((state) => expect(state).toEqual({
      opacity: '1',
      visibility: 'visible',
      transform: 'none',
    }));
  }
  expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
  await context.close();
});

test('no-JavaScript fallback remains readable', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('.noscript-content')).toBeVisible();
  await expect(page.locator('#cv')).toBeVisible();
  expect(await horizontalOverflow(page)).toBe(0);
  await context.close();
});

test('primary English and Portuguese home states have no WCAG A or AA violations', async ({ page }) => {
  for (const language of ['en', 'pt-BR']) {
    await page.goto(`/?lang=${language}`);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  }
});
