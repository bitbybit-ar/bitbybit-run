import Image from "next/image";
import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "nft-rare",
  name: "NFT y arte digital",
  category: "scams",
  updated: "2026-12-28",
  status: "approved",
  headline: "¿Quedan tres de qué?",
  reveal:
    "El anuncio te apuraba para que compraras un NFT. Dos NFT distintos pueden mostrar exactamente la misma imagen.",
  hook: "¿Qué pasó con el NFT que se anunció en el sitio oficial de Banksy?",
  title: "Si cualquiera puede guardar la imagen, ¿qué comprás con un NFT?",
  description:
    "Qué significa mintear un NFT, qué derechos tenés sobre la imagen y cómo un coleccionista terminó pagando por una obra falsamente atribuida a Banksy.",
  intro:
    "«NFT ULTRA RARO — quedan 3». Te gusta el paisaje del anuncio. Antes de tocar el botón «Mintear», le mandás el enlace a una amiga. A los pocos segundos te responde con una captura de su celular. Ya tiene el mismo paisaje de fondo de pantalla.",
  content: (
    <>
      <p>Si ella lo consiguió gratis, ¿por qué te están cobrando a vos?</p>
      <h2>El mismo paisaje, dos números distintos</h2>
      <p>
        Imaginá que una ilustradora hace diez copias de un dibujo y las numera a
        mano. Vos comprás la número 8 y tu amiga, la 9. Si las ponen una al lado
        de la otra, el dibujo es idéntico. Lo que distingue a cada ejemplar es
        el número.
      </p>
      <p>
        Ahora imaginá que la ilustradora ofrece diez NFT del mismo paisaje. Un{" "}
        <strong>NFT</strong> es una ficha digital con un identificador propio.
        Las siglas vienen del inglés <em>non-fungible token</em>. «No fungible»
        quiere decir que, aunque las dos fichas se vean iguales, una no
        reemplaza a la otra.
      </p>
      <p>
        El botón «<strong>Mintear</strong>» te propone crear y registrar una de
        esas fichas. En español también se dice <strong>acuñar</strong>. El
        número de cada ficha y la dirección de la billetera que la tiene se
        pueden consultar en un registro compartido llamado{" "}
        <strong>cadena de bloques</strong>.
      </p>
      <figure className={styles["two-paths"]}>
        {["8", "9"].map((id) => (
          <div key={id}>
            <Image
              src="/ads/nft-rare.png"
              alt="Paisaje de montañas al atardecer en un marco dorado"
              width={100}
              height={100}
              unoptimized
            />
            <b>NFT n.º {id}</b>
            <strong>
              {id === "8" ? "Tu billetera" : "La billetera de tu amiga"}
            </strong>
          </div>
        ))}
        <figcaption>
          Ejemplo ficticio. Dos NFT de la misma colección apuntan al mismo
          archivo.
        </figcaption>
      </figure>
      <p>
        Tu amiga puede guardar el paisaje mil veces y va a seguir teniendo un
        solo NFT, el número 9. Para que también tenga el 8, tendrías que
        transferírselo.
      </p>
      <p>
        ¿Y podrías imprimir el paisaje en remeras y venderlas?{" "}
        <strong>
          Comprar el NFT no te da automáticamente los derechos de autor sobre la
          obra.
        </strong>{" "}
        Para saber si podés usarla con fines comerciales, tendrías que revisar
        qué permisos te dio la ilustradora.
      </p>
      <h2>¿Cómo sabés que la ilustradora participó?</h2>
      <p>
        Esa es la parte que el número de la ficha no te puede aclarar.
        Cualquiera podría tomar el dibujo de la ilustradora y crear un NFT sin
        que ella se entere.
      </p>
      <p>
        En 2021 apareció en el sitio oficial de Banksy, el artista callejero, un
        enlace a la subasta de lo que parecía ser su primer NFT. Un
        coleccionista ofreció 100 ETH. Esa cantidad de ether, la moneda de la
        red Ethereum, equivalía entonces a unos 336.000 dólares. El vendedor
        aceptó.
      </p>
      <p>
        Poco después, el equipo de Banksy aclaró que el artista no tenía nada
        que ver con la subasta. El vendedor le devolvió el dinero al
        coleccionista.{" "}
        <strong>
          El registro mostraba qué billetera había recibido el NFT, pero no
          demostraba que Banksy hubiera creado la obra.
        </strong>
      </p>
      <h2>Entonces, ¿quedan tres de qué?</h2>
      <p>
        Si la ilustradora ofrece diez NFT y ya vendió siete, puede decir con
        toda honestidad que le quedan tres. También podría decirlo si ofreció
        diez mil y vendió 9.997.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            «Quedan 3» ni siquiera te dice cuántos había al principio.
          </strong>{" "}
          Si un anuncio te apura para que pagues, cerralo. Buscá otra forma de
          contactar a la artista, por fuera del anuncio, y preguntale si la
          colección es suya y qué incluye la compra.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "Elliptic",
      title: "La subasta que apareció en la web de Banksy",
      lang: "ES",
      illustration: "/ads/nft-rare.png",
      url: "https://www.elliptic.co/es/insights/was-a-fake-banksy-nft-just-sold-for-336000/",
    },
    {
      site: "The Guardian",
      title: "Por qué el coleccionista creyó que el NFT era auténtico",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://www.theguardian.com/technology/2021/sep/01/collector-buys-fake-banksy-nft-for-244000",
    },
    {
      site: "OMPI",
      title: "Qué derechos adquirís cuando comprás un NFT",
      lang: "ES",
      illustration: "/learn/history.webp",
      url: "https://www.wipo.int/es/web/wipo-magazine/articles/non-fungible-tokens-nfts-and-copyright-42365",
    },
    {
      site: "Ethereum.org",
      title: "Cómo se identifica un NFT y cómo se registra quién lo tiene",
      lang: "ES",
      illustration: "/learn/wallet.webp",
      url: "https://ethereum.org/es/nft/",
    },
    {
      site: "QuantaKrypto",
      title: "Cómo verificar un pedido por un canal independiente",
      lang: "EN",
      illustration: "/learn/nostr.webp",
      url: "https://quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
  ],
} satisfies Article;
