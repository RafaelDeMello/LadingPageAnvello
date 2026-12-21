# Decisões

## Identidade visual (nova, 2026-12-10)
Fonte: pacote "Landing ReceitasAI — nova identidade" (Claude Design). Mockup de referência em `docs/mockups/nova-identidade/` (fora da imagem Docker). Substitui o visual creme/Jost/Barlow Condensed do protótipo anterior.

- **Look:** vidro fosco (`.glass`, `.pane`, `.nav-glass`, `.glass-dark` em `src/styles/global.css`), botões e barra em pílula, manchas de cor desfocadas atrás dos painéis (`Blob.astro`), foto do consultório no hero e no CTA final.
- **Cores:** fundo `#EDF2EF`, texto `#1F2A26`/`#34463F`, verde da marca `#2F6B5A`, destaque (CTAs, números, pontos) **terracota `#C2571A`** (texto em `#9F4715`). Tokens em `@theme`. O arquivo de design oferece também `#B86E12` e `#8A3B5C`; trocar o destaque é editar `--color-accent*`.
- **Contraste:** branco sobre `#C2571A` ≈ 4,5:1 (no limite do AA); texto de destaque usa `#9F4715`.
- **Fontes:** só Barlow 300–700 (subset latin), de `/fonts`. Barlow Condensed, Jost e Barlow 800 foram removidas.
- **Títulos:** primeira linha fina (300) e segunda em negrito (`Heading.astro`; o texto é montado em `light`/`bold`/`accent` em `site.ts`).
- **Logo:** marca em "A" de traço (`M4 21 12 3l8 18`) + "NVELLO" + "ReceitasAI" (a partir de 1000px). Favicon com a mesma marca.
- **Header:** pílula fixa (`position: fixed`) sobre o hero; mobile = hambúrguer à esquerda, logo ao centro e "Começar" à direita; 1200px+ = logo, links e botões (9 links). Os links seguem a ordem das seções da página.
- **Hero:** notebook em destaque e celular menor ao lado. O palco tem tamanho de desenho fixo e `src/scripts/stage-fit.ts` reduz a escala para caber na coluna (a caixa tem proporção fixa via CSS, sem salto de layout). Abaixo de 1000px só o celular, grande. O palco é `inert` (decorativo, sem foco).
- **Telas dos mockups:** sem Feed, Admin nem assistente de IA (recursos que não existem); nome fictício "Dra. Ana".
- **Foto:** `public/imagens/consultorio.jpg` (1904×826, gerada por IA pelo dono; uso aprovado para o topo do site e a imagem de compartilhamento). Pendência do dono, registrada no app: conferir os termos da ferramenta para uso comercial.
- **Imagem OG:** `public/og.jpg` (1200×630, ~59 KB), foto + título; fontes do sistema, trocar por arte final se quiser. (PNG ficou com 725 KB.)
- **Safari < 18:** o build remove o prefixo `-webkit-backdrop-filter` das regras próprias; nesses navegadores o vidro fica translúcido sem desfoque. Aceito por ora.
- **Mobile:** as seções usam `overflow-x: clip`; sem isso as manchas de cor criavam rolagem horizontal e o header fixo saía da tela.

## Conteúdo e produto
- **Nome:** produto "ReceitasAI", marca "Anvello".
- **Planos:** sem valores nem trial. Bloco "Planos em breve" com botão desabilitado; sem e-mail de contato por ora.
- **Cálculo de dose:** demo interativa 100% no navegador, com medicamento fictício ("Medicamento exemplo"). Sem rede, sem storage. Resultado inicial renderizado no servidor.
- **Botões:** "Entrar" → `https://app.anvello.com.br/entrar`; "Começar" (header, hero e CTA final) → `https://app.anvello.com.br/cadastro`. O cadastro do app é aprovado manualmente, então o hero e o CTA final avisam: "Cadastro para médicos. O acesso é liberado após aprovação." (textos em `site.ts`).

## Texto de 2026-12-12
Base: `receitasai-landing-page.md` (do dono), conferido no código do app.

- **Ordem:** hero, como funciona, modelos e Prontos, cálculo de dose, Feed e busca, plantão, privacidade e conta, planos, FAQ, contato, CTA.
- **Teste de 15 dias** anunciado no botão do hero e do CTA final (o header mantém só "Começar"). Sem a palavra "grátis" e sem preços (o plano de R$ 20 fica fora até haver definição).
- **Sem "exportar":** o app não exporta; o cartão virou "Copie e cole no seu prontuário".
- **IA:** sem cartão no plantão; só o FAQ diz que está em desenvolvimento e não faz parte do app.
- **Feed** existe no app, então voltou às telas do hero; assistente de IA segue fora.
- **Contato:** WhatsApp do dono, (55) 99647-1089, público na seção `#contato` e no rodapé; a política de privacidade menciona o link.

## Planos (decisão do dono, 2026-12-12)
Três cards: teste gratuito de 15 dias (explica a contagem), Básico R$ 19,90/mês (o que existe hoje; limites do app: 100 modelos e 50 cálculos; botão "Assinar" leva ao cadastro; sem WhatsApp nos textos de assinatura) e Planos com IA ("Em breve", sem preço). Substitui "sem preços / sem grátis". O app hoje **não bloqueia** ninguém quando o teste vence (situação é informativa); a landing não promete bloqueio nem continuidade.

## Termos de Uso
`/termos` repete o texto dos Termos do app (`identity/core/termos.ts`, versão 2026-11-24), sem o aviso de rascunho, com o WhatsApp do dono no link de suporte. Ao mudar lá, mudar aqui. Falta revisão de advogado. 

## Política de Privacidade
`/privacidade` publicada em 2026-12-12 com texto aprovado pelo dono, cobrindo site e app: Anvello (Santa Rosa/RS, sem CNPJ/CPF por ora), contato só por WhatsApp, hospedagem Hostinger, exclusão após 90 dias sem assinatura ativa. **O app não apaga automaticamente**: a exclusão é manual até existir a rotina. Falta revisão de advogado.

## Mais verde (pedido do dono, 2026-12-12)
Fundo `#E8F0EB` (o do app), manchas antes pêssego agora menta (`--color-accent-soft` `#CFE3D6`), cartões de destaque com tom verde, seção escura e rodapé esverdeados (`#17241F`/`#0F1915`). Terracota segue em botões, números e pontos.

## Alinhamento ao app (2026-12-19)
Decisão do dono: seguir o código do app. Teste de 5 dias sem cartão, bloqueio ao fim, R$ 24,90/mês (cartão pelo Asaas ou Pix), sem aprovação manual (confirmar e-mail), cadastro com UF e cidade (CRM opcional), recuperação de senha por e-mail. Termos repetem o texto novo do app; a Privacidade cita Asaas e Resend. Substitui o que este arquivo dizia sobre 15 dias, R$ 19,90 e aprovação. **No momento da mudança, parte disso ainda aguardava deploy no app.** A exclusão após 90 dias (política do dono) não existe no código.

## Movimento (inspirado na iAble, 2026-12-19)
Entrada ao carregar no hero e no menu, entrada em sequência ao rolar, manchas e celular flutuando, cartões e botões sobem no hover. CSS + IntersectionObserver, sem biblioteca; desligado com "reduzir movimento". Reforçado a pedido do dono: entradas laterais e com zoom, paralaxe da foto na rolagem e do notebook com o mouse, barra de progresso, brilho nos botões e ponto pulsando nos rótulos.

## Preços e textos legais (2026-12-21)
Segue o app: mensal R$ 14,99 e anual R$ 119,88 à vista (preços de lançamento). O card anual mostra "R$ 9,99 por mês" (119,88 ÷ 12). `/termos` e `/privacidade` são gerados do código do app (versão 2026-12-20) para `src/content/legal.ts`; a guarda de dados segue o app (enquanto a conta existir; exclusão em até 30 dias após o pedido), sem a regra dos 90 dias. A privacidade do app não tem o parágrafo sobre registros do servidor da landing. Publicar só depois do deploy do app.

## Técnicas
- **CSP estrita:** `inlineStylesheets: 'never'` e `assetsInlineLimit: 0`; nada de `style=""`, `<style>` ou script inline no HTML. Ajustes de estilo por script usam CSSOM (`el.style`), que a CSP permite.
- **URLs:** `build.format: 'file'` (`/privacidade` → `privacidade.html`, resolvido no nginx com `try_files`).
- **TypeScript 6** (o `astro check` ainda não suporta TS 7).
- **Sitemap/robots:** estáticos em `public/`.
- **Âncoras sem hash:** `src/scripts/anchors.ts` (externo) intercepta links `/#secao` da própria página, alinha o **conteúdo** da seção 24px abaixo do menu fixo (instantâneo com `prefers-reduced-motion`; também ao chegar com `/#secao` de outra página), move o foco para a seção e fecha o menu mobile. Sem `history.pushState`: o "voltar" sai do site. Vindo de outra página (ex.: `/privacidade`), o link navega normalmente e o hash aparece. Sem JS, os links funcionam como âncoras comuns.
