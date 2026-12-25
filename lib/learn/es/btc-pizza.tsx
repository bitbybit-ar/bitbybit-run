import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "btc-pizza",
  name: "Bitcoin Pizza Day",
  category: "history",
  updated: "2026-12-25",
  status: "draft",
  headline: "Esa pizza salió carísima",
  reveal:
    "El anuncio era una broma. El intercambio de 10.000 bitcoins por dos pizzas ocurrió de verdad en 2010.",
  hook: "¿Cómo hicieron para pagar si la pizzería cobraba en dólares?",
  title: "Las dos pizzas que hicieron historia",
  description:
    "Cómo Laszlo Hanyecz pagó 10.000 bitcoins por dos pizzas en 2010 y qué nos enseña ese intercambio sobre el valor de aceptar bitcoin como pago.",
  intro:
    "Tres días después de ofrecer 10.000 bitcoins por dos pizzas, Laszlo Hanyecz volvió al foro con una duda. ¿Se habría quedado corto?",
  content: (
    <>
      <h2>Un pedido bastante particular</h2>
      <p>
        El 18 de mayo de 2010, Laszlo publicó un mensaje en Bitcointalk, un foro
        donde se reunían los primeros usuarios de Bitcoin. Quería dos pizzas
        grandes para que le sobraran unas porciones para el día siguiente.
      </p>
      <p>
        Le daba igual si alguien amasaba la pizza o la pedía por teléfono.{" "}
        <strong>
          Quería probar si podía pagar con bitcoin y recibir comida en su casa
        </strong>{" "}
        sin tener que organizar el pedido él mismo.
      </p>
      <figure className={styles["dispatch"]}>
        <span className={styles.pizzeria} aria-hidden="true" />
        <div>
          <time dateTime="2010-05-22">22 de mayo de 2010</time>
          <strong>¡Llegaron las pizzas!</strong>
          <p>
            Cuatro días después de publicar su oferta, Laszlo volvió al foro
            para confirmar el intercambio, compartir fotos y agradecerle a
            «jercos».
          </p>
        </div>
      </figure>
      <h2>¿Quién recibió los bitcoins?</h2>
      <p>
        Detrás del apodo «jercos» estaba Jeremy Sturdivant, otro usuario del
        foro.{" "}
        <strong>
          Jeremy recibió los bitcoins de Laszlo y se encargó de pedir y pagar
          las pizzas.
        </strong>
      </p>
      <p>
        La pizzería podía cobrar en dólares como cualquier otro día. El
        intercambio en bitcoin ocurrió entre los dos usuarios del foro.
      </p>
      <h2>¿Qué les daba valor a esos bitcoins?</h2>
      <p>
        Ponete en el lugar de Jeremy. Acabás de pagar dos pizzas para otra
        persona y ahora tenés 10.000 bitcoins. ¿Qué podés hacer con ellos?
      </p>
      <p>
        Imaginá que al día siguiente querés comprar un libro. Si le ofrecés a la
        librera dos pizzas a cambio, el trato depende de que justo ese día tenga
        ganas de comer pizza.
      </p>
      <p>
        Si la librera acepta bitcoin, podés pagarle con parte de lo que
        recibiste de Laszlo. Un mes después, ella podría usar esos mismos
        bitcoins para encargar más libros a una editorial que también los
        acepte.
      </p>
      <p>
        <strong>
          En este ejemplo, bitcoin funciona como medio de intercambio.
        </strong>{" "}
        Esa es una de las funciones del dinero. Parte de su valor está en que
        quien lo recibe puede volver a usarlo.
      </p>
      <h2>¿Por qué se celebra todos los años?</h2>
      <p>
        Volvé por un momento a 2010. Laszlo no sabía si alguien iba a aceptar su
        oferta. Cuando Jeremy dijo que sí, ambos pudieron ponerle un precio en
        bitcoin a algo tan cotidiano como una cena.
      </p>
      <p>
        <strong>
          Cada 22 de mayo, el Bitcoin Pizza Day recuerda una de las primeras
          compras de bienes físicos documentadas con bitcoin.
        </strong>{" "}
        Todavía podés leer el intercambio. En el{" "}
        <a
          href="https://bitcointalk.org/index.php?topic=137.msg1181#msg1181"
          target="_blank"
          rel="noopener noreferrer"
        >
          mensaje número 8
        </a>
        , Laszlo se pregunta si está ofreciendo poco. En el{" "}
        <a
          href="https://bitcointalk.org/index.php?topic=137.msg1195#msg1195"
          target="_blank"
          rel="noopener noreferrer"
        >
          número 11
        </a>
        , ya tiene la cena en casa.
      </p>
    </>
  ),
  links: [
    {
      site: "Bitcointalk",
      title: "El pedido original de Laszlo",
      lang: "EN",
      url: "https://bitcointalk.org/index.php?topic=137.0",
    },
    {
      site: "Mapping Bitcoin",
      illustration: "/ads/scarcity-21m.png",
      title: "La historia del Bitcoin Pizza Day",
      lang: "ES / EN",
      url: "https://mappingbitcoin.com/es/wiki/glosario/dia-de-la-pizza-bitcoin",
    },
    {
      site: "CriptoNoticias",
      illustration: "/ads/btc-pizza.png",
      title: "Las dos pizzas de Laszlo y la foto que compartió en el foro",
      lang: "ES",
      url: "https://www.criptonoticias.com/comunidad/bitcoin-pizza-day-primera-compra-btc-historia/",
    },
    {
      site: "Bitcoin.org",
      illustration: "/learn/wallet.webp",
      title: "¿Por qué tienen valor los bitcoins?",
      lang: "ES",
      url: "https://bitcoin.org/es/faq#:~:text=Los%20Bitcoins%20tienen%20valor%20porque%20son%20%C3%BAtiles%20como%20moneda",
    },
  ],
} satisfies Article;
