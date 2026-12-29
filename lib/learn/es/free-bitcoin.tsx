import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "free-bitcoin",
  name: "Premios falsos",
  category: "scams",
  updated: "2026-12-28",
  status: "approved",
  headline: "El premio era el anzuelo",
  reveal:
    "Te prometieron un bitcoin. En un sorteo falso, el siguiente mensaje puede pedirte plata para liberar el premio.",
  hook: "¿Qué conviene revisar antes de responder?",
  title: "Cómo reconocer un premio falso",
  description:
    "Un ejemplo de sorteo falso para detectar pedidos de pago, cuentas imitadoras y mensajes que intentan robarte un código.",
  intro:
    "Comentaste una publicación para participar en un sorteo. Al día siguiente te escribe una cuenta con el logo de la marca. Sabés que el sorteo existe. ¿Cómo sabés quién te escribió?",
  content: (
    <>
      <figure className={styles["inbox"]}>
        <figcaption>Mensaje ficticio</figcaption>
        <blockquote>
          ¡Ganaste 1 BTC! Tenés <mark>10 minutos</mark> para reclamarlo. Enviá{" "}
          <mark>5.000 sats</mark> por gastos de gestión. Te los devolvemos junto
          con el premio.
        </blockquote>
      </figure>
      <h2>El pedido pesa más que el logo</h2>
      <p>
        Un bitcoin (BTC) equivale a 100 millones de satoshis, también llamados
        sats. Frente a un premio de ese tamaño, pagar 5.000 sats puede parecer
        un riesgo mínimo. Justamente por eso la comparación funciona.{" "}
        <strong>Si te piden que pagues para cobrar el premio, frená.</strong> Al
        confirmar el envío, sos vos quien está pagando. El premio sigue siendo
        una promesa.
      </p>
      <p>
        El plazo también está ahí por una razón. Si empezás a contar los
        minutos, es menos probable que te tomes el tiempo de revisar quién
        escribió.
      </p>
      <h2>Volvé al anuncio original por tu cuenta</h2>
      <p>
        <strong>
          Salí del mensaje y abrí la publicación desde la cuenta que ya seguías.
        </strong>{" "}
        Buscá las bases. ¿Cuándo anuncian a la persona ganadora? ¿En qué canal?
        Si el sorteo cierra el viernes y te dicen el miércoles que ganaste, ya
        encontraste una contradicción.
      </p>
      <figure className={styles["handles"]}>
        <figcaption>
          Dos cuentas ficticias con el mismo nombre visible
        </figcaption>
        <div>
          <b>Club de Running</b>
          <code>@clubderunning</code>
          <small>Organiza el sorteo</small>
        </div>
        <div>
          <b>Club de Running</b>
          <code>
            @clubderunning<mark>_</mark>
          </code>
          <small>Envió el mensaje</small>
        </div>
      </figure>
      <p>
        <strong>El guion bajo cambia la cuenta.</strong> Quien ve tu comentario
        público puede saber en qué sorteo participaste y usar ese dato para
        hacer creíble el mensaje.
      </p>
      <h2>¿Y si te piden un código en vez de plata?</h2>
      <p>
        Un código de inicio de sesión puede permitir que otra persona entre a tu
        cuenta. <strong>No compartas tu código de inicio de sesión.</strong> Si
        querés confirmar el resultado, contactá a la organización por un medio
        que conozcas. Evitá el enlace y el teléfono que vinieron con el supuesto
        premio.
      </p>
      <aside className={styles["note"]}>
        <strong>Si ya respondiste</strong>
        <p>
          Guardá capturas y reportá la cuenta. Si compartiste una contraseña,
          cambiala desde la app oficial y revisá las sesiones abiertas. Si
          pagaste, contactá cuanto antes al servicio de pago que usaste y
          explicá lo ocurrido.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "QuantaKrypto",
      title: "Cómo detectar un correo de phishing en diez segundos",
      lang: "EN",
      url: "https://www.quantakrypto.com/knowledge/spot-a-phishing-email-in-ten-seconds",
    },
    {
      site: "QuantaKrypto",
      title:
        "Cómo reconocer la ingeniería social y verificar solicitudes sospechosas",
      lang: "EN",
      illustration: "/learn/nostr.webp",
      url: "https://www.quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
    {
      site: "FTC",
      title: "Cómo detectar un sorteo falso",
      illustration: "/ads/free-bitcoin.png",
      lang: "ES",
      url: "https://consumidor.ftc.gov/articulos/estafas-de-premios-sorteos-y-loterias-falsas",
    },
    {
      site: "FTC",
      title: "Cómo reconocer mensajes de phishing",
      illustration: "/ads/telegram-signals.png",
      lang: "ES",
      url: "https://consumidor.ftc.gov/articulos/como-reconocer-y-evitar-las-estafas-de-phishing",
    },
  ],
} satisfies Article;
