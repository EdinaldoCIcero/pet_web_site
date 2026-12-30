# SPEC.md — Landing Page "PET SITE"

## 1. Visão Geral
Landing page moderna, acolhedora, responsiva e interativa para uma loja cuidadora de pets (**banho, tosa, creche e hospedagem**), chamada **PET SITE**.
O grande diferencial é a narrativa visual 2.5D com mascotes (um cachorrinho e um gatinho em estilo 3D/renderizado com fundo transparente) que interagem diretamente com os elementos da interface — sentados ao lado do logo, espiando/apoiados na borda do card e dormindo em cima dele.

## 2. Stack Tecnológica
- **HTML5** semântico (SEO básico, meta tags Open Graph, `aria-label` em botões/links).
- **CSS3** puro (variáveis CSS no `:root`, Flexbox/Grid, animações `@keyframes`, responsividade *mobile-first*).
- **JavaScript** puro (ES6+ — `IntersectionObserver` para animações no scroll, parallax suave com `mousemove`, menu mobile, acordeão do FAQ).
- Sem frameworks ou bibliotecas pesadas. Apenas **Google Fonts** (`Fredoka` para títulos/logo e `Nunito` para textos).

## 3. Estrutura de Pastas Esperada
```text
/
├── index.html
├── style.css
├── script.js
├── SPEC.md
└── assets/
    ├── hero-pets.png        # Cachorrinho sentado + gatinho ao lado (fundo transparente)
    ├── card-dog.png         # Cachorrinho em pé apoiando as patas na borda do card
    ├── card-cat-sleep.png   # Gatinho dormindo esticado em cima do card
    ├── cta-pets.png         # (Opcional) Pets espiando acima do botão/banner final
    └── paw.svg              # Ícone de patinha para elementos flutuantes de fundo