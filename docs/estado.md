# Estado atual (2026-12-12)

## Objetivo do MVP
Esta landing existe só para **validar o fluxo landing → login em `app.anvello.com.br` → acesso ao módulo de receitas**. Não é a versão final de marketing.

## Pronto
Landing com a **nova identidade** (vidro fosco, foto do consultório, destaque terracota): hero com notebook + celular, como funciona, modelos e Prontos, cálculo de dose, Feed e busca, plantão, privacidade e conta, planos em breve, FAQ, contato, CTA, rodapé; header com hambúrguer no mobile; `/privacidade`, `/termos`, `/404`; Dockerfile + nginx (porta **8080**, healthcheck `/healthz`, não-root). Lint, check e build limpos. Conferido no navegador em 390px, 1100px, 1280px e 1440px, e dentro do container com a CSP real (sem erros no console).

## Necessário para o MVP
- Subir a imagem no Dokploy (chat de infra).
- Confirmar que `https://app.anvello.com.br/entrar` leva ao login e que `/cadastro` abre o cadastro (fluxo com aprovação manual no app).
- Revisão de advogado dos Termos e da Política de Privacidade (publicados, sem CNPJ).
- Cumprir a exclusão após 90 dias sem assinatura ativa (manual, ou criar a rotina no app).

## Pendências
- App com preços e textos legais novos ainda **sem push/deploy** (2026-12-21): publicar a landing só depois.
- **Publicar a landing só com o deploy do app** (teste de 5 dias, fim da aprovação, cartão e bloqueio aguardavam deploy em 2026-12-19); conferir `ASAAS_*` e `WHATSAPP_SUPORTE` em produção.
- Confirmar `WHATSAPP_SUPORTE` configurado em produção no app (sem ele os botões de acelerar aprovação e atualizar plano não aparecem, e a landing os menciona).
- Slogan: parecido com o de um concorrente (MedPres); alternativa sugerida: "Sua receita pronta em segundos, no plantão."
- **Lighthouse** (meta > 95) ainda não medido; o vidro (`backdrop-filter`) e as manchas desfocadas são o ponto a observar em celulares fracos.
- Foto do consultório: o dono confirmar que os termos da ferramenta de IA permitem uso comercial.
- Cor de destaque: terracota `#C2571A` é a escolhida no mockup; alternativas em `docs/decisoes.md`.

## Adiado (fora do MVP)
- Botão "Avisar quando houver novidade": segue desabilitado; só coletar e-mails com decisão do dono.
- E-mail de contato: nenhum exibido por ora.
- Medição de acessos: nenhuma (se quiser, solução sem cookie, e perguntar antes).
- Planos e preços: "Planos em breve" até haver definição.
