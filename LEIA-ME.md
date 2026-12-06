# Desejado em Cenas (piloto, capítulo 1)

Piloto: capítulo 1 "Deus conosco" de *O Desejado de Todas as Nações* (EGW, ID 1813) em cenas animadas, **100% em SVG** (sem imagens do Gemini), calmo, pouco texto, com link para o trecho exato.
Pasta **separada** do Jesus em Cenas (que já está em produção). Nada daqui vai ao ar até o Paulo dizer "coloca em produção"; o site tem `noindex`.

## Estado (06/12/2026)
- [x] Roteiro (`roteiro.md`) e estratégia (`ESTRATEGIA-SVG.md`)
- [x] **Piloto completo: as 11 cenas do roteiro**, testadas no navegador (prints em vários instantes de cada laço, computador e celular em pé). Sem erros no console
- [x] Som e voz desligados no começo; "Movimento calmo"; dica de toque (mãozinha + "Toque na cena")
- [ ] **Paulo:** ver as cenas e dizer o que ajustar (ritmo, cores, personagens, o que assusta ou agrada)
- [ ] Depois do "coloca em produção": repositório no GitHub + Pages, cartão em `../estudos-biblicos/estudos.json` (+ capa). Até lá, nada publicado

## Como abrir
`ABRIR-OFFLINE.command` da pasta `../` e `http://localhost:8788/desejado-em-cenas/` (ou o cartão no `offline.html`). Abrir o `index.html` direto não funciona (módulos JS precisam de servidor).
Para conferir uma cena: `#3` no fim do endereço abre a cena 3. No console: `DEC.congelar(6)` para no segundo 6 da linha do tempo, `DEC.congelar()` solta, `DEC.info()` mostra duração e nº de poses.

## Como funciona
- `index.html`, `css/cenas.css` (botões, setas e dica iguais aos do Jesus em Cenas), `js/som.js` (cópia do Jesus em Cenas + ambientes `mar`, `chuva`, `deserto`, `noiteMansa`).
- `js/anim.js`: utilidades de SVG e a **linha do tempo**: `linha([[tempo, {alvo: {prop: valor}}, suavização], ...])`. Interpola números, cores `#rrggbb` e textos com números (ex.: `d` de caminho, `stroke-dashoffset`). Props `x y r s sx sy` viram `transform`; `o` = opacidade. Suavização: `seno` (padrão), `mola`, `sai`, `entra`, `lin` e `curva` (passa pelas poses sem parar).
- `js/figuras.js`: personagens em peças com junta (`pessoa`, `jesus`; peças `id.sup` tronco, `id.cab` cabeça, `id.be/bd` braços, `id.be2/bd2` antebraços, `id.pe/pd` pernas, `id.ae/ad` asas, `id.manto`), `vivo()` (respira e dá passos sozinho quando o x muda), ovelha, tenda, flor, ave, nuvem, estrelas, árvore, chama.
- `js/cenas/NN-nome.js`: uma cena por arquivo (`montar(c)` desenha e devolve a linha do tempo); a ordem fica em `js/cenas/index.js`.
- `js/motor.js`: navegação, toque, voz do navegador (mesma escolha do VJ/Jesus em Cenas), som, calmo.

## Decisões (tomadas sozinho, 06/12/2026)
- **Toque e laço:** antes do toque a cena fica na 1ª pose, só com movimento ambiente leve (estrelas, ondas, respiração). O toque toca a linha do tempo (12–14 s, 7 a 13 poses-chave). Cenas de ciclo (2 dia inteiro, 3 ciclo da água, 5 laço de luz) **repetem sem emenda**; as de história param na última pose, com o ambiente vivo, e **um novo toque repete** (esmaece e recomeça).
- **Movimento calmo:** linha do tempo a 65%, ambiente a 30% e mais lento. Liga sozinho se o aparelho pede menos movimento.
- **Palco 1600×1000** com `slice`: no celular em pé aparece só o meio (x 175–1425); o essencial fica nessa faixa.
- **Noite** por véu `multiply` sobre a paisagem (cores do dia + véu azul/laranja), em vez de trocar cada cor.
- **O Pai** aparece só como luz (cenas 5 e 7), sem figura. **Escuridão** só noite e nuvens (cena 6). Jesus: túnica clara, manto terracota, rosto simples e sereno.
- Cena 7: Jesus entrega cetro e coroa (eles somem da mão e aparecem no trono), o manto passa de roxo a simples e Ele desce em luz até a Terra. Cena 8: a luz vira chama de lamparina (minha imagem para "glória velada"). Cena 11 ficou numa só (Eu Sou → caminho → ponte de luz → flores → "Emanuel").
- Legendas com minhas palavras; só a cena 7 cita "Eis aqui venho" (com link).
- Não entrou no `estudos.json` (seria publicar); entrou só no `offline.html` e no `COMO-ABRIR-OFFLINE.txt` locais.

## Regras
- Não mexer no Jesus em Cenas (está no ar). Não versionar o texto do livro nem `_trabalho/`.
- `scripts/baixar_egw.py` baixa o livro (`EGW_BOOK=1813 EGW_LIMITE=14`); o texto fica em `_trabalho/egw/` (fora do git).
- Sem build, sem internet (fora o link do livro), caminhos relativos.
- `PASSAGEM-PARA-OPUS.md`: pedido original deste piloto (já cumprido; guardado como histórico).
