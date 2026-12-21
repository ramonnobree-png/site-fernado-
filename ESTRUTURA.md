# Portal de Humanidades e Formação Integral: guia para continuar o projeto

**Site no ar:** https://portal-humanidades-one.vercel.app
**Código:** GitHub `ramonnobree-png/site-fernado-`, branch `claude/project-thread-0q62pn`. Cada push nessa branch publica o site na Vercel (projeto `portal-humanidades`).

## Como abrir no computador
Basta abrir `index.html` no navegador; não há build nem instalação. Para rodar os testes: `node tests/e2e.js` (precisa de Node e Playwright).

## Arquivos
| Arquivo | O que tem |
|---|---|
| `index.html` | Página única, menu e carregamento dos scripts |
| `assets/styles.css` | Visual do site e layout de livro dos capítulos |
| `assets/app.js` | Rotas (#/...), páginas, busca, imagens e banco de questões |
| `assets/data.js` | Estrutura curricular: progressão 1º ao 9º (planilha), habilidades BNCC do Ensino Religioso, unidades de Filosofia e Sociologia, PPI, eixos, planejamento 2027 |
| `assets/conteudo.js` | Resumo curto das unidades, explicações do ER, 30 atividades e lista de fontes |
| `assets/topicos-fil.js`, `topicos-soc.js`, `topicos-er.js` | Os 73 capítulos completos (texto, glossário, revisão, referências) |
| `assets/imagens.js` | Artigos da Wikipédia cujas imagens livres ilustram cada capítulo |
| `assets/admin.js`, `assets/config.js`, `assets/vendor/supabase.js` | Área administrativa (login por e-mail, editor, fluxo editorial, histórico) |
| `supabase/migrations/001_portal.sql` | Banco da área administrativa: tabelas `portal_*`, regras de segurança (RLS) e auditoria |
| `tests/e2e.js` | Teste automático de todas as páginas em computador e celular |
| `docs/projeto-mestre.md` | Especificação original do projeto |

## Endereços das páginas
- Ensino Religioso: `#/ensino-religioso`, `#/ensino-religioso/6` a `/9`, capítulo: `#/ensino-religioso/6/1`
- Progressão vertical: `#/ensino-religioso/progressao` · Planejamento 2027: `#/ensino-religioso/planejamento`
- Filosofia e Sociologia: `#/filosofia/1` a `/3`, capítulo: `#/filosofia/1/4` (mesmo padrão para `sociologia`)
- Outras: `#/atividades`, `#/banco-de-questoes`, `#/formacao-integral`, `#/biblioteca`, `#/fontes`, `#/busca?q=termo`, `#/admin`

## O que falta
1. **Ligar a área administrativa ao banco:** escolher o projeto Supabase (o plano gratuito já tem 2 projetos), rodar `supabase/migrations/001_portal.sql`, colocar a URL e a chave publicável em `assets/config.js`.
2. **Cadastrar o administrador principal:** `insert into portal_admins (email, papel) values ('email@exemplo.com', 'owner');` (o e-mail nunca vai no código).
3. **Liberar o login por link:** no Supabase, Authentication > URL Configuration, adicionar `https://portal-humanidades-one.vercel.app/**` às URLs de redirecionamento.
4. Preencher o planejamento 2027 (os campos do Word vieram em branco), cadastrar questões e recursos da biblioteca.
5. Revisão pedagógica dos textos e conferência das imagens.
