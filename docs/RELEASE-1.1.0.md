# BitByBit RUN v1.1.0

Actualización técnica del 21 de diciembre de 2026. Incluye detección de idioma, [analíticas agregadas](ANALITICAS.md), [dependencias actualizadas](PLAN-DEPENDENCIAS.md) y correcciones del multijugador. Conserva el login Nostr y el anuncio educativo de la demo. La renovación visual queda para otra entrega.

## Pruebas locales

- Con Node 24, ejecutar `npm ci`, `npm run test:unit` y `npm run test:multiplayer`. Las pruebas multijugador usan un relay WebSocket en 127.0.0.1, identidades descartables y PostgreSQL en memoria. Aplican las migraciones desde cero.
- Luna y Sol iniciaron sesiones independientes mediante NIP-98. Compartieron salida, intercambiaron posiciones y coincidieron en la clasificación. Los dos envíos del mismo resultado generaron una partida, dos filas de resultados y una victoria. PGlite ejecuta las consultas en una sola conexión. Queda fuera de esta prueba la concurrencia entre conexiones independientes en Neon.
- Otra prueba recreó el cliente de Sol durante la carrera. Luna recibió su nueva posición y pudo terminar después de que Sol abandonara.
- En una página temporal del navegador se ejecutaron dos instancias de Phaser con una pista acortada a 2200 unidades. Cada cliente recibió 66 posiciones del rival y ambos informaron Luna 791 y Sol 616. La prueba de navegador cubrió la carrera. El login y la escritura del ranking se probaron por separado en los handlers.
- Verificar también `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run build`, `npm ls --all` y ambas variantes de `npm audit` con y sin `--omit=dev`.

## Procedimiento de publicación

1. En una base de prueba descartable ejecutar la suite de integración de Neon. Verificar el destino antes de correrla porque vacía tablas. Repetir la invitación entre dos dispositivos con firmantes externos y comprobar reconexión, controles táctiles y PWA sin conexión.
2. Revisar CI y el [changelog](../CHANGELOG.md). Al integrar en main, comprobar el flujo Migrate DB y la existencia de `game_counters` tras la migración 0005.
3. Verificar el despliegue de Vercel, los enlaces en español e inglés, la demo y el incremento de los contadores en producción. Confirmar la fecha del changelog y etiquetar el commit verificado como `v1.1.0`.
4. Si hay una regresión, restaurar el despliegue anterior y conservar la tabla aditiva de contadores. Comprobar que el login y el ranking sigan funcionando.
