import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "browser-miner",
  name: "Minería en el navegador",
  category: "scams",
  updated: "2026-12-28",
  status: "approved",
  headline: "Tu batería está a salvo",
  reveal: "Este anuncio era una simulación. No pusimos tu equipo a minar.",
  hook: "Si una página te dice que ya minaste el 99 % de un bloque, ¿qué está midiendo?",
  title: "¿Podés minar bitcoin desde el navegador?",
  description:
    "Cómo funciona la minería de Bitcoin, qué es el cryptojacking y qué hacer si un anuncio te pide que descargues un programa para cobrar.",
  intro:
    "Estás por cerrar la compu cuando ves un anuncio que dice «Miná BTC con tu navegador». Tocás «Activar minería» y, mientras preparás unos mates, empieza a sonar el ventilador. Cuando volvés, la página te muestra esto.",
  content: (
    <>
      <figure className={styles.inbox}>
        <figcaption>Anuncio ficticio</figcaption>
        <blockquote>
          Bloque minado al 99 %
          <progress
            aria-label="Progreso que muestra el anuncio"
            value={99}
            max={100}
            style={{
              display: "block",
              width: "100%",
              accentColor: "var(--color-primary)",
            }}
          />
          ¡No cierres esta pestaña! Estás a punto de cobrar.
        </blockquote>
      </figure>
      <p>¿La dejarías abierta un minuto más?</p>
      <h2>¿Qué significa ese 99 %?</h2>
      <p>
        Si descargás un archivo de 100 megas y ya recibiste 99, sabés que te
        falta uno. ¿Cómo sabrías cuánto te falta para minar un bloque?
      </p>
      <p>
        Imaginá que enviás bitcoin desde una plataforma de intercambio a tu
        propia billetera a través de la red principal de Bitcoin. Un minero
        puede agrupar esa transferencia con otras en un bloque. Para agregarlo
        al historial de Bitcoin, cambia un dato del bloque y repite un cálculo
        hasta que el resultado cumple una regla de la red.
      </p>
      <p>
        Es como tirar cinco dados y necesitar que todos muestren un seis. Cuatro
        salen con el seis para arriba y el último cae en dos. ¡Casi! Pero en
        cada turno tenés que tirar los cinco dados de nuevo.{" "}
        <strong>
          Haber estado tan cerca no te da ninguna ventaja en la próxima tirada.
        </strong>
      </p>
      <p>
        Podrías acertar en el próximo intento o seguir probando durante años.{" "}
        <strong>
          Ese 99 % no te dice cuánto falta para encontrar un bloque.
        </strong>
      </p>
      <h2>¿Quién cobra la recompensa?</h2>
      <p>
        Cuando un minero encuentra un resultado válido, comparte el bloque.
        Otras computadoras verifican que cumpla las reglas. Si el bloque queda
        en el historial de Bitcoin, el minero recibe los nuevos bitcoins y las
        comisiones de las transacciones que incluyó.
      </p>
      <p>
        Tu navegador puede hacer esos cálculos, pero compite con equipos
        especializados llamados <strong>ASIC</strong> que hacen muchísimos más
        intentos por segundo.{" "}
        <strong>
          Con una compu común, las chances de encontrar un bloque por tu cuenta
          son ínfimas.
        </strong>
      </p>
      <h2>¿Qué arriesgás si dejás la pestaña abierta?</h2>
      <p>
        Una página puede usar tu compu para minar otra criptomoneda y quedarse
        con la recompensa. Vos pagás la electricidad. Si lo hace sin tu permiso,
        se llama <strong>cryptojacking</strong>. Puede pasar aunque no instales
        nada.
      </p>
      <p>
        El ruido del ventilador por sí solo no demuestra que estén usando tu
        equipo para minar. Si la compu se pone lenta al abrir una página
        sospechosa, cerrá la pestaña.
      </p>
      <h2>«Descargá el programa para cobrar»</h2>
      <p>
        Para que te cueste cerrar la pestaña, el anuncio te hace creer que solo
        te falta instalar un programa para cobrar.{" "}
        <strong>
          No descargues el programa ni desactives el antivirus para instalarlo.
        </strong>
      </p>
      <p>
        El archivo podría contener <strong>malware</strong>, un programa
        malicioso capaz de robar contraseñas o alterar lo que copiás y pegás.
      </p>
      <p>
        Imaginá que lo instalás y unos días después hacés la transferencia del
        ejemplo. Copiás la dirección de tu billetera. Cuando la pegás en la
        plataforma, aparece la del atacante. Si confirmás el envío, los fondos
        van a esa otra dirección.{" "}
        <strong>
          Antes de confirmar, compará la dirección completa con la que muestra
          tu billetera.
        </strong>
      </p>
      <aside className={styles.note}>
        <p>
          <strong>Si solo descargaste el archivo,</strong> eliminalo sin
          abrirlo.
        </p>
        <p>
          <strong>Si ya lo abriste,</strong> evitá iniciar sesión o mover fondos
          desde esa compu. Hacé un análisis completo con tu antivirus
          actualizado. Desde otro dispositivo de confianza, cambiá las
          contraseñas que pudieron quedar expuestas.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "FTC",
      title: "Cómo detectar y eliminar programas maliciosos",
      lang: "ES",
      illustration: "/ads/cloud-seed.png",
      url: "https://consumidor.ftc.gov/articulos/como-protegerse-contra-los-programas-maliciosos-y-como-detectarlos-y-eliminarlos",
    },
    {
      site: "ESET · WeLiveSecurity",
      title: "Cómo Mekotio cambiaba la dirección de Bitcoin al copiar y pegar",
      lang: "ES",
      illustration: "/ads/double-btc.png",
      url: "https://www.welivesecurity.com/la-es/2020/07/14/mekotio-troyano-bancario-dirigido-principalmente-chile-tambien-busca-criptomonedas/",
    },
    {
      site: "We Are Bitcoin",
      title: "Qué hacen los mineros de Bitcoin",
      lang: "ES",
      illustration: "/learn/wallet.webp",
      url: "https://www.wearebitcoin.org/es/learn/bitcoin-miners",
    },
    {
      site: "Mapping Bitcoin",
      title: "Qué es un ASIC y por qué se usa para minar",
      lang: "ES",
      illustration: "/ads/mining-rig.png",
      url: "https://mappingbitcoin.com/es/wiki/glossary/asic",
    },
    {
      site: "Bitcoin.org",
      title: "Cómo funciona la minería de Bitcoin",
      lang: "ES",
      illustration: "/learn/history.webp",
      url: "https://bitcoin.org/es/faq#:~:text=%C2%BFC%C3%B3mo%20funciona%20la%20miner%C3%ADa%20bitcoin%3F",
    },
    {
      site: "ESET",
      title: "Cómo reconocer la minería sin permiso",
      lang: "ES",
      illustration: "/ads/browser-miner.png",
      url: "https://www.eset.com/es/caracteristicas/criptomineria-perjudicial/",
    },
    {
      site: "FTC",
      title: "Cómo proteger tus dispositivos del cryptojacking",
      lang: "ES",
      url: "https://consumidor.ftc.gov/como-proteger-tus-dispositivos-del-secuestro-para-minar-cripto-monedas",
    },
  ],
} satisfies Article;
