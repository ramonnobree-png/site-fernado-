// Área administrativa: login por e-mail (Supabase Auth), editor de capítulos, atividades e questões,
// fluxo editorial e histórico. Também aplica no site público os conteúdos publicados pelo painel.
(function () {
  "use strict";
  var D = window.PORTAL, CFG = window.PORTAL_CFG || {}, sb = null, me = null;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var STATUS = { rascunho: "Rascunho", revisao: "Em revisão", aprovado: "Aprovado", publicado: "Publicado", arquivado: "Arquivado" };
  var lines = function (s) { return String(s || "").split("\n").map(function (x) { return x.trim(); }).filter(Boolean); };
  var rerender = function () { window.dispatchEvent(new HashChangeEvent("hashchange")); };

  if (CFG.url && CFG.key && window.supabase) {
    sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true } });
  }

  // ---------- Conteúdo publicado aplicado ao site ----------
  function applyRow(r) {
    var p = r.id.split(":");
    if (r.tipo === "topico" && p.length === 3) {
      D.top[p[1]] = D.top[p[1]] || [];
      var d = r.dados || {};
      D.top[p[1]][+p[2]] = { t: d.t || [], c: d.c || [], r: d.r || [], f: d.f || [] };
      if (d.imgs) { D.img[p[1]] = D.img[p[1]] || []; D.img[p[1]][+p[2]] = d.imgs; }
    } else if (r.tipo === "atividades" && p.length === 2) D.atividades[p[1]] = r.dados;
  }
  function loadPublished() {
    if (!sb) return;
    Promise.all([
      sb.from("portal_conteudos").select("id,tipo,dados").eq("status", "publicado"),
      sb.from("portal_questoes").select("*").eq("status", "publicado").order("atualizado_em", { ascending: false }).limit(500)
    ]).then(function (res) {
      if (res[0].data) res[0].data.forEach(applyRow);
      if (res[1].data) D.questoes = res[1].data;
      if (!/#\/admin/.test(location.hash)) rerender();
    }).catch(function () { /* site segue com o conteúdo padrão */ });
  }

  // ---------- Painel ----------
  var root = function () { return document.getElementById("admin-root"); };
  function msg(t, kind) { var m = document.getElementById("adm-msg"); if (m) { m.textContent = t; m.className = "adm-msg " + (kind || ""); } }

  function mount() {
    var el = root(); if (!el) return;
    if (!sb) { el.innerHTML = '<div class="empty" role="status"><strong>Área administrativa ainda não conectada ao banco de dados.</strong> Ela será ativada junto com o e-mail do administrador principal.</div>'; return; }
    el.innerHTML = '<p class="muted">Carregando…</p>';
    sb.auth.getSession().then(function (r) {
      var s = r.data.session;
      if (!s) return loginView(el);
      sb.rpc("portal_papel").then(function (pr) {
        me = { email: s.user.email, papel: pr.data };
        if (!me.papel) { el.innerHTML = '<div class="empty" role="status">O e-mail <b>' + esc(me.email) + '</b> entrou, mas não tem permissão de administrador. Peça acesso ao administrador principal.</div><p><button class="btn-sec" id="adm-out">Sair</button></p>'; bindOut(); return; }
        dashboard(el);
      });
    });
  }
  function bindOut() { var b = document.getElementById("adm-out"); if (b) b.onclick = function () { sb.auth.signOut().then(mount); }; }

  function loginView(el) {
    el.innerHTML = '<form id="adm-login" class="adm-card" novalidate><h2>Entrar</h2><p class="muted">Digite seu e-mail. Você receberá um link de acesso; não há senha.</p>' +
      '<label for="adm-email">E-mail</label><input id="adm-email" type="email" autocomplete="email" required>' +
      '<button type="submit">Enviar link de acesso</button><p id="adm-msg" class="adm-msg" role="status" aria-live="polite"></p></form>';
    document.getElementById("adm-login").onsubmit = function (e) {
      e.preventDefault();
      var email = document.getElementById("adm-email").value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return msg("Digite um e-mail válido.", "err");
      msg("Enviando…");
      sb.auth.signInWithOtp({ email: email, options: { emailRedirectTo: location.origin + location.pathname + "?admin=1" } }).then(function (r) {
        if (r.error) msg("Não foi possível enviar: " + r.error.message, "err");
        else msg("Pronto! Abra o link enviado para " + email + " neste mesmo navegador.", "ok");
      });
    };
  }

  var TABS = [["capitulos", "Capítulos"], ["atividades", "Atividades"], ["questoes", "Questões"], ["historico", "Histórico"], ["equipe", "Equipe"]];
  function dashboard(el, tab) {
    tab = tab || "capitulos";
    el.innerHTML = '<div class="adm-bar"><span>Conectado como <b>' + esc(me.email) + '</b> · ' + esc(me.papel) + '</span><button class="btn-sec" id="adm-out">Sair</button></div>' +
      '<nav class="tabs" aria-label="Seções do painel">' + TABS.filter(function (t) { return t[0] !== "equipe" || me.papel === "owner"; }).map(function (t) { return '<a href="#/admin" data-tab="' + t[0] + '"' + (t[0] === tab ? ' aria-current="true"' : "") + ">" + t[1] + "</a>"; }).join("") + "</nav>" +
      '<p id="adm-msg" class="adm-msg" role="status" aria-live="polite"></p><div id="adm-body"></div>';
    bindOut();
    el.querySelectorAll("[data-tab]").forEach(function (a) { a.onclick = function (e) { e.preventDefault(); dashboard(el, a.getAttribute("data-tab")); }; });
    ({ capitulos: capitulos, atividades: atividades, questoes: questoes, historico: historico, equipe: equipe })[tab](document.getElementById("adm-body"));
  }

  function topicList() {
    var out = [];
    [["fil", "Filosofia", "ª série"], ["soc", "Sociologia", "ª série"]].forEach(function (c) {
      Object.keys(D[c[0]]).forEach(function (s) { D[c[0]][s][1].forEach(function (t, i) { out.push([c[0] + s, i, c[1] + " · " + s + c[2] + " · " + (i + 1) + ". " + t]); }); });
    });
    Object.keys(D.er).forEach(function (a) { D.er[a].conteudos.forEach(function (t, i) { out.push(["er" + a, i, "Ensino Religioso · " + a + "º ano · " + (i + 1) + ". " + t]); }); });
    return out;
  }
  function statusButtons() {
    var can = me.papel !== "editor";
    return '<div class="adm-actions"><button type="button" data-st="rascunho" class="btn-sec">Salvar rascunho</button><button type="button" data-st="revisao" class="btn-sec">Enviar para revisão</button>' +
      (can ? '<button type="button" data-st="publicado">Publicar</button><button type="button" data-st="arquivado" class="btn-sec">Arquivar</button>' : "") + "</div>";
  }
  function badge(row) { return row ? '<p class="muted">Situação: <span class="st st-' + row.status + '">' + STATUS[row.status] + "</span> · última edição por " + esc(row.atualizado_por || "—") + " em " + new Date(row.atualizado_em).toLocaleString("pt-BR") + "</p>" : '<p class="muted">Situação: conteúdo original do site (ainda não editado no painel).</p>'; }

  function capitulos(box) {
    var list = topicList();
    box.innerHTML = '<label for="adm-top">Capítulo</label><select id="adm-top">' + list.map(function (t, i) { return '<option value="' + i + '">' + esc(t[2]) + "</option>"; }).join("") + '</select><div id="adm-form"></div>';
    var sel = document.getElementById("adm-top");
    var load = function () {
      var t = list[+sel.value], id = "top:" + t[0] + ":" + t[1];
      sb.from("portal_conteudos").select("*").eq("id", id).maybeSingle().then(function (r) {
        var row = r.data, d = row ? row.dados : (D.top[t[0]] || [])[t[1]] || { t: [], c: [], r: [], f: [] }, imgs = row && row.dados.imgs || ((D.img[t[0]] || [])[t[1]] || []);
        document.getElementById("adm-form").innerHTML = badge(row) +
          '<form class="adm-card" id="adm-cap"><label for="f-t">Texto do capítulo (deixe uma linha em branco entre parágrafos)</label><textarea id="f-t" rows="14">' + esc(d.t.join("\n\n")) + "</textarea>" +
          '<label for="f-c">Glossário (um por linha, no formato Termo: definição)</label><textarea id="f-c" rows="5">' + esc(d.c.join("\n")) + "</textarea>" +
          '<label for="f-r">Perguntas de revisão (uma por linha)</label><textarea id="f-r" rows="3">' + esc(d.r.join("\n")) + "</textarea>" +
          '<label for="f-f">Referências (uma por linha)</label><textarea id="f-f" rows="3">' + esc(d.f.join("\n")) + "</textarea>" +
          '<label for="f-i">Imagens: nome do artigo da Wikipédia em português (um por linha; o primeiro fica em destaque)</label><textarea id="f-i" rows="3">' + esc(imgs.join("\n")) + "</textarea>" +
          statusButtons() + '<p><a href="#/' + ({ fil: "filosofia/", soc: "sociologia/", er: "ensino-religioso/" })[t[0].replace(/\d/g, "")] + t[0].replace(/\D/g, "") + "/" + (t[1] + 1) + '" target="_blank" rel="noopener">Ver página no site</a></p></form>';
        document.querySelectorAll("#adm-cap [data-st]").forEach(function (b) {
          b.onclick = function () {
            var dados = { t: document.getElementById("f-t").value.split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean), c: lines(document.getElementById("f-c").value), r: lines(document.getElementById("f-r").value), f: lines(document.getElementById("f-f").value), imgs: lines(document.getElementById("f-i").value) };
            if (!dados.t.length) return msg("O texto do capítulo não pode ficar vazio.", "err");
            save("portal_conteudos", { id: id, tipo: "topico", dados: dados, status: b.getAttribute("data-st") }, load);
          };
        });
      });
    };
    sel.onchange = load; load();
  }

  function atividades(box) {
    var keys = Object.keys(D.atividades);
    var label = function (k) { var c = k.replace(/\d/g, ""), n = k.replace(/\D/g, ""); return ({ fil: "Filosofia", soc: "Sociologia", er: "Ensino Religioso" })[c] + " · " + n + (c === "er" ? "º ano" : "ª série"); };
    box.innerHTML = '<label for="adm-atv">Conjunto de atividades</label><select id="adm-atv">' + keys.map(function (k) { return '<option value="' + k + '">' + label(k) + "</option>"; }).join("") + '</select><div id="adm-form"></div>';
    var sel = document.getElementById("adm-atv");
    var load = function () {
      var id = "atv:" + sel.value;
      sb.from("portal_conteudos").select("*").eq("id", id).maybeSingle().then(function (r) {
        var row = r.data, a = row ? row.dados : D.atividades[sel.value];
        document.getElementById("adm-form").innerHTML = badge(row) + '<form class="adm-card" id="adm-a"><label for="f-a">Uma atividade por linha, no formato: Título | Tipo | Descrição | Fonte</label><textarea id="f-a" rows="10">' + esc(a.map(function (x) { return x.join(" | "); }).join("\n")) + "</textarea>" + statusButtons() + "</form>";
        document.querySelectorAll("#adm-a [data-st]").forEach(function (b) {
          b.onclick = function () {
            var rows = lines(document.getElementById("f-a").value).map(function (l) { return l.split("|").map(function (x) { return x.trim(); }); });
            if (rows.some(function (x) { return x.length !== 4 || !x[0]; })) return msg("Cada linha precisa ter 4 partes separadas por |", "err");
            save("portal_conteudos", { id: id, tipo: "atividades", dados: rows, status: b.getAttribute("data-st") }, load);
          };
        });
      });
    };
    sel.onchange = load; load();
  }

  function questoes(box, edit) {
    sb.from("portal_questoes").select("*").order("atualizado_em", { ascending: false }).limit(200).then(function (r) {
      var qs = r.data || [], q = edit || {};
      var opt = function (id, arr, v) { return '<select id="' + id + '">' + arr.map(function (o) { return "<option" + (o === v ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>"; };
      box.innerHTML = '<form class="adm-card" id="adm-q"><h2>' + (q.id ? "Editar questão" : "Nova questão") + "</h2>" +
        '<label for="q-en">Enunciado</label><textarea id="q-en" rows="5">' + esc(q.enunciado) + "</textarea>" +
        '<label for="q-al">Alternativas (uma por linha, sem a letra)</label><textarea id="q-al" rows="5">' + esc((q.alternativas || []).join("\n")) + "</textarea>" +
        '<div class="adm-grid"><label>Gabarito (letra)<input id="q-gab" maxlength="1" value="' + esc(q.gabarito) + '"></label><label>Componente' + opt("q-comp", ["Filosofia", "Sociologia", "Ensino Religioso", "Interdisciplinar"], q.componente) + '</label><label>Exame<input id="q-ex" value="' + esc(q.exame) + '" placeholder="ENEM, UFMG, Autoral…"></label><label>Ano<input id="q-ano" type="number" min="1990" max="2100" value="' + esc(q.ano) + '"></label><label>Dificuldade' + opt("q-dif", ["Introdutória", "Intermediária", "Avançada"], q.dificuldade) + '</label><label>Habilidade BNCC<input id="q-hab" value="' + esc(q.habilidade) + '"></label></div>' +
        '<label for="q-exp">Resolução comentada</label><textarea id="q-exp" rows="4">' + esc(q.explicacao) + "</textarea>" +
        '<div class="adm-grid"><label>Fonte (link ou referência)<input id="q-fon" value="' + esc(q.fonte) + '"></label><label>Licença / direitos<input id="q-lic" value="' + esc(q.licenca) + '" placeholder="Autoral, uso autorizado…"></label></div>' +
        statusButtons() + (q.id ? ' <button type="button" class="btn-sec" id="q-new">Nova questão</button>' : "") + "</form>" +
        "<h2>Questões cadastradas (" + qs.length + ")</h2>" + (qs.length ? '<ul class="adm-list">' + qs.map(function (x, i) { return '<li><span class="st st-' + x.status + '">' + STATUS[x.status] + "</span> " + esc(x.componente) + " · " + esc(x.exame || "") + " " + esc(x.ano || "") + " — " + esc(x.enunciado.slice(0, 90)) + '… <button type="button" class="btn-sec" data-q="' + i + '">Editar</button></li>'; }).join("") + "</ul>" : '<p class="muted">Nenhuma questão ainda.</p>');
      box.querySelectorAll("[data-q]").forEach(function (b) { b.onclick = function () { questoes(box, qs[+b.getAttribute("data-q")]); window.scrollTo(0, 0); }; });
      var nb = document.getElementById("q-new"); if (nb) nb.onclick = function () { questoes(box); };
      box.querySelectorAll("#adm-q [data-st]").forEach(function (b) {
        b.onclick = function () {
          var v = function (id) { return document.getElementById(id).value.trim(); };
          var row = { enunciado: v("q-en"), alternativas: lines(v("q-al")), gabarito: v("q-gab").toUpperCase() || null, componente: v("q-comp"), exame: v("q-ex") || null, ano: v("q-ano") ? +v("q-ano") : null, dificuldade: v("q-dif"), habilidade: v("q-hab") || null, explicacao: v("q-exp") || null, fonte: v("q-fon") || null, licenca: v("q-lic") || null, status: b.getAttribute("data-st") };
          if (row.enunciado.length < 10) return msg("Escreva o enunciado (mínimo 10 caracteres).", "err");
          if (row.status === "publicado" && (!row.gabarito && row.alternativas.length || !row.fonte || !row.licenca)) return msg("Para publicar, informe gabarito, fonte e licença.", "err");
          if (q.id) row.id = q.id;
          save("portal_questoes", row, function () { questoes(box); });
        };
      });
    });
  }

  function historico(box) {
    sb.from("portal_historico").select("tabela,registro,acao,status,autor,criado_em").order("criado_em", { ascending: false }).limit(100).then(function (r) {
      var h = r.data || [];
      box.innerHTML = h.length ? '<div class="table-wrap" tabindex="0" role="region" aria-label="Histórico de alterações"><table><thead><tr><th scope="col">Quando</th><th scope="col">Quem</th><th scope="col">O quê</th><th scope="col">Ação</th><th scope="col">Situação</th></tr></thead><tbody>' + h.map(function (x) { return "<tr><td>" + new Date(x.criado_em).toLocaleString("pt-BR") + "</td><td>" + esc(x.autor || "sistema") + "</td><td>" + esc(x.tabela.replace("portal_", "") + " · " + x.registro) + "</td><td>" + esc(x.acao) + "</td><td>" + esc(STATUS[x.status] || "—") + "</td></tr>"; }).join("") + "</tbody></table></div>" : '<p class="muted">Nenhuma alteração registrada.</p>';
    });
  }

  function equipe(box) {
    sb.from("portal_admins").select("*").order("criado_em").then(function (r) {
      var a = r.data || [];
      box.innerHTML = '<ul class="adm-list">' + a.map(function (x) { return "<li><b>" + esc(x.email) + "</b> · " + esc(x.papel) + (x.email !== me.email ? ' <button type="button" class="btn-sec" data-del="' + esc(x.email) + '">Remover</button>' : " (você)") + "</li>"; }).join("") + "</ul>" +
        '<form class="adm-card" id="adm-eq"><h2>Convidar pessoa</h2><div class="adm-grid"><label>E-mail<input id="eq-email" type="email"></label><label>Papel<select id="eq-papel"><option value="editor">Editor/Professor (cria e envia para revisão)</option><option value="revisor">Revisor (aprova e publica)</option><option value="owner">Administrador (acesso total)</option></select></label></div><button type="submit">Adicionar</button><p class="muted">A pessoa entra pelo link enviado ao próprio e-mail.</p></form>';
      box.querySelectorAll("[data-del]").forEach(function (b) { b.onclick = function () { sb.from("portal_admins").delete().eq("email", b.getAttribute("data-del")).then(function (x) { if (x.error) msg(x.error.message, "err"); else { msg("Removido.", "ok"); equipe(box); } }); }; });
      document.getElementById("adm-eq").onsubmit = function (e) {
        e.preventDefault();
        var email = document.getElementById("eq-email").value.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return msg("E-mail inválido.", "err");
        sb.from("portal_admins").insert({ email: email, papel: document.getElementById("eq-papel").value }).then(function (x) { if (x.error) msg(x.error.message, "err"); else { msg("Pessoa adicionada.", "ok"); equipe(box); } });
      };
    });
  }

  function save(table, row, done) {
    msg("Salvando…");
    sb.from(table).upsert(row).then(function (r) {
      if (r.error) return msg("Erro: " + r.error.message, "err");
      msg(row.status === "publicado" ? "Publicado! Já aparece no site." : "Salvo como " + STATUS[row.status].toLowerCase() + ".", "ok");
      if (row.status === "publicado" || row.status === "arquivado") loadPublished();
      if (done) done();
    });
  }

  window.PortalAdmin = { mount: mount, enabled: !!sb };
  if (sb && /[?&]admin=1/.test(location.search)) {
    sb.auth.getSession().then(function () { history.replaceState(null, "", location.pathname + "#/admin"); rerender(); });
  }
  loadPublished();
})();
