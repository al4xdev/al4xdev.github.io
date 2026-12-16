/*
 * CV CONTENT SANDBOX
 *
 * Future AI edits should normally touch this file only. Keep both language variants aligned and
 * preserve the object shape consumed by render.js. Keep confidentiality boundaries explicit.
 */
window.CV_CONTENT = Object.freeze({
	en: {
		documentTitle: "Alexsandro Pessoa — Senior Platform Engineer CV",
		name: "Alexsandro Pessoa",
		role:
			"Senior Platform Engineer · AI Agents · GCP · Azure",
		links: [
			{ label: "github.com/al4xdev", url: "https://github.com/al4xdev" },
			{
				label: "linkedin.com/in/al4xdev",
				url: "https://www.linkedin.com/in/al4xdev",
			},
		],
		portfolioLink: {
			label: "al4x.dev",
			url: "https://al4x.dev/",
		},
		profile: {
			label: "Profile",
			body:
				"Platform engineer with 5+ years in automation, now senior at Accenture building multi-tenant agent platforms. The AI model is the easy part; I build the harness around it: tools, evals, tracing and cost.",
		},
		experienceLabel: "Experience",
		experience: [
			{
				role: "Senior Platform Engineer",
				tag: "Accenture",
				period: "2025 — Present",
				projects: [
					{
						title: "Fraud-detection agent platform",
						body:
							"Multi-tenant platform for two of Brazil’s largest telecom operators on Cloud Run: 10k+ analyses a month, typically ~150k case rows each. Each case is split along its structure and fanned out in parallel to Gemini agents with no primitive file tools, only read_sql (a DuckDB-backed reader over the raw files), a tool that fills the JSON answer across turns past the 65k output-token cap, and rate-limited credit-bureau and tax-registry lookups for unclassified cases. A budget watchdog warns agents at 80% of their limits and stops runs that keep going. Quality: answer keys, blind A/B swaps of agent versions, and critic agents on a different LLM provider. Built on pipefeuille, an agent harness I designed.",
					},
					{
						title: "Supplier-validation portal (multi-tenant)",
						body:
							"My standard way to automate analyst work: record real sessions, index and transcribe them without an LLM, have an LLM derive input/output requirements from the transcript, then build the platform. Built for a client’s supplier validation as a generic multi-tenant product to resell; in production with 1,000+ registered companies.",
					},
					{
						title: "Telecom billing on Databricks (Azure, ended)",
						body:
							"Set up Databricks for terabyte-scale billing data, with agents orchestrating jobs from outside; near go-live it was processing its first billing cycles. In stakeholder hackathons, I recommended retiring it in favor of another team’s existing pipeline, dropping the duplicate and its Databricks cost.",
					},
					{
						title: "Technical leadership",
						body:
							"Own architecture decisions with managers and stakeholders. CI/CD under LGPD: Black Duck, SAST and DAST, uv and npm audits (Python, Angular) and strict-mode linters, since agents write much of the code. Mentor engineers via goal-based 1:1s and commit reviews; one of Accenture’s Inspiring Leaders 2026.",
					},
				],
			},
			{
				role: "Platform Engineer",
				tag: "Accenture",
				period: "2024 — 2025",
				projects: [
					{
						title: "Document-to-training platform (serverless, GCP)",
						body:
							"Turns PDFs and videos into training packages, with RAG on Azure AI Search. Replaced a catch-all Cloud Function with an orchestrator, Cloud Tasks and a multi-agent compiler, plus my own tracing (step status in BigQuery, tracebacks, token metering). Lazy-loaded libraries: memory −80%. I set the skeleton and contracts, so a new dev filled in one step instead of learning the whole pipeline: onboarding weeks faster.",
					},
					{
						title: "Self-hosted LLM inference (vLLM)",
						body:
							"vLLM on a GPU VM that a Cloud Function starts on demand; patched vLLM’s API server with ASGI middleware that streams per-key usage to Pub/Sub for metering and dashboards.",
					},
					{
						title: "BigQuery data layer & CI/CD",
						body:
							"Typed BigQuery ORM over hourly-partitioned tables, so queries scan only what they need: 90% lower cost. Cloud Build CI/CD with Docker layer caching (80% faster deploys); moved slow Pandas pipelines to Polars.",
					},
				],
			},
			{
				role: "Serverless & Automation Engineer",
				tag: "Independent Contractor",
				period: "2021 — 2024",
				projects: [
					{
						title: "Serverless mini-SaaS for law firms and clinics",
						body:
							"20+ small clients, often as the back end behind another developer’s front end. Sat in on each office’s daily routine, then automated it: Word templates filled by hand became one click that imports the case files, runs OCR, cleans the text and fills the .docx through a generic placeholder helper I wrote. Standardized patient intake for clinics. Python on Cloud Functions, BigQuery, Storage, Firestore and FCM push notifications, kept inside GCP’s free tier by dynamic quotas I built that paused services before the limit, so most clients paid nothing for infra.",
					},
					{
						title: "Zero-cost booking sites for clinics",
						body:
							"Static sites for regional doctors and clinics with free booking: a public Google Calendar shows only busy slots and Apps Script writes new appointments. No server, no hosting bill.",
					},
					{
						title: "Data automation",
						body:
							"Started with data jobs for small businesses and startups, via freelance platforms and referrals: Python automation, OCR for PDFs, client database cleanup (Pandas, SQL).",
					},
				],
			},
			{
				role: "Undergraduate Researcher",
				tag: "UFSC",
				period: "2019 — 2021",
				projects: [
					{
						title: "High-entropy alloy simulation",
						body:
							"Turned scientific papers into Python simulations predicting viable alloys, then verified them in the lab: my first predict-and-verify loop.",
					},
				],
			},
		],
		selectedWorkLabel: "Open source",
		selectedWork: [
			{
				name:
					"pipefeuille",
				body:
					"Template for agent projects as typed vertical pipelines: a frontier model drafts the contracts, smaller models implement in parallel, and ruff/mypy/pytest gates reject broken contracts. Includes an agent runtime where provider, tools and hooks are plugins.",
				url:
					"https://github.com/al4xdev/pipefeuille",
			},
			{
				name:
					"Digimon World 3: Definitive Edition",
				body:
					"Fan remaster of a PS1 game in C/C++, native on PC, Android and RK3326 handhelds; 6,000+ downloads in month one. Built to be operated by AI agents: an MCP server lets an agent read each frame, press buttons and record replayable sessions. Cloud saves and crash reporting on Cloudflare Workers + D1 (TypeScript): players send logs from the game and get a code to cite in an issue; reports are triaged in D1 and symbolized with each release's debug file. Requires your own copy of the game; the repo ships no game assets. I review and guide community contributors.",
				url:
					"https://github.com/al4xdev/digimon-world-3-definitive-edition",
			},
			{
				name:
					"PromptNest (PyPI)",
				body:
					"Async Python library that runs one structured prompt over many text fragments and reduces the results into a Pydantic model. Works with OpenAI, LangChain, LangGraph and CrewAI. 890+ downloads.",
				url:
					"https://github.com/al4xdev/promptnest",
			},
			{
				name:
					"DLSS5 Enabler",
				body:
					"CLI that installs rendering mods (RenoDX, ReShade, OptiScaler) into games on Windows and Linux/Proton, treating each install as a transaction with full rollback. 660+ downloads.",
				url:
					"https://github.com/al4xdev/dlss5-enabler",
			},
		],
		selectedResearchLabel: "Research & evaluation",
		selectedResearch: [
			{
				title:
					"Agent observability: SQL over session trajectories",
				body:
					"Every agent writes its full trajectory as chunked JSONL to object storage; an analysis agent built on the same harness loads the chunks into DuckDB so we query hundreds of production sessions headless for tool failures, wasted retries and bad context compactions.",
				url:
					"https://al4x.dev/articles/?article=agent-trajectories&lang=en",
			},
			{
				title:
					"A 27B model at 262K context on a 16 GB GPU",
				body:
					"Field report contributed to NInfer on an RTX 5060 Ti (16 GB): ternary Bonsai 2 27B reached 71.7 tok/s decode on a 107K-token agent transcript with MTP2 (+67% over no speculation), 105 ms warm-prefix TTFT at 120K, and full 262,144-token context with 2.35 GiB free.",
				url:
					"https://al4x.dev/articles/?article=ninfer-5060ti&lang=en",
			},
			{
				title:
					"Alex Tavern: 21 engineering case studies on a multi-agent system",
				body:
					"Open-source six-agent roleplay engine developed as a public evaluation log: every change starts from a recorded finding and ships only after isolated replay on real payloads, with blind review, negative results kept, and a final review written to overturn its own earlier conclusion.",
				url:
					"https://github.com/al4xdev/alex-tavern/tree/master/docs/cases",
			},
			{
				title:
					"Confidentiality by construction (cases 07–09)",
				body:
					"A reported memory bug did not reproduce in three 33-turn sessions, but unauthorized facts reached outsider prompts in 3/3. Audience-stamped records and a retry-then-redact guard brought whisper leaks in stored records to zero, with 9/9 recall checks.",
				url:
					"https://al4x.dev/articles/?article=secret-guard&lang=en",
			},
			{
				title:
					"Breaking scene stagnation (case 11)",
				body:
					"A concrete disruptive beat broke a stalled scene in 3/3 runs; an abstract anti-loop instruction in 0/3. This led to a world-clock design, tested in an A/B/C battery.",
				url:
					"https://github.com/al4xdev/alex-tavern/blob/master/docs/cases/11-roteiro-drive-scene-stagnation-2026-07-17.md",
			},
			{
				title:
					"Token economics (case 10)",
				body:
					"An 89.57% input cache-hit rate kept real DeepSeek billing for a six-agent fan-out at about 14.5% of the same traffic at cache-miss prices, so agent boundaries stayed instead of being merged to save tokens.",
				url:
					"https://al4x.dev/articles/?article=token-economics&lang=en",
			},
		],
		focusLabel: "Technical focus",
		focus: [
			"Agent harnesses & MCP",
			"Agent evals (answer keys, blind A/B, critics)",
			"Agent tool design (SQL, rate-limited APIs)",
			"RAG & embeddings (Azure AI Search)",
			"LLM observability (tracing, token metering)",
			"Multi-tenant platforms",
			"Python (FastAPI, Pydantic, asyncio)",
			"GCP (Cloud Run, BigQuery, Pub/Sub, Cloud Tasks)",
			"Azure & Databricks",
			"Data (SQL, Polars, BigQuery ORM)",
			"Docker, Podman & CI/CD",
			"Linux & embedded ARM (C/C++, NEON)",
		],
		languagesLabel: "Languages",
		languages: [
			{
				name: "Portuguese",
				level: "Native",
				certification: "",
				date: "",
				url: "",
			},
			{
				name: "English",
				level: "C2",
				certification: "goFLUENT · CEFR",
				date: "Aug 2025",
				url: "https://al4x.dev/cv/certificates/gofluent-c2-2025.pdf",
			},
		],
		educationLabel: "Education & certifications",
		education:
			"B.Eng. Materials Engineering, UFCA (2023; started at UFSC in 2016) · Machine Learning Specialization, Stanford Online & DeepLearning.AI (2024) · People Leadership Credential L1, Accenture (2025) · Consumer Electronics Industry Foundations, Primerli (2025)",
		mentorsNote: "",
		footnote: "",
	},
	"pt-BR": {
		documentTitle:
			"Alexsandro Pessoa — Currículo de Engenheiro Sênior de Plataformas",
		name: "Alexsandro Pessoa",
		role:
			"Engenheiro Sênior de Plataformas · Agentes de IA · GCP · Azure",
		links: [
			{ label: "github.com/al4xdev", url: "https://github.com/al4xdev" },
			{
				label: "linkedin.com/in/al4xdev",
				url: "https://www.linkedin.com/in/al4xdev",
			},
		],
		portfolioLink: {
			label: "al4x.dev",
			url: "https://al4x.dev/",
		},
		profile: {
			label: "Perfil",
			body:
				"Engenheiro de plataformas com 5+ anos em automação, sênior na Accenture em plataformas de agentes multi-tenant. O modelo de IA é a parte fácil; construo o harness: tools, evals, tracing e custo.",
		},
		experienceLabel: "Experiência",
		experience: [
			{
				role: "Engenheiro Sênior de Plataformas",
				tag: "Accenture",
				period: "2025 — atual",
				projects: [
					{
						title: "Plataforma de agentes para detecção de fraude",
						body:
							"Multi-tenant, para duas das maiores operadoras de telecom do Brasil, no Cloud Run: 10 mil+ análises/mês, em geral com ~150 mil linhas. Cada caso é dividido pela sua estrutura e distribuído em paralelo a agentes Gemini sem tools primitivas de arquivo, só read_sql (leitor sobre DuckDB para os arquivos crus), uma tool que preenche o JSON de resposta em turnos, contornando o limite de 65k tokens de saída, e consultas limitadas a birô de crédito e Receita para casos sem classificação. Um vigia de orçamento avisa os agentes em 80% do limite e encerra quem continua. Qualidade: gabaritos, troca cega de versões e agentes críticos em outro provider de LLM. Sobre o pipefeuille, harness de agentes que projetei.",
					},
					{
						title: "Portal de validação de fornecedores (multi-tenant)",
						body:
							"Meu método para automatizar trabalho de analista: gravo sessões reais, indexo e transcrevo sem LLM, um LLM extrai da transcrição os requisitos de entrada/saída e construo a plataforma. Aplicado à validação de fornecedores de um cliente, como produto multi-tenant; em produção com 1.000+ CNPJs cadastrados.",
					},
					{
						title: "Billing de telecom no Databricks (Azure, encerrado)",
						body:
							"Databricks para Billing em escala de terabytes, com agentes orquestrando os jobs por fora; perto do go-live já processava os primeiros ciclos. Nos hackathons com stakeholders, recomendei encerrá-lo em favor do pipeline já existente de outro time, eliminando a duplicação e o custo do Databricks.",
					},
					{
						title: "Liderança técnica",
						body:
							"Decido arquitetura com gerentes e stakeholders. CI/CD sob LGPD: Black Duck, SAST e DAST, auditoria com uv e npm (Python, Angular) e linters estritos, pois agentes escrevem boa parte do código. Mentoro engenheiros com 1:1s por metas e revisão de commits; um dos Líderes Inspiradores 2026 da Accenture.",
					},
				],
			},
			{
				role: "Engenheiro de Plataformas",
				tag: "Accenture",
				period: "2024 — 2025",
				projects: [
					{
						title: "Plataforma documento → treinamento (serverless, GCP)",
						body:
							"Transforma PDFs e vídeos em pacotes de treinamento, com RAG no Azure AI Search. Troquei uma Cloud Function que fazia tudo por orquestrador, Cloud Tasks e compilador multiagente, com tracing próprio (status por etapa no BigQuery, tracebacks, tokens via Pub/Sub). Libs pesadas com lazy loading: memória −80%. Com esqueleto e contratos meus, um dev novo só preenchia uma etapa: onboarding semanas mais rápido.",
					},
					{
						title: "Inferência de LLM self-hosted (vLLM)",
						body:
							"vLLM numa VM com GPU ligada sob demanda por uma Cloud Function; middleware ASGI injetado no servidor do vLLM envia o uso por chave ao Pub/Sub para medição e dashboards.",
					},
					{
						title: "Camada de dados no BigQuery e CI/CD",
						body:
							"ORM tipado sobre tabelas particionadas por hora, lendo só o necessário: BigQuery 90% mais barato. Cloud Build com cache de Docker (deploys 80% mais rápidos); Pandas → Polars nos pipelines lentos.",
					},
				],
			},
			{
				role: "Engenheiro de Serverless e Automação",
				tag: "Autônomo",
				period: "2021 — 2024",
				projects: [
					{
						title: "Mini-SaaS serverless para advocacia e clínicas",
						body:
							"20+ clientes pequenos, muitas vezes como o back-end por trás do front de outro dev. Acompanhava a rotina de cada escritório no local e automatizava: templates de Word preenchidos à mão viraram um clique que importa os arquivos do caso, aplica OCR, limpa o texto e preenche o .docx com um helper genérico de placeholders que escrevi. Cadastro padronizado de pacientes nas clínicas. Python em Cloud Functions, BigQuery, Storage, Firestore e push via FCM, mantidos na cota grátis do GCP por um sistema de cotas dinâmicas que fiz, pausando tudo antes do limite: a maioria dos clientes não pagava infra.",
					},
					{
						title: "Sites de agendamento a custo zero para clínicas",
						body:
							"Sites estáticos para médicos e clínicas da região com agendamento grátis: uma agenda pública do Google mostra só os horários ocupados e um Apps Script grava os agendamentos. Sem servidor, sem conta de hospedagem.",
					},
					{
						title: "Automação de dados",
						body:
							"Comecei com jobs de dados para pequenas empresas e startups, via plataformas de freelance e indicações: automação em Python, OCR de PDFs, limpeza de bancos de clientes (Pandas, SQL).",
					},
				],
			},
			{
				role: "Pesquisador de Iniciação Científica",
				tag: "UFSC",
				period: "2019 — 2021",
				projects: [
					{
						title: "Simulação de ligas de alta entropia",
						body:
							"Transformei artigos científicos em simulações em Python para prever ligas viáveis e validei em laboratório: meu primeiro ciclo de prever e verificar.",
					},
				],
			},
		],
		selectedWorkLabel: "Open source",
		selectedWork: [
			{
				name:
					"pipefeuille",
				body:
					"Template para projetos de agentes em pipelines verticais tipados: um modelo de fronteira escreve os contratos, modelos menores implementam em paralelo e gates de ruff/mypy/pytest barram contrato quebrado. Inclui um runtime de agentes em que provider, tools e hooks são plugins.",
				url:
					"https://github.com/al4xdev/pipefeuille",
			},
			{
				name:
					"Digimon World 3: Definitive Edition",
				body:
					"Remaster de fã de um jogo de PS1 em C/C++, nativo em PC, Android e portáteis RK3326; 6.000+ downloads no primeiro mês. Feito para ser operado por agentes de IA: um servidor MCP deixa o agente ler cada frame, apertar botões e gravar sessões reproduzíveis. Saves na nuvem e relatórios de crash em Cloudflare Workers + D1 (TypeScript): o jogador envia os logs pelo jogo e recebe um código para citar numa issue; os relatórios são triados no D1 e simbolizados com o arquivo de debug de cada release. Requer a cópia do próprio jogador; o repositório não contém assets do jogo. Reviso e oriento contribuidores da comunidade.",
				url:
					"https://github.com/al4xdev/digimon-world-3-definitive-edition",
			},
			{
				name:
					"PromptNest (PyPI)",
				body:
					"Biblioteca async em Python que aplica um prompt estruturado sobre muitos fragmentos de texto e reduz o resultado num modelo Pydantic. Funciona com OpenAI, LangChain, LangGraph e CrewAI. 890+ downloads.",
				url:
					"https://github.com/al4xdev/promptnest",
			},
			{
				name:
					"DLSS5 Enabler",
				body:
					"CLI que instala mods de renderização (RenoDX, ReShade, OptiScaler) em jogos no Windows e no Linux/Proton, tratando cada instalação como transação com rollback completo. 660+ downloads.",
				url:
					"https://github.com/al4xdev/dlss5-enabler",
			},
		],
		selectedResearchLabel: "Pesquisa e avaliação",
		selectedResearch: [
			{
				title:
					"Observabilidade de agentes: SQL sobre trajetórias de sessão",
				body:
					"Todo agente grava a trajetória completa em JSONL fatiado num bucket; um agente de análise feito no mesmo harness carrega os chunks no DuckDB para consultarmos centenas de sessões de produção em modo headless atrás de falhas de tools, retries desperdiçados e compactações na hora errada.",
				url:
					"https://al4x.dev/articles/?article=agent-trajectories&lang=pt-BR",
			},
			{
				title:
					"Um modelo de 27B com 262K de contexto numa GPU de 16 GB",
				body:
					"Relatório de campo enviado ao NInfer numa RTX 5060 Ti (16 GB): Bonsai 2 27B ternário chegou a 71,7 tok/s de decode em um histórico real de agente de 107K tokens com MTP2 (+67% sobre sem especulação), 105 ms de TTFT com prefixo quente em 120K e janela cheia de 262.144 tokens com 2,35 GiB livres.",
				url:
					"https://al4x.dev/articles/?article=ninfer-5060ti&lang=pt-BR",
			},
			{
				title:
					"Alex Tavern: 21 estudos de caso de engenharia sobre um sistema multiagente",
				body:
					"Motor de roleplay open source com seis agentes, desenvolvido como registro público de avaliação: toda mudança parte de um achado registrado e só entra após replay isolado em payloads reais, com revisão cega, resultados negativos mantidos e uma revisão final escrita para derrubar a própria conclusão anterior.",
				url:
					"https://github.com/al4xdev/alex-tavern/tree/master/docs/cases",
			},
			{
				title:
					"Confidencialidade por construção (casos 07–09)",
				body:
					"Um bug de memória relatado não se reproduziu em três sessões de 33 turnos, mas fatos não autorizados chegaram a prompts de terceiros em 3/3. Registros com audiência e um guard de retry-then-redact zeraram o vazamento de sussurros nos registros, com 9/9 checagens de recall.",
				url:
					"https://al4x.dev/articles/?article=secret-guard&lang=pt-BR",
			},
			{
				title:
					"Quebrando a estagnação de cena (caso 11)",
				body:
					"Um evento concreto e disruptivo destravou uma cena parada em 3/3 execuções; uma instrução abstrata anti-loop, em 0/3. Isso levou ao design de um relógio de mundo, testado numa bateria A/B/C.",
				url:
					"https://github.com/al4xdev/alex-tavern/blob/master/docs/cases/11-roteiro-drive-scene-stagnation-2026-07-17.md",
			},
			{
				title:
					"Economia de tokens (caso 10)",
				body:
					"Com 89,57% de cache hit na entrada, a cobrança real do DeepSeek no fan-out de seis agentes ficou em cerca de 14,5% do mesmo tráfego a preço de cache miss, então os limites entre agentes ficaram em vez de serem fundidos para economizar tokens.",
				url:
					"https://al4x.dev/articles/?article=token-economics&lang=pt-BR",
			},
		],
		focusLabel: "Foco técnico",
		focus: [
			"Harness de agentes e MCP",
			"Avaliação de agentes (gabaritos, A/B cego, críticos)",
			"Design de tools para agentes (SQL, APIs com limite)",
			"RAG e embeddings (Azure AI Search)",
			"Observabilidade de LLM (tracing, medição de tokens)",
			"Plataformas multi-tenant",
			"Python (FastAPI, Pydantic, asyncio)",
			"GCP (Cloud Run, BigQuery, Pub/Sub, Cloud Tasks)",
			"Azure e Databricks",
			"Dados (SQL, Polars, ORM no BigQuery)",
			"Docker, Podman e CI/CD",
			"Linux e ARM embarcado (C/C++, NEON)",
		],
		languagesLabel: "Idiomas",
		languages: [
			{
				name: "Português",
				level: "Nativo",
				certification: "",
				date: "",
				url: "",
			},
			{
				name: "Inglês",
				level: "C2",
				certification: "goFLUENT · CEFR",
				date: "ago. 2025",
				url: "https://al4x.dev/cv/certificates/gofluent-c2-2025.pdf",
			},
		],
		educationLabel: "Formação e certificações",
		education:
			"Bacharelado em Engenharia de Materiais, UFCA (2023; iniciado na UFSC em 2016) · Machine Learning Specialization, Stanford Online & DeepLearning.AI (2024) · Credencial People Leadership Nível 1, Accenture (2025) · Consumer Electronics Industry Foundations, Primerli (2025)",
		mentorsNote: "",
		footnote: "",
	},
});
