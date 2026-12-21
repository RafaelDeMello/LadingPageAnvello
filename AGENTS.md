# AGENTS.md

Landing estática da **Anvello** (produto: **ReceitasAI**) em https://anvello.com.br.
O app vive em outro repositório (`app.anvello.com.br`); aqui só há links para ele.

## Stack
Astro (estático) + Tailwind v4 · pnpm · Node 22 · nginx (não-root, porta **8080**).

## Comandos
`pnpm dev` · `pnpm build` · `pnpm preview` · `pnpm lint` · `pnpm check`

## Regras
- **Todo texto** fica em `src/content/site.ts`. Componentes só renderizam.
- **A landing segue o código do app** (`ProjectsReceitasAi`; decisão do dono). Hoje: teste **gratuito de 5 dias** sem informar cartão, bloqueio depois até assinar, planos de lançamento **mensal R$ 14,99** e **anual R$ 119,88** (cartão ou Pix; o card anual mostra R$ 9,99/mês), sem aprovação manual (confirmar o e-mail libera). Planos com IA: "Em breve", sem preço. O que não existe no app aparece com selo "Em breve" (`Badge`) ou não aparece; conferir o app antes de prometer.
- Contato público: WhatsApp em `WHATSAPP_URL` (seção `#contato`). Os botões de suporte do app são só para quem está logado.
- Entrar → `https://app.anvello.com.br/entrar` (`APP_URL`); Começar → `https://app.anvello.com.br/cadastro` (`APP_SIGNUP_URL`), com o aviso de que é preciso confirmar o e-mail.
- Privacidade: sem analytics, sem cookies, sem coleta de dados, sem CDN externa (fontes em `public/fonts`).
  Perguntar antes de coletar qualquer dado ou medir acessos.
- CSP estrita (`script-src 'self'; style-src 'self'`): **não usar `style=""`, `<style>` ou scripts inline**; use classes Tailwind.
- Exemplos nos mockups: fictícios e genéricos. Nunca dados de paciente.
- Não criar `.github/` (deploy é do chat de infra / Dokploy).
- Não commitar sem pedido; entregar mensagem em Conventional Commits.

Termos e Privacidade vêm do app (`src/content/legal.ts`, gerado; não editar à mão).

## Visual
Movimento: `src/scripts/motion.ts` + bloco "Movimento" em `global.css`; tudo dentro de `prefers-reduced-motion: no-preference` e visível sem JS.
Identidade atual: vidro fosco + destaque terracota (tokens em `src/styles/global.css`, `@theme`). Só Barlow. Efeitos de vidro via `.glass`/`.pane`/`.glass-dark`; manchas de cor via `Blob`. Mudanças de estilo por script só via CSSOM (`el.style`).

Decisões e estado: `docs/decisoes.md`, `docs/estado.md`. Referências visuais: `docs/mockups/nova-identidade/` (atual) e `docs/referencia/landing/` (anterior, histórico).
