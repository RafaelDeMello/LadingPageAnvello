// Movimento da página. Sem JS (ou com "reduzir movimento") tudo fica visível e parado: só o que está
// abaixo da tela é escondido, e apenas aqui. Estilos via CSSOM (permitido pela CSP).

const STEP = 140; // ms entre itens do mesmo grupo

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  reveal();
  scrollEffects();
  mouseParallax();
}

// Entrada em sequência ao rolar: colunas vêm dos lados, itens de grade com zoom.
function reveal() {
  const targets: HTMLElement[] = [];

  document.querySelectorAll<HTMLElement>('main section > div:last-child').forEach((wrapper) => {
    // O hero tem a própria entrada (CSS), feita ao carregar.
    if (wrapper.closest('[aria-labelledby="hero-titulo"]')) return;

    const columns = wrapper.classList.contains('flex-wrap') && wrapper.children.length === 2;
    const items = [...wrapper.children].flatMap((child, i) => {
      if (child.matches('ul, ol, .grid')) {
        return [...child.children].map((item) => ({ item: item as HTMLElement, dir: 'zoom' }));
      }
      const dir = columns ? (i === 0 ? 'left' : 'right') : 'up';
      return [{ item: child as HTMLElement, dir }];
    });

    items.forEach(({ item, dir }, i) => {
      if (item.getBoundingClientRect().top < window.innerHeight) return;
      item.style.transitionDelay = `${Math.min(i, 5) * STEP}ms`;
      item.dataset.dir = dir;
      item.dataset.reveal = '';
      targets.push(item);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.dataset.reveal = 'in';
        observer.unobserve(el);
        // Depois de entrar, o atraso não deve valer para o efeito de passar o mouse.
        el.addEventListener('transitionend', () => (el.style.transitionDelay = ''), { once: true });
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  targets.forEach((el) => observer.observe(el));
}

// Barra de progresso no topo e paralaxe da foto do hero.
function scrollEffects() {
  const bar = document.querySelector<HTMLElement>('[data-progress]');
  const photo = document.querySelector<HTMLElement>('[data-parallax]');
  let queued = false;

  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    // `scale` cobre a borda que o deslocamento deixaria à mostra.
    if (photo && window.scrollY < window.innerHeight * 1.5) {
      photo.style.translate = `0 ${window.scrollY * 0.22}px`;
      photo.style.scale = `${1.06 + window.scrollY * 0.0001}`;
    }
  };
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  update();
}

// Notebook e celular acompanham o ponteiro de leve (só onde há mouse).
function mouseParallax() {
  const box = document.querySelector<HTMLElement>('[data-stage-fit]');
  const area = box?.closest('section');
  if (!box || !area || !window.matchMedia('(hover: hover)').matches) return;

  area.addEventListener('pointermove', (event) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    box.style.translate = `${x * 28}px ${y * 18}px`;
  });
  area.addEventListener('pointerleave', () => (box.style.translate = ''));
}
