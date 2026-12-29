import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "lightning-yield",
  name: "Comisiones en Lightning",
  category: "scams",
  updated: "2026-12-29",
  status: "approved",
  headline: "¿Quién te paga ese 50 %?",
  reveal:
    "El anuncio ofrecía activar un rendimiento con un botón. Dejar tus sats en un canal de Lightning no genera intereses.",
  hook: "Cuando pagás por Lightning, ¿quién se queda con la comisión?",
  title: "¿De dónde saldría el 50 % anual que te prometen en Lightning?",
  description:
    "Seguí un pago de 10.000 sats para entender quién cobra la comisión, qué hace un canal de Lightning y por qué abrirlo no te garantiza un rendimiento.",
  intro:
    "«50% APY en tu canal Lightning». El anuncio te ofrece un botón para «Activar rendimiento». Si ya usás Lightning, quizás te preguntes si hay una opción en tu billetera que nunca viste.",
  content: (
    <>
      <p>
        <strong>APY</strong> viene del inglés <em>annual percentage yield</em>.
        Expresa cuánto rendiría tu dinero en un año si los intereses se sumaran
        al saldo y también generaran intereses.
      </p>
      <p>
        Imaginá que tenés 100.000 satoshis, o sats. Son fracciones de bitcoin.
        Si se cumpliera la promesa, en un año tendrías 150.000 sats.{" "}
        <strong>¿Quién pondría los 50.000 sats extra?</strong>
      </p>
      <h2>¿Quién paga la comisión?</h2>
      <p>
        En Lightning hay una forma de ganar sats que ayuda a entender la trampa
        del anuncio. Para verla, sigamos un pago.
      </p>
      <p>
        Luz le compra un libro usado a Nico por 10.000 sats. Paga por{" "}
        <strong>Lightning</strong>, una red que permite hacer pagos en bitcoin
        sin registrar cada uno por separado en la cadena de bloques.
      </p>
      <p>
        Imaginá que Luz, Nico y vos tienen cada uno un <strong>nodo</strong>, un
        programa que participa en esa red. Dos nodos pueden abrir un{" "}
        <strong>canal de pago</strong>. Para eso se reservan fondos en bitcoin y
        con cada pago se actualiza cuánto le corresponde a cada lado.
      </p>
      <p>
        Vos tenés un canal con Luz y otro con Nico. Ellos no tienen uno entre
        sí. Esta vez, la billetera de Luz elige enviar el pago a través de tu
        nodo. Supongamos que cobrás 1 sat por reenviarlo.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Canal con Luz</b>
          <span>Tu saldo aumenta</span>
          <strong>+10.001 sats</strong>
        </div>
        <div>
          <b>Canal con Nico</b>
          <span>Tu saldo disminuye</span>
          <strong>−10.000 sats</strong>
        </div>
        <figcaption>
          Ejemplo con un solo intermediario. Luz paga 10.001 sats y Nico recibe
          los 10.000 que pidió por el libro.
        </figcaption>
      </figure>
      <p>
        Al sumar los dos saldos, tenés 1 sat más que antes.{" "}
        <strong>Luz te pagó ese sat de comisión por reenviar su pago.</strong>{" "}
        Si el pago falla o toma otro camino, tu nodo no cobra nada.
      </p>
      <h2>¿Y si dejás el canal abierto todo un año?</h2>
      <p>
        Si tu nodo no reenvía ningún pago,{" "}
        <strong>cobrás cero sats en comisiones</strong>, aunque el canal esté
        abierto los 365 días.
      </p>
      <p>
        A 1 sat por pago, para juntar los 50.000 sats del anuncio tendrías que
        reenviar <strong>50.000 pagos exitosos</strong>. Eso da unos 137 por
        día, antes de descontar los gastos.
      </p>
      <p>
        Además, cada pago hacia Nico reduce tu saldo en ese canal. Si todos los
        pagos van en esa dirección, en algún momento no te va a alcanzar para
        reenviar el siguiente. Redistribuir el saldo entre canales puede
        costarte más de lo que cobraste en comisiones.
      </p>
      <h2>¿Qué pasa si tocás «Activar rendimiento»?</h2>
      <p>
        Imaginá que el anuncio te lleva a una página que te pide enviar tus
        100.000 sats a la billetera de una empresa. ¿De dónde va a sacar la
        plata para pagarte ese 50 %?
      </p>
      <p>
        Podría prestar tus sats a terceros. Si la empresa controla la billetera,{" "}
        <strong>dependés de que te devuelva los fondos.</strong> Si quiebra,
        podrías perder incluso los 100.000 sats que le mandaste.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            Lightning no te paga intereses por dejar tus sats en un canal.
          </strong>{" "}
          Si un anuncio te garantiza un 50 % anual sin riesgo y te pide
          transferir tus sats para activarlo, cerrá la página y no envíes nada.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "We Are Bitcoin",
      title: "Qué es Lightning y cómo funciona un canal de pago",
      lang: "ES",
      illustration: "/ads/lightning-yield.png",
      url: "https://wearebitcoin.org/es/learn/lightning-network-basics",
    },
    {
      site: "Mapping Bitcoin",
      title: "Cómo llega un pago si no hay un canal directo",
      lang: "ES",
      illustration: "/ads/hot-zaps.png",
      url: "https://mappingbitcoin.com/es/wiki/glossary/lightning-network",
    },
    {
      site: "Lightning Labs",
      title: "Quién cobra la comisión y cómo se calcula",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://docs.lightning.engineering/the-lightning-network/pathfinding/channel-fees",
    },
    {
      site: "Lightning Labs",
      title: "Por qué un canal puede quedarse sin saldo para enviar pagos",
      lang: "EN",
      illustration: "/ads/sat-faucet.png",
      url: "https://docs.lightning.engineering/the-lightning-network/liquidity/manage-liquidity",
    },
    {
      site: "SEC · Estados Unidos",
      title:
        "Qué puede hacer una empresa con los fondos que le entregás a cambio de intereses",
      lang: "EN",
      illustration: "/ads/lambo-90-days.png",
      url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-crypto-asset-interest-bearing-accounts",
    },
    {
      site: "FTC",
      title: "Cómo reconocer una estafa que promete ganancias garantizadas",
      lang: "ES",
      illustration: "/learn/scams.webp",
      url: "https://consumidor.ftc.gov/destacado/estafas-de-inversiones",
    },
  ],
} satisfies Article;
