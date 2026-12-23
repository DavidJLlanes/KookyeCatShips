# Fases del proyecto (6)

## Fase 1. Prototipo de vuelo (superada: 59 fps con carga en el iPhone)
- Estructura de carpetas y pruebas.
- Motor: PixiJS, paso fijo, medidor de fps, calidad automática.
- Nave inicial, control con un dedo y mando de Xbox, disparo y fondo en movimiento.
- Lista cuando: vuela a 60 fps en tu móvil con la pantalla llena y el manejo te gusta.

## Fase 2. Combate (hecha, pendiente de probar; incluye la viñeta 1)
- Varios tipos de enemigo, armas y proyectiles; colisiones, daño, explosiones y sonido.
- Mejoras de fuego visibles en la nave.
- Lista cuando: una partida de 2 minutos es divertida.

## Fase 3. Primera etapa (hecha, pendiente de probar; incluye guardado local)
- Cómic de introducción al empezar y cómic al terminar cada etapa.
- Varias misiones y un jefe por partes.
- Lista cuando: se puede jugar de principio a fin.

## Fase 4. El viaje (hecha, pendiente de probar)
- Mapa con elección de rutas, taller, flota y progreso guardado.
- Lista cuando: el progreso se conserva entre sesiones.

## Fase 5. Acabado premium (hecha, pendiente de probar)
- Menús, transiciones, música, instalación en el móvil y juego sin conexión.
- Lista cuando: se siente un juego terminado.

## Fase 6. Más contenido (hecha, pendiente de probar)
- 3 etapas (18 misiones), 3 jefes, 4 enemigos nuevos, plasma, 4 pilotos nuevos y su historia.
- Para añadir otra etapa: misiones en `src/levels/`, una entrada en `src/journey/stages.js`
  y sus viñetas en `src/story/stages.js`.

## Despliegue (cuando la fase 1 esté en el repositorio)
La carpeta `naves` no hace falta crearla: la crea `git clone`.

    cd /var/www/djl.com.es
    sudo git clone https://github.com/DavidJLlanes/KookyeCatShips.git naves

Para actualizar:

    cd /var/www/djl.com.es/naves && sudo git pull
