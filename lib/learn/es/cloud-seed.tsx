import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "cloud-seed",
  name: "Frase de recuperación",
  category: "wallet",
  updated: "2026-12-25",
  status: "approved",
  headline: "El respaldo tenía trampa",
  reveal:
    "Te ofrecían guardar tu frase de recuperación. Con esas palabras, alguien más podría abrir tu billetera.",
  hook: "¿Cómo recuperás el acceso si perdés el celular?",
  title: "Para qué sirve la frase de recuperación",
  description:
    "Cómo restaurar una billetera de Bitcoin, cuándo necesitás la passphrase, qué protege el PIN y cómo cuidar tu frase de recuperación.",
  intro:
    "Se te rompe el celular. Comprás otro, instalás la misma billetera y ves un saldo de cero. Antes de pensar que perdiste tus bitcoins, fijate si abriste la misma billetera.",
  content: (
    <>
      <h2>¿Dónde están tus bitcoins?</h2>
      <p>
        Bitcoin lleva un registro compartido de las transacciones. En este
        ejemplo, tu celular guarda las claves con las que autorizás los pagos.
        Al crear una billetera nueva, generás otras claves. Por eso podés ver un
        saldo vacío aunque tus bitcoins sigan donde estaban.
      </p>
      <p>
        Muchas billeteras te muestran una lista de palabras cuando las
        configurás. Esa lista se llama <strong>frase de recuperación</strong>,
        frase semilla o <em>seed</em>. Para recuperar tus claves, importa tanto
        qué palabras anotás como el orden en que las anotás.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Crear una billetera</b>
          <span>Generás claves nuevas.</span>
          <strong>Empezás de cero</strong>
        </div>
        <div>
          <b>Restaurar una billetera</b>
          <span>Usás tu respaldo original.</span>
          <strong>Recuperás tus claves</strong>
        </div>
        <figcaption>
          Son dos opciones que podés encontrar al abrir una app por primera vez.
          El nombre de cada opción varía.
        </figcaption>
      </figure>
      <h2>
        ¿Qué es una <em>passphrase</em>?
      </h2>
      <p>
        Algunas billeteras te permiten elegir una contraseña adicional llamada{" "}
        <em>passphrase</em>. Es opcional.{" "}
        <strong>
          La misma <em>seed</em> genera dos billeteras distintas según uses o no
          una <em>passphrase</em>.
        </strong>{" "}
        Cada una tiene sus propias claves y su propio saldo.
      </p>
      <p>
        Volvamos al celular nuevo. Si usabas una <em>passphrase</em> y al
        restaurar ingresás solo las palabras, vas a abrir otra billetera. Eso
        puede explicar por qué ves un saldo de cero.
      </p>
      <p>
        Para volver a la que usabas, necesitás{" "}
        <strong>
          las palabras y la <em>passphrase</em> exacta
        </strong>
        . Una mayúscula o un espacio de más pueden llevarte a otra billetera sin
        que aparezca un mensaje de error. Si la olvidás, las palabras solas no
        alcanzan para recuperar el acceso.
      </p>
      <h2>¿Y si tengo un PIN?</h2>
      <p>
        <strong>
          El PIN de la app solo protege el acceso a tu billetera en ese
          dispositivo.
        </strong>
      </p>
      <p>
        Imaginá que alguien encuentra una foto de tu frase de recuperación. Si
        guardaste tus bitcoins en la billetera sin <em>passphrase</em>, esa
        persona podría restaurarla en su celular y{" "}
        <strong>acceder a tus fondos sin conocer tu PIN</strong>.
      </p>
      <p>
        Si los guardaste en la billetera con <em>passphrase</em>,{" "}
        <strong>
          también necesitaría esa <em>passphrase</em> exacta
        </strong>
        .
      </p>
      <h2>Cómo guardar una copia que te sirva</h2>
      <p>
        Seguí las instrucciones de tu billetera. Si te indica anotar las
        palabras, copialas en orden y guardalas en un lugar privado, protegido
        del agua y del fuego. Si la app ofrece una prueba de respaldo, usala
        mientras todavía tenés acceso. Si dividiste el respaldo en varias
        partes, revisá cuántas te pide tu configuración.
      </p>
      <aside className={styles["note"]}>
        <strong>La pista del anuncio</strong>
        <p>
          Te invitaba a subir esas palabras a una página ajena. Evitá las
          capturas, el correo y los mensajes a soporte. Para restaurar, empezá
          por la guía oficial de la billetera que usás y comprobá que la
          aplicación sea auténtica.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "Trezor",
      title: "Respaldos de 12, 20 o 24 palabras",
      lang: "EN",
      url: "https://trezor.io/learn/security-privacy/personal-security-standards/understanding-trezor-wallet-backups-12-20-or-24-words",
      illustration: "/ads/cloud-seed.png",
    },
    {
      site: "Trezor",
      title: "Qué es una passphrase",
      lang: "EN",
      url: "https://trezor.io/guides/backups-recovery/advanced-wallets/what-is-a-passphrase",
    },
    {
      site: "Bitcoin.org",
      title: "Cómo proteger tu billetera",
      lang: "ES",
      url: "https://bitcoin.org/es/asegure-su-monedero",
    },
  ],
} satisfies Article;
