import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "sat-faucet",
  name: "La trampa de los sats gratis",
  category: "scams",
  updated: "2026-12-28",
  status: "draft",
  headline: "Te ahorramos 4.586 clics",
  reveal:
    "Este anuncio era una simulación. En una estafa de tareas, primero te piden clics. Después te piden plata.",
  hook: "¿Por qué un estafador te pagaría por la primera tarea?",
  title: "Sats gratis por hacer clic. ¿Dónde está la trampa?",
  description:
    "La historia del faucet que regalaba 5 BTC y cómo los estafadores usan tareas repetitivas, saldos falsos y pagos chicos para ganarse tu confianza.",
  intro:
    "«SATS GRATIS 💧 clickeá 4587 veces». Suena absurdo. Pero si el anuncio te pidiera un solo clic y al rato recibieras unos sats en tu billetera, ¿confiarías un poco más en quien te los mandó?",
  content: (
    <>
      <p>
        <strong>
          Si un anuncio te promete bitcoin gratis a cambio de hacer clic, tratá
          la oferta como una estafa y cerrá la página.
        </strong>{" "}
        Hasta un primer pago real puede ser parte del engaño.
      </p>
      <h2>La página que regalaba 5 BTC por persona</h2>
      <p>
        El 11 de junio de 2010, el programador Gavin Andresen contó en el foro
        BitcoinTalk que había creado una página para regalar bitcoin. Empezó con
        un fondo de 1.100 BTC. En esa época, comprar bitcoin era complicado y
        Gavin quería que cualquiera pudiera probar cómo funcionaba.
      </p>
      <p>
        A esas páginas se las conoce como <em>faucets</em>. En inglés,{" "}
        <em>faucet</em> significa «canilla». La idea es repartir pequeñas
        cantidades de bitcoin, gota a gota.
      </p>
      <p>
        ¿Y los sats del anuncio? Un bitcoin (BTC) se divide en{" "}
        <strong>100 millones de satoshis</strong>, o sats. Por eso, 100 sats y
        0,000001 BTC son dos formas de escribir la misma cantidad.
      </p>
      <h2>¿Qué ganan con tenerte horas haciendo clic?</h2>
      <p>
        Imaginá que después de 4.587 clics la página te muestra un saldo de 100
        sats. Cuando tocás «Retirar», aparece una condición que nadie te había
        mencionado. Tenés que llegar a 1.000 sats.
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
        Si te hubieran pedido esos 500 sats al principio, ¿los habrías mandado?
        Después de tantas horas es fácil pensar «¿Cómo voy a dejar ahora, justo
        cuando estoy por cobrar?». El estafador cuenta con que te cueste
        abandonar después de todo el tiempo que le dedicaste.
      </p>
      <p>
        <strong>
          El estafador puede inventar el saldo que ves en pantalla.
        </strong>{" "}
        Si le mandás los 500 sats, esos sí salen de tu billetera.
      </p>
      <h2>¿Y si el primer pago llegó de verdad?</h2>
      <p>
        En Argentina, la Unidad Fiscal Especializada en Ciberdelincuencia
        (UFECI) documentó casos en los que los estafadores pagaban por dar «me
        gusta» a publicaciones. Una vez que se ganaban la confianza de la
        víctima, le pedían que pusiera su propia plata para acceder a tareas que
        supuestamente pagaban más.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>Podés parar aunque te falte un solo clic.</strong> Cerrá la
          página. Si ya mandaste plata, no hagas otro pago para recuperarla.
          Guardá los mensajes, la dirección del sitio y los comprobantes para
          hacer la denuncia.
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
