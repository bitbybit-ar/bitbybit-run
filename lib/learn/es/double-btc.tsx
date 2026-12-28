import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "double-btc",
  name: "La estafa de duplicar bitcoin",
  category: "scams",
  updated: "2026-12-28",
  status: "approved",
  headline: "Mandás uno. ¿Quién te devuelve dos?",
  reveal:
    "Este anuncio era una simulación. Si alguien te pide bitcoin para devolverte el doble, es una estafa.",
  hook: "¿Y si te muestran una transferencia real de 2 BTC?",
  title: "«Mandá 1 BTC, te devolvemos 2». ¿Y si lo publica Apple?",
  description:
    "Qué pasó cuando la cuenta de Apple prometió duplicar bitcoin y por qué incluso una transferencia real puede usarse para engañarte.",
  intro:
    "El 15 de julio de 2020, la cuenta oficial de Apple en Twitter publicó una oferta que duraba apenas 30 minutos. Quien enviara bitcoin a la dirección del mensaje recibiría el doble.",
  content: (
    <>
      <p>
        Imaginá que desconfiás y decidís buscar el perfil oficial de Apple. Ahí
        está <strong>@Apple</strong>, con la tilde de verificación y la misma
        publicación en su perfil.
      </p>
      <p>
        ¿Qué había pasado? Alguien había tomado el control de la cuenta. También
        les pasó a Uber y a varias personas conocidas.{" "}
        <strong>La cuenta era auténtica. La oferta era una estafa.</strong>
      </p>
      <h2>«A mí ya me pagaron»</h2>
      <p>
        Imaginá ahora que ves un anuncio parecido. Entre las respuestas, alguien
        que se presenta como Martín dice que mandó 1 BTC y recibió 2. Para
        demostrarlo, muestra los datos de una transferencia de Bitcoin.
      </p>
      <p>
        Los pagos que quedan registrados en la red principal de Bitcoin son
        públicos. Hay sitios llamados <strong>exploradores de bloques</strong>{" "}
        que te permiten consultar esos registros. Supongamos que la
        transferencia que muestra Martín existe y está confirmada.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Lo que muestra el registro</b>
          <span>Una dirección recibió</span>
          <strong>2 BTC</strong>
        </div>
        <div>
          <b>Lo que cuenta Martín</b>
          <span>Mandé 1 BTC y me devolvieron</span>
          <strong>2 BTC</strong>
        </div>
        <figcaption>
          Ejemplo ficticio. ¿Cómo sabés que esa dirección es de Martín?
        </figcaption>
      </figure>
      <p>
        Imaginá que tenés dos billeteras. Si pasás 2 BTC de una a la otra,
        cualquiera puede ver que una dirección recibió 2 BTC. ¿Ganaste algo?
        Entre las dos billeteras tenés lo mismo que antes, menos la comisión del
        envío.
      </p>
      <p>
        El estafador podría hacer lo mismo con dos billeteras suyas y
        presentarlo como prueba de que le pagó a Martín.{" "}
        <strong>
          El registro muestra cuánto recibió una dirección. Por sí solo, no te
          dice quién la controla ni por qué recibió ese pago.
        </strong>
      </p>
      <h2>¿Qué pasa cuando vos tocás «Enviar»?</h2>
      <p>
        El anuncio habla de dos pagos. Cuando confirmás el envío de 1 BTC en tu
        billetera, <strong>solo autorizás que salga tu plata.</strong> Para que
        te lleguen 2 BTC, alguien tendría que hacer otra transferencia. Bitcoin
        no obliga a esa persona a cumplir lo que escribió en el anuncio.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            Si te piden bitcoin para devolverte el doble, no mandes nada.
          </strong>{" "}
          Reportá la publicación.
        </p>
        <p>
          Si ya enviaste bitcoin y el pago se confirmó, no podés cancelarlo
          desde tu billetera. Guardá el comprobante, los mensajes y el enlace de
          la publicación para hacer la denuncia. Desconfiá de quien te pida otro
          pago por adelantado para recuperar lo que perdiste.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "Departamento de Justicia de EE. UU.",
      title: "Capturas de las publicaciones de Apple y Uber en 2020",
      lang: "EN",
      illustration: "/ads/double-btc.png",
      url: "https://www.justice.gov/usao-ndca/press-release/file/1300121/dl#page=8",
    },
    {
      site: "We Are Bitcoin",
      title: "Cómo leer una transacción de Bitcoin",
      lang: "ES",
      illustration: "/learn/wallet.webp",
      url: "https://wearebitcoin.org/es/learn/read-bitcoin-transaction",
    },
    {
      site: "Mapping Bitcoin",
      title: "Qué podés ver en un explorador de bloques",
      lang: "ES",
      illustration: "/ads/mining-rig.png",
      url: "https://mappingbitcoin.com/es/wiki/glossary/block-explorer",
    },
    {
      site: "Bitcoin.org",
      title: "Privacidad y pagos irreversibles en Bitcoin",
      lang: "ES",
      illustration: "/ads/cloud-seed.png",
      url: "https://bitcoin.org/es/debes-saber",
    },
    {
      site: "FTC",
      title: "Cómo reconocer una estafa de recuperación de fondos",
      lang: "ES",
      illustration: "/ads/free-bitcoin.png",
      url: "https://consumidor.ftc.gov/articulos/estafas-de-reembolso-y-recuperacion",
    },
    {
      site: "Argentina.gob.ar",
      title: "Qué pruebas guardar para hacer una denuncia",
      lang: "ES",
      url: "https://www.argentina.gob.ar/justicia/convosenlaweb/denuncia/consejos",
    },
  ],
} satisfies Article;
