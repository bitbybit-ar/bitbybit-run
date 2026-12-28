import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "scarcity-21m",
  name: "El límite de 21 millones",
  category: "scams",
  updated: "2026-12-28",
  status: "draft",
  headline: "¿Cómo que «quedan»?",
  reveal:
    "El anuncio usó un límite real de Bitcoin para apurarte. La cifra de 21 millones no te dice cuántos bitcoins están a la venta.",
  hook: "¿Qué pasará cuando se emita el último bitcoin?",
  title: "¿De verdad solo quedan 21 millones de bitcoins?",
  description:
    "De dónde sale el límite de 21 millones de bitcoins, qué cambia con cada halving y cómo un anuncio usa un dato real para apurarte.",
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
      <h2>¿De dónde salen los 21 millones?</h2>
      <p>
        Los mineros agrupan transacciones en bloques. Las reglas de Bitcoin
        establecen cuántos bitcoins nuevos puede recibir el minero que consigue
        agregar un bloque al historial de la red.
      </p>
      <p>
        Al principio, el máximo era de 50 bitcoins (BTC) por bloque. Cada
        210.000 bloques, aproximadamente cada cuatro años, esa cantidad se
        reduce a la mitad. Primero bajó a 25, después a 12,5 y más tarde a 6,25.
        Cada una de esas reducciones se llama <strong>halving</strong>.
      </p>
      <p>
        En abril de 2024 ocurrió el cuarto halving. Así cambió el máximo de un
        bloque al siguiente.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Bloque 839.999</b>
          <span>Hasta</span>
          <strong>6,25 BTC nuevos</strong>
        </div>
        <div>
          <b>Bloque 840.000</b>
          <span>Hasta</span>
          <strong>3,125 BTC nuevos</strong>
        </div>
        <figcaption>
          El minero también puede cobrar comisiones. Esas se pagan con bitcoins
          que ya existían.
        </figcaption>
      </figure>
      <p>
        ¿Cuánto suma todo eso? En los primeros 210.000 bloques se podían crear
        hasta 10,5 millones de BTC. En los siguientes, hasta 5,25 millones. Cada
        período agrega la mitad que el anterior y el total se acerca a 21
        millones de BTC sin superarlos.
      </p>
      <p>
        ¿Y si tenías 1 BTC en tu billetera cuando se agregó el bloque 840.000?
        Seguías teniendo 1 BTC.{" "}
        <strong>
          El halving reduce a la mitad la emisión de nuevos bitcoins. Tu saldo
          queda intacto.
        </strong>
      </p>
      <h2>¿Qué pasará cuando se emita el último bitcoin?</h2>
      <p>
        Volvamos a los vinilos. Aunque la banda deje de fabricar discos, quien
        tenga uno puede vendérselo a otra persona.
      </p>
      <p>
        Los bitcoins que ya existen también van a poder seguir cambiando de
        manos. Y, a diferencia de un disco, un bitcoin se puede transferir en
        partes.{" "}
        <strong>
          Un BTC se divide en 100 millones de satoshis, también llamados sats.
        </strong>
      </p>
      <h2>Entonces, ¿por qué «Actuá YA»?</h2>
      <p>
        El anuncio quiere que sientas que, si esperás, te vas a quedar afuera.
        Pero el límite de 21 millones tampoco te dice cuánto va a valer bitcoin
        mañana. Si hay menos gente dispuesta a comprar al precio de hoy, el
        precio puede bajar aunque el límite siga siendo el mismo.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            El límite lo ponen las reglas de Bitcoin. El apuro lo pone quien
            quiere que le mandes plata.
          </strong>{" "}
          Si te prometen ganancias seguras y te presionan para transferir en el
          momento, cerrá la página y no mandes nada.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "We Are Bitcoin",
      title: "Qué cambió en el bloque 840.000",
      lang: "ES",
      illustration: "/ads/mining-rig.png",
      url: "https://www.wearebitcoin.org/es/news/2024/04/20/fourth-halving",
    },
    {
      site: "Mapping Bitcoin",
      title: "Qué es el halving y cómo limita la emisión",
      lang: "ES",
      illustration: "/ads/scarcity-21m.png",
      url: "https://mappingbitcoin.com/es/wiki/glossary/halving",
    },
    {
      site: "Bitcoin.org",
      title: "Cuántos bitcoin pueden existir y cómo se forma el precio",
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
