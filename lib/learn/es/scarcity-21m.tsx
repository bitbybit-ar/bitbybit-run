import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "scarcity-21m",
  name: "El límite de 21 millones",
  category: "scams",
  updated: "2026-12-28",
  status: "approved",
  headline: "¿Cómo que «quedan»?",
  reveal:
    "El anuncio usó un límite real de Bitcoin para apurarte. La cifra de 21 millones no te dice cuántos bitcoins están a la venta.",
  hook: "¿Qué tienen en común este anuncio y una entrada para un recital?",
  title: "¿De verdad solo quedan 21 millones de bitcoins?",
  description:
    "Por qué Bitcoin tiene un límite de 21 millones y cómo detectar una estafa que usa esa cifra para apurarte a transferir plata.",
  intro:
    "Tu banda favorita anuncia que va a sacar una edición de 1.000 discos de vinilo. Al día siguiente, una disquería publica «¡Últimas unidades!». ¿Podés saber cuántos discos le quedan a la disquería con solo leer el anuncio de la banda?",
  content: (
    <>
      <p>
        Con el anuncio que acabás de ver pasa algo parecido. Leelo otra vez.
      </p>
      <figure className={styles.inbox}>
        <figcaption>Anuncio de BitByBit RUN</figcaption>
        <blockquote>
          ¡Solo <mark>quedan</mark> 21M! Actuá YA
        </blockquote>
      </figure>
      <p>
        La trampa está en la palabra «quedan».{" "}
        <strong>
          Las reglas de Bitcoin permiten crear hasta 21 millones de bitcoins en
          total.
        </strong>{" "}
        Esa cifra no te dice cuántos faltan por emitir ni cuántos están a la
        venta hoy.
      </p>
      <h2>¿Por qué 21 millones?</h2>
      <p>
        En 2009, alguien le hizo esa misma pregunta a Satoshi Nakamoto, el
        creador de Bitcoin. En un correo, Satoshi explicó que eligió la cifra
        haciendo una estimación. Quería que los precios en bitcoin se parecieran
        a los que la gente ya conocía, pero era difícil anticipar cuántas
        personas iban a usarlo.
      </p>
      <p>
        ¿Y qué impide que alguien cree más? Los mineros agrupan las
        transacciones en bloques. Las reglas de Bitcoin fijan de antemano
        cuántos bitcoins nuevos se pueden crear en cada bloque. La suma de esos
        máximos se acerca a 21 millones sin superarlos. Las computadoras que
        verifican esas reglas, llamadas <strong>nodos</strong>, rechazan
        cualquier bloque que intente superar el máximo permitido.
      </p>
      <p>
        Volvamos a los vinilos. Aunque la banda deje de fabricar discos, alguien
        que tiene uno puede venderlo. Con los bitcoins pasa lo mismo.{" "}
        <strong>
          Cuando termine la emisión, los que ya existen podrán seguir cambiando
          de manos.
        </strong>
      </p>
      <h2>¿Y si te dan solo cinco minutos?</h2>
      <p>
        Ahora imaginá que esa misma banda anuncia un recital. Estás buscando una
        entrada y alguien te escribe por privado.
      </p>
      <figure className={styles.inbox}>
        <figcaption>Mensaje ficticio</figcaption>
        <blockquote>
          Me quedan 3 entradas. Te guardo una por <mark>5 minutos</mark>. Si no
          me llega la seña, se la vendo a otra persona.
        </blockquote>
      </figure>
      <p>
        Hace un momento te preguntabas «¿Puedo confiar en esta persona?». Ahora
        estás pensando «¿Llego a transferir en cinco minutos?».{" "}
        <strong>Ese cambio de pregunta es lo que busca el estafador.</strong>
      </p>
      <p>
        Que el recital exista no te garantiza que esa persona tenga una entrada
        para venderte. Dejá pasar los cinco minutos y buscá los puntos de venta
        en el sitio oficial de la banda.
      </p>
      <p>
        Volvé al anuncio de Bitcoin. El «Actuá YA» cumple la misma función que
        esos cinco minutos. Quiere que transfieras por miedo a quedarte afuera,
        antes de averiguar quién está detrás de la oferta.
      </p>
      <p>
        El límite de 21 millones tampoco garantiza que el precio vaya a subir.
        Si cae la demanda, el precio puede bajar.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            El límite de 21 millones es real. El apuro lo pone quien te pide la
            plata.
          </strong>{" "}
          Cerrá la página y no mandes nada. Si el mensaje dice venir de una
          empresa conocida, contactala por un canal oficial que hayas buscado
          por tu cuenta.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "Satoshi Nakamoto · Archivo de Martti Malmi",
      title: "El correo de 2009 sobre la elección de los 21 millones",
      lang: "EN",
      illustration: "/learn/history.webp",
      url: "https://mmalmi.github.io/satoshi/#:~:text=My%20choice%20for%20the%20number%20of%20coins",
    },
    {
      site: "We Are Bitcoin",
      title: "Cómo verifican los nodos que se cumplan las reglas",
      lang: "ES",
      illustration: "/ads/scarcity-21m.png",
      url: "https://www.wearebitcoin.org/es/learn/bitcoin-nodes",
    },
    {
      site: "Bitcoin.org",
      title: "Cuántos bitcoins pueden existir y cómo se forma el precio",
      lang: "ES",
      illustration: "/learn/wallet.webp",
      url: "https://bitcoin.org/es/faq#:~:text=%C2%BFC%C3%B3mo%20se%20crean%20los%20bitcoins%3F",
    },
    {
      site: "QuantaKrypto",
      title: "Por qué los estafadores quieren que actúes rápido",
      lang: "EN",
      illustration: "/ads/lambo-90-days.png",
      url: "https://quantakrypto.com/knowledge/why-do-scammers-rush-you",
    },
    {
      site: "CNV · Argentina",
      title: "Cómo reconocer falsas inversiones en redes sociales",
      lang: "ES",
      url: "https://www.argentina.gob.ar/noticias/advertencia-al-p%C3%BAblico-inversor-sobre-nuevas-estafas-virtuales",
    },
  ],
} satisfies Article;
