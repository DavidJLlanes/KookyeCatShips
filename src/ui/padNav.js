const OVERLAYS = ['title', 'comic', 'panel', 'map', 'paused'];

/** Mueve el foco y pulsa botones de la pantalla abierta con el mando. */
export function createPadNav(doc = document) {
  const buttons = () => {
    const open = OVERLAYS.map((id) => doc.getElementById(id)).find((el) => el && !el.hidden);
    return open ? [...open.querySelectorAll('button')].filter((b) => !b.disabled && !b.hidden) : [];
  };
  return {
    move(dir) {
      const list = buttons();
      if (!list.length) return;
      const i = list.indexOf(doc.activeElement);
      list[(i + dir + list.length) % list.length].focus();
    },
    confirm() {
      const list = buttons();
      (list.includes(doc.activeElement) ? doc.activeElement : list[0])?.click();
    },
  };
}
