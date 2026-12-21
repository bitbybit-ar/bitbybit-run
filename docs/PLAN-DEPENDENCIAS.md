# Actualización de BitByBit RUN

## Cambios aplicados en el proyecto

- Actualizar Next.js a 16.5.3, React y React DOM a 19.3.1, next-intl a 4.17.4 y Zod a 4.6.7. Revisar las validaciones del login y de resultados con las pruebas de esquemas.
- Migrar de Phaser 3.90.0 a 4.3.0. La pista usa Vector2 para el polígono y las etiquetas se ubican por encima de los rivales. Revisar el [cambio de renderizador de Phaser](https://phaser.io/news/2026/04/migrating-from-phaser-3-to-phaser-4-what-you-need-to-know) ante diferencias visuales.
- Actualizar las dependencias de Nostr, Neon y Drizzle, y las herramientas compatibles. Alinear Node de CI y migraciones con la versión 24 de Vercel.
- Mantener dos excepciones acotadas en package.json. Serwist 9.6.0 fija semver 7.8.5 y recibe el parche 7.8.6. El cargador de Drizzle Kit depende de @esbuild-kit/core-utils 3.3.2 y se prueba con esbuild 0.25.12, la misma versión que usa Drizzle Kit. Retirar cada excepción cuando la dependencia de origen incluya la corrección y volver a generar el lockfile.

## Verificación del 21 de diciembre de 2026

- npm audit --omit=dev pasó de 9 avisos a 0. npm audit pasó de 29 a 0. npm ls --all y npm ci --dry-run aceptaron el árbol final. Drizzle Kit reconoció las cinco tablas sin generar otra migración en una copia aislada.
- Pasaron las pruebas unitarias y las dos pruebas multijugador, ESLint, TypeScript y el build de producción. Vitest avisa sobre la futura carga nativa de su configuración.
- En navegador se completó la demo con 1057 puntos. Se probaron cambio de carril, aceleración, reinicio, penalizaciones, cohetes, ancho de 390 px, cuenta regresiva del anuncio y segunda salida. La prueba detectó una diferencia de una décima entre cronómetro y resultado. Tras corregirla, una pista corta de prueba mostró 6,2 s y 495 puntos tanto en pantalla como en el evento de llegada.
- Se verificaron tres rivales simulados en WebGL y Canvas sin conexión a relays. Se corrigieron las etiquetas superpuestas. En la sesión real de navegador se comprobó el acceso a la pantalla de login con destino de invitación.
- En 127.0.0.1 Next.js normalizaba la reescritura interna a localhost y devolvía una redirección circular. Con skipProxyUrlNormalize se verificó HTTP 200 en la ruta española y un cambio de inglés a español con recarga y conservación de la campaña.

## Próximos lotes

Cada lote se puede evaluar en una rama independiente. Instalar con npm ci, comprobar npm ls, ejecutar las dos auditorías, lint, formato, tipos, pruebas y build. Si hay regresiones, revertir ese lote junto con su lockfile. Evitar volver a versiones vulnerables de producción.

1. **Formato y entorno.** Probar Prettier por separado y revisar solo los cambios de formato. Para dotenv 18 comprobar la precedencia de .env.local, .env y MIGRATE_ENV_FILE con una base descartable. Mantener los tipos de Node en la rama 24 hasta que el entorno de ejecución cambie.
2. **ESLint 10.** eslint-plugin-react 7.37.5 declara compatibilidad hasta ESLint 9. Verificar soporte nuevo o migrar las reglas de React conservando react/no-danger y las de Next. Evitar forzar dependencias incompatibles.
3. **TypeScript 7 y Vitest 5.** Hacer dos entregas. Verificar el soporte del compilador en Next y typescript-eslint, junto con las firmas de Phaser. Antes de cambiar Vitest, migrar la configuración a ESM explícito y validar los alias, el procesamiento de next-intl y el orden serial de integración en una base aislada.
4. **Sass 2 y Framer Motion 15.** Cambiar de a una. Comparar los estilos de ambas variantes de idioma y tema, la pista en vertical y horizontal y el movimiento reducido. Verificar modales, transiciones, podio y controles táctiles.

## Antes de publicar

- Completar el recorrido de invitación en dos dispositivos con firmantes externos. La [prueba local de la v1.1.0](RELEASE-1.1.0.md) ya cubre la reconexión, el abandono y la persistencia de una partida con dos resultados.
- Verificar controles multitáctiles y aceleración simultánea en iOS y Android, instalación de la PWA y segunda apertura de la demo sin red.
- Tras el despliegue y la migración 0005, comprobar los [contadores](ANALITICAS.md) y la conservación del origen al cambiar de idioma.
