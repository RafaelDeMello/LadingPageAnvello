# Mockup — nova identidade da landing

Baseado no pacote "Landing ReceitasAI — nova identidade" (`Landing.dc.html`, `Foto-Hero`, `Foto-Fundo-Mobile`). É só referência visual: o site em produção (`src/`) não foi alterado.

Como ver: `python -I -m http.server 4400 --bind localhost --directory docs/mockups/nova-identidade` e abrir http://localhost:4400 (ou o config `mockup` em `.claude/launch.json`).

## Identidade (do arquivo de design)
- Fundo `#EDF2EF`, texto `#1F2A26` / `#34463F`, verde da marca `#2F6B5A`, destaque (CTAs, pontos, números) **`#C2571A`** por padrão; o arquivo oferece `#B86E12` e `#8A3B5C`. A barra "Destaque" do mockup troca a cor para comparar.
- Barlow 300–700 (título fino + trecho em peso 600), botões e barra em pílula, cartões de vidro fosco (blur 26px), manchas de cor desfocadas ao fundo, foto do consultório no hero e no CTA final.
- Barlow Condensed e Jost (site atual) deixam de ser usadas.

## Diferenças em relação ao arquivo de design (regras do projeto)
- Telas do app dentro dos mockups: removidos **Feed**, **Admin**, "3 novos" e o **assistente de IA** (recursos que não existem; seguiriam como "Em breve"). Ficam Início, Modelos e Cálculos.
- Nome fictício "Dra. Ana" no lugar de um nome próprio.
- Botões "Entrar" e "Começar" apontam para `https://app.anvello.com.br/entrar`.
- Demo de dose com validação 1–150 kg (como no site atual).
- Menu mobile em hambúrguer à esquerda, logo ao centro e "Começar" à direita (como já está no site).

## Pontos a decidir antes de portar para o Astro
- Cor de destaque (terracota do arquivo vs. verde da marca).
- Contraste: branco sobre `#C2571A` ≈ 4,5:1 (no limite do AA); conferir também `#B86E12`.
- Desempenho: `backdrop-filter` e manchas com `blur` são pesados em celulares fracos; medir Lighthouse depois de portar.
- A foto do pacote tem 1904×826 (110 KB), maior que a copiada do app (1800×781); definir qual fica.
