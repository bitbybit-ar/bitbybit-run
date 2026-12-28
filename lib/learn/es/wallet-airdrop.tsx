import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "wallet-airdrop",
  name: "Airdrops y permisos",
  category: "wallet",
  updated: "2026-12-28",
  status: "draft",
  headline: "¿Qué te pedían que firmaras?",
  reveal:
    "Este anuncio era una simulación. No conectaste ninguna billetera. En una página falsa, el botón para reclamar un regalo puede esconder un pedido de permiso para gastar tus fichas.",
  hook: "¿Qué diferencia hay entre conectar tu billetera y dar permiso para gastar?",
  title: "Si me van a regalar fichas, ¿por qué quieren gastar las mías?",
  description:
    "Cómo reconocer un airdrop falso, qué puede ver una página al conectar tu billetera y qué hacer si ya firmaste un permiso de gasto.",
  intro:
    "Hace meses que jugás al mismo juego y ya juntaste 80 gemas. Un día te aparece un anuncio con el logo del juego. Por su aniversario, regalan 50 estrellas a quienes hayan jugado durante el último mes. Vos jugaste ayer.",
  content: (
    <>
      <p>
        El anuncio dice «Conectá tu wallet al airdrop». Una{" "}
        <strong>wallet</strong> es una billetera digital. Un{" "}
        <strong>airdrop</strong> es un reparto de fichas digitales, también
        llamadas <em>tokens</em>. Algunos proyectos las reparten para premiar a
        sus primeros usuarios o darse a conocer.
      </p>
      <p>
        En este juego imaginario, las gemas y las estrellas son dos tipos de
        fichas que guardás en tu billetera de Ethereum. Si te aparece un anuncio
        así,{" "}
        <strong>
          cerralo y comprobá desde el propio juego si existe la promoción.
        </strong>
      </p>
      <h2>¿Qué puede hacer la página cuando te conectás?</h2>
      <p>
        Supongamos que ya tocaste «Conectar wallet» y aceptaste la conexión.
        Ahora la página puede ver la dirección pública de tu cuenta y enviarte
        pedidos para que los revises en tu billetera.{" "}
        <strong>
          La conexión por sí sola no le da permiso para gastar tus gemas.
        </strong>
      </p>
      <p>
        Volvés a la página y tocás «Reclamar». Se abre tu billetera otra vez.
        Leé lo que dice cada pantalla.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>En la página</b>
          <span>Regalo de aniversario</span>
          <strong>Recibí 50 estrellas</strong>
        </div>
        <div>
          <b>En tu billetera</b>
          <span>Solicitud de permiso</span>
          <strong>Permitir que la aplicación gaste hasta 80 gemas</strong>
        </div>
        <figcaption>
          Ejemplo ficticio. Los nombres y mensajes cambian según la billetera.
        </figcaption>
      </figure>
      <p>
        ¿Viste qué cambió? Esperabas <strong>recibir estrellas</strong> y te
        piden permiso para <strong>gastar gemas</strong>. Si aceptás, la
        aplicación podría llevarse las 80 que juntaste sin volver a preguntarte.
        Rechazá el pedido y cerrá la página.
      </p>
      <h2>¿Y si solo te piden una firma?</h2>
      <p>
        Firmar un mensaje con tu billetera puede servir para demostrar que
        controlás una cuenta. Pero también hay mensajes que autorizan a otra
        persona a mover tus fichas más adelante.{" "}
        <strong>
          Si no entendés qué te piden que firmes, rechazá la solicitud.
        </strong>
      </p>
      <p>
        Podrías firmar hoy, ver las 80 gemas en tu billetera e irte a dormir
        tranquilo. Mañana, quien tenga esa autorización podría usarla.{" "}
        <strong>
          Que tu saldo siga igual después de firmar no significa que tus fichas
          estén a salvo.
        </strong>
      </p>
      <h2>¿Qué hago si ya acepté?</h2>
      <p>
        <strong>Si solo conectaste la cuenta</strong>, desconectá el sitio desde
        tu billetera. No vuelvas al anuncio para hacerlo.
      </p>
      <p>
        <strong>
          Si aprobaste un permiso de gasto, desconectar el sitio no lo cancela.
        </strong>{" "}
        Revisá los permisos activos y anulá cuanto antes el que le diste. A eso
        se le llama <strong>revocar</strong> un permiso.
      </p>
      <p>
        <strong>Si firmaste un mensaje y no sabés qué autorizaste</strong>,
        contactá de inmediato al soporte oficial desde la aplicación de tu
        billetera. Algunas firmas no aparecen en la lista de permisos activos.
        Nunca compartas tu frase de recuperación.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            Para recibir un pago en la red Bitcoin alcanza con compartir una
            dirección de recepción de tu billetera.
          </strong>{" "}
          Quien te va a pagar no necesita permiso para gastar lo que ya tenés.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "MetaMask",
      title: "Cómo reconocer un airdrop falso",
      lang: "EN",
      illustration: "/ads/wallet-airdrop.png",
      url: "https://support.metamask.com/stay-safe/protect-yourself/tokens-and-transactions/how-to-tell-the-difference-between-a-regular-airdrop-and-airdrop-phishing-scams/",
    },
    {
      site: "MetaMask",
      title: "Qué puede ver una aplicación cuando conectás tu billetera",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://support.metamask.com/more-web3/dapps/connecting-to-a-dapp/",
    },
    {
      site: "MetaMask",
      title: "Qué autorizás al aceptar un permiso de gasto",
      lang: "EN",
      illustration: "/ads/lambo-90-days.png",
      url: "https://support.metamask.com/stay-safe/safety-in-web3/what-is-a-token-approval/",
    },
    {
      site: "MetaMask",
      title: "Cómo pueden usar una firma para mover tus fichas más adelante",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://support.metamask.com/stay-safe/protect-yourself/wallet-and-hardware/signature-phishing/",
    },
    {
      site: "Ethereum.org",
      title: "Cómo revisar y revocar permisos de gasto",
      lang: "ES",
      illustration: "/ads/cloud-seed.png",
      url: "https://ethereum.org/es/guides/how-to-revoke-token-access/",
    },
    {
      site: "We Are Bitcoin",
      title: "Cómo recibir tu primer pago en bitcoin",
      lang: "ES",
      illustration: "/ads/btc-pizza.png",
      url: "https://www.wearebitcoin.org/es/learn/how-to-use-a-bitcoin-wallet",
    },
  ],
} satisfies Article;
