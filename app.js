const STRINGS = {
  en: {
    skip: 'Skip to systems',
    primaryNav: 'Primary navigation',
    navSystems: 'Systems',
    navNotes: 'Field notes',
    navCv: 'CV',
    heroEyebrow: 'AGENT PLATFORMS / EVALS / COST CONTROL',
    heroTitle: 'I build systems where AI judgment meets <em>deterministic control.</em>',
    heroRole: 'Senior AI Platform Engineer',
    heroLead: 'At Accenture I build multi-tenant agent platforms on GCP and Azure. The AI model is the easy part; I build the harness around it: tools, evals, tracing and cost.',
    explore: 'Explore the systems',
    mentoredBy: 'Mentored by',
    currentWork: 'Current work',
    currentWorkValue: 'Agent platforms for fraud detection and supplier validation',
    operatingMode: 'Operating mode',
    operatingModeValue: 'Evidence before confidence',
    systemsEyebrow: 'SELECTED SYSTEMS / OPEN SOURCE',
    systemsTitle: 'Follow the architecture, not a list of logos.',
    systemsIntro: 'Select a system to open its problem, design decision, evidence, and links beside the map.',
    mapLabel: 'Interactive map of selected projects',
    legendSelected: 'Selected system',
    legendRelation: 'Shared design concern',
    inspectionCommand: 'SELECT A SYSTEM — THE CASE OPENS HERE',
    nodeInspect: 'OPEN CASE →',
    nodeActive: 'CASE OPEN',
    mobileMapHint: 'Swipe the system cards',
    projectState: 'OPEN SOURCE',
    problemLabel: 'Problem',
    decisionLabel: 'Distinctive decision',
    evidenceLabel: 'Evidence',
    notesEyebrow: 'PAPERS / CASE STUDIES / VALIDATION REPORTS',
    noteTitle: 'Field notes and case studies.',
    noteBody: 'Architecture claims are published with their measurements, negative controls, failure cases, and limits. These are engineering field notes, not peer-reviewed papers unless explicitly labeled as such.',
    publicationOneMeta: 'CASE STUDY / 2026',
    publicationOneTitle: 'Token economics as an architectural enabler',
    publicationOneBody: 'A cache-aware cost study with explicit attribution limits and normalized provider counterfactuals.',
    publicationTwoMeta: 'FIELD REPORT / 2026',
    publicationTwoTitle: 'A 20 ms frame on a 1.3 GHz handheld',
    publicationTwoBody: 'Where a PS1 game\'s frame goes on an RK3326, and why the GPU renderer wins battles but loses menus.',
    publicationThreeMeta: 'CASE STUDY / 2026',
    publicationThreeTitle: 'Making secret handling structural',
    publicationThreeBody: 'A deterministic retry-then-redact guard tested against informational-payload leaks.',
    publicationFourMeta: 'CASE STUDY / 2026',
    publicationFourTitle: 'Making a PS1 renderer cheap for a phone GPU',
    publicationFourBody: 'From 1,300 render-pass copies a frame to zero, and 60 fps in battle on an Adreno 730.',
    publicationFiveMeta: 'FIELD NOTE / 2026',
    publicationFiveTitle: 'The JSONL is for understanding',
    publicationFiveBody: 'Agent trajectories as chunked JSONL, queried with DuckDB across hundreds of sessions.',
    publicationSixMeta: 'FIELD REPORT / 2026',
    publicationSixTitle: 'A 27B model at 262K context on a 16 GB GPU',
    publicationSixBody: 'Decode on real agent context, speculative drafting and prefix reuse, measured for NInfer.',
    openArchive: 'Open the engineering archive',
    cvEyebrow: 'CURRICULUM VITAE / VERIFIED SUMMARY',
    cvTitle: 'The résumé comes after the evidence.',
    cvIntro: 'A concise view of the canonical CV. Confidential client details stay withheld; the engineering claims remain concrete.',
    cvProfileLabel: 'POSITION',
    cvCurrentLabel: 'CURRENT ROLE',
    cvEvidenceLabel: 'SELECTED PROFESSIONAL EVIDENCE',
    cvOpen: 'Open full CV',
    cvDownload: 'Download PDF',
    footerThesis: 'Curious builder turning unusual ideas into working systems.',
    changeLanguage: 'Português',
    backToTop: 'Back to top ↑',
    footerNav: 'Footer navigation',
    github: 'Repository',
    article: 'Case study',
    pypi: 'PyPI package',
    site: 'Website',
  },
  'pt-BR': {
    skip: 'Pular para os sistemas',
    primaryNav: 'Navegação principal',
    navSystems: 'Sistemas',
    navNotes: 'Notas de campo',
    navCv: 'CV',
    heroEyebrow: 'PLATAFORMAS DE AGENTES / EVALS / CONTROLE DE CUSTO',
    heroTitle: 'Eu construo sistemas onde julgamento de IA encontra <em>controle determinístico.</em>',
    heroRole: 'Engenheiro Sênior de Plataformas de IA',
    heroLead: 'Na Accenture eu construo plataformas multi-tenant de agentes em GCP e Azure. O modelo de IA é a parte fácil; eu construo o harness em volta dele: ferramentas, evals, tracing e custo.',
    explore: 'Explorar os sistemas',
    mentoredBy: 'Mentorado por',
    currentWork: 'Trabalho atual',
    currentWorkValue: 'Plataformas de agentes para detecção de fraude e validação de fornecedores',
    operatingMode: 'Modo de operação',
    operatingModeValue: 'Evidência antes de confiança',
    systemsEyebrow: 'SISTEMAS SELECIONADOS / CÓDIGO ABERTO',
    systemsTitle: 'Siga a arquitetura, não uma lista de logos.',
    systemsIntro: 'Selecione um sistema para abrir seu problema, decisão, evidências e links ao lado do mapa.',
    mapLabel: 'Mapa interativo dos projetos selecionados',
    legendSelected: 'Sistema selecionado',
    legendRelation: 'Decisão de design compartilhada',
    inspectionCommand: 'SELECIONE UM SISTEMA — O CASO ABRE AQUI',
    nodeInspect: 'ABRIR CASO →',
    nodeActive: 'CASO ABERTO',
    mobileMapHint: 'Deslize os cartões de sistemas',
    projectState: 'CÓDIGO ABERTO',
    problemLabel: 'Problema',
    decisionLabel: 'Decisão distintiva',
    evidenceLabel: 'Evidência',
    notesEyebrow: 'PAPERS / ESTUDOS DE CASO / RELATÓRIOS DE VALIDAÇÃO',
    noteTitle: 'Notas de campo e estudos de caso.',
    noteBody: 'Afirmações arquiteturais são publicadas com medições, controles negativos, casos de falha e limitações. São notas de engenharia, não papers revisados por pares, exceto quando isso estiver explícito.',
    publicationOneMeta: 'ESTUDO DE CASO / 2026',
    publicationOneTitle: 'Economia de tokens como habilitadora de arquitetura',
    publicationOneBody: 'Um estudo de custos sensível a cache, com limites de atribuição e contrafactuais normalizados entre provedores.',
    publicationTwoMeta: 'RELATÓRIO DE CAMPO / 2026',
    publicationTwoTitle: 'Um frame de 20 ms num portátil de 1,3 GHz',
    publicationTwoBody: 'Para onde vai o frame de um jogo de PS1 num RK3326, e por que o renderer de GPU vence as batalhas e perde nos menus.',
    publicationThreeMeta: 'ESTUDO DE CASO / 2026',
    publicationThreeTitle: 'Tornando estrutural o tratamento de segredos',
    publicationThreeBody: 'Uma guarda determinística de retry e redação testada contra vazamentos de carga informacional.',
    publicationFourMeta: 'ESTUDO DE CASO / 2026',
    publicationFourTitle: 'Deixando um renderer de PS1 barato para uma GPU de celular',
    publicationFourBody: 'De 1.300 cópias de render pass por frame para zero, e 60 fps em batalha numa Adreno 730.',
    publicationFiveMeta: 'NOTA DE CAMPO / 2026',
    publicationFiveTitle: 'O JSONL é para entender',
    publicationFiveBody: 'Trajetórias de agentes em JSONL fatiado, consultadas com DuckDB em centenas de sessões.',
    publicationSixMeta: 'RELATÓRIO DE CAMPO / 2026',
    publicationSixTitle: 'Um modelo de 27B com 262K de contexto numa GPU de 16 GB',
    publicationSixBody: 'Decode sobre contexto real de agente, drafting especulativo e reuso de prefixo, medidos para o NInfer.',
    openArchive: 'Abrir o arquivo de engenharia',
    cvEyebrow: 'CURRICULUM VITAE / RESUMO VERIFICADO',
    cvTitle: 'O currículo vem depois das evidências.',
    cvIntro: 'Uma visão concisa do currículo canônico. Detalhes confidenciais de clientes seguem omitidos; as afirmações de engenharia permanecem concretas.',
    cvProfileLabel: 'POSICIONAMENTO',
    cvCurrentLabel: 'FUNÇÃO ATUAL',
    cvEvidenceLabel: 'EVIDÊNCIAS PROFISSIONAIS SELECIONADAS',
    cvOpen: 'Abrir CV completo',
    cvDownload: 'Baixar PDF',
    footerThesis: 'Um construtor curioso transformando ideias incomuns em sistemas reais.',
    changeLanguage: 'English',
    backToTop: 'Voltar ao topo ↑',
    footerNav: 'Navegação do rodapé',
    github: 'Repositório',
    article: 'Estudo de caso',
    pypi: 'Pacote no PyPI',
    site: 'Site',
  },
};

const PROJECTS = {
  digimon: {
    index: 'PORT / 01',
    name: 'Digimon World 3',
    links: [
      { key: 'github', url: 'https://github.com/al4xdev/digimon-world-3-definitive-edition' },
      { key: 'site', url: 'https://dw3.al4x.dev/' },
    ],
    en: {
      thesis: 'A fan remaster of a PS1 RPG that runs natively, with no emulator, on PC, Android and ARM handhelds. Built to be worked on by AI agents.',
      problem: 'A large legacy C codebase, four release targets and players reporting bugs every day, with one maintainer.',
      decision: 'Give agents a real feedback loop: an MCP server boots the game, reads memory by symbol, takes screenshots and runs replay tests, so an agent checks its own change before it ships.',
      evidence: '6,000+ downloads and 29 releases in the first month, 40 issues from players, CI builds for Linux, Windows, Android and PortMaster, and cloud saves and crash reports on Cloudflare Workers + D1.',
    },
    'pt-BR': {
      thesis: 'Um remaster de fã de um RPG de PS1 que roda nativo, sem emulador, em PC, Android e portáteis ARM. Feito para agentes de IA trabalharem nele.',
      problem: 'Uma base grande de C legado, quatro alvos de release e jogadores reportando bugs todo dia, com um único mantenedor.',
      decision: 'Dar aos agentes um ciclo de feedback real: um servidor MCP inicia o jogo, lê memória por símbolo, tira screenshots e roda testes de replay, para o agente conferir a própria mudança antes do release.',
      evidence: '6.000+ downloads e 29 releases no primeiro mês, 40 issues de jogadores, builds de CI para Linux, Windows, Android e PortMaster, e saves na nuvem e relatórios de crash em Cloudflare Workers + D1.',
    },
  },
  pipefeuille: {
    index: 'HARNESS / 02',
    name: 'pipefeuille',
    links: [{ key: 'github', url: 'https://github.com/al4xdev/pipefeuille' }],
    en: {
      thesis: 'A Python template for agent-built projects: a frontier model writes the typed contracts, smaller models fill in the bodies, and gates catch whoever breaks a contract.',
      problem: 'Agents write a lot of code quickly. In a vague codebase their mistakes become silent bugs instead of errors they can read and fix.',
      decision: 'Turn every broken contract into a gate error: strict mypy with no Any, ruff, pytest and architecture checks. The architecture map is generated from the code, never drawn by hand.',
      evidence: 'A runnable template with a FastAPI adapter and an Angular client, a delegation workflow in waves, an architecture tool with tree and graph views, and the harness behind the fraud-detection platform I build at Accenture.',
    },
    'pt-BR': {
      thesis: 'Um template Python para projetos construídos por agentes: um modelo de fronteira escreve os contratos tipados, modelos menores preenchem os corpos e os gates pegam quem quebra um contrato.',
      problem: 'Agentes escrevem muito código rápido. Numa base de código vaga, os erros deles viram bugs silenciosos em vez de erros que eles conseguem ler e corrigir.',
      decision: 'Transformar todo contrato quebrado em erro de gate: mypy estrito sem Any, ruff, pytest e checagens de arquitetura. O mapa da arquitetura é gerado a partir do código, nunca desenhado à mão.',
      evidence: 'Um template executável com adapter FastAPI e cliente Angular, um fluxo de delegação em ondas, uma ferramenta de arquitetura com visão em árvore e em grafo, e o harness por trás da plataforma de detecção de fraude que construo na Accenture.',
    },
  },
  'alex-tavern': {
    index: 'AGENTS / 03',
    name: 'Alex Tavern',
    links: [
      { key: 'github', url: 'https://github.com/al4xdev/alex-tavern' },
      { key: 'article', url: 'https://github.com/al4xdev/alex-tavern/blob/master/docs/cases/10-token-economics-agentic-architecture-2026-07-16.md' },
    ],
    en: {
      thesis: 'A multi-agent roleplay engine where no AI model knows which character the human controls.',
      problem: 'One all-knowing narrator model leaks private knowledge, speaks for the characters and makes too many decisions at once.',
      decision: 'Split the work across blind agents (director, prose, characters, memory) and enforce who knows what in code, not in prompts.',
      evidence: 'Typed events, per-character memory, transactional undo, replayable JSONL logs, live-provider benchmarks and published case studies that keep the negative results.',
    },
    'pt-BR': {
      thesis: 'Um motor de roleplay multiagente onde nenhum modelo de IA sabe qual personagem o humano controla.',
      problem: 'Um único narrador onisciente vaza conhecimento privado, fala pelos personagens e toma decisões demais ao mesmo tempo.',
      decision: 'Dividir o trabalho entre agentes cegos (direção, prosa, personagens, memória) e impor quem sabe o quê no código, não no prompt.',
      evidence: 'Eventos tipados, memória por personagem, undo transacional, logs JSONL reproduzíveis, benchmarks com provedores reais e estudos de caso publicados que mantêm os resultados negativos.',
    },
  },
  'dlss5-enabler': {
    index: 'CLI / 04',
    name: 'DLSS5 Enabler',
    links: [
      { key: 'github', url: 'https://github.com/al4xdev/dlss5-enabler' },
      { key: 'pypi', url: 'https://pypi.org/project/dlss5-enabler/' },
    ],
    en: {
      thesis: 'A command-line installer for game rendering mods that treats every install as a transaction.',
      problem: 'A manual setup coordinates several upstream projects, and one failed step can leave a game with overwritten DLLs or a half-installed stack.',
      decision: 'Inspect the game binary first, record every change, and roll back in reverse order if any step fails, down to a byte-for-byte restore.',
      evidence: 'Pinned SHA-256 fallbacks, safe ZIP and 7z extraction, tests on synthetic PE32/PE32+ binaries, CI on Windows, Linux and macOS, and PyPI releases with Trusted Publishing.',
    },
    'pt-BR': {
      thesis: 'Um instalador de linha de comando para mods de renderização de jogos que trata cada instalação como uma transação.',
      problem: 'Uma instalação manual coordena vários projetos upstream, e um passo que falha pode deixar o jogo com DLLs sobrescritas ou uma stack instalada pela metade.',
      decision: 'Inspecionar o binário do jogo antes, registrar cada mudança e desfazer tudo em ordem reversa se algum passo falhar, até a restauração byte a byte.',
      evidence: 'Fallbacks fixados por SHA-256, extração segura de ZIP e 7z, testes com binários PE32/PE32+ sintéticos, CI em Windows, Linux e macOS, e releases no PyPI com Trusted Publishing.',
    },
  },
  promptnest: {
    index: 'LIB / 05',
    name: 'PromptNest',
    links: [
      { key: 'github', url: 'https://github.com/al4xdev/promptnest' },
      { key: 'pypi', url: 'https://pypi.org/project/promptnest/' },
    ],
    en: {
      thesis: 'A Python library that runs one structured prompt over many text fragments and reduces the results into a typed document.',
      problem: 'A long document generated in one prompt drifts, fails halfway and is expensive to regenerate.',
      decision: 'Map the fragments in parallel, consolidate them by section and reduce into a Pydantic model, independent of the LLM runtime.',
      evidence: 'Published on PyPI, adapters for OpenAI, Azure OpenAI, LangChain, LangGraph and CrewAI, bounded retries, partial-failure handling and tests that need no live model calls.',
    },
    'pt-BR': {
      thesis: 'Uma biblioteca Python que aplica um prompt estruturado sobre muitos fragmentos de texto e reduz o resultado num documento tipado.',
      problem: 'Um documento longo gerado num único prompt perde consistência, falha no meio e sai caro de regenerar.',
      decision: 'Mapear os fragmentos em paralelo, consolidar por seção e reduzir num modelo Pydantic, independente do runtime de LLM.',
      evidence: 'Publicada no PyPI, adapters para OpenAI, Azure OpenAI, LangChain, LangGraph e CrewAI, retries limitados, tratamento de falhas parciais e testes que não dependem de chamadas reais a modelos.',
    },
  },
  scenequeue: {
    index: 'TOOL / 06',
    name: 'SceneQueue',
    links: [{ key: 'github', url: 'https://github.com/al4xdev/scenequeue' }],
    en: {
      thesis: 'A visual storyboard for editing and extending ComfyUI image batches.',
      problem: 'A generated sequence turns into a fragile JSON file as soon as one frame needs to change.',
      decision: 'Make the gallery the editor: edit a frame\'s prompt, keep its revisions, review AI suggestions as diffs and insert new frames in context.',
      evidence: 'Mobile-first web app, WebSocket queue monitoring, local-first data, CI with ruff, strict mypy and pytest, and AMD64/ARM64 images on GHCR.',
    },
    'pt-BR': {
      thesis: 'Um storyboard visual para editar e estender lotes de imagens do ComfyUI.',
      problem: 'Uma sequência gerada vira um JSON frágil assim que um frame precisa mudar.',
      decision: 'Transformar a galeria no editor: editar o prompt de um frame, manter as revisões, revisar sugestões de IA como diff e inserir frames novos no contexto.',
      evidence: 'App web mobile-first, monitoramento da fila por WebSocket, dados locais, CI com ruff, mypy estrito e pytest, e imagens AMD64/ARM64 no GHCR.',
    },
  },
};

const projectOrder = ['pipefeuille', 'digimon', 'alex-tavern', 'dlss5-enabler', 'promptnest', 'scenequeue'];
const panel = document.querySelector('#inspection-panel');
let language = 'en';
let activeProject = 'digimon';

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

function resolveInitialLanguage() {
  const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
  if (['en', 'pt-BR'].includes(requestedLanguage)) return requestedLanguage;
  return detectPreferredLanguage();
}

function removeLegacyLanguagePreference() {
  try {
    localStorage.removeItem('ap-portfolio-language');
  } catch {
    // URL state remains authoritative when storage is unavailable.
  }
}

function languageUrl(nextLanguage) {
  const url = new URL(window.location.href);
  if (nextLanguage) url.searchParams.set('lang', nextLanguage);
  else url.searchParams.delete('lang');
  return url;
}

function updateLanguageUrl(nextLanguage) {
  window.history.replaceState(null, '', languageUrl(nextLanguage));
}

function translateInterface() {
  const dictionary = STRINGS[language];
  document.documentElement.lang = language;
  document.title = language === 'pt-BR'
    ? 'Alexsandro Pessoa — Portfólio de sistemas'
    : 'Alexsandro Pessoa — Systems portfolio';

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    const value = dictionary[element.dataset.i18nHtml];
    if (value) element.innerHTML = value;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const value = dictionary[element.dataset.i18nAria];
    if (value) element.setAttribute('aria-label', value);
  });
  document.querySelectorAll('[data-set-language]').forEach((button) => {
    const selected = button.dataset.setLanguage === language;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelectorAll('[data-article-id]').forEach((link) => {
    link.href = `articles/?article=${encodeURIComponent(link.dataset.articleId)}&lang=${encodeURIComponent(language)}`;
  });
  document.querySelectorAll('[data-cv-link]').forEach((link) => {
    link.href = `cv/index.html?lang=${encodeURIComponent(language)}`;
  });
  const cvDownload = document.querySelector('[data-download-cv]');
  if (cvDownload) {
    const filename = language === 'pt-BR'
      ? 'alexsandro-pessoa-cv-pt-BR.pdf'
      : 'alexsandro-pessoa-cv-en.pdf';
    cvDownload.href = `cv/${filename}`;
    cvDownload.download = filename;
  }
  renderCvSummary();
}

function renderMentors() {
  const mentors = window.MENTOR_CONTENT || [];
  document.querySelectorAll('[data-mentor-index]').forEach((record) => {
    const mentor = mentors[Number.parseInt(record.dataset.mentorIndex, 10)];
    if (!mentor) return;
    const copy = mentor[language];
    record.href = mentor.linkedin;
    record.querySelector('[data-mentor-name]').textContent = copy.name;
    record.querySelector('[data-mentor-note]').textContent = copy.note;
    const portrait = record.querySelector('[data-mentor-portrait]');
    portrait.replaceChildren();
    if (mentor.photo) {
      const image = document.createElement('img');
      image.src = mentor.photo;
      image.alt = '';
      portrait.append(image);
    } else {
      portrait.textContent = mentor.initials;
    }
  });
}

function renderProject(projectId, animate = true) {
  activeProject = projectId;
  const project = PROJECTS[projectId];
  const copy = project[language];

  if (animate) {
    panel.classList.remove('refreshing');
    void panel.offsetWidth;
    panel.classList.add('refreshing');
  }

  document.querySelector('#project-index').textContent = project.index;
  document.querySelector('#project-name').textContent = project.name;
  document.querySelector('#project-thesis').textContent = copy.thesis;
  document.querySelector('#project-problem').textContent = copy.problem;
  document.querySelector('#project-decision').textContent = copy.decision;
  document.querySelector('#project-evidence').textContent = copy.evidence;

  const links = document.querySelector('#project-links');
  links.replaceChildren(...project.links.map((link) => {
    const anchor = document.createElement('a');
    anchor.href = link.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    const label = document.createElement('span');
    label.textContent = STRINGS[language][link.key];
    const arrow = document.createElement('span');
    arrow.textContent = '↗';
    arrow.setAttribute('aria-hidden', 'true');
    anchor.append(label, arrow);
    return anchor;
  }));

  document.querySelectorAll('[data-project]').forEach((node) => {
    const selected = node.dataset.project === projectId;
    node.classList.toggle('active', selected);
    node.setAttribute('aria-pressed', String(selected));
    const action = node.querySelector('.node-action');
    const actionKey = selected ? 'nodeActive' : 'nodeInspect';
    action.dataset.i18n = actionKey;
    action.textContent = STRINGS[language][actionKey];
  });

  document.querySelectorAll('[data-edge]').forEach((edge) => {
    const connected = edge.dataset.edge.split(':').includes(projectId);
    edge.classList.toggle('highlighted', connected);
    edge.classList.toggle('dimmed', !connected);
  });
}

function renderCvSummary() {
  const cv = window.CV_CONTENT?.[language];
  if (!cv) return;
  const currentRole = cv.experience[0];
  const selectedEvidence = [
    cv.experience[0]?.projects[0],
    cv.experience[1]?.projects[0],
    cv.experience[1]?.projects[1],
  ].filter(Boolean);

  document.querySelector('[data-cv-role]').textContent = cv.role;
  document.querySelector('[data-cv-profile]').textContent = cv.profile.body;
  document.querySelector('[data-cv-current-role]').textContent = currentRole.tag
    ? `${currentRole.role} · ${currentRole.tag}`
    : currentRole.role;
  document.querySelector('[data-cv-current-period]').textContent = currentRole.period;

  const evidenceList = document.querySelector('[data-cv-evidence]');
  evidenceList.replaceChildren(...selectedEvidence.map((evidence) => {
    const item = document.createElement('li');
    const heading = document.createElement('strong');
    const bodyCopy = document.createElement('p');
    heading.textContent = evidence.title;
    bodyCopy.textContent = evidence.body;
    item.append(heading, bodyCopy);
    return item;
  }));
}

function setLanguage(nextLanguage, syncUrl = true) {
  if (!['en', 'pt-BR'].includes(nextLanguage)) return;
  language = nextLanguage;
  if (syncUrl) updateLanguageUrl(language);
  translateInterface();
  renderMentors();
  renderProject(activeProject, false);
}

document.querySelectorAll('[data-set-language]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.setLanguage));
});

document.querySelectorAll('[data-toggle-language]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(language === 'pt-BR' ? 'en' : 'pt-BR'));
});

document.querySelectorAll('[data-project]').forEach((node) => {
  node.addEventListener('click', () => {
    renderProject(node.dataset.project);
    if (window.matchMedia('(max-width: 800px)').matches) {
      panel.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  });
  node.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const direction = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1;
    const currentIndex = projectOrder.indexOf(node.dataset.project);
    const nextId = projectOrder[(currentIndex + direction + projectOrder.length) % projectOrder.length];
    const nextNode = document.querySelector(`[data-project="${nextId}"]`);
    nextNode?.focus();
    renderProject(nextId);
  });
});

removeLegacyLanguagePreference();
setLanguage(resolveInitialLanguage(), false);
renderProject(activeProject, false);

function initializeScrollMotion() {
  const revealGroups = [
    ['.mentor-ledger'],
    ['.section-heading'],
    ['.systems-workspace'],
    ['.note-content > .eyebrow', '.notes-section h2', '.notes-intro'],
    ['.publication-list'],
    ['.archive-link'],
    ['.cv-section-heading'],
    ['.cv-summary'],
    ['.site-footer > div', '.site-footer > nav'],
  ];
  const targets = [];

  revealGroups.forEach((selectors) => {
    selectors.forEach((selector, index) => {
      document.querySelectorAll(selector).forEach((element) => {
        element.dataset.reveal = '';
        element.style.setProperty('--reveal-delay', `${index * 70}ms`);
        targets.push(element);
      });
    });
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((element) => element.classList.add('is-revealed'));
    return;
  }

  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  targets.forEach((element) => observer.observe(element));
}

function initializeNavigationFeedback() {
  const header = document.querySelector('.site-header');
  const navigationLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const sections = navigationLinks.map((link) => ({
    link,
    section: document.querySelector(link.hash),
  })).filter(({ section }) => section);
  let frameRequested = false;

  const update = () => {
    frameRequested = false;
    header?.classList.toggle('is-scrolled', window.scrollY > 8);
    const marker = window.scrollY + (header?.getBoundingClientRect().bottom || 0) + 24;
    let activeSection = null;

    sections.forEach((record) => {
      if (record.section.offsetTop <= marker) activeSection = record;
    });

    sections.forEach(({ link }) => {
      if (activeSection?.link === link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const scheduleUpdate = () => {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate, { once: true });
  navigationLinks.forEach((link) => link.addEventListener('click', () => {
    navigationLinks.forEach((candidate) => candidate.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'location');
  }));
  update();
}

initializeScrollMotion();
initializeNavigationFeedback();
