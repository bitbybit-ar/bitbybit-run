import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "telegram-signals",
  name: "Señales de Telegram",
  category: "scams",
  updated: "2026-12-28",
  status: "approved",
  headline: "¿Y la décima operación?",
  reveal:
    "El anuncio te invitaba a entrar gratis. Una vez adentro, las capturas de ganancias pueden convencerte de pagar por recomendaciones para comprar y vender bitcoin.",
  hook: "¿Cómo podés perder plata si el grupo acierta 9 de cada 10 veces?",
  title: "El grupo de Telegram acertó 9 de 10. ¿Por qué perdiste plata?",
  description:
    "Cómo un grupo de señales de bitcoin puede mostrar nueve ganancias y ocultar una pérdida mayor. Qué mirar en las capturas y cómo reconocer una plataforma falsa.",
  intro:
    "Tocás «Unirme gratis» y entrás a un grupo de Telegram. El administrador acaba de publicar nueve capturas de pantalla. En cada una muestra cuánto dice que ganó comprando y vendiendo bitcoin. Arriba del chat hay un mensaje fijado.",
  content: (
    <>
      <figure className={styles.inbox}>
        <figcaption>Mensaje ficticio del administrador</figcaption>
        <blockquote>
          ¡Cerramos el mes con un <mark>90 % de aciertos</mark>! ¿Querés recibir
          las señales en tiempo real? Sumate al VIP por 20 dólares al mes.
        </blockquote>
      </figure>
      <p>
        Una <strong>señal</strong> es una recomendación sobre cuándo comprar o
        vender. En el grupo gratuito ves los resultados cuando todo ya pasó. Si
        pagás, te prometen avisarte a tiempo para que vos también puedas ganar.
      </p>
      <h2>La captura que falta</h2>
      <p>
        Supongamos que las nueve capturas son auténticas y que el administrador
        publicó diez señales en todo el mes. En nueve operaciones ganó plata. El
        90 % que anuncia es cierto.
      </p>
      <p>
        <strong>¿Cuánto perdió en la única operación que salió mal?</strong>
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Las 9 que mostró</b>
          <span>Ganó 2 dólares en cada una</span>
          <strong>+18 dólares</strong>
        </div>
        <div>
          <b>La que dejó afuera</b>
          <span>Perdió 30 dólares en una sola operación</span>
          <strong>−30 dólares</strong>
        </div>
        <figcaption>
          Ejemplo ficticio, sin contar las comisiones por comprar y vender.
        </figcaption>
      </figure>
      <p>
        Si hubieras comprado y vendido las mismas cantidades de bitcoin a los
        mismos precios que el administrador, habrías perdido 12 dólares. Sumale
        los 20 de la cuota del VIP.{" "}
        <strong>
          El grupo acertó 9 de 10 y vos habrías terminado el mes con 32 dólares
          menos.
        </strong>
      </p>
      <p>
        El administrador cobra la cuota aunque vos pierdas. Por eso le conviene
        mostrarte cuántas veces acertó y dejar afuera cuánto perdió.{" "}
        <strong>
          Para saber cómo le fue en el mes necesitás ver todas las operaciones,
          con sus ganancias, pérdidas y costos.
        </strong>
      </p>
      <h2>¿Y si te piden que deposites bitcoin?</h2>
      <p>
        Perder plata en una operación no demuestra que haya una estafa. Pero
        algunos grupos usan esas capturas para llevarte a una plataforma falsa.
      </p>
      <p>
        Imaginá que el administrador te escribe por privado. Te dice que podés
        copiar sus operaciones automáticamente. Solo tenés que abrir una cuenta
        desde el enlace que te pasa y enviar bitcoin a la dirección que aparece
        ahí.
      </p>
      <p>
        <strong>
          No mandes bitcoin a una dirección que te pasó un desconocido por
          Telegram.
        </strong>{" "}
        Si dice que trabaja para una empresa conocida, buscá por tu cuenta cómo
        comunicarte con ella y verificá si la oferta es suya.
      </p>
      <p>
        ¿Qué pasa si ya depositaste? Durante unos días podés ver cómo crece tu
        saldo. Cuando intentás retirarlo, te dicen que primero tenés que mandar
        más bitcoin para pagar un supuesto impuesto.{" "}
        <strong>
          El saldo que ves en la pantalla puede ser inventado. La transferencia
          que hiciste fue real.
        </strong>
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            Si te piden otro depósito para liberar tu plata, no mandes más.
          </strong>{" "}
          Guardá las conversaciones, la dirección a la que enviaste bitcoin y el
          comprobante. Reportá el mensaje en Telegram y salí del grupo. En
          Argentina también podés consultar los{" "}
          <a
            href="https://www.argentina.gob.ar/cnv/proteccion-al-inversor/denuncias"
            target="_blank"
            rel="noopener noreferrer"
          >
            canales de denuncia de la Comisión Nacional de Valores
          </a>
          .
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "CNV · Argentina",
      title: "Cómo reconocer y denunciar ofertas de inversión por Telegram",
      lang: "ES",
      illustration: "/ads/telegram-signals.png",
      url: "https://www.argentina.gob.ar/noticias/advertencia-al-p%C3%BAblico-inversor-sobre-nuevas-estafas-virtuales",
    },
    {
      site: "CNMV · España",
      title:
        "Cómo usan las capturas de ganancias para llevarte a una plataforma falsa",
      lang: "ES",
      illustration: "/ads/lambo-90-days.png",
      url: "https://www.cnmv.es/webservices/verdocumento/ver?e=vJCPBS%2Fs5vpj2q%2F3DfGieK5dehIxSu4zahhfYaOkxqlixji9EyeRa4lQi1By2gy3#page=2",
    },
    {
      site: "CME Group",
      title: "Por qué contar los aciertos no alcanza para saber si ganaste",
      lang: "EN",
      illustration: "/ads/shitcoin-1000x.png",
      url: "https://www.cmegroup.com/education/courses/trading-psychology/the-mathematics-of-trading-success",
    },
    {
      site: "SEC · Estados Unidos",
      title: "Qué pasa cuando un grupo te pide pagar para retirar tus fondos",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/gateway-to-investment-scams",
    },
    {
      site: "QuantaKrypto",
      title: "Cómo verificar un pedido por fuera del chat",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
    {
      site: "Telegram",
      title: "Cómo reportar un mensaje en Telegram",
      lang: "ES",
      illustration: "/learn/nostr.webp",
      url: "https://telegram.org/faq/es/#:~:text=Todas%20las%20apps%20de%20Telegram%20tienen%20botones",
    },
  ],
} satisfies Article;
