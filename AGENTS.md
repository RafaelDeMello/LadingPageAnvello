# AGENTS.md

Landing estática da **Anvello** (produto: **ReceitasAI**) em https://anvello.com.br.
O app vive em outro repositório (`app.anvello.com.br`); aqui só há links para ele.

## Stack
Astro (estático) + Tailwind v4 · pnpm · Node 22 · nginx (não-root, porta **8080**).

## Comandos
`pnpm dev` · `pnpm build` · `pnpm preview` · `pnpm lint` · `pnpm check`

## Regras
- **Todo texto** fica em `src/content/site.ts`. Componentes só renderizam.
- Preços só os definidos pelo dono: teste **gratuito de 15 dias** (conta a partir do clique em começar) e plano **Básico R$ 19,90/mês**. Planos com IA: "Em breve", sem preço. O que não existe no app aparece com selo "Em breve" (`Badge`) ou não aparece; conferir o app antes de prometer.
- Contato público: WhatsApp em `WHATSAPP_URL` (seção `#contato`). Os botões de suporte do app são só para quem está logado.
- Entrar → `https://app.anvello.com.br/entrar` (`APP_URL`); Começar → `https://app.anvello.com.br/cadastro` (`APP_SIGNUP_URL`), sempre com o aviso de que o acesso é liberado após aprovação.
- Privacidade: sem analytics, sem cookies, sem coleta de dados, sem CDN externa (fontes em `public/fonts`).
  Perguntar antes de coletar qualquer dado ou medir acessos.
- CSP estrita (`script-src 'self'; style-src 'self'`): **não usar `style=""`, `<style>` ou scripts inline**; use classes Tailwind.
- Exemplos nos mockups: fictícios e genéricos. Nunca dados de paciente.
- Não criar `.github/` (deploy é do chat de infra / Dokploy).
- Não commitar sem pedido; entregar mensagem em Conventional Commits.

## Visual
Identidade atual: vidro fosco + destaque terracota (tokens em `src/styles/global.css`, `@theme`). Só Barlow. Efeitos de vidro via `.glass`/`.pane`/`.glass-dark`; manchas de cor via `Blob`. Mudanças de estilo por script só via CSSOM (`el.style`).

Decisões e estado: `docs/decisoes.md`, `docs/estado.md`. Referências visuais: `docs/mockups/nova-identidade/` (atual) e `docs/referencia/landing/` (anterior, histórico).
