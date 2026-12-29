import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "elon-giveaway",
  name: "Sorteos falsos en vivo",
  category: "scams",
  updated: "2026-12-28",
  status: "approved",
  headline: "¿Quién está en vivo?",
  reveal:
    "Este anuncio era una simulación. Cualquiera puede transmitir una grabación y agregarle un pedido de plata.",
  hook: "¿Cómo hicieron para que un canal de videojuegos pareciera el de Tesla?",
  title: "El falso «vivo» de Elon Musk que duró más de siete horas",
  description:
    "Cómo un canal de videojuegos se hizo pasar por Tesla para pedir bitcoin y qué podés comprobar sin escanear el código QR de una transmisión.",
  intro:
    "Entrás a YouTube y ves a Elon Musk sobre un escenario. El canal se llama Tesla, tiene la tilde de verificación y cuenta con 420.000 suscriptores. En la pantalla aparece un código QR. Si mandás bitcoin, te prometen devolverte el doble.",
  content: (
    <>
      <p>
        Esto pasó el 18 de junio de 2024. Si te quedabas mirando unos minutos,
        podías notar algo raro. Musk volvía a decir exactamente lo mismo, con
        los mismos gestos.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>La transmisión</b>
          <span>Duró más de</span>
          <strong>7 horas</strong>
        </div>
        <div>
          <b>El video de Musk</b>
          <span>Duraba apenas</span>
          <strong>3 minutos y 20 segundos</strong>
        </div>
        <figcaption>
          El equipo de investigación de DFRLab documentó cómo se repetía la
          grabación.
        </figcaption>
      </figure>
      <p>
        Los estafadores habían tomado imágenes de un evento de Tesla y usado
        inteligencia artificial para hacer que Musk pareciera pedirles a los
        espectadores que enviaran criptomonedas. A una imitación así se la
        conoce como <strong>deepfake</strong>.
      </p>
      <p>
        ¿Y el cartel rojo que decía «EN VIVO»?{" "}
        <strong>
          El cartel te dice que el canal está transmitiendo en ese momento. No
          te dice cuándo se grabó lo que estás viendo.
        </strong>
      </p>
      <h2>¿De dónde salieron los 420.000 suscriptores?</h2>
      <p>
        El canal ya tenía su propio público. Se llamaba Champs Network y estaba
        dedicado a los videojuegos. Los estafadores le cambiaron el nombre, el
        logo y la imagen de portada para que pareciera el de Tesla.
      </p>
      <p>
        También habían ocultado los videos anteriores. Pero se les escapó un
        detalle. En la pestaña «Comunidad» todavía se podían ver publicaciones
        sobre videojuegos.
      </p>
      <p>
        ¿Y si le preguntabas a alguien en el chat si había recibido el premio?
        Los comentarios estaban desactivados. Solo aparecían mensajes de un
        moderador que usaba el nombre «Elon Musk» y aseguraba que muchos
        espectadores ya habían cobrado.
      </p>
      <h2>¿Y si el video te convence?</h2>
      <p>
        Imaginá que viste apenas veinte segundos. No llegaste a ver la
        repetición y la voz te pareció perfecta.{" "}
        <strong>
          Podés detectar la trampa sin descubrir qué parte del video está
          manipulada.
        </strong>
      </p>
      <p>
        En este caso, el código QR llevaba a una página donde se veía una lista
        de supuestos pagos a los ganadores. Los pagos eran inventados. El video,
        el chat y la página parecían confirmar la misma historia porque los tres
        estaban en manos de los estafadores.
      </p>
      <p>
        <strong>¿Cómo podés comprobarlo por tu cuenta?</strong> Salí de la
        transmisión y entrá al sitio oficial de la empresa. Buscá ahí el enlace
        a su canal y fijate si anunció ese sorteo. Evitá los enlaces y el QR del
        video.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            Si para recibir un regalo te piden que primero mandes bitcoin, es
            una estafa.
          </strong>{" "}
          No envíes nada. Reportá la transmisión y, si alguien te compartió el
          video, avisale para que no lo siga difundiendo.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "DFRLab · Atlantic Council",
      title: "Cómo investigaron el falso vivo de Elon Musk",
      lang: "EN",
      illustration: "/ads/elon-giveaway.png",
      url: "https://dfrlab.org/2024/09/25/musk-deepfake-crypto-scam/",
    },
    {
      site: "Chequeado",
      title:
        "Cómo usaron la imagen de figuras argentinas para ofrecer falsas inversiones",
      lang: "ES",
      illustration: "/ads/lambo-90-days.png",
      url: "https://chequeado.com/nota/estafas-en-x-como-usan-la-imagen-de-luis-caputo-y-nicolas-winazki-para-promocionar-falsas-inversiones/",
    },
    {
      site: "QuantaKrypto",
      title: "Cómo verificar un pedido por un canal independiente",
      lang: "EN",
      illustration: "/learn/nostr.webp",
      url: "https://quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
    {
      site: "FTC",
      title: "Qué puede esconder un código QR",
      lang: "ES",
      illustration: "/learn/scams.webp",
      url: "https://consumidor.ftc.gov/alertas-para-consumidores/2023/12/los-estafadores-ocultan-enlaces-perjudiciales-en-codigos-qr-para-robarte-tu-informacion",
    },
    {
      site: "FTC",
      title: "Por qué nunca deberías pagar para recibir un premio",
      lang: "ES",
      illustration: "/ads/free-bitcoin.png",
      url: "https://consumidor.ftc.gov/alertas-para-consumidores/2025/06/no-pagues-por-un-premio-estafa",
    },
  ],
} satisfies Article;
