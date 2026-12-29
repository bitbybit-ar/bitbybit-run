import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "sat-faucet",
  name: "La trampa de los sats gratis",
  category: "scams",
  updated: "2026-12-28",
  status: "approved",
  headline: "Te ahorramos 4.586 clics",
  reveal:
    "Este anuncio era una simulación. En una estafa de tareas, primero te piden clics. Después te piden plata.",
  hook: "¿Por qué un estafador te pagaría por la primera tarea?",
  title: "Sats gratis por hacer clic. ¿Dónde está la trampa?",
  description:
    "La historia del faucet que regalaba 5 BTC y cómo los estafadores usan tareas repetitivas, saldos falsos y pagos chicos para ganarse tu confianza.",
  intro:
    "«SATS GRATIS 💧 clickeá 4587 veces». ¿Quién regalaría bitcoin por internet? En 2010, un programador lo hizo para que más gente pudiera probarlo.",
  content: (
    <>
      <h2>¿Por qué una página regalaba 5 BTC por persona?</h2>
      <p>
        Por entonces, comprar bitcoin era complicado. Si intentabas minar con tu
        compu, podías esperar mucho tiempo hasta conseguir tus primeros
        bitcoins.
      </p>
      <p>
        El 11 de junio de 2010, el programador Gavin Andresen anunció en el foro
        BitcoinTalk que había creado una página para resolver ese problema.
        Empezó con un fondo de 1.100 BTC y ofreció{" "}
        <strong>5 BTC por persona</strong> para que cualquiera pudiera hacer sus
        primeras transacciones.
      </p>
      <p>
        A estas páginas se las llama <em>faucets</em>. En inglés,{" "}
        <em>faucet</em> significa «canilla». La idea era repartir bitcoin gota a
        gota.
      </p>
      <p>
        Ese día, un usuario del foro contó que había donado 50 BTC después de
        probar la página. Fijate en el orden.{" "}
        <strong>Primero recibió los 5 BTC. Después eligió donar.</strong>
      </p>
      <p>
        Que Gavin haya regalado bitcoin en 2010 no te da ninguna garantía sobre
        el anuncio que acabás de ver.{" "}
        <strong>
          Si hoy te ofrecen bitcoin a cambio de hacer clic, tratá la oferta como
          una estafa y cerrá la página.
        </strong>
      </p>
      <h2>¿Dónde aparece la trampa de los 4.587 clics?</h2>
      <p>
        Imaginá que la página del anuncio te promete 100 sats por completar los
        4.587 clics. Un bitcoin (BTC) se divide en{" "}
        <strong>100 millones de satoshis</strong>, o sats. Esos 100 sats
        equivalen a 0,000001 BTC.
      </p>
      <p>
        Terminás la ronda y ves los 100 sats en pantalla. Tocás «Retirar» y
        recién ahí te avisan que necesitás juntar 1.000 sats.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Después de una ronda</b>
          <span>4.587 clics</span>
          <strong>100 sats en pantalla</strong>
        </div>
        <div>
          <b>Después de diez rondas</b>
          <span>45.870 clics</span>
          <strong>1.000 sats en pantalla</strong>
        </div>
        <figcaption>
          Ejemplo ficticio. En tu billetera recibiste 0 sats.
        </figcaption>
      </figure>
      <p>
        A un clic por segundo, ya pasaste <strong>casi 13 horas</strong> frente
        a la pantalla. Por fin llegás al mínimo y aparece otro mensaje.
      </p>
      <figure className={styles.inbox}>
        <figcaption>Mensaje ficticio</figcaption>
        <blockquote>
          Para verificar tu cuenta, enviá <mark>500 sats</mark>. Te los
          devolvemos junto con tu recompensa.
        </blockquote>
      </figure>
      <p>
        ¿Te acordás de la donación en el foro? Acá te exigen que mandes plata
        antes de cobrar. Después de tantas horas es fácil pensar «¿Cómo voy a
        dejar ahora, justo cuando estoy por cobrar?». Con eso cuenta el
        estafador.
      </p>
      <p>
        <strong>
          El estafador puede inventar el saldo que ves en pantalla.
        </strong>{" "}
        Si le mandás los 500 sats, esos sí salen de tu billetera.
      </p>
      <h2>¿Y si los primeros 100 sats llegaron a tu billetera?</h2>
      <p>
        Un pago chico puede servir para ganarse tu confianza antes de pedirte
        una suma mayor.
      </p>
      <p>
        En Argentina, la Unidad Fiscal Especializada en Ciberdelincuencia
        (UFECI) documentó casos en los que los estafadores pagaban por dar «me
        gusta» a publicaciones. Después les pedían a las víctimas que pusieran
        su propia plata para acceder a tareas que supuestamente pagaban más.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>Nunca mandes plata para desbloquear una recompensa.</strong>{" "}
          Cerrá la página. Si ya mandaste plata, no hagas otro pago para
          recuperarla. Guardá los mensajes, la dirección del sitio y los
          comprobantes para hacer la denuncia.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "UFECI · Argentina",
      title:
        "Mensajes reales de estafadores que ofrecían pagar por dar «me gusta»",
      lang: "ES",
      url: "https://www.fiscales.gob.ar/ciberdelincuencia/la-unidad-fiscal-especializada-en-ciberdelincuencia-advierte-sobre-fraudes-en-linea-a-traves-de-plataformas-que-ofrecen-supuestas-oportunidades-laborales-o-de-inversion/",
    },
    {
      site: "FTC",
      title: "Cómo reconocer una estafa de tareas",
      lang: "ES",
      illustration: "/ads/free-bitcoin.png",
      url: "https://consumidor.ftc.gov/alertas-para-consumidores/2025/08/como-detectar-y-evitar-las-estafas-de-tareas",
    },
    {
      site: "BitcoinTalk · Gavin Andresen",
      title: "El anuncio original que ofrecía 5 BTC por persona",
      lang: "EN",
      illustration: "/learn/history.webp",
      url: "https://bitcointalk.org/index.php?topic=183.0",
    },
    {
      site: "BitcoinTalk · lachesis",
      title: "El usuario que contó que recibió 5 BTC y donó 50",
      lang: "EN",
      illustration: "/ads/double-btc.png",
      url: "https://bitcointalk.org/index.php?topic=183.msg1501#msg1501",
    },
    {
      site: "Mapping Bitcoin",
      title: "Qué son los sats y cómo se expresan en bitcoin",
      lang: "ES",
      illustration: "/ads/sat-faucet.png",
      url: "https://mappingbitcoin.com/es/wiki/glosario/sats",
    },
    {
      site: "We Are Bitcoin",
      title: "Qué es Bitcoin y cómo se divide un bitcoin",
      lang: "ES",
      illustration: "/learn/wallet.webp",
      url: "https://wearebitcoin.org/es/learn/getting-started-bitcoin",
    },
  ],
} satisfies Article;
