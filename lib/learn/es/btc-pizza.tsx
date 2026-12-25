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
      <h2>¿Por qué se celebra todos los años?</h2>
      <p>
        Es tentador multiplicar esos 10.000 bitcoins por el precio de hoy. Pero
        en 2010, para usar bitcoin como dinero, primero había que encontrar a
        alguien que lo aceptara. Si hubieras estado en el lugar de Jeremy, ¿qué
        habrías podido comprar con esos bitcoins al día siguiente?
      </p>
      <p>
        <strong>
          Cada 22 de mayo, el Bitcoin Pizza Day recuerda una de las primeras
          compras de bienes físicos documentadas con bitcoin.
        </strong>{" "}
        Todavía podés leer el intercambio. En el mensaje número 8, Laszlo se
        pregunta si está ofreciendo poco. En el 11, ya tiene la cena en casa.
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
