/* ============================================================
   PET SITE — script.js
   Interações da landing page (JavaScript puro, sem dependências):
   1. Scroll suave nos links internos (header, CTAs, footer e logo)
   2. Toggle do menu mobile (<button> com aria-expanded/aria-label)
   3. Acordeão do FAQ (uma resposta aberta por vez)
   4. Scroll reveal com IntersectionObserver
   5. Parallax sutil com translate3d (via CSS vars) no mousemove
      para paw.svg e hero-pets.png — desativado em touch e em
      dispositivos com "movimento reduzido".
   ============================================================ */

(() => {
  'use strict';

  /* ============================================================
     HELPERS
     ============================================================ */
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Dispositivos com mouse/trackpad (hover + ponteiro preciso).
  // Em telas touch (celular/tablet) essa media query não casa.
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const desktopQuery = window.matchMedia('(min-width: 881px)');

  // Compatibilidade com Safari antigo (addListener em vez de addEventListener)
  const onMediaChange = (mediaQuery, handler) => {
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handler);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handler);
    }
  };

  const safeInit = (label, init) => {
    try {
      init();
    } catch (error) {
      console.error(`[PET SITE] Falha ao iniciar ${label}:`, error);
    }
  };

  const header = document.querySelector('.header');

  /* ============================================================
     2. MENU MOBILE (botão com aria-expanded + classe no header)
     ============================================================ */
  const menuButton = document.getElementById('menu-toggle');
  const nav = document.getElementById('menu-principal');

  const MENU_LABEL_OPEN = 'Abrir menu de navegação';
  const MENU_LABEL_CLOSE = 'Fechar menu de navegação';

  const isMenuOpen = () => Boolean(header && header.classList.contains('is-menu-open'));

  const setMenuOpen = (open) => {
    if (!menuButton || !header) return;
    header.classList.toggle('is-menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? MENU_LABEL_CLOSE : MENU_LABEL_OPEN);
  };

  const closeMenu = () => {
    if (isMenuOpen()) setMenuOpen(false);
  };

  const initMobileMenu = () => {
    if (!menuButton || !header) return;

    // Garante estado inicial consistente com o HTML
    setMenuOpen(false);

    menuButton.addEventListener('click', () => {
      setMenuOpen(!isMenuOpen());
    });

    // Fecha ao clicar fora do menu/botão
    document.addEventListener('click', (event) => {
      if (!isMenuOpen()) return;
      const target = event.target;
      if (nav && nav.contains(target)) return;
      if (menuButton.contains(target)) return;
      closeMenu();
    });

    // Fecha com Esc e devolve o foco ao botão do menu
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !isMenuOpen()) return;
      closeMenu();
      menuButton.focus({ preventScroll: true });
    });

    // Se a tela virar desktop com o menu aberto, fecha
    onMediaChange(desktopQuery, (event) => {
      if (event.matches) closeMenu();
    });
  };

  /* ============================================================
     1. SCROLL SUAVE NOS LINKS INTERNOS
     ============================================================ */
  const getScrollOffset = () => {
    // Altura real do header sticky + respiro (mesmo valor do
    // scroll-padding-top do CSS: --header-height + --space-md)
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    return headerHeight + 20;
  };

  const focusTarget = (target) => {
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    }
    target.focus({ preventScroll: true });
  };

  const scrollToTarget = (target) => {
    // O header (#topo) é sticky: o topo da página é sempre 0
    const isTop = target === header || target.id === 'topo';
    const top = isTop
      ? 0
      : Math.max(0, target.getBoundingClientRect().top + window.scrollY - getScrollOffset());

    window.scrollTo({
      top,
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
    });
  };

  const initSmoothScroll = () => {
    document.addEventListener('click', (event) => {
      // Respeita cliques modificados (nova aba, download etc.)
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link = event.target.closest('a[href]');
      if (!link) return;

      const href = link.getAttribute('href');
      // Ignora links externos, placeholders ("#") e âncoras vazias
      if (!href || href.length < 2 || href.charAt(0) !== '#') return;
      if (link.target && link.target !== '_self') return;

      let id = href.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch (error) {
        /* mantém o id como está se a decodificação falhar */
      }

      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      event.preventDefault();

      // Sempre fecha o menu mobile antes de navegar
      closeMenu();
      scrollToTarget(target);

      // Atualiza a URL sem provocar o salto nativo do navegador
      if (window.history && typeof window.history.pushState === 'function') {
        try {
          window.history.pushState(null, '', href);
        } catch (error) {
          /* alguns ambientes (ex.: file://) bloqueiam pushState */
        }
      }

      // Move o foco para a seção de destino (leitores de tela/teclado)
      focusTarget(target);
    });
  };

  /* ============================================================
     3. ACORDEÃO DO FAQ — uma resposta aberta por vez
     O HTML já usa <details name="faq">, que é exclusivo em
     navegadores modernos. O JS garante o mesmo comportamento
     em navegadores sem suporte ao atributo name.
     ============================================================ */
  const initFaq = () => {
    const faqItems = Array.from(document.querySelectorAll('.faq__item'));
    if (!faqItems.length) return;

    faqItems.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!item.open) return;
        faqItems.forEach((other) => {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
  };

  /* ============================================================
     4. SCROLL REVEAL COM INTERSECTIONOBSERVER
     Os elementos marcados com [data-reveal] no HTML começam
     ocultos pelo CSS (apenas com JS ativo e sem movimento
     reduzido) e recebem .is-visible ao entrar na viewport.
     ============================================================ */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  let revealObserver = null;

  const revealAll = () => {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    revealItems.forEach((item) => item.classList.add('is-visible'));
  };

  const initScrollReveal = () => {
    if (!revealItems.length) return;

    if (reducedMotion.matches || typeof IntersectionObserver === 'undefined') {
      revealAll();
      return;
    }

    // Escalona elementos irmãos (ex.: cards de uma mesma lista)
    revealItems.forEach((item) => {
      const parent = item.parentElement;
      if (!parent) return;
      const group = Array.from(parent.children).filter((child) =>
        child.hasAttribute('data-reveal')
      );
      const index = Math.max(0, group.indexOf(item));
      item.style.setProperty('--reveal-delay', `${Math.min(index, 6) * 80}ms`);
    });

    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px',
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    // Se o usuário ativar "movimento reduzido" com a página aberta,
    // mostra tudo imediatamente (nada fica preso invisível).
    onMediaChange(reducedMotion, (event) => {
      if (event.matches) revealAll();
    });
  };

  /* ============================================================
     5. PARALLAX SUTIL COM translate3d
     O deslocamento é gravado nas CSS vars --parallax-x / --parallax-y
     de cada elemento; o @keyframes float do style.css aplica essas
     vars dentro de translate3d(...) junto com a flutuação. Assim o
     parallax soma com a animação de flutuação sem sobrescrevê-la.
     ============================================================ */
  const PARALLAX_EASE = 0.08; // suavização do movimento (0 a 1)
  const PARALLAX_EPSILON = 0.05; // px — abaixo disso considera parado

  const parallaxTargets = [];

  const heroPets = document.querySelector('.hero__pets');
  if (heroPets) {
    parallaxTargets.push({
      el: heroPets,
      strength: 16, // deslocamento máximo em px (bem sutil)
      depth: 1,
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
    });
  }

  // Todas as patinhas (paw.svg) recebem profundidades diferentes
  // para criar uma sensação leve de camadas.
  const pawDepths = [0.55, 0.9, 0.7, 1, 0.6, 0.85, 0.75];
  document.querySelectorAll('.paw').forEach((paw, index) => {
    parallaxTargets.push({
      el: paw,
      strength: 9,
      depth: pawDepths[index % pawDepths.length],
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
    });
  });

  let parallaxEnabled = false;
  let parallaxFrame = 0;
  let viewportWidth = window.innerWidth;
  let viewportHeight = window.innerHeight;

  const renderParallax = () => {
    parallaxFrame = 0;
    let stillMoving = false;

    parallaxTargets.forEach((target) => {
      target.currentX += (target.targetX - target.currentX) * PARALLAX_EASE;
      target.currentY += (target.targetY - target.currentY) * PARALLAX_EASE;

      if (Math.abs(target.targetX - target.currentX) < PARALLAX_EPSILON) {
        target.currentX = target.targetX;
      }
      if (Math.abs(target.targetY - target.currentY) < PARALLAX_EPSILON) {
        target.currentY = target.targetY;
      }
      if (target.currentX !== target.targetX || target.currentY !== target.targetY) {
        stillMoving = true;
      }

      target.el.style.setProperty('--parallax-x', `${target.currentX.toFixed(2)}px`);
      target.el.style.setProperty('--parallax-y', `${target.currentY.toFixed(2)}px`);
    });

    if (stillMoving) {
      parallaxFrame = window.requestAnimationFrame(renderParallax);
    }
  };

  const scheduleParallax = () => {
    if (!parallaxFrame) {
      parallaxFrame = window.requestAnimationFrame(renderParallax);
    }
  };

  const handleParallaxMove = (event) => {
    if (!parallaxEnabled) return;

    // Posição do mouse normalizada de -1 a 1 em relação ao centro da tela
    const normalizedX = (event.clientX - viewportWidth / 2) / (viewportWidth / 2);
    const normalizedY = (event.clientY - viewportHeight / 2) / (viewportHeight / 2);

    parallaxTargets.forEach((target) => {
      target.targetX = normalizedX * target.strength * target.depth;
      target.targetY = normalizedY * target.strength * target.depth;
    });

    scheduleParallax();
  };

  // Mouse saiu da janela / perdeu o foco: volta suavemente ao centro
  const returnParallaxToCenter = () => {
    if (!parallaxEnabled) return;
    parallaxTargets.forEach((target) => {
      target.targetX = 0;
      target.targetY = 0;
    });
    scheduleParallax();
  };

  const handleParallaxResize = () => {
    viewportWidth = window.innerWidth;
    viewportHeight = window.innerHeight;
  };

  const resetParallax = () => {
    if (parallaxFrame) {
      window.cancelAnimationFrame(parallaxFrame);
      parallaxFrame = 0;
    }
    parallaxTargets.forEach((target) => {
      target.targetX = 0;
      target.targetY = 0;
      target.currentX = 0;
      target.currentY = 0;
      target.el.style.removeProperty('--parallax-x');
      target.el.style.removeProperty('--parallax-y');
    });
  };

  const setParallaxEnabled = (enabled) => {
    if (enabled === parallaxEnabled) return;
    parallaxEnabled = enabled;

    if (enabled) {
      viewportWidth = window.innerWidth;
      viewportHeight = window.innerHeight;
      window.addEventListener('mousemove', handleParallaxMove, { passive: true });
      window.addEventListener('resize', handleParallaxResize, { passive: true });
      window.addEventListener('blur', returnParallaxToCenter);
      document.documentElement.addEventListener('mouseleave', returnParallaxToCenter);
    } else {
      window.removeEventListener('mousemove', handleParallaxMove);
      window.removeEventListener('resize', handleParallaxResize);
      window.removeEventListener('blur', returnParallaxToCenter);
      document.documentElement.removeEventListener('mouseleave', returnParallaxToCenter);
      resetParallax();
    }
  };

  const updateParallaxAvailability = () => {
    // Ativo somente com mouse/trackpad E sem preferência por movimento reduzido
    setParallaxEnabled(finePointer.matches && !reducedMotion.matches);
  };

  const initParallax = () => {
    if (!parallaxTargets.length) return;

    updateParallaxAvailability();
    onMediaChange(finePointer, updateParallaxAvailability);
    onMediaChange(reducedMotion, updateParallaxAvailability);
  };

  /* ============================================================
     INICIALIZAÇÃO
     ============================================================ */
  safeInit('menu mobile', initMobileMenu);
  safeInit('scroll suave', initSmoothScroll);
  safeInit('FAQ', initFaq);

  safeInit('scroll reveal', () => {
    try {
      initScrollReveal();
    } catch (error) {
      // Nunca deixa conteúdo preso invisível se o observer falhar
      revealAll();
      throw error;
    }
  });

  safeInit('parallax', initParallax);
})();
