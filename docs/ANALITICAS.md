# Analíticas de BitByBit RUN

## Cómo leer los datos nuevos

La migración 0005 agrega game_counters. El flujo de GitHub aplica migraciones al llegar a main. El endpoint solo escribe con VERCEL_ENV=production. Después del despliegue, comprobar que la primera visita de prueba genera una respuesta 204 y que incrementa el contador esperado. La consulta se ejecuta en la consola SQL privada de Neon.

```sql
SELECT day, locale, device, event, sum(total) AS cantidad
FROM game_counters
WHERE source = 'awesome-bitcoin-culture'
  AND day >= (now() AT TIME ZONE 'UTC')::date - 29
GROUP BY day, locale, device, event
ORDER BY day DESC, locale, device, event;
```

Para comparar el origen de la mención con el resto desde la activación, usar los siguientes totales.

```sql
SELECT source,
  sum(total) FILTER (WHERE event='visit') AS entradas,
  sum(total) FILTER (WHERE event='language_change') AS cambios_idioma,
  sum(total) FILTER (WHERE event='demo_start') AS demos,
  sum(total) FILTER (WHERE event='demo_finish') AS metas_demo,
  sum(total) FILTER (WHERE event='demo_repeat') AS repiten_demo,
  sum(total) FILTER (WHERE event='login_success') AS accesos,
  sum(total) FILTER (WHERE event='race_start') AS compiten
FROM game_counters GROUP BY source;
```

- Cada hito se cuenta una vez por sesión de pestaña mediante sessionStorage. El día es el del evento en UTC. La atribución conserva el primer origen, el idioma inicial y el ancho inicial (small por debajo de 768 px, large en adelante). Una misma sesión puede jugar ambos modos. No sumar los modos para estimar visitantes únicos. Los eventos pueden caer en días distintos.
- demo_repeat requiere haber terminado una demo. ad_shown, ad_closed y ad_clicked describen la pausa ficticia. gotcha incluye cualquier visita a la explicación. Los clics solos no demuestran aprendizaje.
- login_attempt y login_success incluyen reconexiones por firma. practice_start distingue la práctica. race_start y race_finish son hitos de participantes individuales en multijugador.
- Por cada sala observada en la pestaña, el anfitrión cuenta room_created al ocupar un carril, room_started al entrar en juego con rivales y un tramo de espera hasta observar al segundo participante (rival_under_30s, rival_30_119s o rival_120s_plus). room_joined cuenta invitados que ocuparon carril. Una sala sin tiempo observado puede haber quedado sin rival o perdido conexión. Reabrir una partida en otra pestaña puede duplicar la observación.
- La tabla solo guarda contadores agregados. El identificador de sala se usa localmente para evitar duplicados. La petición omite cookies y limita el referente al origen. El limitador usa IP temporalmente en memoria. El alojamiento puede generar sus propios registros. Se respeta Do Not Track. Sin almacenamiento, sin conexión o ante fallas puede haber subregistro. No hay reintentos ni eventos por posición. Los datos del cliente son orientativos y no intervienen en premios ni en el ranking.
