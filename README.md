# KookyeCat Ships

Matamarcianos vertical para móviles. JavaScript con módulos ES y PixiJS (copiado en `vendor/`), sin compilación.

## En local

    npm start     # http://localhost:8000
    npm test      # pruebas con node, sin instalar nada

## Controles

- Móvil: un dedo arrastra y dispara; al levantarlo, cámara lenta.
- Mando Xbox: joystick o cruceta, A dispara, Y disparo automático, Menú pausa.
- Teclado: flechas o WASD, espacio, Esc.

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/config/` | Valores y equilibrio |
| `src/core/` | Reglas puras, sin DOM |
| `src/ship/`, `src/weapons/` | Nave y un archivo por arma |
| `src/enemies/`, `src/levels/` | Un archivo por enemigo y la misión como datos |
| `src/fx/`, `src/audio/`, `src/story/` | Efectos, sonido y viñetas |
| `src/journey/`, `src/screens/` | Mapa, taller, pilotos y encuentros como datos; sus ventanas |
| `src/storage/` | Progreso guardado en el dispositivo |
| `src/pwa/`, `sw.js` | Instalación y juego sin conexión. Si añades un archivo: `npm run precache` |
| `src/input/` | Dedo, mando y teclado |
| `src/render/` | Dibujo con PixiJS |
| `src/app/` | Montaje: partida, escena, bucle y pausa |
| `src/ui/` | Marcadores |

Ningún archivo pasa de 100 líneas (hay una prueba). Plan en `FASES.md`.

## Despliegue

    cd /var/www/djl.com.es
    sudo git clone https://github.com/DavidJLlanes/KookyeCatShips.git naves
    # actualizar:
    cd /var/www/djl.com.es/naves && sudo git pull

Con Apache basta el `.htaccess` incluido. Con nginx, dentro del `server` del dominio:

    location ~ /\.git { deny all; }
    location ~ ^/naves/tests/ { deny all; }
