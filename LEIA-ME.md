# Desejado em Cenas (piloto, capítulo 1)

Piloto: capítulo 1 "Deus conosco" de *O Desejado de Todas as Nações* (EGW, ID 1813) em cenas animadas, **100% em SVG** (sem imagens do Gemini), calmo, pouco texto, com link para o trecho exato.
Pasta **separada** do Jesus em Cenas.
**Em produção desde 06/12/2026** ("coloca em produção" dado pelo Paulo): https://paulorltenorio.github.io/desejado-em-cenas/ — repo `PauloRLTenorio/desejado-em-cenas` (`main`, Pages), **sem `noindex`**, cartão no hub `estudos-biblicos` (logo após o Jesus em Cenas; capa `capas/desejado-em-cenas.jpg`, print da cena 11).

## Estado (06/12/2026)
- [x] Roteiro (`roteiro.md`) e estratégia (`ESTRATEGIA-SVG.md`)
- [x] **Piloto completo: as 11 cenas do roteiro**, testadas no navegador (prints em vários instantes de cada laço, computador e celular em pé). Sem erros no console
- [x] Som e voz desligados no começo; "Movimento calmo"; dica de toque (mãozinha + "Toque na cena")
- [x] Publicado (repo + Pages + cartão no hub), conferido no ar
- [x] **Som refeito (06/12/2026, pedido dele: "vento o tempo todo"):** cada cena tem seu ambiente, suave e variado, sem vento contínuo (ver "Sons" abaixo). Publicado
- [ ] **Paulo:** ouvir e dizer o que ajustar. Visual melhor: ver "Qualidade do visual" (não mexer sem ele pedir)

## Como abrir
`ABRIR-OFFLINE.command` da pasta `../` e `http://localhost:8788/desejado-em-cenas/` (ou o cartão no `offline.html`). Abrir o `index.html` direto não funciona (módulos JS precisam de servidor).
Para conferir uma cena: `#3` no fim do endereço abre a cena 3. No console: `DEC.congelar(6)` para no segundo 6 da linha do tempo, `DEC.congelar()` solta, `DEC.info()` mostra duração e nº de poses.

## Como funciona
- `index.html`, `css/cenas.css` (botões, setas e dica iguais aos do Jesus em Cenas), `js/som.js` (cópia do Jesus em Cenas + ambientes `mar`, `chuva`, `deserto`, `noiteMansa`).
- `js/anim.js`: utilidades de SVG e a **linha do tempo**: `linha([[tempo, {alvo: {prop: valor}}, suavização], ...])`. Interpola números, cores `#rrggbb` e textos com números (ex.: `d` de caminho, `stroke-dashoffset`). Props `x y r s sx sy` viram `transform`; `o` = opacidade. Suavização: `seno` (padrão), `mola`, `sai`, `entra`, `lin` e `curva` (passa pelas poses sem parar).
- `js/figuras.js`: personagens em peças com junta (`pessoa`, `jesus`; peças `id.sup` tronco, `id.cab` cabeça, `id.be/bd` braços, `id.be2/bd2` antebraços, `id.pe/pd` pernas, `id.ae/ad` asas, `id.manto`), `vivo()` (respira e dá passos sozinho quando o x muda), ovelha, tenda, flor, ave, nuvem, estrelas, árvore, chama.
- `js/cenas/NN-nome.js`: uma cena por arquivo (`montar(c)` desenha e devolve a linha do tempo); a ordem fica em `js/cenas/index.js`.
- `js/motor.js`: navegação, toque, voz do navegador (mesma escolha do VJ/Jesus em Cenas), som, calmo.

## Sons (`js/som.js`, um ambiente por cena)
Nada soa igual o tempo todo: ondas e brisa vêm e vão em intervalos sorteados, acordes longos mudam devagar, sininhos (escala pentatônica), pássaros, grilos e estalinhos de fogueira em horas sorteadas; cada ambiente entra devagar (2,5 s).
1 estrelas (acordes + sininhos) · 2 mar (ondas + pássaros) · 3 chuva (riacho + gotinhas) · 4 anjos (grilos + acordes quentes) · 5 louvor (acordes alegres + sininhos) · 6 noite (grilos + acordes + brisa rara) · 7 céu (acordes + sininhos) · 8 lamparina (grilos + acordes) · 9 deserto (brisa + fogo) · 10 acampamento (fogueira + grilos) · 11 amanhecer (pássaros + acordes).
Volume medido no navegador: média ~0,005 (RMS), picos ~0,03 nas ondas. Para conferir: ligar o Som e `DEC.nivel()` no console.

## Decisões (tomadas sozinho, 06/12/2026)
- **Toque e laço:** antes do toque a cena fica na 1ª pose, só com movimento ambiente leve (estrelas, ondas, respiração). O toque toca a linha do tempo (12–14 s, 7 a 13 poses-chave). Cenas de ciclo (2 dia inteiro, 3 ciclo da água, 5 laço de luz) **repetem sem emenda**; as de história param na última pose, com o ambiente vivo, e **um novo toque repete** (esmaece e recomeça).
- **Movimento calmo:** linha do tempo a 65%, ambiente a 30% e mais lento. Liga sozinho se o aparelho pede menos movimento.
- **Palco 1600×1000** com `slice`: no celular em pé aparece só o meio (x 175–1425); o essencial fica nessa faixa.
- **Noite** por véu `multiply` sobre a paisagem (cores do dia + véu azul/laranja), em vez de trocar cada cor.
- **O Pai** aparece só como luz (cenas 5 e 7), sem figura. **Escuridão** só noite e nuvens (cena 6). Jesus: túnica clara, manto terracota, rosto simples e sereno.
- Cena 7: Jesus entrega cetro e coroa (eles somem da mão e aparecem no trono), o manto passa de roxo a simples e Ele desce em luz até a Terra. Cena 8: a luz vira chama de lamparina (minha imagem para "glória velada"). Cena 11 ficou numa só (Eu Sou → caminho → ponte de luz → flores → "Emanuel").
- Legendas com minhas palavras; só a cena 7 cita "Eis aqui venho" (com link).
- Também está no `offline.html` e no `COMO-ABRIR-OFFLINE.txt` locais.
- Para rodar no navegador do app: `.claude/launch.json` (porta 8791; fora do git).

## Qualidade do visual (conversa de 06/12/2026)
SVG = desenho vetorial feito por código (formas e cores, sem pixels): leve, nítido em qualquer tela, anima peça por peça, mas fica no estilo "chapado". Caminhos para melhorar, se ele pedir: (1) SVG mais detalhado (sombras, texturas, mais camadas, rostos e mãos melhores); (2) misto: fundos pintados do Gemini + personagens em SVG animado; (3) personagens do Gemini cortados em peças (cabeça, braços) e animados como os de SVG; (4) vídeo de IA. Eu não gero imagens pintadas (não tenho gerador de imagens), só desenho por código.

## Regras
- Não mexer no Jesus em Cenas (está no ar). Não versionar o texto do livro nem `_trabalho/`.
- `scripts/baixar_egw.py` baixa o livro (`EGW_BOOK=1813 EGW_LIMITE=14`); o texto fica em `_trabalho/egw/` (fora do git).
- Sem build, sem internet (fora o link do livro), caminhos relativos.
- `PASSAGEM-PARA-OPUS.md`: pedido original deste piloto (já cumprido; guardado como histórico).
