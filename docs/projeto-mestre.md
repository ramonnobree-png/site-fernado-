# PROJETO-MESTRE — PORTAL DE HUMANIDADES E FORMAÇÃO INTEGRAL

**Documento:** especificação pedagógica, funcional, técnica e editorial (Markdown)  
**Versão:** 1.0 — base inicial para implementação  
**Data:** 20 de dezembro de 2026  
**Status:** arquitetura proposta; matriz de Ensino Religioso e planejamento institucional aguardam os arquivos que serão enviados pelo responsável pelo projeto.

---

## 1. Visão geral

Criar um portal educacional responsivo, visualmente atraente, acessível e administrável, que concentre conteúdos, planejamentos, recursos didáticos, imagens, atividades, avaliações e banco de questões de:

1. **Filosofia — Ensino Médio:** 1ª, 2ª e 3ª séries.
2. **Sociologia — Ensino Médio:** 1ª, 2ª e 3ª séries.
3. **Ensino Religioso — Ensino Fundamental II:** 6º, 7º, 8º e 9º anos.
4. **Formação integral e identidade inaciana:** referência transversal de planejamento e experiência educativa, articulada aos documentos do Colégio Loyola e da Rede Jesuíta de Educação.

O portal deverá servir ao professor como ambiente de planejamento, produção, organização e atualização de materiais e, quando habilitado, oferecer aos estudantes um ambiente de consulta e prática de aprendizagem.

### 1.1 Objetivos

- Reunir o currículo em uma estrutura única e navegável por etapa, ano/série, componente, unidade, tema e habilidade.
- Organizar planos anuais, trimestrais/por etapa, sequências didáticas, aulas e avaliações.
- Relacionar conteúdos às habilidades e competências da BNCC e, em Minas Gerais, ao Currículo Referência de Minas Gerais (CRMG), quando pertinente.
- Disponibilizar recursos visuais, linhas do tempo, mapas conceituais, infográficos, imagens, vídeos e textos de apoio.
- Criar um banco pesquisável de questões do ENEM e vestibulares, com gabarito, resolução comentada, fonte e metadados.
- Oferecer atividades autorais e interdisciplinares inspiradas na pedagogia inaciana.
- Permitir que o administrador acrescente, revise, publique, arquive e atualize materiais sem precisar editar código.
- Manter rastreabilidade das fontes, versões, direitos de uso e alterações.

### 1.2 Nome de trabalho

**Portal de Humanidades e Formação Integral**.

O nome é provisório e não implica vínculo institucional, chancela ou propriedade do Colégio Loyola. A utilização de logotipos, fotografias, identidade visual ou materiais protegidos do Colégio Loyola ou da Rede Jesuíta dependerá de autorização expressa. Na ausência dessa autorização, usar identidade visual original e linguagem institucional descritiva, sem sugerir que o portal é um canal oficial da escola.

---

## 2. Princípios pedagógicos e institucionais

### 2.1 Base normativa e curricular

A estrutura deve respeitar a BNCC e os documentos curriculares aplicáveis, mantendo separados:

- **BNCC:** competências gerais, competências específicas de área, unidades temáticas, objetos de conhecimento e habilidades.
- **Currículo da escola:** seleção, progressão, distribuição no ano letivo, ênfases e organização didática.
- **Planejamento docente:** sequência concreta de aulas, recursos, estratégias, atividades, instrumentos de avaliação e adaptações.
- **Identidade pedagógica inaciana:** princípios formativos e dimensões que dão sentido ao processo de aprendizagem.

A BNCC não deve ser tratada como um plano de aulas pronto. O sistema deve permitir que o responsável construa uma proposta curricular coerente com a realidade da escola, sem apresentar decisões locais como se fossem determinações literais da BNCC.

### 2.2 Atenção à legislação do Ensino Médio

A organização de Filosofia e Sociologia deve considerar a legislação vigente, inclusive a Lei nº 14.945/2024, e as normas curriculares atualizadas na data da implementação.

Na BNCC do Ensino Médio, Filosofia e Sociologia integram a área de **Ciências Humanas e Sociais Aplicadas**, junto com História e Geografia. Por isso:

- Os códigos de habilidades da BNCC do Ensino Médio são códigos da área, como **EM13CHS101 a EM13CHS606**.
- Não criar códigos oficiais fictícios como “EM13FIL...” ou “EM13SOC...”.
- Cada aula, unidade ou questão pode ser etiquetada como Filosofia ou Sociologia e vinculada às habilidades da área que efetivamente mobiliza.
- O mapeamento entre conteúdo disciplinar e habilidade deve ser justificado pedagogicamente e revisável pelo professor.

A plataforma deverá ter um campo de **versão normativa**, com data de conferência, fonte oficial e observações sobre alterações legais. Não congelar a matriz curricular em uma versão antiga.

### 2.3 Ensino Religioso: perspectiva curricular plural

O componente de Ensino Religioso dos anos finais será estruturado com base nas habilidades da BNCC, assegurando:

- respeito à diversidade de crenças, tradições, filosofias de vida e posições não religiosas;
- diálogo intercultural e inter-religioso;
- liberdade de consciência, crença e convicção;
- direitos humanos, dignidade humana e combate à discriminação;
- estudo acadêmico e respeitoso dos fenômenos religiosos, sem exigir adesão pessoal a uma crença.

### 2.4 Separação entre Ensino Religioso e Formação Cristã

A plataforma terá duas áreas relacionadas, mas editorial e didaticamente distintas:

**A. Ensino Religioso curricular (6º ao 9º ano)**  
Área de estudo, investigação, comparação e reflexão sobre tradições religiosas, filosofias de vida, cultura, ética, espiritualidade, símbolos, ritos, textos, direitos e convivência.

**B. Formação Humana e Cristã / pastoral**  
Área complementar para conteúdos, experiências, roteiros e recursos relacionados à identidade cristã e inaciana do Colégio Loyola, incluindo espiritualidade, celebrações, retiros, formação humana e ações de justiça socioambiental. Atividades de adesão religiosa deverão ser claramente identificadas como experiências próprias da formação cristã e não confundidas com avaliação de aprendizagem do componente curricular.

O site deve respeitar a distinção entre currículo escolar e experiências de adesão voluntária, em consonância com as informações institucionais divulgadas pelo Colégio.

### 2.5 Paradigma Pedagógico Inaciano (PPI)

Toda sequência didática deverá oferecer campos para planejar as cinco dimensões:

1. **Contexto:** quem são os estudantes, quais saberes prévios possuem, quais questões da realidade atravessam o tema e por que ele importa.
2. **Experiência:** contato com textos, imagens, problemas, fontes, experimentos, obras, narrativas, dados, visitas, entrevistas ou situações concretas.
3. **Reflexão:** interpretação, análise, diálogo, argumentação, síntese, discernimento e construção de significado.
4. **Ação:** aplicação do conhecimento, tomada de posição fundamentada, intervenção, projeto, produção ou compromisso possível.
5. **Avaliação:** acompanhamento do percurso, devolutiva, autoavaliação, avaliação por pares e análise dos resultados.

Essas dimensões devem aparecer como parte funcional do editor de planejamento, não apenas como texto institucional decorativo.

### 2.6 Referenciais inacianos a incorporar

Usar como referências pedagógicas e editoriais, sempre contextualizadas e sem transformar o portal em reprodução de documentos protegidos:

- formação integral nas dimensões cognitiva, socioafetiva e espiritual-religiosa;
- Magis como busca de maior qualidade, profundidade e serviço, e não como competição ou excesso de tarefas;
- cuidado com a pessoa (*cura personalis*), acolhimento e acompanhamento;
- discernimento;
- amor e serviço;
- justiça socioambiental;
- cuidado com a Casa Comum;
- cidadania global;
- educação para a reconciliação, a paz, a justiça e o bem comum;
- formação de pessoas competentes, conscientes, compassivas, criativas e comprometidas.

### 2.7 Três eixos de Formação Cristã

A área de Formação Humana e Cristã deverá organizar recursos conforme os três eixos institucionais divulgados:

1. **Litúrgico-catequético:** iniciação à vida cristã, celebrações, momentos de espiritualidade e retiros inacianos, sempre com identificação apropriada da natureza confessional da atividade.
2. **Formação humana:** autoconhecimento, projeto de vida, liderança inaciana, visão crítica da realidade, alteridade e diálogo intercultural.
3. **Justiça socioambiental:** amizade social, voluntariado educativo, solidariedade, cuidado com a Casa Comum e compromisso com pessoas em situação de vulnerabilidade.

### 2.8 Preferências Apostólicas Universais

Criar marcadores transversais para identificar oportunidades de conexão com:

- buscar Deus por meio dos Exercícios Espirituais e do discernimento;
- caminhar com pessoas em situação de pobreza, vulnerabilidade e exclusão;
- acompanhar os jovens na criação de um futuro esperançoso;
- colaborar no cuidado da Casa Comum.

O professor poderá selecionar uma ou mais preferências quando houver relação real com o conteúdo. Não se deve forçar uma associação artificial em todas as aulas.

---

## 3. Organização curricular do portal

### 3.1 Mapa principal de navegação

```text
INÍCIO
├── ENSINO MÉDIO
│   ├── Filosofia
│   │   ├── 1ª Série
│   │   ├── 2ª Série
│   │   ├── 3ª Série
│   │   ├── Planos de ensino
│   │   ├── Conteúdos e aulas
│   │   ├── Mapas conceituais
│   │   ├── Atividades e avaliações
│   │   └── ENEM e vestibulares
│   └── Sociologia
│       ├── 1ª Série
│       ├── 2ª Série
│       ├── 3ª Série
│       ├── Planos de ensino
│       ├── Conteúdos e aulas
│       ├── Estudos de caso e pesquisas
│       ├── Atividades e avaliações
│       └── ENEM e vestibulares
├── ENSINO FUNDAMENTAL II
│   └── Ensino Religioso
│       ├── 6º Ano
│       ├── 7º Ano
│       ├── 8º Ano
│       └── 9º Ano
├── FORMAÇÃO INTEGRAL E PEDAGOGIA INACIANA
│   ├── Paradigma Pedagógico Inaciano
│   ├── Formação humana
│   ├── Formação cristã
│   ├── Justiça socioambiental
│   ├── Cidadania global
│   └── Projetos e experiências
├── BANCO DE QUESTÕES
│   ├── ENEM
│   ├── Vestibulares
│   ├── Questões autorais
│   └── Simulados
├── BIBLIOTECA DE RECURSOS
│   ├── Imagens e infográficos
│   ├── Mapas mentais
│   ├── Vídeos e podcasts
│   ├── Textos e fontes
│   └── Materiais para impressão
└── ÁREA ADMINISTRATIVA
    ├── Painel
    ├── Conteúdos
    ├── Planejamentos
    ├── Questões
    ├── Mídias
    ├── Usuários e permissões
    └── Histórico e configurações
```

### 3.2 Filtros universais

Em todas as áreas de conteúdo, oferecer filtros por:

- etapa e ano/série;
- componente curricular;
- trimestre/etapa/unidade;
- unidade temática ou eixo;
- tema e subtema;
- habilidade BNCC;
- competência;
- nível de complexidade;
- tipo de recurso;
- autor/editor;
- status editorial (rascunho, em revisão, publicado, arquivado).

---

## 4. Matriz inicial — Filosofia no Ensino Médio

A distribuição abaixo é uma **proposta de organização inicial**, não uma matriz oficial do Colégio Loyola. Deve ser revisada e alinhada aos arquivos institucionais enviados pelo responsável pelo projeto.

### 4.1 1ª Série — nascimento da atitude filosófica e fundamentos

Unidades sugeridas:

1. O que é Filosofia: espanto, pergunta, crítica, argumento e atitude filosófica.
2. Mito, logos, narrativa, razão e explicação do mundo.
3. Filosofia antiga: pré-socráticos e questões sobre natureza, mudança e permanência.
4. Sócrates, Platão e Aristóteles: ética, conhecimento, política, virtude e realidade.
5. Filosofias helenísticas: estoicismo, epicurismo, ceticismo e vida boa.
6. Filosofia medieval: fé e razão, Agostinho, Tomás de Aquino e contexto histórico.

Competências didáticas: formular problemas, interpretar textos filosóficos, comparar argumentos, reconhecer contextos históricos e justificar posições.

### 4.2 2ª Série — modernidade, conhecimento, política e ética

Unidades sugeridas:

1. Renascimento, humanismo e revolução científica.
2. Racionalismo e empirismo: Descartes, Bacon, Locke e Hume.
3. Iluminismo, autonomia, liberdade e crítica.
4. Kant: razão, esclarecimento, dever e autonomia moral.
5. Filosofia política moderna: Hobbes, Locke, Rousseau e contrato social.
6. Estado, poder, democracia, direitos, liberdade e justiça.
7. Ética aplicada: tecnologia, ciência, bioética, ambiente e responsabilidade.

### 4.3 3ª Série — filosofia contemporânea e problemas do presente

Unidades sugeridas:

1. Hegel, Marx e crítica das relações sociais.
2. Nietzsche, crítica da moral e valores.
3. Existencialismo, liberdade, angústia e responsabilidade.
4. Freud e a crítica do sujeito racional; diálogo com Psicologia e cultura, sem reduzir Filosofia a Psicologia.
5. Filosofia da linguagem, ciência, verdade e tecnologia.
6. Ética, estética, arte, indústria cultural e cultura digital.
7. Filosofias latino-americanas, pensamento brasileiro e perspectivas decoloniais.
8. Democracia, direitos humanos, desigualdades e desafios contemporâneos.

### 4.4 Modelo obrigatório de aula de Filosofia

Cada aula/unidade deve conter:

- título e pergunta filosófica norteadora;
- contexto histórico e problema filosófico;
- conceitos fundamentais;
- autores e textos de referência;
- explicação didática em linguagem adequada à série;
- imagem, obra, esquema ou mapa conceitual;
- leitura ou fonte primária, quando pertinente;
- comparação entre argumentos;
- atividade de interpretação, debate ou produção;
- questão objetiva no estilo ENEM/vestibular;
- questão discursiva ou de argumentação;
- gabarito comentado e critérios de correção;
- habilidades BNCC da área de Ciências Humanas e Sociais Aplicadas;
- campos PPI: contexto, experiência, reflexão, ação e avaliação;
- referências e créditos de imagem.

---

## 5. Matriz inicial — Sociologia no Ensino Médio

A distribuição abaixo é uma proposta editorial inicial e deverá ser revisada com o planejamento do Colégio e os materiais fornecidos.

### 5.1 1ª Série — olhar sociológico e fundamentos da vida social

Unidades sugeridas:

1. O que é Sociologia e como se constrói o olhar sociológico.
2. Imaginação sociológica, pesquisa social e relação indivíduo-sociedade.
3. Socialização, cultura, identidade, diversidade e alteridade.
4. Etnocentrismo, relativismo cultural e interculturalidade.
5. Clássicos: Durkheim, Marx e Weber.
6. Instituições sociais: família, escola, religião, Estado e meios de comunicação.
7. Educação, juventudes e desigualdades de oportunidades.

### 5.2 2ª Série — trabalho, desigualdades e transformações sociais

Unidades sugeridas:

1. Estratificação, classes sociais e mobilidade.
2. Desigualdades sociais e interseccionalidade como ferramenta de análise, com rigor conceitual.
3. Relações étnico-raciais, racismo estrutural e história social brasileira.
4. Gênero, relações sociais e direitos, com abordagem adequada à faixa etária e ao currículo.
5. Trabalho, capitalismo, produção, consumo e precarização.
6. Globalização, tecnologia e transformações do mundo do trabalho.
7. Cidade, campo, território, moradia e segregação socioespacial.
8. Meio ambiente, sociedade de risco e justiça socioambiental.

### 5.3 3ª Série — poder, cidadania e sociedade contemporânea

Unidades sugeridas:

1. Poder, Estado, democracia e regimes políticos.
2. Cidadania, direitos humanos e participação social.
3. Ideologia, hegemonia, opinião pública e esfera pública.
4. Movimentos sociais, ação coletiva e transformação social.
5. Violência, segurança, sistema de justiça e direitos.
6. Mídia, redes sociais, algoritmos, desinformação e cultura digital.
7. Globalização, geopolítica e sociedade contemporânea.
8. Projeto de pesquisa sociológica e leitura de dados sociais.

### 5.4 Modelo obrigatório de aula de Sociologia

Cada unidade deve conter:

- problema sociológico;
- situação social ou dado empírico de referência;
- conceitos e autores;
- contextualização histórica e brasileira;
- gráficos, tabelas, mapas ou imagens com fonte;
- leitura crítica de dados e indicadores;
- atividade investigativa, estudo de caso, debate ou pesquisa;
- questão objetiva e/ou discursiva;
- gabarito comentado ou rubrica;
- habilidades BNCC pertinentes da área;
- relação interdisciplinar;
- campos PPI;
- fontes, créditos e data de atualização.

---

## 6. Matriz inicial — Ensino Religioso (6º ao 9º ano)

A organização deverá ser construída a partir das habilidades oficiais da BNCC. Os eixos abaixo são sugestões de sequenciamento para planejamento, não substituem os documentos curriculares da escola nem os arquivos que ainda serão recebidos.

### 6.1 6º Ano — textos, memórias, mitos, ritos e símbolos

**Foco formativo:** compreender como diferentes tradições preservam, interpretam e transmitem conhecimentos, memórias e práticas.

Conteúdos sugeridos:

1. O que é tradição religiosa e filosofia de vida.
2. Tradição oral e tradição escrita.
3. Textos sagrados e textos de referência: diversidade e contextos.
4. Leitura, interpretação e modos de viver.
5. Mitos fundantes e narrativas de origem.
6. Ritos, símbolos e práticas celebrativas.
7. Diversidade religiosa brasileira e respeito às diferenças.

Habilidades BNCC a associar:

- **EF06ER01:** reconhecer o papel da tradição escrita na preservação de memórias, acontecimentos e ensinamentos religiosos.
- **EF06ER02:** reconhecer e valorizar a diversidade de textos religiosos escritos.
- **EF06ER03:** reconhecer, em textos escritos, ensinamentos relacionados a modos de ser e viver.
- **EF06ER04:** reconhecer que os textos escritos são utilizados pelas tradições religiosas de maneiras diversas.
- **EF06ER05:** discutir como o estudo e a interpretação dos textos religiosos influenciam os adeptos.
- **EF06ER06:** reconhecer a importância dos mitos, ritos, símbolos e textos na estruturação das crenças e tradições.
- **EF06ER07:** exemplificar a relação entre mito, rito e símbolo nas práticas celebrativas.

### 6.2 7º Ano — espiritualidades, lideranças e convivência

**Foco formativo:** analisar expressões de espiritualidade, papéis de liderança, ética, liberdade de consciência e convivência respeitosa.

Conteúdos sugeridos:

1. Místicas e espiritualidades em diferentes tradições.
2. Formas de comunicação com o sagrado e suas linguagens.
3. Práticas de espiritualidade em experiências humanas.
4. Lideranças religiosas e comunitárias.
5. Lideranças que contribuíram para a sociedade.
6. Princípios éticos e valores em tradições e filosofias de vida.
7. Direitos humanos, liberdade de consciência e convivência.

Habilidades BNCC a associar:

- **EF07ER01:** reconhecer e respeitar práticas de comunicação com as divindades em distintas manifestações e tradições religiosas.
- **EF07ER02:** identificar práticas de espiritualidade utilizadas em determinadas situações.
- **EF07ER03:** reconhecer os papéis atribuídos às lideranças de diferentes tradições religiosas.
- **EF07ER04:** exemplificar líderes religiosos que se destacaram por contribuições à sociedade.
- **EF07ER05:** discutir estratégias que promovam convivência ética e respeitosa entre as religiões.
- **EF07ER06:** identificar princípios éticos em diferentes tradições religiosas e filosofias de vida.
- **EF07ER07:** identificar e discutir o papel de lideranças religiosas e seculares na defesa e promoção dos direitos humanos.
- **EF07ER08:** reconhecer o direito à liberdade de consciência, crença ou convicção e questionar práticas que o violem.

### 6.3 8º Ano — crenças, ética, esfera pública e Estado laico

**Foco formativo:** investigar como crenças e filosofias de vida influenciam escolhas, relações sociais, instituições e debates públicos.

Conteúdos sugeridos:

1. Crenças, convicções, escolhas e atitudes.
2. Filosofias de vida e princípios éticos.
3. Doutrinas religiosas e concepções de mundo, vida e morte.
4. Religião, política, saúde, educação e economia.
5. Estado laico, liberdade religiosa e limites da atuação institucional.
6. Políticas públicas e liberdade de pensamento, crença e convicção.
7. Religião, mídia, internet e tecnologia.

Habilidades BNCC a associar:

- **EF08ER01:** discutir como crenças e convicções podem influenciar escolhas e atitudes pessoais e coletivas.
- **EF08ER02:** analisar filosofias de vida, manifestações e tradições religiosas, destacando princípios éticos.
- **EF08ER03:** analisar doutrinas de diferentes tradições religiosas e suas concepções de mundo, vida e morte.
- **EF08ER04:** discutir como filosofias de vida, tradições e instituições religiosas podem influenciar diferentes campos da esfera pública.
- **EF08ER05:** debater possibilidades e limites da interferência das tradições religiosas na esfera pública.
- **EF08ER06:** analisar práticas, projetos e políticas públicas que promovem a liberdade de pensamento, crenças e convicções.
- **EF08ER07:** analisar formas de uso das mídias e tecnologias pelas diferentes denominações religiosas.

### 6.4 9º Ano — vida, morte, transcendência, ética e projeto de vida

**Foco formativo:** refletir sobre o valor da vida, a finitude, diferentes perspectivas de transcendência, convivência e projeto de vida.

Conteúdos sugeridos:

1. Imanência e transcendência.
2. Cuidado com a vida e dignidade humana.
3. Valorização e desrespeito à vida nas mídias e na sociedade.
4. Sentidos do viver e do morrer em diferentes tradições.
5. Ritos fúnebres e concepções de vida e morte.
6. Ancestralidade, reencarnação, transmigração e ressurreição.
7. Perspectivas religiosas e não religiosas sobre finitude e sentido.
8. Coexistência, ética, valores e projeto de vida.

Habilidades BNCC a associar:

- **EF09ER01:** analisar princípios e orientações para o cuidado da vida em tradições religiosas e filosofias de vida.
- **EF09ER02:** discutir expressões de valorização e desrespeito à vida por meio da análise de diferentes mídias.
- **EF09ER03:** identificar sentidos do viver e do morrer em diferentes tradições por meio de mitos fundantes.
- **EF09ER04:** identificar concepções de vida e morte em tradições religiosas e filosofias de vida por meio de ritos fúnebres.
- **EF09ER05:** analisar diferentes ideias de imortalidade elaboradas pelas tradições religiosas.
- **EF09ER06:** reconhecer a coexistência como atitude ética de respeito à vida e à dignidade humana.
- **EF09ER07:** identificar princípios éticos que possam alicerçar projetos de vida.
- **EF09ER08:** construir projetos de vida assentados em princípios e valores éticos.

### 6.5 Estrutura didática de cada unidade de Ensino Religioso

Cada unidade deverá incluir:

- pergunta problematizadora;
- habilidade(s) BNCC e texto oficial;
- objeto(s) de conhecimento;
- objetivo(s) de aprendizagem;
- conceitos e vocabulário;
- apresentação contextualizada e não estereotipada das tradições;
- imagens, mapas, objetos culturais, símbolos ou fontes com legenda e crédito;
- atividade de análise, comparação, investigação ou diálogo;
- reflexão sobre direitos humanos, liberdade de consciência e convivência;
- atividade de síntese e avaliação;
- rubrica ou critérios de avaliação;
- conexão PPI, quando pertinente;
- referências e materiais complementares.

---

## 7. Banco de questões — ENEM e vestibulares

### 7.1 Objetivos

Criar um banco de questões pesquisável, com filtros e simulados, para Filosofia, Sociologia e, quando adequado, atividades de Ensino Religioso de caráter curricular.

### 7.2 Filtros

- exame: ENEM, UFMG, UNICAMP, FUVEST, UNESP, PUC, e outros vestibulares que forem adicionados;
- ano da prova;
- instituição organizadora;
- componente: Filosofia, Sociologia ou interdisciplinar;
- tema e subtema;
- habilidade/competência BNCC relacionada;
- dificuldade: introdutória, intermediária ou avançada;
- formato: múltipla escolha, resposta aberta, análise de texto, imagem, gráfico, charge ou estudo de caso;
- status: verificada, pendente de revisão, publicada ou arquivada.

### 7.3 Campos obrigatórios de cada questão

- enunciado;
- texto-base, imagem, gráfico ou documento associado, quando houver;
- alternativas, se questão objetiva;
- resposta correta;
- explicação da resposta;
- justificativa das alternativas incorretas, quando possível;
- habilidade(s) da BNCC e tema;
- exame, instituição e ano;
- número da questão e caderno, quando conhecido;
- link para a fonte original;
- indicação de direitos de reprodução e licença;
- autoria/editor e data de revisão;
- observações para o professor.

### 7.4 Tipos de questão

1. **Questões oficiais referenciadas:** registrar metadados e link para fonte oficial. Só incorporar o enunciado, imagem e alternativas integralmente quando o uso estiver autorizado ou juridicamente justificado.
2. **Questões autorais:** criadas para o portal, no estilo de competências e habilidades do ENEM e vestibulares, sem copiar enunciados protegidos.
3. **Questões adaptadas:** registrar a fonte e a natureza da adaptação, mantendo controle de direitos e revisão editorial.
4. **Questões comentadas:** apresentar raciocínio de resolução, conceitos mobilizados e explicação dos distratores.

Não presumir que a disponibilidade pública de uma prova significa licença irrestrita para republicação. Priorizar fontes oficiais, links de origem, conteúdo autoral e materiais com licença de uso compatível.

### 7.5 Modos de estudo

- treino por tema;
- treino por habilidade;
- lista personalizada;
- simulado cronometrado;
- simulado sem tempo;
- revisão de erros;
- questões favoritas;
- relatório de desempenho por assunto;
- exportação para PDF para uso em sala, respeitando direitos autorais.

### 7.6 Gabaritos e qualidade

Toda questão publicada deverá passar por conferência de gabarito e revisão pedagógica. Questões sem resposta confiável, fonte ou licença definida devem ficar em rascunho ou em revisão, nunca ser publicadas automaticamente.

---

## 8. Modelo de planejamento pedagógico

O editor de planejamento deverá permitir organizar o ano letivo em etapas configuráveis (trimestres, bimestres, unidades ou períodos definidos pela escola).

### 8.1 Campos do plano anual

- etapa de ensino;
- ano/série;
- componente;
- ano letivo;
- professor responsável;
- ementa;
- justificativa;
- objetivos gerais e específicos;
- competências gerais;
- competências específicas da área;
- habilidades BNCC;
- habilidades e orientações do CRMG, quando aplicáveis;
- unidades e conteúdos;
- distribuição temporal;
- metodologias;
- recursos;
- instrumentos e critérios de avaliação;
- estratégias de recuperação e recomposição;
- acessibilidade e diferenciação pedagógica;
- interdisciplinaridade;
- conexões com o PPI e a formação integral;
- referências.

### 8.2 Modelo de sequência didática

Cada sequência terá os seguintes blocos editáveis:

1. Identificação: título, série, componente, duração, período e responsável.
2. Contexto e justificativa.
3. Pergunta mobilizadora.
4. Objetivos de aprendizagem.
5. Habilidades BNCC/CRMG.
6. Conteúdos e conceitos.
7. Etapas da aula e tempo previsto.
8. Recursos multimodais.
9. Experiência de aprendizagem.
10. Reflexão e sistematização.
11. Produto ou ação dos estudantes.
12. Avaliação, critérios e devolutiva.
13. Adaptações de acessibilidade.
14. Referências e créditos.
15. Registro de revisão.

### 8.3 Integração inaciana no editor

Apresentar cinco campos lado a lado ou em sequência, com perguntas orientadoras:

- Contexto: “O que precisamos conhecer sobre os estudantes e a realidade para tornar esta aprendizagem significativa?”
- Experiência: “Qual experiência permitirá entrar em contato com o objeto de estudo?”
- Reflexão: “Que perguntas, interpretações e discernimentos ajudarão a atribuir sentido?”
- Ação: “Que resposta, produção, atitude ou intervenção pode nascer da aprendizagem?”
- Avaliação: “Como saberemos o que foi aprendido e o que precisa ser retomado?”

---

## 9. Design, experiência do usuário e recursos visuais

### 9.1 Direção visual

- aparência contemporânea, acadêmica, acolhedora e humanista;
- navegação simples e intuitiva;
- organização visual clara entre Ensino Médio, Ensino Fundamental II e Formação Integral;
- cores com contraste acessível, sem excesso de estímulos;
- tipografia legível e hierarquia consistente;
- imagens contextualizadas, sem estereótipos;
- layouts responsivos para computador, tablet e celular.

A identidade visual deve ser original. Não reproduzir logotipo, brasão ou manual visual do Colégio sem autorização.

### 9.2 Recursos visuais por conteúdo

Cada página poderá incluir:

- imagem de abertura;
- galeria de imagens contextualizadas;
- linha do tempo;
- mapa mental;
- mapa conceitual;
- infográfico;
- quadro comparativo;
- esquema de conceitos;
- gráfico ou dado social;
- indicação de vídeo/podcast;
- cartões de revisão.

### 9.3 Direitos de imagem e acessibilidade

- usar ilustrações originais, imagens com licença compatível ou imagens com autorização documentada;
- armazenar autor, fonte, URL, licença e data de obtenção;
- incluir texto alternativo (alt text) em imagens informativas;
- evitar texto essencial inserido apenas dentro de imagens;
- manter contraste, navegação por teclado e foco visível;
- considerar WCAG 2.2 nível AA como referência de qualidade;
- otimizar imagens para carregamento rápido e dispositivos móveis.

---

## 10. Perfis de usuário e área administrativa

### 10.1 Perfis

**Administrador principal (Owner/Admin)**
- acesso total;
- convidar e remover usuários;
- criar e editar todos os conteúdos;
- publicar, arquivar e excluir conforme política de retenção;
- configurar papéis, categorias e parâmetros do portal;
- visualizar auditoria, histórico e relatórios;
- gerenciar fontes, mídias e direitos de uso.

**Editor/Professor**
- criar e editar conteúdos dentro das áreas autorizadas;
- elaborar planos e atividades;
- cadastrar questões;
- enviar para revisão;
- consultar materiais e relatórios permitidos.

**Revisor pedagógico**
- revisar conteúdo, habilidades, fontes, linguagem, gabaritos e direitos de uso;
- aprovar, solicitar ajustes ou rejeitar publicação.

**Estudante (opcional, fase posterior)**
- consultar materiais publicados;
- realizar atividades e simulados;
- acompanhar apenas seu próprio progresso, se a funcionalidade for ativada e houver base legal e controles adequados.

**Visitante**
- consultar conteúdos definidos como públicos.

### 10.2 Fluxo editorial

```text
RASCUNHO → EM REVISÃO → APROVADO → PUBLICADO → ARQUIVADO
                       ↘ AJUSTES SOLICITADOS → RASCUNHO
```

Toda publicação deve registrar autor, revisor (quando houver), data, versão e fontes.

### 10.3 Cadastro do administrador principal

O e-mail do administrador principal será informado pelo responsável em etapa posterior. A implementação deverá:

- manter o endereço em variável de ambiente segura, por exemplo `INITIAL_ADMIN_EMAIL`;
- criar o perfil de administrador por convite verificado ou procedimento de bootstrap seguro no servidor;
- confirmar a posse do e-mail antes de conceder privilégios;
- impedir que uma pessoa se torne administradora apenas por editar o próprio perfil;
- registrar a concessão do papel em log de auditoria;
- permitir posterior troca do administrador principal somente por procedimento autenticado e auditável.

**Nunca** inserir senha, token, chave secreta ou credencial pessoal no código-fonte ou em mensagem pública. O administrador deverá usar autenticação segura e verificação de e-mail.

---

## 11. Arquitetura técnica recomendada

### 11.1 Stack proposta

- **Frontend e aplicação:** Next.js com App Router e TypeScript.
- **Interface:** Tailwind CSS e biblioteca de componentes acessíveis (por exemplo, shadcn/ui, com revisão de acessibilidade).
- **Banco de dados:** PostgreSQL via Supabase.
- **Autenticação:** Supabase Auth, com verificação de e-mail e políticas de acesso por perfil.
- **Armazenamento:** Supabase Storage para imagens, documentos e anexos.
- **Hospedagem:** Vercel ou serviço equivalente compatível com a aplicação.
- **Controle de versão:** GitHub.
- **Validação:** Zod ou mecanismo equivalente para validar dados de formulários e APIs.
- **Testes:** testes unitários, de integração e ponta a ponta com ferramentas compatíveis, como Vitest e Playwright.
- **Automação:** GitHub Actions para lint, typecheck, testes e verificação de build.

As versões concretas das dependências devem ser escolhidas na implementação, verificando as versões estáveis e com suporte naquele momento. Não fixar dependências obsoletas por copiar tutoriais antigos.

### 11.2 Arquitetura lógica

```text
NAVEGADOR
   │
   ▼
APLICAÇÃO WEB (Next.js / TypeScript)
   ├── Páginas públicas e área do estudante
   ├── Painel administrativo
   ├── Editor de conteúdos e planejamentos
   ├── Banco de questões e simulados
   ├── Pesquisa e filtros
   └── Camada de validação e autorização
          │
          ▼
SUPABASE
   ├── PostgreSQL (dados)
   ├── Auth (usuários e sessões)
   ├── Storage (mídias e documentos)
   └── Row Level Security (permissões no banco)
          │
          ▼
HOSPEDAGEM / CI-CD
   ├── Vercel (ou equivalente)
   ├── GitHub (repositório)
   └── GitHub Actions (testes e build)
```

### 11.3 Estrutura sugerida do repositório

```text
portal-humanidades/
├── .github/
│   ├── copilot-instructions.md
│   └── workflows/
│       └── ci.yml
├── docs/
│   ├── projeto-mestre.md
│   ├── arquitetura.md
│   ├── modelo-de-dados.md
│   ├── matriz-curricular.md
│   └── politicas-editoriais.md
├── public/
│   ├── images/
│   └── icons/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   ├── (auth)/
│   │   ├── admin/
│   │   ├── ensino-medio/
│   │   ├── ensino-fundamental/
│   │   ├── formacao-integral/
│   │   ├── questoes/
│   │   └── biblioteca/
│   ├── components/
│   ├── features/
│   │   ├── curriculum/
│   │   ├── lessons/
│   │   ├── plans/
│   │   ├── questions/
│   │   ├── media/
│   │   ├── auth/
│   │   └── admin/
│   ├── lib/
│   ├── server/
│   ├── types/
│   └── styles/
├── supabase/
│   ├── migrations/
│   ├── seed/
│   └── policies/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── .env.example
├── README.md
└── package.json
```

---

## 12. Modelo de dados (visão inicial)

As tabelas abaixo são uma base conceitual. O agente de programação deverá propor migrações SQL normalizadas e relações com integridade referencial.

| Entidade | Finalidade / campos principais |
|---|---|
| `profiles` | Dados mínimos do perfil, nome de exibição, e-mail, status. |
| `user_roles` | Papel, usuário, escopo e permissões. |
| `subjects` | Filosofia, Sociologia, Ensino Religioso, Formação Integral. |
| `school_levels` | Ensino Fundamental II e Ensino Médio. |
| `grades` | 6º, 7º, 8º, 9º anos; 1ª, 2ª, 3ª séries. |
| `curriculum_versions` | Versão de BNCC, CRMG e documentos curriculares, com data e fonte. |
| `competencies` | Competências gerais e específicas. |
| `skills` | Código, texto oficial, etapa, área, fonte e versão normativa. |
| `content_skill_links` | Relação N:N entre aulas/unidades e habilidades. |
| `units` | Unidades didáticas, ordem, período, componente e série. |
| `lessons` | Aulas e sequências didáticas, objetivos, conteúdo, PPI e status. |
| `content_blocks` | Blocos rich text, mídia, quadro, citação, atividade ou embed. |
| `plans` | Plano anual, por etapa, plano de aula e planejamento. |
| `activities` | Atividades, instruções, formatos e critérios. |
| `questions` | Enunciado, tipo, nível, fonte, exame, ano, resposta e revisão. |
| `question_options` | Alternativas de questão objetiva e justificativas. |
| `question_sources` | Origem, URL, instituição, ano, direitos e licença. |
| `assessments` | Simulados, listas e avaliações. |
| `assessment_items` | Associação entre avaliação e questões. |
| `attempts` | Tentativas de realização, se ativado para estudantes. |
| `media_assets` | Arquivo, autor, fonte, URL, licença, alt text e metadados. |
| `tags` | Temas, autores, conceitos, PPI e preferências apostólicas. |
| `content_revisions` | Histórico de versões de conteúdos. |
| `review_events` | Aprovações, comentários e decisões editoriais. |
| `audit_logs` | Eventos administrativos e alterações sensíveis. |

### 12.1 Campos comuns de conteúdo

Toda unidade, aula, atividade ou questão deverá incluir, quando aplicável:

- `title`;
- `slug`;
- `summary`;
- `body` ou blocos estruturados;
- `subject_id`;
- `grade_id`;
- `unit_id`;
- `status`;
- `author_id`;
- `created_at` e `updated_at`;
- `published_at`;
- `source_references`;
- `rights_status`;
- `version`.

### 12.2 Metadados pedagógicos do PPI

Cada sequência poderá armazenar:

- `ppi_context`;
- `ppi_experience`;
- `ppi_reflection`;
- `ppi_action`;
- `ppi_evaluation`;
- `integral_formation_dimensions`;
- `jesuit_values`;
- `apostolic_preferences`.

Não tornar esses campos obrigatórios em qualquer conteúdo simples. A obrigatoriedade deve ser definida conforme o tipo de recurso (por exemplo, plano de aula completo exige PPI; uma imagem isolada, não).

---

## 13. Segurança, privacidade e LGPD

O portal poderá ser usado por estudantes menores de idade. Portanto, aplicar privacidade desde a concepção:

- coletar apenas dados necessários;
- não solicitar dados sensíveis para consulta de conteúdo;
- não exibir nomes, notas ou desempenho de estudantes publicamente;
- usar autenticação segura e permissões mínimas;
- aplicar Row Level Security no Supabase a todas as tabelas expostas;
- armazenar segredos exclusivamente em variáveis de ambiente;
- proteger rotas e operações administrativas no servidor;
- registrar ações administrativas relevantes;
- ter política de retenção e exclusão de dados;
- implementar controles compatíveis com a LGPD e, se houver contas de menores, observar os requisitos aplicáveis à proteção de crianças e adolescentes;
- não ativar rastreamento publicitário ou compartilhamento de dados com terceiros sem base legal e transparência;
- criar política de privacidade e termos de uso antes de disponibilizar contas de estudantes.

O lançamento inicial pode ser público para consulta de materiais, com área administrativa protegida e sem coleta de dados estudantis. Login de estudante, tentativas e relatórios individuais podem ficar para uma fase posterior.

---

## 14. Governança editorial e controle de qualidade

### 14.1 Fontes e revisão

Cada material deverá apresentar referências consultadas. Para conteúdo curricular, registrar a fonte oficial da habilidade e a versão normativa. Para questões, registrar exame, instituição, ano, número e URL de origem. Para imagens, registrar autor, licença e fonte.

### 14.2 Revisão pedagógica

Checklist antes da publicação:

- linguagem adequada à idade e série;
- precisão conceitual;
- alinhamento curricular coerente;
- ausência de códigos BNCC inventados;
- diversidade de perspectivas, especialmente no Ensino Religioso;
- ausência de estereótipos ou discriminação;
- pergunta, objetivos e avaliação coerentes;
- gabarito conferido;
- fonte e direito de uso documentados;
- acessibilidade mínima conferida;
- relação inaciana genuína, quando pertinente.

### 14.3 Conteúdo gerado com IA

A IA poderá auxiliar na elaboração de rascunhos, mapas, exercícios e sínteses, mas não publicará automaticamente. Todo material deve passar por verificação humana de precisão, autoria, direitos autorais, sensibilidade cultural e adequação pedagógica. Não criar referências bibliográficas inexistentes nem inventar citações.

---

## 15. Roadmap de implementação

### Fase 0 — recebimento e análise dos arquivos (próxima etapa)

1. Receber os arquivos que serão enviados pelo responsável.
2. Identificar os documentos que contêm o planejamento de Ensino Religioso.
3. Extrair anos, etapas, conteúdos, habilidades, objetivos, datas, metodologias e referências.
4. Comparar com a matriz BNCC de 6º a 9º ano.
5. Organizar os conteúdos nos anos e períodos corretos, preservando o texto do documento e registrando adaptações.
6. Identificar relações com PPI, Formação Humana e Cristã e justiça socioambiental.
7. Produzir uma matriz de correspondência com indicação de conteúdo original, conteúdo realocado e lacunas a validar.

### Fase 1 — fundação técnica

- criar repositório;
- iniciar projeto e componentes de interface;
- configurar banco, autenticação e armazenamento;
- definir permissões e RLS;
- implementar navegação e páginas-base;
- criar painel administrativo;
- implementar modelo editorial e histórico de versões.

### Fase 2 — estrutura curricular e CMS

- cadastrar etapas, séries, componentes e versões curriculares;
- importar habilidades oficiais;
- construir o editor de planos e unidades;
- implementar filtros e pesquisa;
- incluir os conteúdos de Ensino Religioso extraídos dos arquivos.

### Fase 3 — conteúdos e recursos

- cadastrar planos de Filosofia e Sociologia;
- inserir aulas, mapas e atividades;
- inserir os conteúdos de Ensino Religioso por ano e período;
- criar biblioteca de imagens e materiais com licença registrada;
- adicionar recursos de Formação Integral e Pedagogia Inaciana.

### Fase 4 — banco de questões

- implementar importação por planilha/CSV com validação;
- cadastrar questões autorais e fontes oficiais;
- criar filtros, listas e simulados;
- adicionar gabaritos comentados;
- testar exportação e experiência do estudante.

### Fase 5 — testes e publicação

- revisar navegação em celular e computador;
- executar testes de segurança e permissões;
- verificar acessibilidade;
- revisar conteúdos e direitos autorais;
- configurar domínio e hospedagem;
- cadastrar o e-mail do administrador principal;
- testar convite, login e permissões de administrador;
- publicar e validar o endereço definitivo.

---

## 16. Critérios de aceite

O projeto só será considerado pronto para uso quando:

1. A navegação separar Ensino Médio, Ensino Fundamental II e Formação Integral.
2. Filosofia e Sociologia estiverem organizadas por 1ª, 2ª e 3ª séries.
3. Ensino Religioso estiver organizado por 6º, 7º, 8º e 9º anos e alinhado às habilidades BNCC.
4. Os conteúdos extraídos dos arquivos enviados estiverem incorporados aos anos e períodos corretos, com rastreabilidade.
5. A aplicação distinguir o componente curricular Ensino Religioso da formação litúrgico-catequética.
6. O planejamento permitir registrar as cinco dimensões do PPI.
7. A busca e os filtros funcionarem em conteúdos e questões.
8. O banco de questões registrar fontes, gabaritos e direitos de uso.
9. O administrador puder criar, editar, revisar, publicar e arquivar conteúdos sem programar.
10. As permissões administrativas forem verificadas no servidor e no banco.
11. O site funcionar em dispositivos móveis e atender aos requisitos de acessibilidade definidos.
12. Não houver credenciais ou segredos expostos no repositório.
13. O e-mail do administrador principal estiver verificado e com perfil Owner/Admin.
14. O domínio/URL definitivo estiver publicado e testado.
15. Houver backup, documentação de operação e instruções para atualização do portal.

---

## 17. Instruções para o agente de programação (GitHub Copilot / agente de código)

Use o texto abaixo como prompt principal de implementação, junto com este documento e os arquivos pedagógicos que forem enviados.

> Você é o engenheiro de software responsável por construir o Portal de Humanidades e Formação Integral descrito em `docs/projeto-mestre.md`.
>
> Antes de programar, leia todos os documentos em `docs/`, identifique lacunas e produza um plano de execução por etapas. Não invente conteúdo institucional ou curricular ausente. Quando uma decisão depender de arquivo que ainda não foi fornecido, implemente a estrutura de dados e registre a pendência.
>
> Construa uma aplicação web segura, responsiva e acessível usando Next.js, TypeScript, PostgreSQL/Supabase e uma biblioteca de componentes acessíveis. Organize a arquitetura por funcionalidades, com separação entre páginas públicas, autenticação, administração, currículo, aulas, planejamento, mídias e banco de questões.
>
> **Regras pedagógicas obrigatórias:**
> - Filosofia e Sociologia do Ensino Médio devem estar vinculadas à área de Ciências Humanas e Sociais Aplicadas e às habilidades oficiais pertinentes da BNCC. Não invente códigos específicos de componente.
> - Ensino Religioso deve respeitar as habilidades BNCC EF06ER, EF07ER, EF08ER e EF09ER, o pluralismo e a liberdade de consciência.
> - Diferencie Ensino Religioso curricular de Formação Cristã/atividades litúrgico-catequéticas.
> - Integre o Paradigma Pedagógico Inaciano por meio de contexto, experiência, reflexão, ação e avaliação.
> - Mantenha a estrutura editável para permitir revisão conforme os documentos do Colégio e o planejamento fornecido pelo usuário.
>
> **Regras técnicas obrigatórias:**
> - Nunca exponha chaves secretas no cliente.
> - Implemente autenticação e autorização no servidor, além de Row Level Security no banco.
> - Não permita autoatribuição de papel administrativo.
> - Implemente fluxo editorial com rascunho, revisão, aprovação e publicação.
> - Crie histórico de versões e log de auditoria para alterações administrativas.
> - Valide dados de entrada no servidor e no cliente.
> - Inclua testes unitários, de integração e ponta a ponta para as operações principais.
> - Inclua carregamento, erros, estados vazios e feedback acessível.
> - Não publique automaticamente conteúdo gerado por IA.
> - Registre fontes e direitos de uso de textos, questões e imagens.
>
> **Forma de trabalho:**
> 1. Inspecione o repositório antes de alterar arquivos.
> 2. Apresente a arquitetura e o plano de execução.
> 3. Implemente em pequenos incrementos funcionais.
> 4. Após cada incremento, rode lint, typecheck, testes e build.
> 5. Não remova funcionalidades existentes sem justificar.
> 6. Documente variáveis de ambiente em `.env.example`, sem valores secretos.
> 7. Crie migrações reproduzíveis e políticas RLS testáveis.
> 8. Informe o que foi implementado, o que foi testado e o que permanece pendente.
> 9. Antes de publicar, execute revisão de segurança, acessibilidade, conteúdo e direitos autorais.
>
> O resultado deve permitir que o proprietário do portal administre o conteúdo pelo navegador, sem depender do agente de programação para atualizações pedagógicas rotineiras.

---

## 18. Arquivos e decisões ainda necessários

### 18.1 Arquivos que o responsável enviará

- planejamento de Ensino Religioso do 6º ao 9º ano;
- anexos com conteúdos, etapas, habilidades, atividades e avaliações;
- documentos institucionais do Colégio Loyola que deseja incorporar;
- eventuais planejamentos de Filosofia e Sociologia;
- modelos de plano de ensino, sequência didática ou avaliação usados pela escola;
- imagens, apresentações e materiais próprios com autorização de uso.

### 18.2 O que será feito com os arquivos

O material de Ensino Religioso será analisado e inserido **dentro da matriz de planejamento do portal**, sem simplesmente jogar anexos em uma pasta. A integração deverá:

1. preservar a organização original dos documentos;
2. identificar a que ano/série e período cada conteúdo pertence;
3. relacionar os conteúdos às habilidades da BNCC;
4. apontar conteúdos repetidos, lacunas ou incompatibilidades;
5. distribuir os materiais na sequência pedagógica mais coerente;
6. incorporar, onde houver pertinência, as dimensões do PPI e os eixos institucionais;
7. apresentar uma matriz final de conferência para validação antes da publicação.

### 18.3 Informações para publicação e administração

Em etapa posterior, o responsável deverá informar:

- e-mail que receberá o papel de administrador principal;
- nome definitivo do portal, se diferente do nome de trabalho;
- preferência de domínio, caso já possua um;
- disponibilidade de conta/organização GitHub e conta de hospedagem/banco, ou necessidade de orientar a criação dessas contas.

O e-mail do administrador não deve ser publicado em páginas públicas. Ele será usado apenas no procedimento seguro de convite e atribuição de permissões.

---

## 19. Limites e entregáveis reais

Esta especificação é o documento-base para orientar a construção. Ela não equivale, por si só, a um site já hospedado, a um repositório GitHub criado ou a uma conta de administrador ativa.

A publicação de um endereço real exige implementação do código, configuração de banco e autenticação, hospedagem, domínio (se desejado), credenciais administradas pelo proprietário e testes. O e-mail do administrador poderá ser configurado no processo de implantação, após o ambiente existir e a conta ser verificada.

O uso de um agente GitHub/Copilot depende de execução no repositório e de acesso concedido pelo proprietário. Este documento contém as instruções para esse agente; não afirma que um agente externo já foi executado ou que um repositório remoto já foi criado.

---

## 20. Referências institucionais e normativas iniciais

As referências abaixo orientam a arquitetura pedagógica e deverão ser revistas na fase de implementação. Sempre que possível, privilegiar documentos oficiais e versões mais recentes.

1. **Ministério da Educação — Base Nacional Comum Curricular:** https://basenacionalcomum.mec.gov.br/  
2. **MEC — BNCC do Ensino Médio (documento oficial):** https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf  
3. **MEC — Download e navegação das habilidades da BNCC:** https://downloadbncc.mec.gov.br/  
4. **Lei nº 9.394/1996 (LDB), texto compilado:** https://www.planalto.gov.br/ccivil_03/leis/l9394compilado.htm  
5. **Lei nº 14.945/2024 — alterações na organização do Ensino Médio:** https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14945.htm  
6. **Colégio Loyola — O Colégio, missão, identidade e pedagogia inaciana:** https://loyola.g12.br/o-colegio/  
7. **Colégio Loyola — Formação Cristã e seus três eixos:** https://loyola.g12.br/formacao-crista/  
8. **Colégio Loyola — Projeto Político-Pedagógico 2024 (documento institucional):** https://www.loyola.g12.br/wp-content/uploads/2024/03/20231227_dge_projeto_politico_pedagogico_2024_vf-3.pdf  
9. **Colégio Loyola — Proposta Pedagógica (documento institucional):** https://www.loyola.g12.br/wp-content/uploads/2022/09/20220127_dge_proposta_pedagogica_vfinal.pdf  
10. **Rede Jesuíta de Educação — Projeto Educativo Comum:** https://redejesuitadeeducacao.com.br/pec/  
11. **Colégio Loyola — informações institucionais atuais:** https://loyola.g12.br/  

### Nota sobre atualização do PEC

A versão do Projeto Educativo Comum localizada nas referências institucionais é a edição de 2021, cuja página da Rede indica vigência até 2025. Como este projeto está sendo estruturado em dezembro de 2026, não presumir automaticamente que essa edição continua sendo a versão vigente. Conferir eventual atualização posterior da Rede Jesuíta e priorizar documentos institucionais atuais enviados pelo responsável ou publicados oficialmente.

### Nota sobre a matriz curricular de Ensino Religioso

Os códigos EF06ER, EF07ER, EF08ER e EF09ER apresentados neste documento correspondem às habilidades da BNCC homologada para os anos finais do Ensino Fundamental. Na implementação, importar e conferir os textos oficiais completos diretamente nos documentos do MEC e manter o vínculo com a versão normativa usada.

---

## 21. Próxima etapa

**Enviar os arquivos de planejamento e anexos de Ensino Religioso.** A etapa seguinte será transformar o conteúdo desses documentos em uma matriz curricular organizada por ano, etapa e habilidade BNCC, articulada à proposta inaciana e pronta para ser cadastrada no portal.
