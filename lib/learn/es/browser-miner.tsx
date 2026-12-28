import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "browser-miner",
  name: "Minería en el navegador",
  category: "scams",
  updated: "2026-12-28",
  status: "draft",
  headline: "Tu batería está a salvo",
  reveal: "Este anuncio era una simulación. No pusimos tu equipo a minar.",
  hook: "Si una página te dice que ya minaste el 99 % de un bloque, ¿qué está midiendo?",
  title: "¿Podés minar bitcoin desde el navegador?",
  description:
    "Qué hacen los mineros de Bitcoin, por qué una barra al 99 % puede engañarte y cómo actuar si una página usa tu equipo sin permiso.",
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
        falta uno. Con la minería de Bitcoin, ¿cómo sabrías cuánto te falta?
      </p>
      <p>
        Los mineros agrupan transacciones en un bloque. Ahí pueden quedar juntos
        el pago de tu café y el envío de dinero de otra persona a un amigo. Para
        sumar ese bloque al historial de Bitcoin, los mineros cambian un dato
        del bloque y repiten un cálculo hasta que el resultado cumple una regla
        de la red.
      </p>
      <p>
        Imaginá que tirás cinco dados y para ganar necesitás que todos muestren
        un seis. Cuatro salen con el seis para arriba y el último cae en dos.
        ¡Casi! Pero la regla del juego es que en cada turno tenés que tirar los
        cinco dados de nuevo.{" "}
        <strong>
          Haber estado tan cerca no te da ninguna ventaja en la próxima tirada.
        </strong>
      </p>
      <p>
        Con la minería pasa algo parecido. Podrías acertar en el próximo intento
        o seguir probando durante años.{" "}
        <strong>
          No hay una barra que te diga cuánto falta para encontrar un bloque.
        </strong>
      </p>
      <h2>¿Quién cobra la recompensa?</h2>
      <p>
        Cuando un minero encuentra un resultado válido, comparte el bloque.
        Otras computadoras de la red comprueban que cumpla las reglas. Si el
        bloque queda en el historial de Bitcoin, el minero recibe los nuevos
        bitcoins de ese bloque y las comisiones de las transacciones que
        incluyó.
      </p>
      <p>
        Tu navegador puede hacer esos cálculos. El problema es que competís con
        equipos especializados, conocidos como <strong>ASIC</strong>, que hacen
        muchísimos más intentos por segundo.{" "}
        <strong>
          Con una compu común, las chances de encontrar un bloque por tu cuenta
          son ínfimas.
        </strong>
      </p>
      <h2>¿Y por qué se encendió el ventilador?</h2>
      <p>
        Una página puede usar tu equipo para minar otra criptomoneda y mandar la
        recompensa a la billetera de quien controla el sitio. Si lo hace sin tu
        permiso, se llama <strong>cryptojacking</strong>. Puede pasar con solo
        abrir una página, incluso sin instalar nada.
      </p>
      <p>
        El ruido del ventilador por sí solo no alcanza para saber si eso pasó.
        Una videollamada también puede hacer que tu compu trabaje más.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            Si la compu se pone lenta al abrir una página sospechosa, cerrá la
            pestaña.
          </strong>{" "}
          Fijate si vuelve a funcionar como antes. Si sigue lenta, actualizá el
          navegador y el sistema operativo y hacé un análisis con tu antivirus.
        </p>
      </aside>
    </>
  ),
  links: [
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
