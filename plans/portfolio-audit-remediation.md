# Remediação completa do portfólio público

## Resumo

- Marcar o estado atual limpo (`fa8421d`) com a tag anotada local `v1.1.0`; não criar commit artificial, não enviar a tag nem fazer deploy sem pedido explícito.
- Criar `fix/portfolio-audit-remediation` a partir da tag e registrar este plano neste arquivo.
- Preservar paleta, tipografia editorial, entrada bilíngue, constelação, acessibilidade e suporte a movimento reduzido.
- Manter a constelação como assinatura visual; retirar efeitos teatrais das demais áreas quando prejudicarem leitura ou estabilidade.

## Mudanças de implementação

### Idioma e navegação

- Remover leitura/escrita de `ap-portfolio-language` em `localStorage` e apagar essa chave legada no primeiro carregamento.
- Tornar `?lang=en|pt-BR` a única fonte de idioma:
  - URL válida entra diretamente no site;
  - URL sem idioma sempre mostra a entrada bilíngue;
  - escolher/trocar idioma atualiza a URL, artigos, CV e links internos;
  - “Trocar idioma” remove o parâmetro e reabre a entrada.
- Adicionar `CV` à navegação e LinkedIn como contato explícito no hero e rodapé.
- Remover o enigmático “Mentorado por 02” do cabeçalho persistente; manter os mentores como prova contextual na página.
- Aplicar uma variável única de offset do cabeçalho às âncoras de Sistemas, Princípios, Notas e CV, garantindo que o título inteiro fique visível após cada salto.

### Hierarquia, responsividade e interação

- Manter as cores e famílias atuais, mas estabelecer escala de tela mais equilibrada:
  - títulos menores em 1080p/2K;
  - corpo, metadados, menu, legendas e ações com mínimos legíveis;
  - nenhum título com `overflow-wrap:anywhere`;
  - “JULGAMENTO” e nomes próprios nunca podem quebrar dentro da palavra.
- Fazer o hero concluir tese, cargo, CTA principal e contato dentro da primeira dobra em mobile e 1080p.
- Recalibrar layouts ultrawide com largura máxima de conteúdo e distribuição útil do espaço, especialmente hero, Sistemas, artigo, CV e rodapé.
- Tornar cada nó/cartão inequivocamente acionável por mouse, teclado e touch; ampliar todos os alvos visíveis para pelo menos `44×44 px`.
- Substituir a barra que parece slider por uma instrução visual clara de seleção.
- Garantir que ações do sistema selecionado apareçam sem uma rolagem longa adicional.
- Reorganizar as quatro Notas em grade 2×2 no desktop e coluna única no mobile, mantendo destaque editorial sem quadrante vazio.
- Remover clip-path, rotação, blur e deformação de papel. Usar somente fade/translate curto, estável e opcional; com `prefers-reduced-motion`, renderizar imediatamente.
- Remover View Transitions de documento nos fluxos de idioma para eliminar flashes, fragmentação do cabeçalho e a exceção `invalid state`.
- Atualizar o rodapé com LinkedIn, GitHub, CV, retorno ao topo e texto de integridade objetivo; retirar “deliberadamente inacabado”.

### CV

- Substituir o iframe da home por um resumo responsivo alimentado diretamente por `cv/content.js`, com cargo e perfil, função atual, três evidências profissionais selecionadas, “Abrir CV completo”, “Baixar PDF” e LinkedIn.
- Remover `cv/embed.js`, o custom element, estilos embutidos e todo o protocolo `postMessage`, delegação de wheel/touch e estado `cv-embedded`.
- Manter o CV independente e o PDF como produtos canônicos.
- Separar apresentação de tela e impressão:
  - tela com largura confortável, corpo maior e menos microtexto;
  - mobile em coluna única, nome sem overflow e projetos sem colunas estreitas;
  - toolbar screen-only com voltar ao portfólio, PT/EN e download;
  - impressão A4 preservando uma ou duas páginas, sem alterar as restrições de confidencialidade.

### Artigos e proveniência

- Sincronizar os quatro artigos curados com os relatórios da branch `fogo-baixo`, registrando o SHA usado (`91d63ef`).
- Corrigir as URLs para os arquivos numerados existentes em `master`: `07-multi-character-memory-retention...`, `08-speech-audience-model...`, `09-character-output-guard...` e `10-token-economics-agentic-architecture...`.
- Ampliar `ARTICLE_CONTENT` com autoria, status metodológico, data de atualização, método e métricas/evidências estruturadas, mantendo PT/EN alinhados.
- Mostrar fonte original e retorno ao portfólio também no topo.
- Acrescentar painéis compactos de evidência para economia de tokens, audiência, guarda de segredos e memória.
- Corrigir órfãos tipográficos, localizar rótulos editoriais conforme o idioma e manter termos técnicos somente quando necessários.

## Interfaces e contratos alterados

- Idioma público: somente `?lang=en|pt-BR`; `localStorage` deixa de fazer parte do contrato.
- `ARTICLE_CONTENT`: metadados, seções e evidências estruturadas bilíngues.
- Home/CV: o iframe e mensagens `portfolio-cv:*` deixam de existir; `cv/content.js` torna-se a fonte compartilhada do resumo e do CV completo.
- O PDF, conteúdo verificável do CV e links públicos existentes permanecem compatíveis.

## Testes e aceitação

- Atualizar testes unitários para os novos contratos de idioma, artigo e resumo do CV, removendo expectativas do iframe.
- Cobrir em Playwright idioma, âncoras, tipografia, CV mobile, alvos `44×44 px`, Notas, fontes numeradas, overflow horizontal e Axe em home, artigos e CV.
- Exportar e inspecionar os PDFs EN/PT-BR, confirmando uma ou duas páginas A4, sem clipping ou entradas partidas.
- Executar `npm test`; baseline: 28 testes, todos passando.
- Repetir a auditoria local em mobile, 1080p e 2K, mouse e touch; gerar vídeos com cursor/indicador de toque e inspecionar primeiro, intermediário e último quadro.
- Aceitação visual final: seis capturas sem títulos cortados, estados deformados, CV vazio, microtexto ilegível ou áreas mortas desproporcionais.

## Premissas

- A tag `v1.1.0` representa o baseline anterior à auditoria; a versão corrigida não recebe nova tag sem solicitação.
- A tag e branch ficam locais; nenhum push, merge ou deploy faz parte deste plano.
- LinkedIn é a única nova rota explícita de contato; nenhum e-mail será publicado.
- O conteúdo do `alex-tavern` é somente lido; nenhuma alteração será feita naquela branch.
