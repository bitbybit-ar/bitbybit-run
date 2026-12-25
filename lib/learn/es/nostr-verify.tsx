import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "nostr-verify",
  name: "Identidad en Nostr",
  category: "nostr",
  updated: "2026-12-25",
  status: "draft",
  headline: "¿Qué te dice esa tilde?",
  reveal:
    "Dos perfiles pueden tener la misma foto y el mismo nombre. Una dirección de Nostr te da otra pista para distinguirlos.",
  hook: "¿Cómo comprobás a qué perfil apunta un sitio de confianza?",
  title: "Cómo verificar un perfil de Nostr con NIP-05",
  description:
    "Aprendé a comparar dos perfiles de Nostr, revisar el dominio de una dirección NIP-05 y entender qué comprueba tu aplicación.",
  intro:
    "Tu club publica que su entrenadora usa la dirección ana@club.example en Nostr. Buscás a Ana y aparecen dos perfiles con la misma foto. ¿Cuál seguís?",
  content: (
    <>
      <h2>El dato que distingue dos perfiles</h2>
      <p>
        Nostr es una red en la que podés usar distintas aplicaciones para seguir
        a las mismas personas. Cada perfil se identifica por una{" "}
        <strong>clave pública</strong>, una secuencia larga que muchas apps
        muestran con el prefijo <code>npub</code>. El nombre y la foto se pueden
        copiar. Para distinguir los perfiles, mirá sus claves.
      </p>
      <p>
        <strong>
          NIP-05 permite asociar una clave pública con un nombre fácil de
          recordar.
        </strong>{" "}
        Aunque la dirección se parece a un correo electrónico, acá sirve para
        consultar qué clave reconoce un sitio para ese nombre.
      </p>
      <h2>Qué comprueba la aplicación</h2>
      <p>
        Si el perfil declara <strong>ana@club.example</strong>, la app separa el
        nombre «ana» del dominio «club.example». Le pregunta a ese sitio qué
        clave pública tiene registrada para Ana. Luego compara la respuesta con
        la clave del perfil que estás mirando.
      </p>
      <figure className={styles["key-check"]}>
        <figcaption>Ejemplo ficticio · Claves abreviadas</figcaption>
        <div className={styles["registry"]}>
          <b>club.example</b>
          <span>
            ana → <code>7da2…19be</code>
          </span>
        </div>
        <div className={styles["profiles"]}>
          {["7da2…19be", "9f40…505c"].map((key, i) => (
            <div key={key}>
              <span className={styles.avatar} aria-hidden="true" />
              <b>Ana</b>
              <code>{key}</code>
              <strong>{i ? "Clave distinta" : "✓ Coincide"}</strong>
            </div>
          ))}
        </div>
        <p>
          La app compara las claves completas. Solo el primer perfil coincide
          con el registro del club.
        </p>
      </figure>
      <details className={styles["lookup"]}>
        <summary>Ver la consulta que hace la app</summary>
        <p>
          Para este ejemplo, la app busca el archivo público del dominio en esta
          dirección ficticia.
        </p>
        <code>https://club.example/.well-known/nostr.json?name=ana</code>
        <p>
          Lee el valor de <code>ana</code> dentro de <code>names</code>. El
          archivo expresa la clave en hexadecimal. Tu app puede mostrar la misma
          clave en formato <code>npub</code>. Para compararlas, la app usa una
          representación común.
        </p>
      </details>
      <h2>Qué podés revisar vos</h2>
      <p>
        Abrí el perfil y buscá la dirección NIP-05.{" "}
        <strong>
          Comprobá que el dominio después de la arroba coincida con el que
          publicó el club en su sitio oficial.
        </strong>{" "}
        Por ejemplo, <code>club.example</code> y{" "}
        <code>club-running.example</code> son sitios distintos. Ambos podrían
        mostrar una tilde para su propia «ana».
      </p>
      <p>
        Si tu aplicación permite buscar por dirección, pegá la dirección
        completa que obtuviste del club. Si quedan dudas, pedile a Ana su clave
        pública por un canal que ya uses con ella y compará el dato completo con
        el del perfil.
      </p>
      <aside className={styles["note"]}>
        <strong>¿Y si falta la tilde?</strong>
        <p>
          Ana podría no haber configurado NIP-05 o el sitio podría estar caído.
          <strong>
            Una coincidencia confirma el vínculo con ese dominio.
          </strong>{" "}
          Para decidir si confiás en la persona, también importa quién
          administra el sitio.
        </p>
      </aside>
      <p>
        <strong>
          Para comprobar el perfil de otra persona alcanza con datos públicos.
        </strong>{" "}
        Si un anuncio te pide tu clave privada, que puede empezar con{" "}
        <code>nsec</code>, cerralo.
      </p>
    </>
  ),
  links: [
    {
      site: "Nostr.how",
      title: "Cómo configurar tu identificador",
      lang: "ES",
      url: "https://nostr.how/es/guides/get-verified",
      photo: "/learn/nostr-source.webp",
    },
    {
      site: "LaWallet",
      title: "Cómo valida LaWallet una dirección",
      lang: "EN",
      url: "https://docs.lawallet.io/docs/architecture/nostr-identity-claims",
    },
    {
      site: "Nostr",
      title: "La especificación original de NIP-05",
      lang: "EN",
      url: "https://github.com/nostr-protocol/nips/blob/master/05.md",
    },
  ],
} satisfies Article;
