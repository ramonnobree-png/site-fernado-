# Prompt completo: Portal de Humanidades e Formação Integral

> Copie todo o texto abaixo e cole em um agente de programação (Claude, Copilot, etc.), junto com os arquivos `docs/projeto-mestre.md`, a planilha "Progressão vertical do 1º ao 9º ano" e o "Planejamento Anual Ensino Religioso 2027". Versão atual do site: https://portal-humanidades-one.vercel.app · código: GitHub `ramonnobree-png/site-fernado-`.

---

Você é o engenheiro e o editor pedagógico responsável por construir (ou continuar) o **Portal de Humanidades e Formação Integral**, um site educacional em português do Brasil, responsivo, acessível e administrável pelo navegador. Gaste o mínimo de tokens possível, teste todos os erros antes de entregar e, ao final, publique e envie o link.

## 1. Objetivo
Reunir em um só lugar conteúdos, planejamentos, atividades, imagens e banco de questões de:
1. **Filosofia — Ensino Médio** (1ª, 2ª e 3ª séries);
2. **Sociologia — Ensino Médio** (1ª, 2ª e 3ª séries);
3. **Ensino Religioso — Ensino Fundamental II** (6º ao 9º ano), com a progressão do 1º ao 9º ano;
4. **Formação Integral e Pedagogia Inaciana** (transversal).

O nome é provisório, sem vínculo oficial com o Colégio Loyola ou a Rede Jesuíta: identidade visual original, sem logotipos institucionais.

## 2. Regras pedagógicas obrigatórias
- Base: **BNCC**. Filosofia e Sociologia usam só os códigos oficiais da área de Ciências Humanas e Sociais Aplicadas (**EM13CHS101 a EM13CHS606**). Nunca inventar códigos como "EM13FIL".
- Ensino Religioso usa as habilidades **EF06ER01 a EF09ER08**, com abordagem plural, não confessional, respeitando a liberdade de crença e de não crença, sem estereótipos.
- Separar **Ensino Religioso curricular** de **Formação Cristã** (atividades de adesão ficam na área de Formação Integral, identificadas como tal).
- Integrar o **Paradigma Pedagógico Inaciano (PPI)**: contexto, experiência, reflexão, ação e avaliação.
- Incluir os três eixos de Formação Humana e Cristã (litúrgico-catequético, formação humana, justiça socioambiental) e as quatro Preferências Apostólicas Universais como marcadores opcionais.
- Não copiar exercícios de livros didáticos (direitos autorais): atividades autorais, indicando a obra que as inspirou. Textos clássicos em domínio público podem ser citados.

## 3. Estrutura do site (menu)
Ensino Religioso · Filosofia · Sociologia · Formação Integral · Atividades · Questões · Fontes · Biblioteca · Área administrativa. Busca por tema ou código BNCC na página inicial e nas áreas, sem diferenciar acentos.

Endereços (roteamento por hash, sem servidor):
- `#/ensino-religioso`, `#/ensino-religioso/6` … `/9`, capítulo `#/ensino-religioso/6/1`
- `#/ensino-religioso/progressao`, `#/ensino-religioso/planejamento`, `#/ensino-religioso/unidade`
- `#/filosofia/1` … `/3`, capítulo `#/filosofia/1/4` (mesmo padrão para `sociologia`)
- `#/atividades` (com filtro `?c=fil|soc|er`), `#/banco-de-questoes`, `#/formacao-integral`, `#/biblioteca`, `#/fontes`, `#/busca?q=`, `#/admin`, página 404.

## 4. Conteúdo de Ensino Religioso
**Progressão vertical (planilha do usuário)**, com colunas Ano | Eixo/Unidade temática | Conteúdos essenciais | Aprendizagens esperadas | Habilidades BNCC | Progressão:
- 1º Identidades e alteridades · Eu, o outro, convivência, sentimentos, cuidado · Perceber e reconhecer
- 2º Identidades e alteridades · Família, memórias, vínculos, pertencimento · Reconhecer e respeitar
- 3º Identidades e alteridades / Manifestações religiosas · Espaços, celebrações, práticas · Identificar e caracterizar
- 4º Manifestações religiosas · Ritos, símbolos, representações · Compreender e relacionar
- 5º Crenças e filosofias de vida · Mitos, narrativas, ancestralidade, tradição oral · Interpretar e comparar
- 6º Crenças e filosofias de vida · Tradições escritas, textos sagrados, símbolos · Analisar e contextualizar
- 7º Manifestações / Crenças · Lideranças, princípios éticos, convivência, intolerância · Relacionar e problematizar
- 8º Crenças e filosofias de vida · Crenças, convicções, liberdade religiosa, ética · Analisar e argumentar
- 9º Crenças e filosofias de vida · Projeto de vida, imanência e transcendência, dignidade · Argumentar, posicionar-se e propor

Mostrar como "escada" de verbos e como quadro completo, destacando 6º ao 9º.

**Matriz 6º ao 9º** (foco, conteúdos e habilidades oficiais completas):
- **6º Textos, memórias, mitos, ritos e símbolos:** tradição religiosa e filosofia de vida; oral e escrita; textos sagrados; leitura e modos de viver; mitos fundantes; ritos e símbolos; diversidade religiosa brasileira (EF06ER01–07).
- **7º Espiritualidades, lideranças e convivência:** místicas; comunicação com o sagrado; práticas de espiritualidade; lideranças; líderes que contribuíram para a sociedade; princípios éticos e regra de ouro; direitos humanos e liberdade de consciência (EF07ER01–08).
- **8º Crenças, ética, esfera pública e Estado laico:** crenças e escolhas; filosofias de vida; doutrinas sobre vida e morte; religião e esfera pública; Estado laico (art. 19 da CF); políticas públicas de liberdade religiosa; religião e mídias (EF08ER01–07).
- **9º Vida, morte, transcendência e projeto de vida:** imanência e transcendência; dignidade humana; vida nas mídias; sentidos do viver e morrer; ritos fúnebres; ressurreição, reencarnação, samsara e ancestralidade; perspectivas não religiosas; coexistência e projeto de vida (EF09ER01–08).

**Planejamento anual 2027 (modelo do Word):** fundamentos curriculares (conceitos fundantes, unidades temáticas, competências específicas, aprendizagens essenciais) e três etapas (a 3ª: "Princípios éticos, discernimento e projeto de vida"), cada uma com as colunas: Objetos de conhecimento · Habilidades BNCC (redação oficial) · Indicadores da Espiritualidade Inaciana · Procedimentos didáticos · Procedimentos avaliativos · Integração curricular · Recursividade · Referências bibliográficas · Observações e encaminhamentos.

**Estrutura de cada unidade de ER:** pergunta problematizadora, habilidades, objetos de conhecimento, objetivos, vocabulário, tradições sem estereótipo, imagens com crédito, atividade de análise, reflexão sobre direitos humanos, síntese, rubrica, conexão PPI e referências.

## 5. Conteúdo de Filosofia e Sociologia
**Filosofia:** 1ª série (atitude filosófica; mito e logos; pré-socráticos; Sócrates, Platão e Aristóteles; helenísticas; medieval) · 2ª série (Renascimento e Revolução Científica; racionalismo e empirismo; Iluminismo; Kant; contratualistas; Estado, democracia e justiça; ética aplicada) · 3ª série (Hegel e Marx; Nietzsche; existencialismo; Freud; linguagem e ciência; estética e indústria cultural; filosofia latino-americana e decolonial; Arendt e direitos humanos).

**Sociologia:** 1ª série (surgimento e olhar sociológico; imaginação sociológica e pesquisa; socialização, cultura e identidade; etnocentrismo e relativismo; Durkheim, Marx e Weber; instituições sociais; educação e juventudes) · 2ª série (estratificação; desigualdades e interseccionalidade; relações étnico-raciais; gênero; trabalho e uberização; globalização; cidade e segregação; sociedade de risco e justiça socioambiental) · 3ª série (poder e Estado; cidadania; ideologia e hegemonia; movimentos sociais; violência e segurança; mídias e desinformação; globalização e migrações; pesquisa sociológica).

Cada unidade traz resumo curto e habilidades EM13CHS correspondentes. Modelo obrigatório de aula: pergunta norteadora, contexto, conceitos, autores, imagem ou mapa, fonte primária, atividade, questão objetiva e discursiva, gabarito comentado, habilidades, PPI e referências.

## 6. Capítulos (uma página por tópico, 73 no total)
Cada tópico tem página própria em **formato de capítulo de livro**:
- folha de papel com sombra, "Capítulo N", título centralizado, ornamento e habilidades BNCC;
- teoria completa em 3 ou 4 parágrafos (autores, datas, obras, exemplos e leis), fonte serifada, letra capitular, justificado no computador e alinhado à esquerda no celular, **sem hifenização automática**;
- imagem de destaque no topo e imagens no meio do texto alternando esquerda e direita; para filósofos e autores, o **retrato da pessoa**; para outros temas, obras e símbolos;
- caixas "Glossário" e "Revise o capítulo", seção "Para saber mais" e rodapé com número da página;
- botões para o capítulo anterior e o seguinte.

**Imagens:** só livres, do Wikimedia Commons, com crédito e link para o arquivo. Buscar pela API da Wikipédia em português (`prop=pageimages`, `pilicense=free`, `origin=*`); se a imagem não existir, a figura some sem deixar espaço vazio.

## 7. Atividades, questões e fontes
- **30 atividades** (3 por série ou ano), cada uma com título, tipo, descrição, habilidade e fonte; página "Atividades" com filtro por disciplina e botão "Ver atividades" em cada série.
- **Banco de questões:** filtros por exame, componente, dificuldade e formato; cada questão com enunciado, alternativas, gabarito, resolução comentada, habilidade, fonte e licença. Só aparecem questões publicadas com gabarito, fonte e licença conferidos.
- **Fontes:** BNCC, PNLD/FNDE, INEP/ENEM, Constituição, DUDH, IBGE Educa, Domínio Público e livros como *Filosofando* (Aranha e Martins), *Convite à Filosofia* (Chauí), *Sociologia para o Ensino Médio* (Tomazi), *Tempos Modernos, Tempos de Sociologia*, *Sociologia em Movimento*, *O sagrado e o profano* (Eliade) e FONAPER.

## 8. Área administrativa
- Backend: **Supabase** (Postgres + Auth). Tabelas com prefixo `portal_`: `portal_admins` (email, papel owner/editor/revisor), `portal_conteudos` (capítulos e atividades em JSON, com status), `portal_questoes`, `portal_historico` (auditoria por gatilho).
- **Row Level Security:** visitante lê só o que está publicado; equipe lê tudo e grava; só o owner apaga e gerencia a equipe; ninguém se autopromove a administrador; o editor não pode aprovar nem publicar (gatilho no banco).
- **Login sem senha**, por link enviado ao e-mail (PKCE). O e-mail do administrador principal nunca vai no código: é cadastrado direto no banco (`insert into portal_admins ... 'owner'`). Adicionar a URL do site em Authentication > URL Configuration.
- **Painel** com abas: Capítulos (texto, glossário, revisão, referências, imagens), Atividades, Questões, Histórico e Equipe. Botões: Salvar rascunho, Enviar para revisão, Publicar, Arquivar.
- **Fluxo editorial:** rascunho → em revisão → aprovado → publicado → arquivado. O conteúdo publicado no painel substitui o conteúdo padrão do site na hora.
- Chave publicável do Supabase no navegador; nunca a chave secreta.

## 9. Técnica e qualidade
- Site estático (HTML, CSS e JavaScript puro, sem build), conteúdo separado em arquivos de dados, hospedado na **Vercel** com deploy automático a cada push no GitHub.
- Acessibilidade WCAG 2.2 AA: link "pular para o conteúdo", foco visível, navegação por teclado, textos alternativos, contraste, tabelas com rolagem lateral no celular.
- Escapar todo texto exibido (proteção contra XSS).
- Teste automático (Playwright) que percorre todos os links no computador (1280px) e no celular (375px) e verifica: erros de JavaScript, links quebrados, rolagem horizontal, um H1 por página, ids duplicados, imagens sem alt, busca por código e sem acento, 404, XSS na busca, menu do celular, imagens dos capítulos (com Wikipédia simulada) e figura que some quando a imagem falha.

## 10. Entrega
1. Rodar os testes até passarem.
2. Publicar e enviar o link do site.
3. Entregar o guia `ESTRUTURA.md` com arquivos, endereços e pendências.
4. Pendências atuais: ligar o painel ao Supabase (o plano gratuito tem limite de 2 projetos), cadastrar o e-mail do administrador principal, preencher o planejamento 2027, cadastrar questões e recursos da biblioteca, e fazer a revisão pedagógica dos textos e das imagens.
