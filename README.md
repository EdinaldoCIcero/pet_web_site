# PET SITE — Landing Page

Landing page responsiva e interativa para uma loja cuidadora de pets (**banho, tosa, creche/daycare, hospedagem e passeios**), construída com **HTML5, CSS3 e JavaScript puro**.

O projeto nasceu a partir de um rascunho em papel e usa uma abordagem **2.5D** com mascotes em estilo 3D interagindo com o layout (logo em formato de coração, mascotes encaixados no card de serviços, patinhas flutuantes e animações leves no scroll/mouse).

## Funcionalidades e Seções
- **Header sticky** com navegação por âncoras e menu mobile.
- **Hero Section** com logo/título **PET SITE**, CTAs e mascotes em flutuação suave.
- **Card interativo de serviços** (grid 2x2) com posicionamento absoluto dos mascotes no desktop e adaptação responsiva no mobile.
- **Diferenciais, Prova Social (depoimentos) e FAQ** em acordeão.
- **CTA Final & Rodapé** com link direto para WhatsApp e botão flutuante.
- **Interatividade em JS puro:** scroll reveal (`IntersectionObserver`), parallax sutil no `mousemove` (desativado em touch / `prefers-reduced-motion`) e acordeão.

## Stack
- HTML5 semântico
- CSS3 puro (variáveis em `:root`, Flexbox/Grid, `@keyframes`)
- JavaScript ES6+ (sem frameworks)
- Google Fonts (`Fredoka` e `Nunito`)

## Estrutura de Pastas
```text
/
├── index.html
├── style.css
├── script.js
├── SPEC.md
├── README.md
└── assets/
    ├── hero-pets.png
    ├── card-dog.png
    ├── card-cat-sleep.png
    ├── cta-pets.png
    └── paw.svg

----