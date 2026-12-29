import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "hot-zaps",
  name: "Zaps en Nostr",
  category: "nostr",
  updated: "2026-12-28",
  status: "approved",
  headline: "El perfil era inventado",
  reveal:
    "El anuncio prometía presentarte a alguien cerca de tu casa. En una trampa así, la foto puede ser falsa y el pago, muy real.",
  hook: "¿Qué pasa con tus bitcoins cuando mandás un zap?",
  title: "¿Qué pasa cuando mandás un zap en Nostr?",
  description:
    "Aprendé cómo se envían las propinas en bitcoin por Nostr, quién puede leer el mensaje de tu zap y cómo reconocer un perfil que te presiona para que pagues.",
  intro:
    "Alguien del club publicó un mapa con los bebederos que hay a lo largo de tu recorrido. Querés agradecerle. Al lado del corazón ves un rayito. ¿Qué pasa si lo tocás?",
  content: (
    <>
      <h2>El corazón y el rayito</h2>
      <p>
        En Nostr podés publicar mensajes y seguir a otras personas desde
        distintas apps. El corazón suele ser un «me gusta». El rayito te permite
        mandar una propina a quien publicó algo que te gustó.{" "}
        <strong>Esa propina se llama zap y se paga con bitcoin.</strong>
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>♥ Me gusta</b>
          <span>Reaccionás a la publicación.</span>
          <strong>Sin enviar dinero</strong>
        </div>
        <div>
          <b>⚡ Zap de 100 sats</b>
          <span>Le mandás una propina a quien hizo el mapa.</span>
          <strong>Pagás con bitcoin</strong>
        </div>
        <figcaption>
          Ejemplo ficticio. El monto y los botones dependen de la app.
        </figcaption>
      </figure>
      <p>
        Un bitcoin se divide en 100 millones de satoshis, también llamados sats.
        Para enviar esos 100 sats, tu billetera usa Lightning, una red que
        permite hacer pagos pequeños en bitcoin en segundos.
      </p>
      <p>
        Algunas apps te preguntan cuánto querés mandar. Otras permiten
        configurar un monto para enviarlo con un toque.{" "}
        <strong>
          Antes de tocar el rayo, revisá el monto y a quién le vas a pagar.
        </strong>
      </p>
      <h2>¿Quién puede leer el mensaje de tu zap?</h2>
      <p>
        Cuando mandás un zap público,{" "}
        <strong>el mensaje también es público.</strong> Aunque se lo escribas a
        una sola persona, cualquiera puede leerlo. También puede ver tu perfil y
        el monto que enviaste.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>No incluyas datos personales en el mensaje de un zap.</strong>{" "}
          Evitá compartir tu teléfono, tu dirección, tus horarios o los lugares
          que frecuentás.
        </p>
      </aside>
      <p>
        Para agradecerle a quien hizo el mapa, con «¡Gracias por el mapa!»
        alcanza. Si agregás «Paso por ese bebedero todos los martes a las
        siete», le estás diciendo a cualquiera dónde y cuándo encontrarte.
      </p>
      <h2>¿Y si alguien te pide un zap para conocerte?</h2>
      <p>
        Después de que mandás el zap con el mensaje «¡Gracias por el mapa!»,
        recibís un mensaje privado de alguien que no conocés.
      </p>
      <figure className={styles.inbox}>
        <figcaption>Mensaje privado ficticio</figcaption>
        <blockquote>
          ¡Yo también corro por ahí! Mandame <mark>500 sats</mark> para saber
          que no sos un bot y te paso mi WhatsApp.
        </blockquote>
      </figure>
      <p>
        El mapa está a la vista de todos. Hasta alguien que vive a cientos de
        kilómetros puede nombrar el parque donde corrés.{" "}
        <strong>
          Mandar un zap no demuestra quién está del otro lado ni dónde vive.
        </strong>
      </p>
      <p>
        Si dice que entrena con tu club, consultá en el grupo que ya conocés. Si
        te presiona para que pagues, cortá la conversación y reportá el perfil
        desde la app.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>¿Mandarías esos sats aunque nunca te respondiera?</strong> Si
          la respuesta es que no, frená antes de pagar.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "Nostr.how",
      title: "¿Qué son los zaps?",
      lang: "ES",
      illustration: "/ads/hot-zaps.png",
      url: "https://nostr.how/es/zaps",
    },
    {
      site: "We Are Bitcoin",
      title: "Qué es Nostr y para qué sirve",
      lang: "ES",
      url: "https://wearebitcoin.org/es/learn/what-is-nostr",
    },
    {
      site: "FTC",
      title: "Cómo reconocer una estafa de romance",
      lang: "ES",
      illustration: "/learn/scams.webp",
      url: "https://consumidor.ftc.gov/articulos/lo-que-hay-que-saber-sobre-las-estafas-de-romances",
    },
    {
      site: "Nostr",
      title: "Cómo funcionan los zaps y sus recibos (NIP-57)",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://github.com/nostr-protocol/nips/blob/master/57.md",
    },
  ],
} satisfies Article;
