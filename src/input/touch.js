/** Un solo dedo: arrastrar mueve (sin saltar hasta el dedo) y tocar dispara. */
export function bindTouch(el, input) {
  let id = null, x = 0, y = 0;
  el.addEventListener('pointerdown', (e) => {
    if (id !== null) return; // los demás dedos se ignoran
    id = e.pointerId;
    ({ clientX: x, clientY: y } = e);
    el.setPointerCapture?.(id);
    input.touching = true;
    input.source = 'touch';
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    input.drag.x += e.clientX - x;
    input.drag.y += e.clientY - y;
    ({ clientX: x, clientY: y } = e);
  });
  const up = (e) => {
    if (e.pointerId !== id) return;
    id = null;
    input.touching = false;
  };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('lostpointercapture', up);
}
