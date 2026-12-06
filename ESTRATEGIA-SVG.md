# Estratégia de animação em SVG (para o piloto do Desejado)

**Em vez de "quadros", camadas e peças com movimento por código.** Pose-chave = um estado (posição/rotação/escala/opacidade/cor das peças). Entre uma pose e a outra o navegador interpola, então 6 poses-chave dão movimento contínuo a 60 quadros por segundo.

1. **Cenário em camadas** (céu, montanhas, mar, chão, primeiro plano) com deslocamento lento diferente em cada uma (paralaxe suave).
2. **Personagens em peças** (cabeça, tronco, braços, pernas, manto) com ponto de giro nas juntas: caminhar, acenar, levantar a mão = girar peças. Estilo plano, poucas cores (não igualar o Gemini).
3. **Elementos naturais por código:** ondas (caminhos que ondulam), nuvens, chuva, estrelas, raios de luz com gradiente, partículas, chama (caminhos que "respiram"), flores que brotam (escala de 0 a 1).
4. **Linha do tempo por cena:** laço de 8–14 s; cada cena é um arquivo `.js` com `montar()` (cria o SVG) e uma lista de poses-chave com tempos e suavização.
5. **Toque:** como no Jesus em Cenas, um toque dispara a ação da cena; antes dela, só movimento ambiente leve. Dica de toque = mãozinha + "Toque na cena". Opção "Movimento calmo" (reduz tudo).
6. **Verificação:** eu abro no navegador do app, tiro prints em vários instantes do laço e corrijo sozinho.
7. **Leve:** SVG puro, sem imagens, sem build; funciona offline.

**Teste primeiro:** cenas 2 (natureza) e 8 (luz que se recolhe), porque mostram natureza e luz (onde SVG vai bem) e uma peça simples; depois, uma com personagem (10). Só então o resto.
