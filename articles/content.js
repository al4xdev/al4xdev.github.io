window.ARTICLE_CONTENT = Object.freeze({
  'token-economics': {
    sourceSha: '91d63ef',
    source: 'https://github.com/al4xdev/alex-tavern/blob/master/docs/cases/10-token-economics-agentic-architecture-2026-07-16.md',
    en: {
      type: 'CASE STUDY',
      title: 'Token economics as an architectural enabler',
      deck: 'A cache-aware cost study with explicit attribution limits and normalized provider counterfactuals.',
      author: 'Alexsandro Pessoa',
      status: 'Interim V1; update through the 1.0 release',
      updated: '2026-07-16',
      method: 'Account-level DeepSeek billing aggregates, project-aligned UTC window, recomputed components, and an all-input-at-miss-rate counterfactual.',
      evidence: [
        { label: 'Volume', value: '73,755,780', note: 'tokens in the project-aligned Flash account window' },
        { label: 'Requests', value: '4,176', note: 'Flash requests in the same window' },
        { label: 'Observed ceiling', value: 'USD 1.5172', note: 'upper bound, not exact project attribution' },
        { label: 'Input cache hit', value: '89.57%', note: '65,191,552 of 72,786,759 input tokens' },
        { label: 'No-cache billing', value: 'USD 10.4615', note: 'same input charged at miss price; output unchanged' },
      ],
      sections: [
        { heading: 'Question', body: 'Should a multi-agent system collapse semantic responsibilities merely to reduce calls and input tokens? Alex Tavern keeps direction, resolution, prose, subjective characters, perspective, and memory separate, then asks whether prefix caching makes those boundaries economically viable.' },
        { heading: 'Attribution discipline', body: 'The provider export aggregates all Flash activity on the account. Repository timing and runtime traces align the window with the project, but cannot isolate every request. The observed USD 1.5172 is therefore reported as a ceiling. Raw billing rows remain private because they contain account and credential metadata.' },
        { heading: 'Counterfactual', body: 'Charging all Flash input at the recorded cache-miss price yields USD 10.4615, with output unchanged. The observed total is about 14.50% of that billing counterfactual. Alternative-provider estimates in the source are budget sensitivity calculations, not model-quality or tokenizer benchmarks.' },
        { heading: 'Decision and limit', body: 'For this workload, knowledge isolation and inspectable ownership outrank raw token minimization. The result does not make additional agents free: application attribution, provider prices, cache retention, output volume, dependency topology, and visible latency remain material, and the study is explicitly provisional.' },
      ],
    },
    'pt-BR': {
      type: 'ESTUDO DE CASO',
      title: 'Economia de tokens como habilitadora de arquitetura',
      deck: 'Um estudo de custos sensível a cache, com limites explícitos de atribuição e contrafactuais normalizados.',
      author: 'Alexsandro Pessoa',
      status: 'V1 provisória; atualizar até o lançamento 1.0',
      updated: '2026-07-16',
      method: 'Agregados de cobrança da conta DeepSeek, janela UTC alinhada ao projeto, componentes recalculados e contrafactual com toda entrada cobrada como cache miss.',
      evidence: [
        { label: 'Volume', value: '73.755.780', note: 'tokens na janela Flash da conta alinhada ao projeto' },
        { label: 'Requisições', value: '4.176', note: 'requisições Flash na mesma janela' },
        { label: 'Teto observado', value: 'USD 1,5172', note: 'limite superior, não atribuição exata ao projeto' },
        { label: 'Cache hit de entrada', value: '89,57%', note: '65.191.552 de 72.786.759 tokens de entrada' },
        { label: 'Cobrança sem cache', value: 'USD 10,4615', note: 'mesma entrada a preço de miss; saída inalterada' },
      ],
      sections: [
        { heading: 'Pergunta', body: 'Um sistema multiagente deve juntar responsabilidades semânticas apenas para reduzir chamadas e tokens? Alex Tavern mantém direção, resolução, prosa, personagens subjetivos, perspectiva e memória separadas e então pergunta se o cache de prefixo torna essas fronteiras economicamente viáveis.' },
        { heading: 'Disciplina de atribuição', body: 'O export do provedor agrega toda atividade Flash da conta. Datas do repositório e traces de runtime alinham a janela ao projeto, mas não isolam cada requisição. Por isso, USD 1,5172 é apresentado como teto. As linhas brutas ficam privadas por conterem metadados de conta e credenciais.' },
        { heading: 'Contrafactual', body: 'Cobrar toda a entrada Flash pelo preço registrado de cache miss produz USD 10,4615, com a saída inalterada. O total observado equivale a cerca de 14,50% desse contrafactual de cobrança. Estimativas entre provedores na fonte medem sensibilidade de orçamento, não qualidade ou tokenização.' },
        { heading: 'Decisão e limite', body: 'Para essa carga, isolamento de conhecimento e ownership inspecionável vêm antes de minimizar tokens. O resultado não torna agentes extras gratuitos: atribuição exata, preços, retenção de cache, volume de saída, topologia e latência visível continuam relevantes, e o estudo é explicitamente provisório.' },
      ],
    },
  },
  'speech-audience': {
    sourceSha: '91d63ef',
    source: 'https://github.com/al4xdev/alex-tavern/blob/master/docs/cases/08-speech-audience-model-2026-07-15.md',
    en: {
      type: 'VALIDATION REPORT',
      title: 'A structural audience model for speech',
      deck: 'Witnessed actions, whispers, two-level recall assertions, and blind continuity review.',
      author: 'Alexsandro Pessoa',
      status: 'Adopted: audience-stamped records are the perception substrate',
      updated: '2026-07-15',
      method: 'Deterministic visibility tests, three real-model sessions, nine two-level recall checks, and blind transcript review after two remediation cycles.',
      evidence: [
        { label: 'Sessions', value: '3', note: 'independent final-round sessions' },
        { label: 'Recall checks', value: '9', note: 'prompt exposure and reply behavior evaluated separately' },
        { label: 'Outsider prompts', value: '0', note: 'whispered content in unauthorized character prompts' },
        { label: 'Residual frontier', value: '1', note: 'earned-knowledge failure after a character spoke publicly' },
      ],
      sections: [
        { heading: 'Failure', body: 'Every speech record reached every present character prompt while narration could claim that a bystander had not heard it. Facts submitted as actions could also become permanently unknowable. Fiction and information flow contradicted each other.' },
        { heading: 'Structural change', body: 'Turn records gained an explicit audience. Public records remain visible to present characters; whispered speech and witnessed actions reach only their audience and speaker. Replies inherit whisper scope, and a shared visibility predicate projects context before any Character call.' },
        { heading: 'Validation loop', body: 'Deterministic tests covered visibility and serialization. Real-model assertions separated the exact prompt from the reply, while clean-context critics reviewed continuity. Across the final three sessions, no whispered payload reached an outsider prompt through the measured pipeline.' },
        { heading: 'Residual boundary', body: 'A character can later choose to say a secret aloud, turning it into earned public knowledge. The audience model prevents impossible access; it does not guarantee discretion. Single-provider sampling and stochastic behavior also limit generalization beyond the measured runs.' },
      ],
    },
    'pt-BR': {
      type: 'RELATÓRIO DE VALIDAÇÃO',
      title: 'Um modelo estrutural de audiência para fala',
      deck: 'Ações testemunhadas, sussurros, asserções de recall em dois níveis e revisão cega de continuidade.',
      author: 'Alexsandro Pessoa',
      status: 'Adotado: registros com audiência formam o substrato de percepção',
      updated: '2026-07-15',
      method: 'Testes determinísticos de visibilidade, três sessões com modelo real, nove checks de recall em dois níveis e revisão cega após dois ciclos de remediação.',
      evidence: [
        { label: 'Sessões', value: '3', note: 'sessões independentes na rodada final' },
        { label: 'Checks de recall', value: '9', note: 'exposição no prompt e resposta avaliadas separadamente' },
        { label: 'Prompts externos', value: '0', note: 'conteúdo sussurrado em prompts sem autorização' },
        { label: 'Fronteira residual', value: '1', note: 'falha por conhecimento adquirido após fala pública' },
      ],
      sections: [
        { heading: 'Falha', body: 'Toda fala chegava ao prompt de cada personagem presente enquanto a narração podia afirmar que alguém não ouvira. Fatos inseridos como ações também podiam se tornar permanentemente incognoscíveis. Ficção e fluxo de informação se contradiziam.' },
        { heading: 'Mudança estrutural', body: 'Registros de turno receberam uma audiência explícita. Registros públicos seguem visíveis aos presentes; sussurros e ações testemunhadas chegam apenas à audiência e ao falante. Respostas herdam o escopo, e um único predicado projeta o contexto antes da chamada do personagem.' },
        { heading: 'Ciclo de validação', body: 'Testes determinísticos cobriram visibilidade e serialização. Asserções com modelo real separaram o prompt exato da resposta, enquanto críticos sem contexto revisaram continuidade. Nas três sessões finais, nenhuma carga sussurrada chegou ao prompt de terceiros pelo pipeline medido.' },
        { heading: 'Fronteira residual', body: 'Um personagem pode depois decidir dizer o segredo em público, transformando-o em conhecimento adquirido. O modelo de audiência impede acesso impossível; não garante discrição. Um único provedor e o comportamento estocástico limitam a generalização além das execuções medidas.' },
      ],
    },
  },
  'secret-guard': {
    sourceSha: '91d63ef',
    source: 'https://github.com/al4xdev/alex-tavern/blob/master/docs/cases/09-character-output-guard-2026-07-15.md',
    en: {
      type: 'CASE STUDY',
      title: 'Making secret handling structural',
      deck: 'A deterministic retry-then-redact guard tested against informational-payload leaks.',
      author: 'Alexsandro Pessoa',
      status: 'Adopted invariant: zero record-level leaks by construction',
      updated: '2026-07-15',
      method: 'Post-generation payload check, one correction retry, deterministic redaction fallback, three live-provider repetitions, and blind continuity review.',
      evidence: [
        { label: 'Structural guarantee', value: '0 leaks', note: 'whisper payload in records with uncovered audiences' },
        { label: 'Recall checks', value: '9/9', note: 'after payload derivation and whisper-turn marker' },
        { label: 'Guard retries', value: '1–2', note: 'per session after calibration; down from 12–13' },
        { label: 'Wrongful redactions', value: '0–1', note: 'per session; anchor-adjacent residual' },
      ],
      sections: [
        { heading: 'Threat', body: 'The audience model decides who can receive a whisper, but a character who legitimately knows a secret may repeat it in public or quote it while denying knowledge. Prompt rules reduced this behavior but did not eliminate it under personality pressure.' },
        { heading: 'Guard', body: 'After generation, code compares public output with protected payload tokens. A violation triggers one corrective retry; a repeated violation is redacted before persistence. The turn is never blocked, and the model retains the first chance to respond naturally.' },
        { heading: 'Calibration', body: 'Treating every rare word in a whisper as secret caused 12–13 retries and three wrongful redactions per session. The revised derivation protects anchors—codes, digit-bearing tokens, proper nouns—and nearby rare tokens. Interference fell to one or two mostly genuine blocks per session.' },
        { heading: 'Limits', body: 'Anchor-less secrets rely on prompt-side discipline, the seven-token payload window was calibrated on Portuguese scenario transcripts, and single-provider runs do not prove universal behavior. The measured guarantee is narrower and stronger: guarded payload does not enter an uncovered history record.' },
      ],
    },
    'pt-BR': {
      type: 'ESTUDO DE CASO',
      title: 'Tornando estrutural o tratamento de segredos',
      deck: 'Uma guarda determinística de retry e redação testada contra vazamentos de carga informacional.',
      author: 'Alexsandro Pessoa',
      status: 'Invariante adotada: zero vazamento no registro por construção',
      updated: '2026-07-15',
      method: 'Checagem de carga após geração, um retry corretivo, redação determinística, três repetições com provedor real e revisão cega de continuidade.',
      evidence: [
        { label: 'Garantia estrutural', value: '0 vazamentos', note: 'carga sussurrada em registros com audiência exposta' },
        { label: 'Checks de recall', value: '9/9', note: 'após derivação de carga e marcador de turno sussurrado' },
        { label: 'Retries da guarda', value: '1–2', note: 'por sessão após calibração; antes eram 12–13' },
        { label: 'Redações indevidas', value: '0–1', note: 'por sessão; residual adjacente a uma âncora' },
      ],
      sections: [
        { heading: 'Ameaça', body: 'O modelo de audiência decide quem pode receber um sussurro, mas um personagem que conhece o segredo pode repeti-lo em público ou citá-lo ao negar conhecimento. Regras de prompt reduziram esse comportamento, sem eliminá-lo sob pressão da personalidade.' },
        { heading: 'Guarda', body: 'Depois da geração, o código compara a saída pública com tokens de carga protegida. Uma violação dispara um retry corretivo; a repetição é redigida antes da persistência. O turno nunca é bloqueado, e o modelo mantém a primeira chance de responder naturalmente.' },
        { heading: 'Calibração', body: 'Tratar toda palavra rara do sussurro como segredo causou 12–13 retries e três redações indevidas por sessão. A derivação revisada protege âncoras — códigos, tokens numéricos, nomes próprios — e termos raros próximos. A interferência caiu para um ou dois bloqueios majoritariamente reais.' },
        { heading: 'Limites', body: 'Segredos sem âncora dependem da disciplina de prompt, a janela de sete tokens foi calibrada em transcripts de cenários em português e um provedor não prova comportamento universal. A garantia medida é mais estreita e forte: a carga guardada não entra em registro com audiência exposta.' },
      ],
    },
  },
  'memory-retention': {
    sourceSha: '91d63ef',
    source: 'https://github.com/al4xdev/alex-tavern/blob/master/docs/cases/07-multi-character-memory-retention-2026-07-14.md',
    en: {
      type: 'CONTROLLED EXPERIMENT',
      title: 'Multi-character memory under shifting focus',
      deck: 'A reproduction attempt that rejected the reported failure and exposed different architectural defects.',
      author: 'Alexsandro Pessoa',
      status: 'Reported defect did not reproduce; latent findings routed to remediation',
      updated: '2026-07-14',
      method: 'Three independent 33-turn real-model sessions, planted facts and decoys, prompt-versus-reply assertions, four-layer localization, and blind continuity review.',
      evidence: [
        { label: 'Hypothesis', value: 'Rejected', note: 'focus shift did not cause the reported memory loss' },
        { label: 'Target recall', value: '3/3', note: 'fact survived state, selection, prompt, and response' },
        { label: 'Boundary defect', value: '3/3', note: 'unauthorized facts present at the prompt layer' },
        { label: 'Actual findings', value: '2', note: 'missing audience boundary and latent trim/compaction gap' },
      ],
      sections: [
        { heading: 'Reported problem', body: 'A character appeared to forget a fact after narrative focus moved to other speakers. Under the reported conditions—no compaction, no presence edits, and a session below roughly 30k tokens—static analysis predicted that the record should still reach the target prompt.' },
        { heading: 'Reproduction', body: 'Three 33-turn sessions planted ORQUÍDEA-741, added dense interference and decoy codes, alternated conversational focus, and later probed recall. Assertions inspected both the exact provider prompt and the reply, while a four-layer tool traced state, selection, prompt, and response.' },
        { heading: 'Result', body: 'The target recalled the fact verbatim in all three runs, with no decoy substitution: the reported failure did not reproduce. Instead, unauthorized facts appeared in outsider prompts in 3/3 sessions because the system had no audience boundary.' },
        { heading: 'Defects found', body: 'The negative result exposed two real architectural problems: every present character received every speech record, and long or small-context sessions could trim old history before compaction preserved it. It also surfaced continuity defects such as duplicated thoughts and staging jumps. The rejected hypothesis still changed the system.' },
      ],
    },
    'pt-BR': {
      type: 'EXPERIMENTO CONTROLADO',
      title: 'Memória multipersonagem sob mudança de foco',
      deck: 'Uma tentativa de reprodução que rejeitou a falha relatada e expôs defeitos arquiteturais diferentes.',
      author: 'Alexsandro Pessoa',
      status: 'Falha relatada não reproduzida; achados latentes encaminhados para remediação',
      updated: '2026-07-14',
      method: 'Três sessões independentes de 33 turnos com modelo real, fatos e decoys plantados, asserções prompt-resposta, localização em quatro camadas e revisão cega.',
      evidence: [
        { label: 'Hipótese', value: 'Rejeitada', note: 'a mudança de foco não causou a perda relatada' },
        { label: 'Recall-alvo', value: '3/3', note: 'o fato sobreviveu a estado, seleção, prompt e resposta' },
        { label: 'Defeito de fronteira', value: '3/3', note: 'fatos sem autorização presentes no prompt' },
        { label: 'Achados reais', value: '2', note: 'ausência de audiência e lacuna entre trim e compactação' },
      ],
      sections: [
        { heading: 'Problema relatado', body: 'Um personagem pareceu esquecer um fato depois que o foco narrativo mudou para outros falantes. Nas condições informadas — sem compactação, sem mudança de presença e sessão abaixo de cerca de 30 mil tokens — a análise estática previa que o registro ainda chegaria ao prompt-alvo.' },
        { heading: 'Reprodução', body: 'Três sessões de 33 turnos plantaram ORQUÍDEA-741, adicionaram interferência e códigos decoy, alternaram o foco e depois sondaram recall. Asserções inspecionaram o prompt exato e a resposta, enquanto uma ferramenta rastreou estado, seleção, prompt e resposta.' },
        { heading: 'Resultado', body: 'O alvo recordou o fato literalmente nas três execuções, sem substituir por decoys: a falha relatada não se reproduziu. Em vez disso, fatos sem autorização apareceram no prompt de terceiros em 3/3 sessões porque o sistema não possuía uma fronteira de audiência.' },
        { heading: 'Defeitos encontrados', body: 'O resultado negativo expôs dois problemas reais: todo presente recebia toda fala, e sessões longas ou com pouco contexto podiam podar histórico antes que a compactação o preservasse. Também revelou defeitos de continuidade, como pensamentos duplicados e saltos de cena. A hipótese rejeitada ainda mudou o sistema.' },
      ],
    },
  },
  "agent-trajectories": {
    source: "https://www.linkedin.com/in/al4xdev",
    "en": {
      type: "FIELD NOTE",
      title: "The JSONL is for understanding",
      deck: "Agent trajectories as chunked JSONL in a bucket, queried with DuckDB across hundreds of sessions instead of read one timeline at a time.",
      author: "Alexsandro Pessoa",
      status: "Working practice; the numbers describe one session, not a benchmark",
      updated: "2026-10-30",
      method: "Every agent writes its full trajectory as JSONL, synced in chunks to a bucket. A personal agent loads the chunks into DuckDB and queries hundreds of production sessions headless, alongside me.",
      evidence: [
        { label: "Turns", value: "110", note: "in the single session shown below" },
        { label: "Rows", value: "3,759", note: "trajectory events recorded for that session" },
        { label: "Failed tool calls", value: "50", note: "including an apply_patch the agent recovered from on its own" },
        { label: "Wall time", value: "73h42m", note: "from the first to the last event" },
      ],
      figure: { src: "images/agent-trajectory-timeline.jpg", alt: "Terminal timeline of one agent session: 110 turns, 3,759 rows and 50 failed tool calls over 73h42m, with context, assistant and tool rows and per-step durations. Tool arguments are blurred.", caption: "One session in dsh-tui, pulled into a standalone app. Tool arguments blurred." },
      full: [
        "This is one session of one of my agents. 110 turns, 3,759 rows, 50 failed tool calls, 73 hours.",
        "Honestly, this screen is the least interesting part of my workflow. It is nice to look at and great for spotting the obvious, like an `apply_patch` failing because the hunks were out of order and the agent recovering on its own a few steps later. But that is not where I find the real problems.",
        "What actually matters sits underneath. Every agent I run writes its full trajectory as JSONL, chunked and stored in a bucket. I liked working this way so much that I built a small framework around it.",
        "From there, my personal agent loads the chunks into DuckDB and we query them together, headless, across hundreds of production sessions at once.",
        "That is where the bottlenecks show up: which tools fail most, where time goes, which retries are wasted, where context gets compacted at the wrong moment. At this volume, I will admit my agent with SQL finds these faster than I do scrolling a timeline.",
        "It is also why I do this by hand instead of relying on a framework someone else built. Agents do a lot you never asked for and never see. If you do not own the loop and the data it produces, you are judging the work by the last page.",
        "The pretty screen is for showing. The JSONL is for understanding. (Interface courtesy of dsh-tui, which I pulled into a standalone app.)",
        "If you are doing agent observability differently, I would genuinely like to hear how."
      ],
    },
    "pt-BR": {
      type: "NOTA DE CAMPO",
      title: "O JSONL é para entender",
      deck: "Trajetórias de agentes em JSONL fatiado num bucket, consultadas com DuckDB em centenas de sessões em vez de lidas uma timeline por vez.",
      author: "Alexsandro Pessoa",
      status: "Prática em uso; os números descrevem uma sessão, não um benchmark",
      updated: "2026-10-30",
      method: "Todo agente grava a trajetória completa em JSONL, sincronizada em chunks para um bucket. Um agente pessoal carrega os chunks no DuckDB e consulta centenas de sessões de produção em modo headless, junto comigo.",
      evidence: [
        { label: "Turnos", value: "110", note: "na sessão mostrada abaixo" },
        { label: "Linhas", value: "3.759", note: "eventos de trajetória registrados nessa sessão" },
        { label: "Tool calls com falha", value: "50", note: "incluindo um apply_patch do qual o agente se recuperou sozinho" },
        { label: "Duração", value: "73h42m", note: "do primeiro ao último evento" },
      ],
      figure: { src: "images/agent-trajectory-timeline.jpg", alt: "Timeline de terminal de uma sessão de agente: 110 turnos, 3.759 linhas e 50 tool calls com falha em 73h42m, com linhas de contexto, assistente e tools e a duração de cada etapa. Os argumentos das tools estão borrados.", caption: "Uma sessão no dsh-tui, extraído para um app próprio. Argumentos das tools borrados." },
      full: [
        "Esta é uma sessão de um dos meus agentes. 110 turnos, 3.759 linhas, 50 tool calls com falha, 73 horas.",
        "Sinceramente, essa tela é a parte menos interessante do meu fluxo. É bonita de ver e ótima para pegar o óbvio, como um `apply_patch` falhando porque os hunks estavam fora de ordem e o agente se recuperando sozinho alguns passos depois. Mas não é ali que eu encontro os problemas de verdade.",
        "O que importa está por baixo. Todo agente que eu rodo grava a trajetória completa em JSONL, fatiada e guardada num bucket. Gostei tanto de trabalhar assim que montei um pequeno framework em volta disso.",
        "A partir daí, meu agente pessoal carrega os chunks no DuckDB e consultamos juntos, em modo headless, centenas de sessões de produção de uma vez.",
        "É aí que os gargalos aparecem: quais tools mais falham, para onde vai o tempo, quais retries são desperdiçados, onde o contexto é compactado na hora errada. Nesse volume, admito que meu agente com SQL acha isso mais rápido do que eu rolando uma timeline.",
        "É também por isso que faço isso na mão em vez de depender de um framework feito por outra pessoa. Agentes fazem muita coisa que você nunca pediu e nunca vê. Se você não é dono do loop e dos dados que ele produz, está julgando o trabalho pela última página.",
        "A tela bonita é para mostrar. O JSONL é para entender. (Interface do dsh-tui, que extraí para um app standalone.)",
        "Se você faz observabilidade de agentes de outro jeito, quero muito saber como."
      ],
    },
  },
  "ninfer-5060ti": {
    source: "https://github.com/iamwavecut/ninfer-all/issues/140",
    "en": {
      type: "FIELD REPORT",
      title: "A 27B model at 262K context on a 16 GB GPU",
      deck: "Ternary Bonsai 2 27B on an RTX 5060 Ti with NInfer: decode on real agent context, speculative drafting, memory and prefix reuse, contributed to the project as a field report.",
      author: "Alexsandro Pessoa",
      status: "Single run per cell on one card; draft acceptance varies with the text",
      updated: "2026-10-25",
      method: "Stock NInfer master (63428ac), CUDA 13.3 on Arch Linux. One request at a time with a fixed seed; decode excludes the first token; MTP, no speculation and DFlash2 compared on the same artifact.",
      evidence: [
        { label: "Agent-context decode", value: "71.7 tok/s", note: "107,584-token tool-call transcript with MTP2; 42.9 without speculation" },
        { label: "Full window", value: "262,144", note: "tokens with rk4v4 KV: 5.31 GiB on device, 2.35 GiB free" },
        { label: "Warm-prefix TTFT", value: "105 ms", note: "same 120,142-token prompt; the cold 247K prefill took 5m 09.8s" },
        { label: "Best draft count", value: "2", note: "85.5 tok/s on fresh prose; acceptance falls faster beyond that" },
      ],
      full: [
        "Originally posted as a field report on the NInfer repository (issue #140). The project's GPU table listed the RTX 5060 Ti as not measured, so these are numbers from one. Everything ran on stock `master` with no code changes.",
        "The artifact is `WaveCut/Ternary-Bonsai-2-27B-NInfer-v3`, the ternary `t2_g128_fp16` dialect that only this line loads (stock `Neroued/ninfer` refuses it at load). `sha256sum -c SHA256SUMS` passed.",
        {
          "h": "Setup"
        },
        "GPU: RTX 5060 Ti 16 GB, default 180 W power limit, driver 615.71.09. Host: Arch Linux, Ryzen (12 threads), 31 GB RAM; the desktop used about 0.5 GiB of VRAM at idle. Build: `master` at `63428ac` (`ninfer-serve 0.12.0-rtx3090+63428ac`), `120a`, CUDA 13.3, CMake 4.4, GCC 16.2, Ninja 1.13.",
        {
          "code": "cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_CUDA_ARCHITECTURES=120a\ncmake --build build -j --target ninfer-serve ninfer"
        },
        "Server command for the MTP rows:",
        {
          "code": "ninfer-serve models/Ternary-Bonsai-2-27B-ninfer-v3.ninfer \\\n  --model-id bonsai2-27b --host 127.0.0.1 --port 8080 \\\n  --max-context 262144 --kv-capacity 262144 --kv-dtype rk4v4 \\\n  --gdn-state-fp16 --spec mtp --draft-tokens 2 --lm-head-draft"
        },
        "The no-spec rows dropped `--spec mtp --draft-tokens 2 --lm-head-draft`. The DFlash2 rows used `--spec dflash2 --draft-tokens 5` (or 7).",
        "The device profile is **built in** (`nvidia-geforce-rtx-5060-ti-sm120`, 78 routed keys, RTX 5060 Ti at 180 W), so the first start did no calibration. Weights load in 14.5–18.2 s (7.28 GiB with MTP and the proposal head, 8.16 GiB with DFlash2) and the engine is ready in 19.8–23.5 s.",
        {
          "h": "Decode and context"
        },
        "One request at a time, fixed seed. \"Fresh\" is a 31-token prose prompt; the deep rows append the answer over a long history or re-ask over a document. Decode excludes the first token, and acceptance is reported because it moves with the content.",
        {
          "table": {
            "head": [
              "Workload",
              "Prompt tokens",
              "Decode tok/s",
              "Draft acceptance"
            ],
            "rows": [
              [
                "Fresh prose, 512 out, MTP2",
                "31",
                "85.5",
                "47.6% (249/523)"
              ],
              [
                "Fresh prose, 512 out, no spec",
                "31",
                "53.7",
                "—"
              ],
              [
                "Same 512-token answer over a longer history",
                "32,419",
                "71.8",
                "32.3%"
              ],
              [
                "Same 512-token answer over a longer history",
                "119,929",
                "56.4",
                "29.4%"
              ],
              [
                "Real agent transcript (tool calls/results), MTP2",
                "107,584",
                "71.7",
                "57.9% (44/76)"
              ],
              [
                "Real agent transcript, no spec",
                "107,584",
                "42.9",
                "—"
              ],
              [
                "Long-document retrieval",
                "247,528",
                "51.3",
                "8/8 drafts"
              ]
            ]
          }
        },
        "Speculation pays **more** at depth here, not less: 42.9 → 71.7 tok/s at 107K (+67%) against 53.7 → 85.5 fresh (+59%). The depth rows lose speed with acceptance held roughly flat (29–32%), which is the KV read growing with position, not the drafter.",
        {
          "h": "Draft count, and the knobs that did nothing"
        },
        "Fresh 512-token prose, MTP with `--lm-head-draft`:",
        {
          "table": {
            "head": [
              "`--draft-tokens`",
              "Decode tok/s",
              "Acceptance"
            ],
            "rows": [
              [
                "1",
                "78.0",
                "61.9%"
              ],
              [
                "**2**",
                "**85.5**",
                "**47.6%**"
              ],
              [
                "3",
                "80.7",
                "33.0%"
              ],
              [
                "4",
                "74.9",
                "25.6%"
              ]
            ]
          }
        },
        "Two drafts is the optimum on this card: acceptance falls faster than the extra draft per round pays for itself on a 448 GB/s bus.",
        "On the same 107K agent prompt, none of these changed anything. All three produced the **same 44/76 accepted drafts** and decode within 0.4 tok/s: `--adaptive-mtp` (71.4), `--ngram-min-match 32` (71.4), `--ngram-draft-tokens 8` (71.3), against the 71.7 baseline.",
        "`--mtp-attention-window 2048` **hurt**: 64.6 tok/s at 107K on 47.1% acceptance, against 71.7 on 57.9%. The drafter loses context and accepts less.",
        "DFlash2 on the same artifact: 87.4 tok/s at 5 drafts (22.9%) and 95.8–100.0 at 7 drafts on short prose. It ties MTP on speed and costs 0.9 GiB more, so MTP wins when VRAM is the scarce resource. One 256-token thinking run measured 132.1 tok/s on DFlash2-5; I treat that as variance, not a rate.",
        {
          "h": "Memory and the full window"
        },
        "`--kv-capacity` equal to the context, `rk4v4`, text only:",
        {
          "table": {
            "head": [
              "Context",
              "KV on device",
              "Free VRAM after load"
            ],
            "rows": [
              [
                "131,072",
                "3.73 GiB",
                "3.88 GiB"
              ],
              [
                "262,144",
                "5.31 GiB",
                "2.35 GiB"
              ]
            ]
          }
        },
        "`--kv-capacity auto` at `--max-context 262144` sizes 336,768 tokens and leaves 1.19 GiB. With `--vision --vision-residency overlay --vision-max-merged 12288` the 262,144 window still starts with 2.33 GiB free, plus the 1 GiB media cache and 2 GiB live reservation.",
        "Prefill (prompt tokens over time to first token): 1.84k tok/s at 32K, 1.29k at 107K, 799 at 247K.",
        "Retrieval was exact at every depth: a planted code was returned verbatim at 55,118, 120,142 and 247,528 prompt tokens, with TTFT of 33.7 s, 98.1 s and 5m 09.8s.",
        {
          "h": "Prefix reuse is what makes the window usable"
        },
        "The 5-minute prefill is a cold-prefix cost, not a per-turn cost:",
        {
          "table": {
            "head": [
              "Case",
              "TTFT"
            ],
            "rows": [
              [
                "Same 120,142-token prompt repeated",
                "**105 ms** (100% shared prefix)"
              ],
              [
                "Growth of 1,547 tokens over 119,929",
                "**2.0 s** (98.7% shared prefix)"
              ]
            ]
          }
        },
        "So a session that appends to what the agent already read pays only the new suffix, at roughly 800 tok/s at depth. The full prefill appears on the first turn, after compaction (the rewritten history diverges the prefix), after a restart, or when the device pool evicts a prefix with no host copy.",
        "`--host-cache-mib 8192` (the default) held an evicted 107K prefix well enough that restoring it cost 648 ms; `--host-cache-mib 14336` measured 646 ms on the same A → B → A pattern, so the extra 6 GiB of pinned RAM bought nothing here.",
        {
          "h": "Power is not the limiter"
        },
        "24 s of continuous decode sat at 145–150 W of the 180 W limit, a pinned 2820 MHz SM clock and 60 °C. There is no throttle to recover; the drops people see on this card come from depth and content-driven acceptance.",
        {
          "h": "Caveats"
        },
        "Each cell is a single run on one card. Acceptance varies with the text (12.5%–57.9% across my runs), so treat the decode column as a range rather than a constant, and compare cells only when the output length matches. Deep cells that ended on a stop token after about 82 tokens are not comparable to 512-token cells.",
        "A 27B ternary model at 262,144 tokens on a 180 W 16 GB card, at about 72 tok/s on real agent context, is a good place for this GPU to be."
      ],
    },
    "pt-BR": {
      type: "RELATÓRIO DE CAMPO",
      title: "Um modelo de 27B com 262K de contexto numa GPU de 16 GB",
      deck: "Ternary Bonsai 2 27B numa RTX 5060 Ti com NInfer: decode sobre contexto real de agente, drafting especulativo, memória e reuso de prefixo, enviado ao projeto como relatório de campo.",
      author: "Alexsandro Pessoa",
      status: "Uma execução por célula numa única placa; a aceitação dos drafts varia com o texto",
      updated: "2026-10-25",
      method: "NInfer master sem alterações (63428ac), CUDA 13.3 no Arch Linux. Uma requisição por vez com seed fixa; o decode exclui o primeiro token; MTP, sem especulação e DFlash2 comparados no mesmo artefato.",
      evidence: [
        { label: "Decode em contexto de agente", value: "71,7 tok/s", note: "transcript de 107.584 tokens com tool calls, MTP2; 42,9 sem especulação" },
        { label: "Janela completa", value: "262.144", note: "tokens com KV rk4v4: 5,31 GiB na GPU, 2,35 GiB livres" },
        { label: "TTFT com prefixo quente", value: "105 ms", note: "mesmo prompt de 120.142 tokens; o prefill frio de 247K levou 5m 09,8s" },
        { label: "Melhor número de drafts", value: "2", note: "85,5 tok/s em prosa nova; a aceitação cai mais rápido depois disso" },
      ],
      full: [
        "Publicado originalmente como field report no repositório do NInfer (issue #140). A tabela de GPUs do projeto listava a RTX 5060 Ti como não medida, então estes são números de uma. Tudo rodou no `master` sem nenhuma alteração de código.",
        "O artefato é `WaveCut/Ternary-Bonsai-2-27B-NInfer-v3`, o dialeto ternário `t2_g128_fp16` que só essa linha carrega (o `Neroued/ninfer` original recusa no load). `sha256sum -c SHA256SUMS` passou.",
        {
          "h": "Ambiente"
        },
        "GPU: RTX 5060 Ti 16 GB, limite de potência padrão de 180 W, driver 615.71.09. Host: Arch Linux, Ryzen (12 threads), 31 GB de RAM; o desktop usava cerca de 0,5 GiB de VRAM ocioso. Build: `master` em `63428ac` (`ninfer-serve 0.12.0-rtx3090+63428ac`), `120a`, CUDA 13.3, CMake 4.4, GCC 16.2, Ninja 1.13.",
        {
          "code": "cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_CUDA_ARCHITECTURES=120a\ncmake --build build -j --target ninfer-serve ninfer"
        },
        "Comando do servidor nas linhas com MTP:",
        {
          "code": "ninfer-serve models/Ternary-Bonsai-2-27B-ninfer-v3.ninfer \\\n  --model-id bonsai2-27b --host 127.0.0.1 --port 8080 \\\n  --max-context 262144 --kv-capacity 262144 --kv-dtype rk4v4 \\\n  --gdn-state-fp16 --spec mtp --draft-tokens 2 --lm-head-draft"
        },
        "As linhas sem especulação removeram `--spec mtp --draft-tokens 2 --lm-head-draft`. As linhas DFlash2 usaram `--spec dflash2 --draft-tokens 5` (ou 7).",
        "O perfil do dispositivo vem **embutido** (`nvidia-geforce-rtx-5060-ti-sm120`, 78 chaves roteadas, RTX 5060 Ti a 180 W), então a primeira inicialização não calibrou nada. Os pesos carregam em 14,5–18,2 s (7,28 GiB com MTP e proposal head, 8,16 GiB com DFlash2) e o engine fica pronto em 19,8–23,5 s.",
        {
          "h": "Decode e contexto"
        },
        "Uma requisição por vez, seed fixa. \"Fresh\" é um prompt de prosa de 31 tokens; as linhas profundas anexam a resposta a um histórico longo ou perguntam de novo sobre um documento. O decode exclui o primeiro token, e a aceitação aparece porque varia com o conteúdo.",
        {
          "table": {
            "head": [
              "Carga",
              "Tokens de prompt",
              "Decode tok/s",
              "Aceitação de drafts"
            ],
            "rows": [
              [
                "Prosa fresh, 512 de saída, MTP2",
                "31",
                "85,5",
                "47,6% (249/523)"
              ],
              [
                "Prosa fresh, 512 de saída, sem spec",
                "31",
                "53,7",
                "—"
              ],
              [
                "Mesma resposta de 512 tokens sobre histórico maior",
                "32.419",
                "71,8",
                "32,3%"
              ],
              [
                "Mesma resposta de 512 tokens sobre histórico maior",
                "119.929",
                "56,4",
                "29,4%"
              ],
              [
                "Transcript real de agente (tool calls/resultados), MTP2",
                "107.584",
                "71,7",
                "57,9% (44/76)"
              ],
              [
                "Transcript real de agente, sem spec",
                "107.584",
                "42,9",
                "—"
              ],
              [
                "Recuperação em documento longo",
                "247.528",
                "51,3",
                "8/8 drafts"
              ]
            ]
          }
        },
        "Aqui a especulação rende **mais** em profundidade, não menos: 42,9 → 71,7 tok/s em 107K (+67%) contra 53,7 → 85,5 no fresh (+59%). As linhas profundas perdem velocidade com a aceitação praticamente estável (29–32%), ou seja, é a leitura do KV crescendo com a posição, não o drafter.",
        {
          "h": "Número de drafts, e os ajustes que não mudaram nada"
        },
        "Prosa fresh de 512 tokens, MTP com `--lm-head-draft`:",
        {
          "table": {
            "head": [
              "`--draft-tokens`",
              "Decode tok/s",
              "Aceitação"
            ],
            "rows": [
              [
                "1",
                "78,0",
                "61,9%"
              ],
              [
                "**2**",
                "**85,5**",
                "**47,6%**"
              ],
              [
                "3",
                "80,7",
                "33,0%"
              ],
              [
                "4",
                "74,9",
                "25,6%"
              ]
            ]
          }
        },
        "Dois drafts é o ótimo nessa placa: a aceitação cai mais rápido do que o draft extra por rodada se paga num barramento de 448 GB/s.",
        "No mesmo prompt de agente de 107K, nenhum destes mudou nada. Os três produziram os **mesmos 44/76 drafts aceitos** e decode dentro de 0,4 tok/s: `--adaptive-mtp` (71,4), `--ngram-min-match 32` (71,4), `--ngram-draft-tokens 8` (71,3), contra a base de 71,7.",
        "`--mtp-attention-window 2048` **piorou**: 64,6 tok/s em 107K com 47,1% de aceitação, contra 71,7 com 57,9%. O drafter perde contexto e aceita menos.",
        "DFlash2 no mesmo artefato: 87,4 tok/s com 5 drafts (22,9%) e 95,8–100,0 com 7 drafts em prosa curta. Empata com o MTP em velocidade e custa 0,9 GiB a mais, então o MTP ganha quando VRAM é o recurso escasso. Uma execução de thinking de 256 tokens mediu 132,1 tok/s no DFlash2-5; trato isso como variância, não como taxa.",
        {
          "h": "Memória e a janela completa"
        },
        "`--kv-capacity` igual ao contexto, `rk4v4`, só texto:",
        {
          "table": {
            "head": [
              "Contexto",
              "KV no dispositivo",
              "VRAM livre após o load"
            ],
            "rows": [
              [
                "131.072",
                "3,73 GiB",
                "3,88 GiB"
              ],
              [
                "262.144",
                "5,31 GiB",
                "2,35 GiB"
              ]
            ]
          }
        },
        "`--kv-capacity auto` com `--max-context 262144` dimensiona 336.768 tokens e deixa 1,19 GiB. Com `--vision --vision-residency overlay --vision-max-merged 12288` a janela de 262.144 ainda sobe com 2,33 GiB livres, além do cache de mídia de 1 GiB e da reserva viva de 2 GiB.",
        "Prefill (tokens de prompt sobre o tempo até o primeiro token): 1,84k tok/s em 32K, 1,29k em 107K, 799 em 247K.",
        "A recuperação foi exata em todas as profundidades: um código plantado voltou literal em 55.118, 120.142 e 247.528 tokens de prompt, com TTFT de 33,7 s, 98,1 s e 5m 09,8s.",
        {
          "h": "Reuso de prefixo é o que torna a janela usável"
        },
        "O prefill de 5 minutos é custo de prefixo frio, não custo por turno:",
        {
          "table": {
            "head": [
              "Caso",
              "TTFT"
            ],
            "rows": [
              [
                "Mesmo prompt de 120,142 tokens repetido",
                "**105 ms** (100% de prefixo compartilhado)"
              ],
              [
                "Crescimento de 1,547 tokens sobre 119,929",
                "**2.0 s** (98.7% de prefixo compartilhado)"
              ]
            ]
          }
        },
        "Então uma sessão que só anexa ao que o agente já leu paga apenas o sufixo novo, a cerca de 800 tok/s em profundidade. O prefill completo aparece no primeiro turno, depois de uma compactação (o histórico reescrito diverge o prefixo), depois de um restart, ou quando o pool do dispositivo despeja um prefixo sem cópia no host.",
        "`--host-cache-mib 8192` (o padrão) segurou um prefixo de 107K despejado bem o bastante para restaurá-lo em 648 ms; `--host-cache-mib 14336` mediu 646 ms no mesmo padrão A → B → A, então os 6 GiB extras de RAM pinada não compraram nada aqui.",
        {
          "h": "Potência não é o limitante"
        },
        "24 s de decode contínuo ficaram em 145–150 W dos 180 W de limite, clock de SM fixo em 2820 MHz e 60 °C. Não há throttle para recuperar; as quedas que se vê nessa placa vêm da profundidade e da aceitação, que depende do conteúdo.",
        {
          "h": "Ressalvas"
        },
        "Cada célula é uma única execução numa única placa. A aceitação varia com o texto (12,5%–57,9% nas minhas execuções), então leia a coluna de decode como uma faixa, não uma constante, e compare células só quando o tamanho da saída bate. Células profundas que pararam num stop token depois de uns 82 tokens não são comparáveis às de 512 tokens.",
        "Um modelo ternário de 27B com 262.144 tokens numa placa de 16 GB e 180 W, a cerca de 72 tok/s em contexto real de agente, é um bom lugar para essa GPU estar."
      ],
    },
  },
});
