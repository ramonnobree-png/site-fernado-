(function () {
  "use strict";
  var D = window.PORTAL, main = document.getElementById("main");
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var ul = function (a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; };
  var ol = function (a) { return "<ol>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>"; };
  var crumbs = function (items) {
    return '<nav class="crumbs" aria-label="Você está em"><a href="#/">Início</a>' + items.map(function (i) {
      return " › " + (i[1] ? '<a href="' + i[1] + '">' + esc(i[0]) + "</a>" : '<span aria-current="page">' + esc(i[0]) + "</span>");
    }).join("") + "</nav>";
  };
  var card = function (href, kicker, title, text) {
    return '<a class="card" href="' + href + '"><span class="kicker">' + esc(kicker) + "</span><h3>" + esc(title) + "</h3>" + (text ? "<p>" + esc(text) + "</p>" : "") + "</a>";
  };
  var hero = function (kicker, title, text) {
    return '<section class="hero"><span class="kicker">' + esc(kicker) + "</span><h1>" + esc(title) + "</h1>" + (text ? '<p class="lead">' + esc(text) + "</p>" : "") + "</section>";
  };
  var searchForm = function (q) {
    return '<form class="search" role="search" action="#/busca"><label for="q">Buscar por tema ou habilidade BNCC</label><div><input id="q" name="q" type="search" placeholder="Ex.: EF08ER05, Estado laico, mito" value="' + esc(q || "") + '"><button type="submit">Buscar</button></div></form>';
  };
  var codes = function (c) { return c ? '<p class="codes">' + c.split(" ").map(function (x) { return "<code>" + esc(x) + "</code>"; }).join(" ") + "</p>" : ""; };
  var acts = function (key) {
    var a = (D.atividades || {})[key];
    return a ? '<section><h2>Atividades</h2><div class="grid">' + a.map(function (x) { return '<article class="card static act"><span class="kicker">' + esc(x[1]) + "</span><h3>" + esc(x[0]) + "</h3><p>" + esc(x[2]) + '</p><p class="src">Fonte: ' + esc(x[3]) + "</p></article>"; }).join("") + '</div><p class="muted">Atividades autorais inspiradas nas obras citadas. Veja todas as <a href="#/fontes">fontes</a>.</p></section>' : "";
  };
  var empty = function (t) { return '<div class="empty" role="status">' + esc(t) + "</div>"; };

  // Índice de busca construído a partir dos dados.
  var index = [];
  Object.keys(D.er).forEach(function (a) {
    var y = D.er[a], h = "#/ensino-religioso/" + a;
    index.push([a + "º ano · Ensino Religioso", y.titulo + " — " + y.foco, h]);
    y.conteudos.forEach(function (c, i) { index.push([a + "º ano · Ensino Religioso", c, h + "/" + (i + 1)]); });
    y.hab.forEach(function (x) { index.push([x[0] + " · " + a + "º ano", x[1], h]); });
  });
  D.progressao.forEach(function (r) { index.push([r[0] + " ano · Progressão vertical", r[2] + " — " + r[3], "#/ensino-religioso/progressao"]); });
  [["fil", "Filosofia", "filosofia"], ["soc", "Sociologia", "sociologia"]].forEach(function (c) {
    Object.keys(D[c[0]]).forEach(function (s) {
      D[c[0]][s][1].forEach(function (u, i) { index.push([c[1] + " · " + s + "ª série", u, "#/" + c[2] + "/" + s + "/" + (i + 1)]); });
    });
  });
  Object.keys(D.atividades || {}).forEach(function (k) {
    var h = k.indexOf("er") === 0 ? "#/ensino-religioso/" + k.slice(2) : "#/" + (k.indexOf("fil") === 0 ? "filosofia/" : "sociologia/") + k.slice(3);
    D.atividades[k].forEach(function (x) { index.push(["Atividade · " + x[1], x[0] + " — " + x[2], h]); });
  });
  Object.keys(D.top || {}).forEach(function (k) {
    var comp = k.replace(/\d/g, ""), n = k.replace(/\D/g, ""), base = comp === "er" ? "#/ensino-religioso/" : comp === "fil" ? "#/filosofia/" : "#/sociologia/";
    D.top[k].forEach(function (x, i) { var title = comp === "er" ? D.er[n].conteudos[i] : D[comp][n][1][i]; index.push(["Resumo · " + title, x.t.join(" ") + " " + x.c.join(" "), base + n + "/" + (i + 1)]); });
  });
  var norm = function (s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };

  var pages = {
    "": function () {
      return '<section class="hero home"><span class="kicker">Currículo · Planejamento · Recursos</span><h1>Portal de Humanidades e Formação Integral</h1><p class="lead">Conteúdos, planejamentos, recursos didáticos e banco de questões de Filosofia, Sociologia e Ensino Religioso, articulados ao Paradigma Pedagógico Inaciano.</p>' + searchForm() + "</section>" +
        '<section><h2>Ensino Fundamental II</h2><div class="grid">' + card("#/ensino-religioso", "6º ao 9º ano", "Ensino Religioso", "Matriz por ano, habilidades BNCC, progressão vertical do 1º ao 9º ano e modelo de planejamento 2027.") + "</div></section>" +
        '<section><h2>Ensino Médio</h2><div class="grid">' + card("#/filosofia", "1ª a 3ª série", "Filosofia", "Da atitude filosófica aos problemas do presente.") + card("#/sociologia", "1ª a 3ª série", "Sociologia", "Olhar sociológico, desigualdades, poder e cidadania.") + "</div></section>" +
        '<section><h2>Transversal</h2><div class="grid">' + card("#/formacao-integral", "PPI", "Formação Integral e Pedagogia Inaciana", "Contexto, experiência, reflexão, ação e avaliação.") + card("#/atividades", "30 atividades", "Atividades", "Todas as atividades com fonte, por disciplina.") + card("#/banco-de-questoes", "ENEM e vestibulares", "Banco de questões", "Questões com fonte, gabarito e habilidade.") + card("#/biblioteca", "Recursos", "Biblioteca", "Imagens, mapas mentais, vídeos e textos.") + "</div></section>";
    },
    "ensino-religioso": function () {
      return crumbs([["Ensino Religioso"]]) + hero("Ensino Fundamental II · 6º ao 9º ano", "Ensino Religioso", "Estudo plural e respeitoso dos fenômenos religiosos e das filosofias de vida, com base nas habilidades da BNCC, sem exigir adesão a nenhuma crença.") +
        searchForm() +
        '<section><h2>Anos</h2><div class="grid">' + [6, 7, 8, 9].map(function (a) { return card("#/ensino-religioso/" + a, a + "º ano · " + D.er[a].hab.length + " habilidades", D.er[a].titulo, D.er[a].foco); }).join("") + "</div></section>" +
        '<section><h2>Organização do componente</h2><div class="grid">' + card("#/ensino-religioso/progressao", "1º ao 9º ano", "Progressão vertical", "Como a aprendizagem se aprofunda de uma série para outra, sem repetir conteúdos.") + card("#/ensino-religioso/planejamento", "2027", "Planejamento anual", "Fundamentos curriculares e as três etapas do ano letivo.") + card("#/ensino-religioso/unidade", "Modelo", "Estrutura de cada unidade", "Os itens obrigatórios de toda unidade didática.") + "</div></section>" +
        '<aside class="note"><strong>Ensino Religioso não é Formação Cristã.</strong> Experiências de adesão religiosa ficam na área <a href="#/formacao-integral">Formação Integral</a>, identificadas como tal, e não entram na avaliação curricular.</aside>';
    },
    "ensino-religioso/progressao": function () {
      var verbs = D.progressao.map(function (r) { return '<li><b>' + esc(r[0]) + "</b> " + esc(r[5]) + "</li>"; }).join("");
      return crumbs([["Ensino Religioso", "#/ensino-religioso"], ["Progressão vertical"]]) + hero("1º ao 9º ano", "Progressão vertical", "Aprofundamentos de uma série para outra, para evitar repetição de conteúdos e mostrar que a aprendizagem se aprofunda.") +
        '<section><h2>Escada de progressão</h2><ol class="steps" aria-label="Verbos de progressão por ano">' + verbs + "</ol></section>" +
        '<section><h2>Quadro completo</h2><div class="table-wrap" tabindex="0" role="region" aria-label="Quadro de progressão, role para os lados"><table><caption class="sr">Progressão vertical do Ensino Religioso</caption><thead><tr><th scope="col">Ano</th><th scope="col">Eixo / Unidade temática</th><th scope="col">Conteúdos essenciais</th><th scope="col">Aprendizagens esperadas</th><th scope="col">Habilidades BNCC</th><th scope="col">Progressão</th></tr></thead><tbody>' +
        D.progressao.map(function (r) {
          var n = parseInt(r[0], 10), link = D.er[n] ? '<a href="#/ensino-religioso/' + n + '">' + esc(r[0]) + "</a>" : esc(r[0]);
          return "<tr" + (D.er[n] ? ' class="hl"' : "") + '><th scope="row">' + link + "</th><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td><td>" + esc(r[3]) + "</td><td><code>" + esc(r[4]) + "…</code></td><td><b>" + esc(r[5]) + "</b></td></tr>";
        }).join("") + "</tbody></table></div><p class=\"muted\">Linhas destacadas: anos com matriz detalhada neste portal (6º ao 9º).</p></section>";
    },
    "ensino-religioso/planejamento": function () {
      var P = D.planejamento;
      return crumbs([["Ensino Religioso", "#/ensino-religioso"], ["Planejamento anual"]]) + hero("Planejamento curricular de ensino · 2027", "Planejamento anual de Ensino Religioso", "Modelo institucional organizado em fundamentos curriculares e três etapas. Os campos são preenchidos pelo professor na área administrativa.") +
        '<section><h2>Fundamentos curriculares</h2><dl class="fields">' + P.fundamentos.map(function (f) { return "<dt>" + esc(f) + '</dt><dd class="pending">A preencher</dd>'; }).join("") + "</dl></section>" +
        P.etapas.map(function (e, i) {
          return '<section><h2>' + esc(e) + '</h2><div class="table-wrap" tabindex="0" role="region" aria-label="Quadro da ' + (i + 1) + 'ª etapa, role para os lados"><table class="plan"><thead><tr>' + P.colunas.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody><tr>" + P.colunas.map(function () { return '<td class="pending">—</td>'; }).join("") + "</tr></tbody></table></div></section>";
        }).join("") +
        '<aside class="note">O arquivo de planejamento 2027 recebido traz a estrutura do modelo, com os campos ainda em branco. Quando o conteúdo de cada etapa for enviado, ele entra aqui.</aside>';
    },
    "ensino-religioso/unidade": function () {
      return crumbs([["Ensino Religioso", "#/ensino-religioso"], ["Estrutura da unidade"]]) + hero("Modelo didático", "Estrutura de cada unidade", "Itens que toda unidade de Ensino Religioso deve conter.") + '<section class="cols">' + ol(D.erUnidade) + "</section>" + ppiBlock();
    },
    "filosofia": function () { return subject("fil", "Filosofia"); },
    "sociologia": function () { return subject("soc", "Sociologia"); },
    "formacao-integral": function () {
      return crumbs([["Formação Integral"]]) + hero("Identidade inaciana", "Formação Integral e Pedagogia Inaciana", "Referência transversal de planejamento e experiência educativa.") + ppiBlock() +
        '<section><h2>Três eixos de Formação Humana e Cristã</h2><div class="grid">' + D.eixos.map(function (e) { return '<div class="card static"><h3>' + esc(e[0]) + "</h3><p>" + esc(e[1]) + "</p></div>"; }).join("") + "</div></section>" +
        "<section><h2>Preferências Apostólicas Universais</h2>" + ul(D.paus) + '<p class="muted">Marcadores opcionais: usar só quando houver relação real com o conteúdo.</p></section>' +
        "<section><h2>Referenciais inacianos</h2>" + ul(D.referenciais) + "</section>";
    },
    "banco-de-questoes": function () {
      var sel = function (id, label, opts) { return '<label>' + esc(label) + '<select id="' + id + '"><option value="">Todos</option>' + opts.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("") + "</select></label>"; };
      return crumbs([["Banco de questões"]]) + hero("ENEM e vestibulares", "Banco de questões", "Questões oficiais referenciadas, autorais, adaptadas e comentadas, com fonte, gabarito conferido e habilidade BNCC.") +
        '<form class="filters" aria-label="Filtros">' + sel("f-exame", "Exame", ["ENEM", "UFMG", "UNICAMP", "FUVEST", "UNESP", "PUC", "Autoral"]) + sel("f-comp", "Componente", ["Filosofia", "Sociologia", "Ensino Religioso", "Interdisciplinar"]) + sel("f-dif", "Dificuldade", ["Introdutória", "Intermediária", "Avançada"]) + sel("f-fmt", "Formato", ["Múltipla escolha", "Resposta aberta", "Análise de texto", "Imagem", "Gráfico", "Charge", "Estudo de caso"]) + "</form>" +
        '<div id="q-list">' + questionList() + "</div>" +
        "<section><h2>Modos de estudo previstos</h2>" + ul(["Treino por tema", "Treino por habilidade", "Lista personalizada", "Simulado cronometrado ou sem tempo", "Revisão de erros e questões favoritas", "Relatório de desempenho por assunto", "Exportação para PDF"]) + "</section>";
    },
    "biblioteca": function () {
      return crumbs([["Biblioteca"]]) + hero("Recursos", "Biblioteca de recursos") + '<div class="grid">' + ["Imagens e infográficos", "Mapas mentais", "Vídeos e podcasts", "Textos e fontes", "Materiais para impressão"].map(function (t) { return '<div class="card static"><h3>' + esc(t) + "</h3><p class=\"muted\">Nenhum recurso publicado ainda.</p></div>"; }).join("") + "</div>" +
        '<aside class="note">Cada recurso registra autor, fonte, licença, data e texto alternativo. Só entram imagens originais, licenciadas ou autorizadas.</aside>';
    },
    "admin": function () {
      return crumbs([["Área administrativa"]]) + hero("Acesso restrito", "Área administrativa", "Crie, revise, publique e arquive capítulos, atividades e questões pelo navegador.") + '<div id="admin-root"></div>' +
        "<section><h2>Fluxo editorial</h2><p class=\"flow\">Rascunho → Em revisão → Publicado → Arquivado</p><p class=\"muted\">Editores criam e enviam para revisão; revisores e administradores publicam. Toda alteração fica no histórico com autor e data.</p></section>";
    },
    "atividades": function (q, c) {
      var names = { fil: "Filosofia", soc: "Sociologia", er: "Ensino Religioso" }, A = D.atividades || {}, total = 0;
      var keys = Object.keys(A).filter(function (k) { return !c || k.indexOf(c) === 0; });
      var tabs = '<nav class="tabs" aria-label="Filtrar por componente"><a href="#/atividades"' + (!c ? ' aria-current="true"' : "") + ">Todas</a>" + Object.keys(names).map(function (n) { return '<a href="#/atividades?c=' + n + '"' + (c === n ? ' aria-current="true"' : "") + ">" + names[n] + "</a>"; }).join("") + "</nav>";
      var body = keys.map(function (k) {
        var comp = k.replace(/\d/g, ""), n = k.replace(/\D/g, ""), label = names[comp] + " · " + n + (comp === "er" ? "º ano" : "ª série"), href = comp === "er" ? "#/ensino-religioso/" + n : "#/" + (comp === "fil" ? "filosofia/" : "sociologia/") + n;
        total += A[k].length;
        return '<section><h2><a href="' + href + '">' + esc(label) + '</a></h2><div class="grid">' + A[k].map(function (x) { return '<article class="card static act"><span class="kicker">' + esc(x[1]) + "</span><h3>" + esc(x[0]) + "</h3><p>" + esc(x[2]) + '</p><p class="src">Fonte: ' + esc(x[3]) + "</p></article>"; }).join("") + "</div></section>";
      }).join("");
      return crumbs([["Atividades"]]) + hero("Banco de atividades", "Atividades", "Atividades autorais para Filosofia, Sociologia e Ensino Religioso, cada uma com tipo, habilidade e fonte de referência.") + tabs + '<p class="muted" role="status">' + total + " atividade(s)</p>" + body;
    },
    "fontes": function () {
      return crumbs([["Fontes"]]) + hero("Referências", "Fontes e referências", "Documentos oficiais, obras em domínio público e livros didáticos usados como base para conteúdos e atividades.") +
        (D.fontes || []).map(function (g) { return "<section><h2>" + esc(g[0]) + "</h2><ul>" + g[1].map(function (f) { return "<li>" + (f[1] ? '<a href="' + esc(f[1]) + '" target="_blank" rel="noopener">' + esc(f[0]) + "</a>" : esc(f[0])) + "</li>"; }).join("") + "</ul></section>"; }).join("") +
        '<aside class="note">As atividades do portal são autorais e indicam a obra que as inspirou. Textos e exercícios de livros didáticos não são reproduzidos, por direitos autorais.</aside>';
    },
    "busca": function (q) {
      q = (q || "").trim();
      var t = norm(q), res = t.length < 2 ? [] : index.filter(function (i) { return norm(i[0] + " " + i[1]).indexOf(t) > -1; });
      return crumbs([["Busca"]]) + hero("Busca", q ? "Resultados para “" + q + "”" : "Buscar no portal") + searchForm(q) +
        (q.length < 2 ? empty("Digite pelo menos 2 caracteres.") : res.length ? '<p class="muted" role="status">' + res.length + " resultado(s)</p><ul class=\"results\">" + res.slice(0, 80).map(function (r) { return '<li><a href="' + r[2] + '"><span class="kicker">' + esc(r[0]) + "</span>" + esc(r[1].length > 220 ? r[1].slice(0, 220) + "…" : r[1]) + "</a></li>"; }).join("") + "</ul>" : empty("Nada encontrado. Tente outro termo ou um código como EF07ER05."));
    }
  };

  function topic(k, n, i, title, back, backLabel, kicker, codesStr) {
    var x = ((D.top || {})[k + n] || [])[i];
    if (!x) return null;
    var list = k === "er" ? D.er[n].conteudos : D[k][n][1], base = back + "/", parts = backLabel.split(" · ");
    var imgs = ((D.img || {})[k + n] || [])[i] || [];
    var fig = function (t, cls) { return '<figure class="fig ' + cls + '" data-wiki="' + esc(t) + '"><div class="ph" aria-hidden="true"></div><figcaption>' + esc(t) + "</figcaption></figure>"; };
    var body = x.t.map(function (p, j) {
      var f = imgs[j + 1] ? fig(imgs[j + 1], j % 2 ? "left" : "right") : "";
      return f + "<p" + (j === 0 ? ' class="dropcap"' : "") + ">" + esc(p) + "</p>";
    }).join("");
    return crumbs([[parts[0], back.replace(/\/\d$/, "")], [parts[1], back], [title]]) +
      '<article class="book"><header class="chapter"><span class="ch-kicker">' + esc(kicker) + '</span><span class="ch-num">Capítulo ' + (i + 1) + '</span><h1>' + esc(title) + '</h1><div class="ornament" aria-hidden="true">❦</div>' + (codesStr ? '<p class="bncc-note"><b>Habilidades BNCC:</b> ' + codesStr.split(" ").map(function (c) { return "<code>" + esc(c) + "</code>"; }).join(" ") + "</p>" : "") + "</header>" +
      (imgs[0] ? fig(imgs[0], "lead") : "") + '<div class="book-text">' + body + "</div>" +
      '<aside class="side glossary"><h2>Glossário</h2><dl>' + x.c.map(function (c) { var q = c.split(/: | — /); return "<dt>" + esc(q[0]) + "</dt>" + (q[1] ? "<dd>" + esc(q.slice(1).join(": ")) + "</dd>" : ""); }).join("") + "</dl></aside>" +
      '<aside class="side review"><h2>Revise o capítulo</h2>' + ol(x.r) + "</aside>" +
      '<section class="refs"><h2>Para saber mais</h2>' + ul(x.f) + '<p class="credit">Imagens: Wikimedia Commons, com licenças livres indicadas na página de cada arquivo.</p></section>' +
      '<footer class="page-foot"><span>' + esc(parts[0]) + " · " + esc(parts[1]) + '</span><span class="pg">' + (i + 1) + " / " + list.length + "</span></footer></article>" +
      '<nav class="pager" aria-label="Outros capítulos">' + (i > 0 ? '<a href="#' + base.slice(1) + i + '">← ' + esc(list[i - 1]) + "</a>" : '<a href="' + back + '">← ' + esc(parts[1]) + "</a>") + (i + 1 < list.length ? '<a href="#' + base.slice(1) + (i + 2) + '">' + esc(list[i + 1]) + " →</a>" : '<a href="' + back + '">Voltar ao sumário →</a>') + "</nav>";
  }
  // Busca no navegador a imagem livre de cada artigo da Wikipédia indicado; sem resposta, a figura some.
  function loadImages() {
    var figs = [].slice.call(main.querySelectorAll("figure[data-wiki]"));
    if (!figs.length) return;
    var titles = figs.map(function (f) { return f.getAttribute("data-wiki"); });
    var url = "https://pt.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pithumbsize=640&pilicense=free&titles=" + encodeURIComponent(titles.join("|"));
    var drop = function (f) { f.parentNode && f.parentNode.removeChild(f); };
    fetch(url).then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (d) {
      var q = d.query || {}, map = {};
      (q.normalized || []).concat(q.redirects || []).forEach(function (m) { map[m.from] = m.to; });
      var pages = {};
      Object.keys(q.pages || {}).forEach(function (id) { pages[q.pages[id].title] = q.pages[id]; });
      figs.forEach(function (f) {
        var t = f.getAttribute("data-wiki"), pg = pages[map[map[t]] || map[t] || t];
        if (!pg || !pg.thumbnail) return drop(f);
        var img = new Image();
        img.alt = t; img.loading = "lazy"; img.decoding = "async"; img.src = pg.thumbnail.source;
        img.onerror = function () { drop(f); };
        var ph = f.querySelector(".ph"); ph.parentNode.replaceChild(img, ph);
        var cap = f.querySelector("figcaption");
        cap.innerHTML = esc(pg.title) + ' <a class="lic" href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(pg.pageimage) + '" target="_blank" rel="noopener">Wikimedia Commons</a>';
      });
    }).catch(function () { figs.forEach(drop); });
  }
  function questionList(f) {
    f = f || {};
    var qs = (D.questoes || []).filter(function (q) { return (!f.exame || (q.exame || "").toUpperCase() === f.exame.toUpperCase()) && (!f.comp || q.componente === f.comp) && (!f.dif || q.dificuldade === f.dif); });
    if (!qs.length) return empty((D.questoes || []).length ? "Nenhuma questão com esses filtros." : "Nenhuma questão publicada ainda. Toda questão passa por conferência de gabarito, fonte e licença antes de aparecer aqui.");
    return '<p class="muted" role="status">' + qs.length + " questão(ões)</p>" + qs.map(function (q, n) {
      return '<article class="card static q"><span class="kicker">' + esc([q.componente, q.exame, q.ano, q.dificuldade].filter(Boolean).join(" · ")) + "</span><p>" + esc(q.enunciado) + "</p>" +
        (q.alternativas && q.alternativas.length ? '<ol type="A">' + q.alternativas.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ol>" : "") +
        "<details><summary>Ver gabarito e resolução</summary>" + (q.gabarito ? "<p><b>Gabarito: " + esc(q.gabarito) + "</b></p>" : "") + (q.explicacao ? "<p>" + esc(q.explicacao) + "</p>" : "") + (q.habilidade ? "<p><code>" + esc(q.habilidade) + "</code></p>" : "") + '<p class="src">Fonte: ' + esc(q.fonte || "—") + " · " + esc(q.licenca || "") + "</p></details></article>";
    }).join("");
  }
  document.addEventListener("change", function (e) {
    if (!e.target.closest || !e.target.closest(".filters")) return;
    var v = function (id) { var el = document.getElementById(id); return el ? el.value : ""; };
    var box = document.getElementById("q-list"); if (box) box.innerHTML = questionList({ exame: v("f-exame"), comp: v("f-comp"), dif: v("f-dif") });
  });
  function ppiBlock() {
    return '<section><h2>Paradigma Pedagógico Inaciano</h2><ol class="ppi">' + D.ppi.map(function (p) { return "<li><h3>" + esc(p[0]) + "</h3><p>" + esc(p[1]) + "</p></li>"; }).join("") + "</ol></section>";
  }
  function subject(k, name) {
    var slug = name.toLowerCase();
    return crumbs([[name]]) + hero("Ensino Médio · Ciências Humanas e Sociais Aplicadas", name, "Proposta de organização inicial, revisável. Habilidades vinculadas aos códigos da área (EM13CHS101 a EM13CHS606).") +
      '<div class="grid">' + Object.keys(D[k]).map(function (s) { return card("#/" + slug + "/" + s, s + "ª série · " + D[k][s][1].length + " unidades", D[k][s][0]); }).join("") + "</div>" +
      "<section><h2>Modelo obrigatório de aula</h2>" + ul(D.modeloAula[k]) + "</section>";
  }
  function serie(k, name, s) {
    var d = D[k][s], slug = name.toLowerCase();
    if (!d) return null;
    return crumbs([[name, "#/" + slug], [s + "ª série"]]) + hero(name + " · " + s + "ª série", d[0]) + '<p><a class="btn" href="#/atividades?c=' + k + '">Ver atividades</a></p><section><h2>Unidades</h2><ol class="units">' + d[1].map(function (u, i) { var inf = ((D[k + "Info"] || {})[s] || [])[i] || []; return '<li><h3><a href="#/' + slug + "/" + s + "/" + (i + 1) + '">' + esc(u) + "</a></h3>" + (inf[0] ? "<p>" + esc(inf[0]) + "</p>" : "") + codes(inf[1]) + "</li>"; }).join("") + "</ol></section>" + acts(k + s) + ppiBlock();
  }
  function erYear(a) {
    var y = D.er[a];
    if (!y) return null;
    var p = D.progressao[a - 1];
    return crumbs([["Ensino Religioso", "#/ensino-religioso"], [a + "º ano"]]) + hero("Ensino Religioso · " + a + "º ano", y.titulo, y.foco) +
      '<aside class="note"><strong>Progressão:</strong> ' + esc(p[5]) + ". Eixo: " + esc(p[1]) + '. <a href="#/ensino-religioso/progressao">Ver quadro do 1º ao 9º ano</a></aside>' +
      '<p><a class="btn" href="#/atividades?c=er">Ver atividades</a></p>' + '<section><h2>Conteúdos</h2><ol class="units">' + y.conteudos.map(function (c, i) { var e = ((D.erInfo || {})[a] || [])[i]; return '<li><h3><a href="#/ensino-religioso/' + a + "/" + (i + 1) + '">' + esc(c) + "</a></h3>" + (e ? "<p>" + esc(e) + "</p>" : "") + "</li>"; }).join("") + "</ol></section>" + acts("er" + a) +
      '<section><h2>Habilidades BNCC</h2><dl class="skills">' + y.hab.map(function (h) { return '<dt id="' + h[0] + '"><code>' + h[0] + "</code></dt><dd>" + esc(h[1]) + "</dd>"; }).join("") + "</dl></section>" +
      '<nav class="pager" aria-label="Outros anos">' + (D.er[a - 1] ? '<a href="#/ensino-religioso/' + (a - 1) + '">← ' + (a - 1) + "º ano</a>" : "<span></span>") + (D.er[a + 1] ? '<a href="#/ensino-religioso/' + (a + 1) + '">' + (a + 1) + "º ano →</a>" : "") + "</nav>";
  }

  function render() {
    var h = location.hash.replace(/^#\/?/, ""), qi = h.indexOf("?"), path = (qi > -1 ? h.slice(0, qi) : h).replace(/\/$/, ""), q = "";
    if (qi > -1) { q = new URLSearchParams(h.slice(qi + 1)).get("q") || ""; }
    var m, html = null;
    if (pages[path]) html = pages[path](q, qi > -1 ? new URLSearchParams(h.slice(qi + 1)).get("c") || "" : "");
    else if ((m = path.match(/^ensino-religioso\/(\d)$/))) html = erYear(+m[1]);
    else if ((m = path.match(/^(filosofia|sociologia)\/(\d)$/))) html = serie(m[1] === "filosofia" ? "fil" : "soc", m[1] === "filosofia" ? "Filosofia" : "Sociologia", m[2]);
    else if ((m = path.match(/^ensino-religioso\/(\d)\/(\d+)$/)) && D.er[m[1]]) html = topic("er", m[1], +m[2] - 1, D.er[m[1]].conteudos[+m[2] - 1] || "", "#/ensino-religioso/" + m[1], "Ensino Religioso · " + m[1] + "º ano", "Ensino Religioso · " + m[1] + "º ano", "");
    else if ((m = path.match(/^(filosofia|sociologia)\/(\d)\/(\d+)$/))) { var kk = m[1] === "filosofia" ? "fil" : "soc", nm = m[1] === "filosofia" ? "Filosofia" : "Sociologia", ss = D[kk][m[2]], ii = +m[3] - 1; html = ss ? topic(kk, m[2], ii, ss[1][ii] || "", "#/" + m[1] + "/" + m[2], nm + " · " + m[2] + "ª série", nm + " · " + m[2] + "ª série", (((D[kk + "Info"] || {})[m[2]] || [])[ii] || [])[1]) : null; }
    if (html == null) html = hero("Erro 404", "Página não encontrada", "O endereço não existe ou foi movido.") + '<p><a class="btn" href="#/">Voltar ao início</a></p>';
    main.innerHTML = html;
    var t = main.querySelector("h1");
    document.title = (t && path ? t.textContent + " · " : "") + "Portal de Humanidades e Formação Integral";
    document.querySelectorAll("#nav a").forEach(function (a) {
      var on = path && a.getAttribute("href").slice(2) === path.split("/")[0];
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.body.classList.remove("nav-open");
    btn.setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
    if (render.started) main.focus({ preventScroll: true });
    render.started = true;
    loadImages();
    if (path === "admin" && window.PortalAdmin) window.PortalAdmin.mount();
  }

  document.addEventListener("submit", function (e) {
    if (e.target.matches(".search")) {
      e.preventDefault();
      location.hash = "#/busca?q=" + encodeURIComponent(e.target.q.value);
    } else if (e.target.matches(".filters")) e.preventDefault();
  });
  document.querySelector(".skip").addEventListener("click", function (e) { e.preventDefault(); main.focus(); });
  var btn = document.querySelector(".menu-btn");
  btn.addEventListener("click", function () {
    var open = document.body.classList.toggle("nav-open");
    btn.setAttribute("aria-expanded", String(open));
  });
  window.addEventListener("hashchange", render);
  render();
})();
