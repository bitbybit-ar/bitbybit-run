import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "shitcoin-1000x",
  name: "La promesa del 1000x",
  category: "scams",
  updated: "2026-12-28",
  status: "approved",
  headline: "¿Quién te las compra?",
  reveal:
    "El anuncio prometía multiplicar el precio por mil. Quien te apura para que compres podría estar esperando para venderte sus propias monedas.",
  hook: "¿Cómo puede tu app mostrar 10.000 dólares si apenas podés cobrar uno?",
  title: "La moneda subió 1000x. ¿Quién te la compra?",
  description:
    "Qué significa que una moneda suba 1000x, por qué quizás no puedas venderla a ese precio y cómo funciona la estafa conocida como pump and dump.",
  intro:
    "«$SCAM hace 1000x esta semana». Así decía el anuncio. La promesa es tentadora. Si ponés 10 dólares y el precio se multiplica por mil, terminás con 10.000 dólares. ¿O no?",
  content: (
    <>
      <p>
        Hagamos de cuenta que el anuncio acertó. El precio subió exactamente lo
        que prometía. ¿Cuánta plata podés llevarte?
      </p>
      <h2>Los 10.000 dólares de la pantalla</h2>
      <p>
        Imaginá que compraste 1.000 monedas a un centavo de dólar cada una.
        Gastaste 10 dólares en total. Casi nadie compra ni vende esa moneda.
      </p>
      <p>
        Unos días después, alguien paga 10 dólares por una sola moneda. Tu app
        usa el precio de la última venta para calcular cuánto valen todas las
        que tenés.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Lo que pagaste</b>
          <span>1.000 × US$ 0,01</span>
          <strong>US$ 10</strong>
        </div>
        <div>
          <b>Lo que muestra la app</b>
          <span>1.000 × US$ 10</span>
          <strong>US$ 10.000</strong>
        </div>
        <figcaption>
          Ejemplo ficticio con la moneda del anuncio, sin contar comisiones.
        </figcaption>
      </figure>
      <p>
        Decidís vender. La persona que pagó 10 dólares por una moneda ya compró
        la que quería. La única oferta que queda es de alguien que quiere
        comprar 100 monedas a un centavo cada una.
      </p>
      <p>
        Si aceptás,{" "}
        <strong>
          cobrás un dólar y te quedan 900 monedas que por ahora nadie quiere
          comprar.
        </strong>{" "}
        ¿Dónde están los otros 9.999 dólares? Nunca estuvieron en tu cuenta.
      </p>
      <p>
        Si podés vender tus monedas enseguida sin tener que bajar mucho el
        precio, se dice que hay <strong>liquidez</strong>. En nuestro ejemplo,
        hay muy poca.
      </p>
      <h2>¿Y si el que te recomienda comprar quiere vender?</h2>
      <p>
        Que haya poca liquidez no significa que haya una estafa. Pero hay
        quienes se aprovechan de lo fácil que es mover el precio cuando casi
        nadie compra ni vende.
      </p>
      <p>
        Imaginá que un grupo compra una gran cantidad de monedas a muy bajo
        precio. Después inventa el rumor de que una cadena de supermercados está
        por aceptarlas como medio de pago. A medida que más gente compra, el
        precio sube. El grupo comparte capturas del gráfico para convencer a los
        que todavía dudan.
      </p>
      <p>
        Vos ves la subida y pensás que el rumor debe ser cierto. Comprás antes
        de que suba más.{" "}
        <strong>
          ¿Quién te vendió las monedas? La misma persona que te convenció de
          comprarlas.
        </strong>
      </p>
      <p>
        Cuando los organizadores venden en masa, el precio puede desplomarse. A
        esta maniobra de inflar el precio y después vender se la conoce como{" "}
        <strong>pump and dump</strong>.
      </p>
      <p>
        ¿Cuánto tarda en pasar todo esto? En un caso que documentó la CFTC, un
        organismo regulador de Estados Unidos, el ciclo de compra y venta duró{" "}
        <strong>menos de ocho minutos</strong>.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            Una captura puede mostrar una suba real y aun así ser parte de una
            estafa.
          </strong>{" "}
          Si te prometen multiplicar tu plata en una semana, cerrá el anuncio.
          No compres por miedo a llegar tarde ni compartas la recomendación con
          tus amigos.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "CNMV · España",
      title: "Cómo inflan el precio de una moneda para venderla después",
      lang: "ES",
      illustration: "/ads/shitcoin-1000x.png",
      url: "https://www.cnmv.es/webservices/verdocumento/ver?t=%7Bdb5eded0-6c1a-4f7f-81e5-bedf2c8317bc%7D#page=10",
    },
    {
      site: "CFTC · Estados Unidos",
      title: "La maniobra que duró menos de ocho minutos",
      lang: "EN",
      illustration: "/ads/telegram-signals.png",
      url: "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/beware_virtual_currency_pump_dump.html",
    },
    {
      site: "Kraken",
      title: "La diferencia entre el último precio y lo que te ofrecen hoy",
      lang: "ES",
      illustration: "/ads/scarcity-21m.png",
      url: "https://support.kraken.com/es/articles/203053216-price-terminology",
    },
    {
      site: "Coinbase",
      title: "Por qué podés terminar vendiendo por menos de lo que esperabas",
      lang: "ES",
      illustration: "/learn/wallet.webp",
      url: "https://www.coinbase.com/es-es/learn/crypto-glossary/what-is-slippage-in-crypto-and-how-to-minimize-its-impact",
    },
    {
      site: "QuantaKrypto",
      title: "Por qué los estafadores te apuran para que actúes",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://quantakrypto.com/knowledge/why-do-scammers-rush-you",
    },
  ],
} satisfies Article;
