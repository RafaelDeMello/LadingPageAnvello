// Comportamento mínimo do mockup: troca de cor de destaque, demo de dose e menu.

// --- cor de destaque (mesma derivação do arquivo de design) ---
const root = document.documentElement;
function aplicarAcento(hex) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const rgba = (a) => `rgb(${r} ${g} ${b} / ${a})`;
  const hx = (v) => Math.round(v).toString(16).padStart(2, '0');
  const mix = (k) => '#' + hx(r + (255 - r) * k) + hx(g + (255 - g) * k) + hx(b + (255 - b) * k);
  const s = root.style;
  s.setProperty('--accent', hex);
  s.setProperty('--accent-dark', '#' + hx(r * 0.82) + hx(g * 0.82) + hx(b * 0.82));
  s.setProperty('--accent-tint', rgba(0.1));
  s.setProperty('--accent-glass', rgba(0.1));
  s.setProperty('--accent-shadow', rgba(0.3));
  s.setProperty('--accent-line', rgba(0.45));
  s.setProperty('--accent-soft', mix(0.72));
  s.setProperty('--accent-on-dark', mix(0.45));
}
document.querySelectorAll('[data-accent]').forEach((btn) => {
  btn.addEventListener('click', () => {
    aplicarAcento(btn.dataset.accent);
    document.querySelectorAll('[data-accent]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  });
});

// --- demo de dose (tudo local) ---
const peso = document.getElementById('peso');
const resultado = document.getElementById('resultado');
const memoria = document.getElementById('memoria');
const fmt = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 });
function calcular() {
  const kg = parseFloat(String(peso.value).replace(',', '.'));
  if (!(kg >= 1 && kg <= 150)) {
    resultado.textContent = '—';
    memoria.textContent = 'Informe um peso entre 1 e 150 kg para ver a conta.';
    return;
  }
  const bruta = kg * 10;
  const dose = Math.min(bruta, 500);
  const ml = (dose / 100) * 5;
  resultado.textContent = `${fmt(dose)} mg (${fmt(ml)} mL) a cada 6 horas`;
  memoria.textContent =
    `${fmt(kg)} kg × 10 mg/kg = ${fmt(bruta)} mg` +
    (bruta > 500 ? ' → limitado à dose máxima de 500 mg. ' : ' (abaixo do máximo de 500 mg). ') +
    `${fmt(dose)} mg ÷ 100 mg × 5 mL = ${fmt(ml)} mL.`;
}
peso.addEventListener('input', calcular);
calcular();

// --- menu: fecha ao escolher item ou com Esc ---
const burger = document.getElementById('burger');
burger.addEventListener('click', (e) => { if (e.target.closest('a')) burger.open = false; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') burger.open = false; });

// --- palco do hero: reduz o conjunto notebook + celular para caber na coluna ---
const fit = document.querySelector(".stage-fit");
const stage = fit.firstElementChild;
function ajustarPalco() {
  const disponivel = fit.parentElement.clientWidth;
  const w = stage.offsetWidth, h = stage.offsetHeight;
  const s = Math.min(1, disponivel / w);
  stage.style.transform = "scale(" + s + ")";
  fit.style.width = w * s + "px";
  fit.style.height = h * s + "px";
}
new ResizeObserver(ajustarPalco).observe(fit.parentElement);
window.addEventListener("resize", ajustarPalco);
ajustarPalco();
