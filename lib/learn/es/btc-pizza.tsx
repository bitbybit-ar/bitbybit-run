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
    "Cómo Laszlo Hanyecz consiguió dos pizzas por 10.000 bitcoins en 2010 y por qué se recuerda el intercambio cada 22 de mayo.",
  intro:
    "Laszlo Hanyecz quería dos pizzas grandes. Quería que le sobrara pizza para el día siguiente.",
  content: (
    <>
      <h2>Un pedido bastante particular</h2>
      <p>
        El 18 de mayo de 2010, Laszlo publicó un mensaje en Bitcointalk, un foro
        donde se reunían los primeros usuarios de Bitcoin. Ofreció 10.000
        bitcoins a cambio de que alguien le hiciera llegar la cena.
      </p>
      <p>
        Le daba igual si la otra persona amasaba la pizza o la pedía por
        teléfono. Lo que quería probar era algo muy concreto. ¿Podía pagar con
        bitcoin y recibir comida en su casa sin tener que organizar el pedido él
        mismo?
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
        El otro participante del foro, Jeremy Sturdivant, usaba el apodo
        «jercos». Aceptó los bitcoins de Laszlo y encargó las pizzas a una
        pizzería. El local recibió el pago habitual por la comida. El acuerdo en
        bitcoin ocurrió entre los dos usuarios.
      </p>
      <p>
        Ese detalle cambia la historia. La pizzería podía participar sin saber
        qué era Bitcoin. Alcanzaba con que otra persona aceptara los bitcoins a
        cambio de resolver el pedido.
      </p>
      <h2>¿Por qué se celebra todos los años?</h2>
      <p>
        Es tentador multiplicar esos 10.000 bitcoins por el precio de hoy. Pero
        probá hacer la cuenta al revés. Si hubieras recibido los bitcoins en
        2010, ¿qué habrías podido comprar con ellos al día siguiente?
      </p>
      <p>
        Cada 22 de mayo, el <strong>Bitcoin Pizza Day</strong> recuerda una de
        las primeras compras de bienes físicos documentadas con bitcoin. El foro
        sigue abierto para leerlo. Buscá la publicación número 11 y vas a
        encontrar la respuesta de Laszlo, con la cena ya resuelta.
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
      title: "La historia del Bitcoin Pizza Day",
      lang: "ES / EN",
      url: "https://mappingbitcoin.com/es/wiki/glosario/dia-de-la-pizza-bitcoin",
    },
  ],
} satisfies Article;
