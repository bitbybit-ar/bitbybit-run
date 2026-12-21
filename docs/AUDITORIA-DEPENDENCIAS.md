# Auditoría de dependencias · 21 de diciembre de 2026

**Informe histórico previo a la actualización.** El [plan y resultado posterior](PLAN-DEPENDENCIAS.md) registra las correcciones y las pruebas.

Base 0075ac1. Se revisaron package-lock.json y los resultados del registro npm con npm audit, npm audit --omit=dev y npm outdated --package-lock-only. Las versiones y la clasificación corresponden a esa consulta. Los avisos por paquete incluyen dependencias transitivas y no demuestran explotación en la aplicación.

| Alcance               | Crítica | Alta | Moderada | Total |
| --------------------- | ------: | ---: | -------: | ----: |
| Producción            |       1 |    6 |        2 |     9 |
| Incluyendo desarrollo |       3 |   11 |       15 |    29 |

## Orden de trabajo recomendado

1. **Next.js**. Validar 16.5.3 junto con su plugin ESLint. La aplicación usa ImageResponse en iconos y tarjetas sociales. Revisar el [aviso sobre next/og](https://github.com/advisories/GHSA-vcvr-r3jv-pc5j). Probar build, imágenes, rutas bilingües, login, proxy y PWA. Revisar las versiones transitivas en el nuevo lockfile.
2. **Herramientas**. Resolver los avisos críticos de Vite y cross-spawn en la cadena de desarrollo, verificando Vitest, Serwist y CI. Revisar la corrección de Drizzle Kit por separado porque npm propone retroceder a 0.18.1. Evitar npm audit fix --force.
3. **Zod**. Planificar la migración de 3 a 4 en una entrega propia y probar los esquemas Nostr, login y resultados, incluidos casos inválidos. Revisar el [aviso de validación](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5).
4. Repetir ambas auditorías tras cada lote. Tratar Phaser 4 como proyecto separado con pruebas de carrera, audio y controles táctiles. Mantener React y React DOM sincronizados.

## Paquetes señalados en producción

- baseline-browser-mapping (moderate)
- immutable (high)
- nanoid (high)
- next (critical)
- postcss (high)
- semver (moderate)
- sharp (high)
- source-map-js (high)
- zod (high)

## Dependencias directas con versiones disponibles

La columna compatible usa los rangos actuales del manifiesto. Una versión admitida por el rango todavía requiere pruebas.

| Paquete                          | Instalada | Compatible | Última  |
| -------------------------------- | --------- | ---------- | ------- |
| @neondatabase/serverless         | 1.1.0     | 1.2.2      | 1.2.2   |
| @next/eslint-plugin-next         | 16.2.7    | 16.5.3     | 16.5.3  |
| @noble/hashes                    | 2.2.0     | 2.5.1      | 2.5.1   |
| @noble/secp256k1                 | 3.1.0     | 3.3.0      | 3.3.0   |
| @scure/base                      | 2.2.0     | 2.5.1      | 2.5.1   |
| @serwist/turbopack               | 9.5.11    | 9.6.0      | 9.6.0   |
| @types/node                      | 20.19.41  | 20.19.43   | 26.6.12 |
| @types/react                     | 19.2.16   | 19.3.4     | 19.3.4  |
| @types/react-dom                 | 19.2.3    | 19.3.0     | 19.3.0  |
| @typescript-eslint/eslint-plugin | 8.60.1    | 8.77.0     | 8.77.0  |
| @typescript-eslint/parser        | 8.60.1    | 8.77.0     | 8.77.0  |
| dotenv                           | 17.4.2    | 17.4.2     | 18.0.10 |
| drizzle-kit                      | 0.31.10   | 0.31.11    | 0.31.11 |
| drizzle-orm                      | 0.45.2    | 0.45.4     | 0.45.4  |
| esbuild                          | 0.28.1    | 0.28.2     | 0.28.2  |
| eslint                           | 9.39.4    | 9.39.5     | 10.17.0 |
| eslint-config-prettier           | 10.1.8    | 10.2.0     | 10.2.0  |
| framer-motion                    | 12.40.0   | 12.43.0    | 15.0.3  |
| jose                             | 6.2.3     | 6.3.1      | 6.3.1   |
| next                             | 16.2.7    | 16.5.3     | 16.5.3  |
| next-intl                        | 4.13.0    | 4.17.4     | 4.17.4  |
| nostr-tools                      | 2.23.5    | 2.26.1     | 2.26.1  |
| phaser                           | 3.90.0    | 3.90.0     | 4.3.0   |
| prettier                         | 3.8.3     | 3.10.3     | 3.10.3  |
| react                            | 19.2.4    | 19.2.4     | 19.3.1  |
| react-dom                        | 19.2.4    | 19.2.4     | 19.3.1  |
| sass                             | 1.100.0   | 1.109.0    | 2.2.0   |
| serwist                          | 9.5.11    | 9.6.0      | 9.6.0   |
| tsx                              | 4.22.4    | 4.23.16    | 4.23.16 |
| typescript                       | 5.9.3     | 5.9.3      | 7.1.2   |
| vitest                           | 4.1.8     | 4.1.12     | 5.1.2   |
| zod                              | 3.25.76   | 3.25.76    | 4.6.7   |
