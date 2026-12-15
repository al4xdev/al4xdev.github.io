import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const read = (path) => readFile(resolve(root, path), 'utf8');

function readObjectConstant(source, name, nextName) {
  const startMarker = `const ${name} = `;
  const start = source.indexOf(startMarker);
  const end = source.indexOf(`;\n\nconst ${nextName}`, start);
  assert.notEqual(start, -1, `${name} must exist.`);
  assert.notEqual(end, -1, `${name} must end before ${nextName}.`);
  return vm.runInNewContext(`(${source.slice(start + startMarker.length, end)})`);
}

function deepShape(value) {
  if (Array.isArray(value)) return value.map(deepShape);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, deepShape(value[key])]));
  }
  return typeof value;
}

test('interface translations are complete and used keys exist in both locales', async () => {
  const [app, html] = await Promise.all([read('app.js'), read('index.html')]);
  const strings = readObjectConstant(app, 'STRINGS', 'PROJECTS');
  assert.deepEqual(Object.keys(strings.en).sort(), Object.keys(strings['pt-BR']).sort());
  assert.match(strings.en.cvIntro, /canonical CV/);
  assert.match(strings['pt-BR'].cvIntro, /currículo canônico/);

  const usedKeys = [...html.matchAll(/data-i18n(?:-html|-aria)?="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(usedKeys.length > 0);
  for (const key of new Set(usedKeys)) {
    assert.equal(typeof strings.en[key], 'string', `Missing English translation: ${key}`);
    assert.equal(typeof strings['pt-BR'][key], 'string', `Missing Portuguese translation: ${key}`);
  }
});

test('public language state uses URL override with browser-locale fallback and removes legacy storage', async () => {
  const [app, html, articleReader, cvRenderer] = await Promise.all([
    read('app.js'),
    read('index.html'),
    read('articles/reader.js'),
    read('cv/render.js'),
  ]);
  assert.match(app, /localStorage\.removeItem\('ap-portfolio-language'\)/);
  assert.doesNotMatch(app, /localStorage\.(?:getItem|setItem)/);
  assert.doesNotMatch(`${app}\n${articleReader}\n${cvRenderer}`, /startViewTransition|::view-transition/);
  assert.doesNotMatch(html, /language-gate/);
  assert.match(app, /navigator\.languages/);
  assert.match(articleReader, /navigator\.languages/);
  assert.match(cvRenderer, /navigator\.languages/);
  assert.doesNotMatch(app, /nextLanguage === 'pt'/);
});

test('all six projects have aligned bilingual evidence contracts and HTTPS links', async () => {
  const app = await read('app.js');
  const projects = readObjectConstant(app, 'PROJECTS', 'projectOrder');
  assert.equal(Object.keys(projects).length, 6);

  for (const [id, project] of Object.entries(projects)) {
    assert.match(id, /^[a-z0-9-]+$/);
    assert.deepEqual(Object.keys(project.en).sort(), ['decision', 'evidence', 'problem', 'thesis']);
    assert.deepEqual(Object.keys(project.en).sort(), Object.keys(project['pt-BR']).sort());
    for (const locale of ['en', 'pt-BR']) {
      for (const value of Object.values(project[locale])) assert.ok(value.trim().length > 20);
    }
    assert.ok(project.links.length > 0);
    for (const link of project.links) assert.match(link.url, /^https:\/\//);
  }
});

test('CV locales preserve identical field shapes and safe public links', async () => {
  const source = await read('cv/content.js');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox);
  const content = sandbox.window.CV_CONTENT;

  assert.deepEqual(deepShape(content.en), deepShape(content['pt-BR']));
  for (const locale of ['en', 'pt-BR']) {
    const roles = content[locale].experience;
    assert.ok(roles.length >= 2);
    assert.equal(roles[0].period, locale === 'en' ? '2025 — Present' : '2025 — atual');
    let projectCount = 0;
    for (const role of roles) {
      assert.equal(typeof role.role, 'string');
      assert.equal(typeof role.tag, 'string');
      assert.equal(typeof role.period, 'string');
      assert.ok(Array.isArray(role.projects) && role.projects.length >= 1);
      projectCount += role.projects.length;
    }
    assert.ok(projectCount >= 3);
    assert.ok(roles[0].projects.some((project) => (locale === 'en'
      ? /terabyte-scale.*billing/i
      : /Billing em escala de terabytes/).test(project.body)));
    assert.ok(content[locale].selectedWork.length >= 3);
    for (const work of content[locale].selectedWork) {
      assert.match(work.url, /^https:\/\//);
    }
    assert.ok(Array.isArray(content[locale].focus) && content[locale].focus.length >= 8);
    assert.ok(Array.isArray(content[locale].selectedResearch));
    for (const study of content[locale].selectedResearch) {
      assert.match(study.url, /^https:\/\//);
    }
    assert.match(content[locale].portfolioLink.url, /^https:\/\//);
    assert.equal(content[locale].languages.length, 2);
    for (const language of content[locale].languages) {
      assert.deepEqual(Object.keys(language).sort(), ['certification', 'date', 'level', 'name', 'url']);
      // A credential link is optional, but when present it must be public HTTPS.
      if (language.url) assert.match(language.url, /^https:\/\//);
      assert.equal(typeof language.name, 'string');
      assert.equal(typeof language.level, 'string');
      assert.equal(typeof language.certification, 'string');
      assert.equal(typeof language.date, 'string');
    }
    assert.equal(typeof content[locale].mentorsNote, 'string');
    for (const link of content[locale].links) assert.match(link.url, /^https:\/\//);
  }
});

test('local article reader contains six aligned bilingual studies with original provenance', async () => {
  const source = await read('articles/content.js');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox);
  const articles = sandbox.window.ARTICLE_CONTENT;
  assert.equal(Object.keys(articles).length, 6);

  // Repository case studies are pinned to a commit; external field notes link their public origin.
  const sources = [
    /alex-tavern\/.*10-token-economics/, /digimon-world-3-definitive-edition\/.*docs\/PERFORMANCE\.md$/,
    /alex-tavern\/.*09-character-output/, /dw3-psxstack\/.*docs\/DECISIONS\.md$/,
    /^https:\/\/www\.linkedin\.com\//, /^https:\/\/github\.com\/iamwavecut\/ninfer-all\/issues\/140$/,
  ];
  for (const [index, article] of Object.values(articles).entries()) {
    assert.match(article.source, /^https:\/\//);
    assert.match(article.source, sources[index]);
    if (/alex-tavern/.test(article.source)) assert.equal(article.sourceSha, '91d63ef');
    else if (/github\.com\/al4xdev\//.test(article.source)) assert.match(article.sourceSha, /^[0-9a-f]{7}$/);
    else assert.equal(article.sourceSha, undefined);
    assert.deepEqual(deepShape(article.en), deepShape(article['pt-BR']));
    // Curated studies use four numbered sections; republished posts carry their full text instead.
    if (article.en.full) {
      assert.equal(article.en.sections, undefined);
      assert.ok(article.en.full.length >= 5);
      assert.equal(article.en.full.length, article['pt-BR'].full.length);
    } else {
      assert.equal(article.en.sections.length, 4);
      assert.equal(article['pt-BR'].sections.length, 4);
    }
    assert.ok(article.en.evidence.length >= 4);
    assert.equal(article.en.evidence.length, article['pt-BR'].evidence.length);
    for (const locale of ['en', 'pt-BR']) {
      assert.equal(article[locale].author, 'Alexsandro Pessoa');
      assert.match(article[locale].updated, /^2026-\d{2}-\d{2}$/);
      if (article[locale].figure) {
        assert.match(article[locale].figure.src, /^images\/[a-z0-9-]+\.(jpg|png|webp)$/);
        assert.ok(article[locale].figure.alt.length > 40);
      }
      assert.ok(article[locale].method.length > 40);
      assert.ok(article[locale].status.length > 20);
      assert.deepEqual(Object.keys(article[locale].evidence[0]).sort(), ['label', 'note', 'value']);
    }
  }

  const html = await read('index.html');
  const publicationLinks = [...html.matchAll(/<a class="[^"]*publication[^"]*"[^>]*href="([^"]+)"/g)]
    .map((match) => match[1]);
  assert.equal(publicationLinks.length, 6);
  publicationLinks.forEach((href) => assert.match(href, /^articles\//));
});

test('HTML IDs and local resource references are valid', async () => {
  const files = ['index.html', 'cv/index.html'];
  for (const file of files) {
    const html = await read(file);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${file} has duplicate IDs.`);

    const resources = [...html.matchAll(/(?:src|href)="([^"#?]+)(?:\?[^"#]*)?"/g)]
      .map((match) => match[1])
      .filter((path) => !/^(?:data:|https?:|mailto:|\/)/.test(path));
    for (const resource of resources) {
      if (resource === 'cv/alexsandro-pessoa-cv-en.pdf') continue;
      await access(resolve(root, dirname(file), resource));
    }
  }
});

test('CV remains the final main section and shares content without an iframe protocol', async () => {
  const [html, app, renderer] = await Promise.all([
    read('index.html'),
    read('app.js'),
    read('cv/render.js'),
  ]);
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  assert.ok(main.lastIndexOf('class="cv-section"') > main.lastIndexOf('class="notes-section"'));
  assert.match(html, /src="cv\/content\.js"/);
  assert.match(html, /data-cv-summary/);
  assert.doesNotMatch(html, /<iframe|<portfolio-cv|cv\/embed\.js/);
  assert.doesNotMatch(`${app}\n${renderer}`, /postMessage|portfolio-cv:|cv-embedded/);
  assert.match(app, /window\.CV_CONTENT/);
  assert.match(app, /selectedEvidence/);
});

test('responsive, reduced-motion, and fixed A4 contracts remain explicit', async () => {
  const [portfolioCss, cvCss, exporter] = await Promise.all([
    read('styles.css'),
    read('cv/styles.css'),
    read('tools/export-cv.mjs'),
  ]);
  assert.match(portfolioCss, /@media \(max-width: 800px\)/);
  assert.match(portfolioCss, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(portfolioCss, /@media \(min-width: 801px\) and \(prefers-reduced-motion: no-preference\)/);
  assert.match(portfolioCss, /\.mobile-system-route\s*{[^}]*scroll-snap-type:\s*inline mandatory/s);
  assert.match(portfolioCss, /--header-offset:/);
  assert.match(portfolioCss, /scroll-margin-top:\s*calc\(var\(--header-offset\)/);
  assert.match(portfolioCss, /\.publication-list\s*{[^}]*grid-template-columns:\s*repeat\(2,/s);
  assert.doesNotMatch(portfolioCss, /overflow-wrap:\s*anywhere|clip-path|backdrop-filter|filter:\s*blur/);
  assert.match(cvCss, /@page\s*{[^}]*size:\s*A4/s);
  assert.match(cvCss, /@media print/);
  assert.match(cvCss, /\.cv-toolbar\s*{[^}]*position:\s*sticky/s);
  assert.match(cvCss, /@media print[\s\S]*\.cv-toolbar\s*{[^}]*display:\s*none/s);
  assert.match(cvCss, /@media \(max-width: 600px\)[\s\S]*\.system-list li\s*{[^}]*grid-template-columns:\s*1fr/s);
  assert.match(cvCss, /\.screen-public-links\s*{[^}]*display:\s*none/s);
  assert.match(cvCss, /\.print-public-link\s*{[^}]*display:\s*flex\s*!important/s);
  assert.match(cvCss, /\.edu-list li,[\s\S]*break-inside:\s*avoid/);
  assert.match(cvCss, /\.research-record,[\s\S]*break-inside:\s*avoid/);
  assert.match(cvCss, /\.cv-education-block,[\s\S]*break-inside:\s*avoid/);
  assert.match(cvCss, /\.cv-footnote\s*{[\s\S]*break-inside:\s*avoid/);
  assert.match(cvCss, /@media print[\s\S]*\.cv-mentors \.cv-mentor-note\s*{[^}]*font-size:\s*6pt[^}]*font-style:\s*normal/s);
  assert.match(exporter, /preferCSSPageSize:\s*true/);
  assert.match(exporter, /tagged:\s*true/);
  assert.match(exporter, /outline:\s*true/);
  assert.match(exporter, /document\.setTitle\(metadata\.title\)/);
  assert.match(exporter, /document\.setAuthor\('Alexsandro Pessoa'\)/);
  assert.match(exporter, /document\.setSubject\(metadata\.subject\)/);
  assert.match(exporter, /document\.setKeywords\(metadata\.keywords\)/);
  assert.match(exporter, /Senior Platform Engineer/);
  assert.match(exporter, /Unexpected page size/);
});

test('CV export route rejects repository destinations before launching a browser', () => {
  const result = spawnSync(process.execPath, [
    'tools/export-cv.mjs', '--lang', 'en', '--output', resolve(root, 'forbidden.pdf'),
  ], { cwd: root, encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /below \/tmp/);
});

test('repository CV MCP registration and durable workflow preserve safety boundaries', async () => {
  const [workflow, fields, registration] = await Promise.all([
    read('docs/cv-editor.md'),
    read('docs/cv-fields.md'),
    read('.agents/mcp.json'),
  ]);
  const server = JSON.parse(registration).mcpServers['portfolio-cv'];
  assert.equal(server.command, 'uv');
  assert.equal(server.cwd, '.');
  assert.ok(server.args.includes('--locked'));
  assert.ok(server.args.includes('--no-dev'));
  assert.match(workflow, /npm run cv:export/);
  assert.match(workflow, /visual_inspection_required/);
  assert.match(workflow, /Never invent/);
  assert.match(fields, /window\.CV_CONTENT = Object\.freeze/);
  await assert.rejects(access(resolve(root, '.agents/skills/cv-editor/SKILL.md')));
});

test('mentors and test metadata preserve their public contracts', async () => {
  const [mentorSource, html, metadataSource] = await Promise.all([
    read('mentors/content.js'),
    read('index.html'),
    read('site-meta.json'),
  ]);
  const sandbox = { window: {} };
  vm.runInNewContext(mentorSource, sandbox);
  const mentors = sandbox.window.MENTOR_CONTENT;
  const metadata = JSON.parse(metadataSource);

  assert.equal(mentors.length, 2);
  for (const mentor of mentors) {
    assert.deepEqual(Object.keys(mentor.en).sort(), Object.keys(mentor['pt-BR']).sort());
    assert.match(mentor.linkedin, /^https:\/\/www\.linkedin\.com\//);
    assert.equal(typeof mentor.photo, 'string');
  }
  assert.doesNotMatch(html, /data-quality-proof/);
  assert.ok(metadata.totalTests > 0);
  assert.equal(metadata.totalTests, metadata.unitTests + metadata.browserTests);
});

test('Pages deployment is quality-gated and exposes only the public allowlist', async () => {
  const [workflow, metadataTool, readme, agentInstructions, html, cvHtml] = await Promise.all([
    read('.github/workflows/quality.yml'),
    read('tools/site-meta.mjs'),
    read('README.md'),
    read('AGENTS.md'),
    read('index.html'),
    read('cv/index.html'),
  ]);

  assert.match(workflow, /package:[\s\S]*needs: browser/);
  assert.match(workflow, /deploy:[\s\S]*needs: package/);
  assert.match(workflow, /apt-get install --yes poppler-utils/);
  assert.match(workflow, /Export official bilingual CV PDFs[\s\S]*--lang en[\s\S]*--lang pt-BR/);
  assert.match(workflow, /Validate official CV PDFs[\s\S]*pdfinfo[\s\S]*Tagged:/);
  assert.match(workflow, /Upload official CV PDFs[\s\S]*name: official-cv-pdfs/);
  assert.match(workflow, /Download official CV PDFs[\s\S]*name: official-cv-pdfs[\s\S]*path: _site\/cv/);
  assert.match(workflow, /_site\/cv\/alexsandro-pessoa-cv-en\.pdf/);
  assert.match(workflow, /_site\/cv\/alexsandro-pessoa-cv-pt-BR\.pdf/);
  assert.match(workflow, /Stage public allowlist/);
  assert.match(workflow, /path: \.\/_site/);
  assert.doesNotMatch(workflow, /cp\s+(?:-[^\s]+\s+)?\.\s/);
  assert.doesNotMatch(metadataTool, /test-isolation/);
  assert.doesNotMatch(`${readme}\n${agentInstructions}`, /\.plan\/|\/home\/alex\//);
  assert.match(readme, /build artifacts and are not\s+versioned/);
  assert.doesNotMatch(workflow, /cp\s+[^\\n]*preview[^\\n]*\.png/);
  assert.doesNotMatch(`${html}\n${cvHtml}`, /\bmock\b/i);
});
