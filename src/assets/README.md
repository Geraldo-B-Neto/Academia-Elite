# Assets

As imagens atuais foram **recortadas da referência visual** (frame de 402px, resolução 1x),
porque o Figma MCP estava indisponível (limite do plano). Para nitidez em telas retina,
substitua pelos exports do Figma em 2x/3x **mantendo os mesmos nomes e proporções**.
A troca é automática (`src/assets/index.js`); a extensão pode ser `.png`, `.jpg`, `.webp`,
`.avif` ou `.svg`.

| Arquivo                                   | Uso                                    | Tamanho no layout |
| ----------------------------------------- | -------------------------------------- | ----------------- |
| `brand/logo`                              | Logo do topo (fundo transparente)      | 158 × 56          |
| `modalities/{musculacao,rpm,funcional,lutas}` | Foto de cada card de modalidade    | 339 × 202         |
| `team/{maicon,kenia,thiago,miller,rafaela,sergio,marcus}` | Recorte PNG transparente. A imagem ocupa a "célula" inteira (201 × 217): o card cinza começa 45px abaixo do topo, 25px da esquerda (coluna esquerda) ou 12px (coluna direita) | 201 × 217 |
| `team/michel`                             | Ainda sem foto no design: o card fica vazio até o arquivo existir | 201 × 217 |
| `plans/elite-{1,2,3}`                     | Foto de cada card de plano             | 130 × 115         |
| `plans/icon-bike`                         | Ícone das modalidades do plano         | 27 × 16           |
| `testimonials/juliana-dias`               | Recorte PNG transparente               | 168 × 212         |
| `gallery/{1,2,3}`                         | Mosaico da galeria                     | 175×230, 192×110, 192×137 |

Textos, links e listas ficam em `src/data/academyData.js`.
