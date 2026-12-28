import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "lambo-90-days",
  name: "Promesas de riqueza rápida",
  category: "scams",
  updated: "2026-12-28",
  status: "approved",
  headline: "El Lambo se quedó en el anuncio",
  reveal:
    "Te mostramos un auto y te dimos un plazo. ¿Te contamos cómo ibas a conseguir la plata para comprarlo?",
  hook: "¿Cómo reconocés una falsa oportunidad de inversión?",
  title: "¿Un Lamborghini en 90 días?",
  description:
    "Cómo reconocer una estafa de inversión con bitcoin detrás de un auto de lujo, una promesa de ganancias rápidas y un saldo que no podés retirar.",
  intro:
    "En un video, un hombre baja de un Lamborghini, mira a cámara y dice que hace tres meses iba al trabajo en colectivo. Hoy te ofrece enseñarte a invertir en bitcoin con el mismo método que usó él.",
  content: (
    <>
      <h2>Tapá el auto con la mano</h2>
      <p>
        Pausá el video y tapá el auto. ¿Qué información te queda para decidir si
        le confiarías tu plata a esa persona?
      </p>
      <p>
        Tal vez el auto sea suyo. Incluso podría haber ganado plata comprando y
        vendiendo bitcoin.{" "}
        <strong>
          Ver el auto no demuestra cómo lo pagó ni cuánto podrías ganar vos.
        </strong>
      </p>
      <p>
        Ahora fijate en los 90 días. El plazo suena preciso, pero ¿qué tendría
        que pasar para que la inversión dé ese resultado? ¿Qué pasaría si el
        precio de bitcoin bajara?{" "}
        <strong>
          Nadie puede garantizarte cuánto va a valer bitcoin dentro de tres
          meses.
        </strong>
      </p>
      <p>
        Al final del video aparece una cuenta regresiva. Te dan 90 días para
        hacerte rico y apenas 10 minutos para decidir.{" "}
        <strong>
          Si te apuran para que pagues, ¿cuándo vas a poder comprobar lo que te
          cuentan?
        </strong>
      </p>
      <h2>¿Y si te muestra las ganancias en una pantalla?</h2>
      <p>
        Imaginá que seguís el enlace del anuncio y te atiende un supuesto
        asesor. Te pide que le mandes el equivalente a 100 dólares en bitcoin
        para empezar. Después te da acceso a una página donde podés seguir tu
        inversión.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>En tu billetera</b>
          <span>Pago enviado</span>
          <strong>100 dólares en bitcoin</strong>
        </div>
        <div>
          <b>En la página del asesor</b>
          <span>Saldo disponible</span>
          <strong>1.500 dólares</strong>
        </div>
        <figcaption>
          Ejemplo ficticio. La página muestra este saldo una semana después.
        </figcaption>
      </figure>
      <p>
        Ya estás haciendo planes con los 1.500 dólares. Tocás «Retirar» y el
        asesor te dice que antes tenés que transferirle otros 40 dólares para
        cubrir un supuesto impuesto.
      </p>
      <p>
        <strong>Quien controla la página puede inventar el saldo.</strong> Mirá
        los movimientos de tu billetera. Si pagás esos 40 dólares, en total
        salen 140 dólares. ¿Cuánto entra? Cero.
      </p>
      <h2>Antes de mandar plata</h2>
      <p>
        Buscá el nombre de la empresa por tu cuenta junto con palabras como
        «estafa» o «denuncia». Si el asesor dice trabajar para una empresa
        conocida, contactala por un canal oficial que hayas encontrado fuera del
        anuncio. Preguntá si esa persona trabaja ahí y si la oferta existe.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            Si ya mandaste plata y te piden otro pago para liberar tus
            ganancias, frená.
          </strong>{" "}
          Guardá los mensajes, la dirección de la página y los comprobantes para
          hacer la denuncia.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "CNV · Argentina",
      title: "Cómo operan las falsas inversiones en redes sociales",
      lang: "ES",
      url: "https://www.argentina.gob.ar/noticias/advertencia-al-p%C3%BAblico-inversor-sobre-nuevas-estafas-virtuales",
    },
    {
      site: "FTC",
      title: "Cómo detectar estafas con criptomonedas",
      lang: "ES",
      illustration: "/learn/wallet.webp",
      url: "https://consumidor.ftc.gov/articulos/lo-que-hay-que-saber-sobre-las-criptomonedas-y-las-estafas",
    },
    {
      site: "QuantaKrypto",
      title: "Cómo verificar un pedido por otro canal",
      lang: "EN",
      illustration: "/learn/nostr.webp",
      url: "https://www.quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
    {
      site: "Investor.gov · SEC",
      title: "Autos de lujo y otras tácticas para vender falsas inversiones",
      lang: "EN",
      illustration: "/ads/lambo-90-days.png",
      url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/dont-fall-investment-scam-investor-alert",
    },
  ],
} satisfies Article;
