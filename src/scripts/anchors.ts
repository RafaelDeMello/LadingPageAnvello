// Rolagem suave até a seção sem alterar a URL (sem hash e sem history.pushState).
// Sem JS, os links continuam funcionando como âncoras normais.

const normalize = (path: string) =>
  path.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');

const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const GAP = 24; // respiro entre o menu fixo e o conteúdo da seção

// Alinha o conteúdo da seção (não a borda dela, que tem padding grande) logo abaixo do menu.
function scrollToSection(target: HTMLElement, behavior: ScrollBehavior) {
  const content = target.querySelector<HTMLElement>(':scope > div:last-child') ?? target;
  const header = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
  const top = content.getBoundingClientRect().top + window.scrollY - header - GAP;
  window.scrollTo({ top, behavior });
}

const sectionFromHash = (hash: string) =>
  hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
  if (!link || link.target === '_blank') return;

  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || !url.hash) return;
  if (normalize(url.pathname) !== normalize(location.pathname)) return;

  const target = sectionFromHash(url.hash);
  if (!target) return;

  event.preventDefault();
  if (menu) menu.open = false;

  scrollToSection(target, reducedMotion.matches ? 'auto' : 'smooth');

  // Sem o salto nativo da âncora, o foco precisa ser movido à mão para o teclado seguir dali.
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
});

// Chegando de outra página com /#secao, o salto nativo para na borda da seção: realinha após carregar.
window.addEventListener('load', () => {
  const target = sectionFromHash(location.hash);
  // setTimeout: roda depois do salto do próprio navegador; instant: ignora o scroll-behavior suave.
  if (target) setTimeout(() => scrollToSection(target, 'instant'), 100);
});
