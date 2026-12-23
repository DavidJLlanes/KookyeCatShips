// Juego sin conexión. Con red siempre se sirve lo último (un `git pull` basta); sin ella, la copia.
const CACHE = 'kookyecat-ships';
const FILES = [
  "./",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "index.html",
  "manifest.webmanifest",
  "src/app/flow.js",
  "src/app/game.js",
  "src/app/loop.js",
  "src/app/mission.js",
  "src/app/pause.js",
  "src/app/scene.js",
  "src/audio/music/player.js",
  "src/audio/music/tracks.js",
  "src/audio/setup.js",
  "src/audio/sfx.js",
  "src/audio/synth.js",
  "src/config/combat.js",
  "src/config/input.js",
  "src/config/quality.js",
  "src/config/ship.js",
  "src/config/world.js",
  "src/core/bullets.js",
  "src/core/campaign.js",
  "src/core/clock.js",
  "src/core/damage.js",
  "src/core/enemies.js",
  "src/core/firing.js",
  "src/core/hits.js",
  "src/core/homing.js",
  "src/core/intent.js",
  "src/core/movement.js",
  "src/core/pickups.js",
  "src/core/pool.js",
  "src/core/progress.js",
  "src/core/quality.js",
  "src/core/spawner.js",
  "src/enemies/bomber.js",
  "src/enemies/bossCore.js",
  "src/enemies/bossPath.js",
  "src/enemies/bossWing.js",
  "src/enemies/fighter.js",
  "src/enemies/kamikaze.js",
  "src/enemies/patterns.js",
  "src/enemies/registry.js",
  "src/enemies/turret.js",
  "src/fx/particles.js",
  "src/fx/react.js",
  "src/input/gamepad.js",
  "src/input/keyboard.js",
  "src/input/state.js",
  "src/input/touch.js",
  "src/journey/events.js",
  "src/journey/map.js",
  "src/journey/pilots.js",
  "src/journey/upgrades.js",
  "src/levels/index.js",
  "src/levels/m1.js",
  "src/levels/m2.js",
  "src/levels/m3.js",
  "src/levels/m4.js",
  "src/levels/r1.js",
  "src/levels/r2.js",
  "src/levels/waves.js",
  "src/main.js",
  "src/pwa/register.js",
  "src/render/attachments.js",
  "src/render/bossArt.js",
  "src/render/bulletLayer.js",
  "src/render/canvas.js",
  "src/render/companions.js",
  "src/render/enemyArt.js",
  "src/render/entityLayer.js",
  "src/render/paint.js",
  "src/render/shipView.js",
  "src/render/shotArt.js",
  "src/render/stage.js",
  "src/render/starfield.js",
  "src/render/textures.js",
  "src/screens/fleet.js",
  "src/screens/node.js",
  "src/screens/settings.js",
  "src/screens/shop.js",
  "src/ship/art.js",
  "src/ship/artColors.js",
  "src/ship/artHull.js",
  "src/ship/artWing.js",
  "src/ship/state.js",
  "src/storage/save.js",
  "src/story/intro.js",
  "src/story/outro.js",
  "src/story/scenery.js",
  "src/ui/banner.js",
  "src/ui/comic.js",
  "src/ui/hud.js",
  "src/ui/mapView.js",
  "src/ui/padNav.js",
  "src/ui/panel.js",
  "src/ui/title.js",
  "src/weapons/centralCannon.js",
  "src/weapons/drone.js",
  "src/weapons/laser.js",
  "src/weapons/missiles.js",
  "src/weapons/registry.js",
  "src/weapons/spread.js",
  "styles/comic.css",
  "styles/main.css",
  "styles/map.css",
  "styles/polish.css",
  "vendor/pixi.min.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

async function answer(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request.url, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
    if (fresh.ok) cache.put(request, fresh.clone());
    return fresh;
  } catch {
    const saved = await cache.match(request, { ignoreSearch: true });
    return saved || Response.error();
  }
}

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method === 'GET' && request.url.startsWith(self.registration.scope)) e.respondWith(answer(request));
});
