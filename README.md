# pet_web_site
pet_web_site project


---

### 2. Prompts para gerar as imagens no GPT (mesmo estilo em todas!)

Para que o cachorro e o gato pareçam os **mesmos mascotes** em todas as poses, cole esses prompts um de cada vez no GPT. Usei a mesma "assinatura de estilo" no final de todos eles:

#### 1️⃣ `hero-pets.png` (Cachorrinho sentado + gatinho ao lado)
> A cute stylized 3D animated golden-brown puppy sitting happily with its tongue sticking out, next to a cute small orange tabby kitten sitting beside it looking playfully at the puppy. Pixar-style 3D render, soft studio lighting, smooth clay-like fur texture, warm and friendly expression, vibrant colors, full body visible, centered composition, isolated on a pure transparent background (or solid pure white background #FFFFFF), no shadows on the ground, no text.

#### 2️⃣ `card-dog.png` (Cachorrinho em pé apoiando as patas na borda do card)
> A cute stylized 3D animated golden-brown puppy standing on its hind legs in side profile, leaning forward with its front paws raised as if resting them on the edge of a vertical card, looking happily upward and to the right with mouth slightly open. Pixar-style 3D render, soft studio lighting, smooth clay-like fur texture, friendly expression, full body visible, isolated on a pure transparent background (or solid pure white background #FFFFFF), no ground shadows, no text.

#### 3️⃣ `card-cat-sleep.png` (Gatinho dormindo esticado em cima do card)
> A cute stylized 3D animated small orange tabby kitten fast asleep, stretched out comfortably lying flat on its belly with eyes closed, paws tucked gently under its chin and tail curled slightly behind it, seen from a slight side-front view as if resting on top of a flat shelf or card edge. Pixar-style 3D render, soft studio lighting, smooth clay-like fur texture, peaceful cozy expression, full body visible, isolated on a pure transparent background (or solid pure white background #FFFFFF), no shadows, no text.

#### 4️⃣ `cta-pets.png` (Opcional — Pets espiando acima do botão/banner final)
> The cute stylized 3D animated golden-brown puppy and small orange tabby kitten peeking happily over an invisible horizontal edge, showing only their heads and front paws resting on the bottom border, smiling warmly at the viewer. Pixar-style 3D render, soft studio lighting, smooth clay-like fur texture, isolated on a pure transparent background (or solid pure white background #FFFFFF), no text.

---

**Dica rápida:** se o GPT gerar com fundo branco liso em vez de transparente, é só passar rapidinho no *remove.bg* (ou similar) e salvar como `.png` dentro da pasta `assets/` com os nomes exatos do `SPEC.md`. Vai encaixar que é uma beleza!




E sim, ir sessão por sessão é uma ótima estratégia no OpenCode: você revisa o que foi feito antes de avançar, evita bagunça no CSS e ajusta o encaixe dos pets com calma.

Aqui vão os prompts por etapa para você colar no OpenCode na ordem:

Etapa 1 — Estrutura base e placeholders
Leia o SPEC.md e crie apenas a estrutura inicial do projeto: index.html (com meta tags, Google Fonts e esqueleto das seções 0 a 6), style.css (apenas :root com as variáveis da seção 4, reset e prefers-reduced-motion) e a pasta assets/ com SVGs placeholders simples para hero-pets.png, card-dog.png, card-cat-sleep.png, cta-pets.png e paw.svg. Não implemente ainda o JS nem os ajustes finos de posição.

Etapa 2 — Header e Hero (com logo em coração e mascotes)
Com base no SPEC.md, implemente no index.html e no style.css o Header sticky (com menu mobile) e a Seção 1 (Hero). Inclua o logo "PET SITE" dentro de uma moldura orgânica em formato de coração (SVG ou CSS), CTAs e a área de hero-pets.png com animação de flutuação suave (@keyframes float) e responsividade mobile.

Etapa 3 — Card interativo de serviços + mascotes em position: absolute
Implemente a Seção 2 (Sobre & Serviços) seguindo o esboço do SPEC.md: card central em grid 2x2 com position: relative, card-cat-sleep.png repousando no topo da borda, card-dog.png apoiado na lateral esquerda e patinhas (paw.svg) ao fundo. Garanta que no mobile os pets não cubram o texto nem estourem a largura da tela.

Etapa 4 — Diferenciais, depoimentos, FAQ, CTA final e rodapé
Complete o index.html e o style.css com as seções 3 (Diferenciais), 4 (Depoimentos), 5 (FAQ em acordeão), 6 (CTA Final com link de WhatsApp + rodapé) e o botão flutuante de WhatsApp, mantendo a paleta e o border-radius definidos no SPEC.md.

Etapa 5 — Interatividade em JavaScript puro
Crie o script.js com: scroll suave nos links do header, toggle do menu mobile, acordeão do FAQ (uma resposta aberta por vez), IntersectionObserver para scroll reveal e parallax sutil (translate3d) no mousemove para paw.svg e hero-pets.png (desativado em touch/dispositivos com movimento reduzido).

Etapa 6 — Polimento final e troca pelas imagens reais
Revise index.html, style.css e script.js para acessibilidade (aria-label, contraste, foco visível), loading="lazy" nas imagens abaixo da dobra e ajuste fino nos offsets (top/left/right) dos PNGs reais em assets/. Liste qualquer ponto que precise de ajuste visual manual após eu colocar os renders finais.