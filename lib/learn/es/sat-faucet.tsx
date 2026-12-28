import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "sat-faucet",
  name: "Sats por hacer clic",
  category: "scams",
  updated: "2026-12-28",
  status: "draft",
  headline: "Te ahorramos 4.586 clics",
  reveal:
    "Este anuncio era una simulación. Te dijimos cuántas veces tenías que hacer clic. ¿Te dijimos cuántos sats ibas a recibir?",
  hook: "¿Cuánto tiempo te llevaría cobrar la primera recompensa?",
  title: "¿Harías 4.587 clics por unos sats?",
  description:
    "Qué es un satoshi, cómo funciona un faucet de bitcoin y cómo calcular cuánto tiempo te llevaría retirar tu primera recompensa.",
  intro:
    "El anuncio promete «SATS GRATIS 💧 clickeá 4587 veces». Si hicieras un clic por segundo sin parar, tardarías una hora, 16 minutos y 27 segundos. ¿Cuántos sats recibirías a cambio? El anuncio se olvidó de contarte esa parte.",
  content: (
    <>
      <h2>¿Cuánto es un sat?</h2>
      <p>
        Un peso se divide en 100 centavos. Un bitcoin (BTC) se divide en{" "}
        <strong>100 millones de satoshis</strong>. Para abreviar, a un satoshi
        le decimos «sat» y a varios, «sats».
      </p>
      <p>
        Si tu billetera muestra 0,000001 BTC y cambiás la unidad a sats, vas a
        ver 100 sats.{" "}
        <strong>Seguís teniendo la misma cantidad de bitcoin.</strong>
      </p>
      <h2>¿Por qué alguien regalaría bitcoin?</h2>
      <p>
        El 11 de junio de 2010, el programador Gavin Andresen anunció en el foro
        BitcoinTalk que había creado una página que regalaba{" "}
        <strong>5 BTC por persona</strong>. Quería que más gente pudiera probar
        Bitcoin sin tener que comprar ni minar primero.
      </p>
      <p>
        En inglés, <em>faucet</em> significa «canilla». Así se les dice a las
        páginas que reparten pequeñas cantidades de bitcoin, como si fueran
        gotitas de agua. Algunos sitios se financian con publicidad y comparten
        una parte de lo que cobran con quienes miran los anuncios.
      </p>
      <h2>¿Cuándo podrías retirar tus sats?</h2>
      <p>
        Volvamos a los 4.587 clics. Imaginá que la página ofrece 100 sats por
        completar esa ronda. Terminás, tocás «Retirar» y recién ahí leés que
        necesitás juntar 1.000 sats.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Una ronda</b>
          <span>4.587 clics</span>
          <strong>100 sats</strong>
        </div>
        <div>
          <b>Primer retiro posible</b>
          <span>45.870 clics</span>
          <strong>1.000 sats</strong>
        </div>
        <figcaption>Ejemplo ficticio. Cada ronda paga lo mismo.</figcaption>
      </figure>
      <p>
        Te faltan nueve rondas. A un clic por segundo, en total pasarías{" "}
        <strong>casi 13 horas</strong> haciendo clic para poder pedir el primer
        retiro.
      </p>
      <p>
        Antes de empezar, buscá cuánto paga cada tarea, cuál es el mínimo para
        retirar y si hay comisiones. Para saber si cobraste, abrí tu billetera y
        comprobá que el pago figure como recibido.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            Si te piden que mandes plata para desbloquear tus sats, frená.
          </strong>{" "}
          Después de tantas horas, es fácil pensar «¿Cómo voy a dejar ahora?».
          Si hacés ese depósito, además del tiempo que ya invertiste, podés
          perder tu plata.
        </p>
      </aside>
    </>
  ),
  links: [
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
    {
      site: "BitcoinTalk · Gavin Andresen",
      title: "El anuncio original que ofrecía 5 BTC por persona",
      lang: "EN",
      illustration: "/learn/history.webp",
      url: "https://bitcointalk.org/index.php?topic=183.0",
    },
    {
      site: "CriptoNoticias",
      title: "Cómo funcionan los faucets de bitcoin",
      lang: "ES",
      illustration: "/ads/free-bitcoin.png",
      url: "https://www.criptonoticias.com/criptopedia/que-es-faucet-bitcoin-otras-criptomonedas/",
    },
    {
      site: "FTC",
      title: "Cómo reconocer una estafa de tareas",
      lang: "ES",
      url: "https://consumidor.ftc.gov/alertas-para-consumidores/2024/12/las-estafas-de-tareas-crean-la-ilusion-de-ganar-dinero",
    },
  ],
} satisfies Article;
