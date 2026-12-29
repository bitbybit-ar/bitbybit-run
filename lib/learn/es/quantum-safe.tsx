import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "quantum-safe",
  name: "Falsas alertas cuánticas",
  category: "scams",
  updated: "2026-12-29",
  status: "approved",
  headline: "¿De quién es esa bóveda?",
  reveal:
    "El anuncio usó el miedo a la computación cuántica para que mandaras tus bitcoin a una dirección elegida por otra persona. En esta simulación no se movió ningún sat.",
  hook: "¿Cómo llegó el nombre «Bóveda segura» a tu billetera?",
  title: "Querías proteger tus bitcoin. ¿Por qué tu billetera dice «Enviar»?",
  description:
    "Cómo reconocer una falsa alerta cuántica y por qué la etiqueta «Bóveda segura» que ves al escanear un QR de pago puede venir del propio estafador.",
  intro:
    "«¡Quantum viene por tu BTC!». Hace unos días leíste algo sobre computadoras cuánticas y ahora te aparece este anuncio. No entendiste del todo la noticia, pero tenés tus ahorros en bitcoin. Por las dudas, tocás «Proteger ahora».",
  content: (
    <>
      <figure className={styles.inbox}>
        <figcaption>Mensaje ficticio de la página</figcaption>
        <blockquote>
          Detectamos que tu billetera necesita una actualización de seguridad.
          Escaneá el código QR para trasladar tus fondos a tu bóveda segura{" "}
          <mark>antes de la medianoche</mark>.
        </blockquote>
      </figure>
      <p>
        Al pie del mensaje hay un enlace a una noticia. Lo abrís y, para tu
        sorpresa, te lleva al sitio de un organismo del gobierno de Estados
        Unidos.
      </p>
      <h2>La noticia es real. ¿Y la alerta?</h2>
      <p>
        En agosto de 2024, el Instituto Nacional de Estándares y Tecnología de
        Estados Unidos (NIST) publicó tres estándares de criptografía
        poscuántica. Son pautas para proteger información pensando en un futuro
        con computadoras cuánticas más potentes.
      </p>
      <p>
        ¿Y qué dice ese comunicado sobre tu billetera? Nada.{" "}
        <strong>
          Cualquiera puede enlazar una noticia real y agregarle una urgencia
          inventada.
        </strong>{" "}
        El plazo de medianoche lo puso quien armó la página.
      </p>
      <h2>Una misma «bóveda» en dos pantallas</h2>
      <p>
        Volvés a la página y escaneás el QR con la billetera que usás todos los
        días. Te tranquiliza ver que hasta tu propia aplicación parece reconocer
        la bóveda.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>En la página</b>
          <span>Destino · Bóveda segura</span>
          <strong>Activar protección</strong>
        </div>
        <div>
          <b>En tu billetera</b>
          <span>Etiqueta · Bóveda segura</span>
          <strong>Enviar 50.000 sats</strong>
        </div>
        <figcaption>
          Ejemplo ficticio. Los sats son pequeñas unidades de bitcoin.
        </figcaption>
      </figure>
      <p>
        ¿Cómo llegó ese nombre a tu billetera? Imaginá que una amiga te manda un
        QR para cobrarte tu parte de una cena. Puede incluir la dirección donde
        quiere recibir los bitcoin, el monto y una etiqueta como «Cena del
        viernes». Algunas billeteras muestran esa etiqueta cuando escaneás el
        código.
      </p>
      <p>
        El estafador hizo lo mismo. Escribió «Bóveda segura» en la solicitud de
        pago.{" "}
        <strong>
          Que tu billetera muestre ese nombre no significa que haya verificado
          quién controla la dirección.
        </strong>
      </p>
      <p>
        Fijate en el botón. Si confirmás, le mandás 50.000 sats al estafador.
        Para eso ni siquiera necesita conocer tu frase de recuperación. Le
        alcanza con que vos autorices el pago.
      </p>
      <h2>¿De dónde salió la dirección?</h2>
      <p>
        Si quisieras pasar bitcoin de una billetera tuya a otra, abrirías la
        segunda y tocarías «Recibir». Ahí encontrarías una dirección para
        recibirlos. En este caso,{" "}
        <strong>la dirección la eligió quien te mostró el QR.</strong>
      </p>
      <p>
        Si solo escaneaste el QR de este ejemplo y la billetera todavía espera
        tu confirmación, cancelá el pago. Cerrá la página. Si te preocupa una
        posible actualización, abrí la aplicación por tu cuenta y consultá sus
        canales oficiales. Evitá el chat de soporte del anuncio.
      </p>
      <p>
        Si el pago ya se confirmó en la red de Bitcoin, no podés cancelarlo.
        Para recuperar esos sats, quien los recibió tendría que devolvértelos.
      </p>
      <aside className={styles.note}>
        <p>
          No necesitás saber de computación cuántica para detectar la trampa.
          Antes de tocar «Enviar», preguntate{" "}
          <strong>¿quién va a recibir mis bitcoin?</strong>
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "We Are Bitcoin",
      title: "Cómo crear y comprobar una solicitud de pago en Bitcoin",
      lang: "ES",
      illustration: "/learn/wallet.webp",
      url: "https://www.wearebitcoin.org/es/learn/share-bitcoin-payment-request",
    },
    {
      site: "QuantaKrypto",
      title: "¿Puede un código QR usarse para hacer phishing?",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://quantakrypto.com/knowledge/can-qr-codes-be-phishing",
    },
    {
      site: "FTC",
      title: "Nunca muevas tu dinero para «protegerlo»",
      lang: "ES",
      illustration: "/ads/free-bitcoin.png",
      url: "https://consumidor.ftc.gov/alertas-para-consumidores/2024/03/nunca-muevas-tu-dinero-para-protegerlo-eso-es-una-estafa",
    },
    {
      site: "Bitcoin.org",
      title: "Lo que debés saber sobre los pagos en bitcoin",
      lang: "ES",
      illustration: "/ads/double-btc.png",
      url: "https://bitcoin.org/es/debes-saber",
    },
    {
      site: "NIST",
      title:
        "El anuncio de los primeros tres estándares de criptografía poscuántica",
      lang: "EN",
      illustration: "/ads/quantum-safe.png",
      url: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards",
    },
    {
      site: "QuantaKrypto",
      title: "Cómo reconocer la manipulación y verificar un pedido",
      lang: "EN",
      illustration: "/ads/telegram-signals.png",
      url: "https://quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
  ],
} satisfies Article;
