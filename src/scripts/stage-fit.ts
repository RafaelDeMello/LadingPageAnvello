// Reduz o palco (notebook + celular) do hero para caber na largura da coluna, mantendo as proporções.
// Só altera a transformação via CSSOM (permitido pela CSP; atributos style="" no HTML não são).

const fit = document.querySelector<HTMLElement>('[data-stage-fit]');
const stage = fit?.querySelector<HTMLElement>('[data-stage]');

if (fit && stage) {
  const ajustar = () => {
    const escala = Math.min(1, fit.clientWidth / stage.offsetWidth);
    stage.style.transform = `scale(${escala})`;
  };
  new ResizeObserver(ajustar).observe(fit);
  ajustar();
}
