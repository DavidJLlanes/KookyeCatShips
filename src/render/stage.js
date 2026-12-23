import { Application, Container, Graphics } from '../../vendor/pixi.min.mjs';
import { WORLD_W, MIN_H, MAX_H } from '../config/world.js';
import { LEVELS } from '../config/quality.js';

/** Crea el lienzo y ajusta el mundo a la pantalla, centrado y sin deformar. */
export async function createStage(host) {
  const app = new Application();
  const dpr = (level) => Math.min(window.devicePixelRatio || 1, LEVELS[level].dpr);
  await app.init({ background: '#04060f', antialias: false, autoDensity: true, resolution: dpr(0),
    preference: 'webgl', autoStart: false, width: host.clientWidth, height: host.clientHeight });
  host.appendChild(app.canvas);
  const world = new Container();
  const mask = new Graphics();
  app.stage.addChild(world, mask);
  world.mask = mask;
  const view = { app, world, scale: 1, height: MIN_H, level: 0 };

  view.resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    app.renderer.resize(w, h, dpr(view.level));
    view.height = Math.max(MIN_H, Math.min(MAX_H, WORLD_W * h / w));
    view.scale = Math.min(w / WORLD_W, h / view.height);
    world.scale.set(view.scale);
    world.position.set((w - WORLD_W * view.scale) / 2, (h - view.height * view.scale) / 2);
    mask.clear().rect(world.x, world.y, WORLD_W * view.scale, view.height * view.scale).fill('#fff');
  };
  view.resize();
  return view;
}
