import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "cloud-seed",
  name: "Frase de recuperación",
  category: "wallet",
  updated: "2026-12-25",
  status: "draft",
  headline: "El respaldo tenía trampa",
  reveal:
    "Te ofrecían guardar tu frase de recuperación. Con esas palabras, alguien más podría abrir tu billetera.",
  hook: "¿Cómo recuperás el acceso si perdés el celular?",
  title: "Para qué sirve la frase de recuperación",
  description:
    "Qué diferencia hay entre crear y restaurar una billetera de Bitcoin, qué protege el PIN y cómo cuidar tu frase de recuperación.",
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
        frase semilla o <em>seed</em>. Las palabras y su orden permiten volver a
        generar las claves de la billetera original.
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
      <h2>¿Y si tengo un PIN?</h2>
      <p>
        Imaginá que alguien encuentra una foto de tu frase. Aunque desconozca el
        PIN que usás para abrir la app en tu celular, podría restaurar una
        billetera básica en otro dispositivo. El PIN protege el acceso a la app
        en ese dispositivo. Para restaurar la billetera en otro, lo que cuenta
        es el respaldo.
      </p>
      <p>
        Algunas configuraciones requieren algo más. Si elegiste una contraseña
        adicional para la recuperación, llamada <em>passphrase</em>, también vas
        a necesitarla. Si dividiste el respaldo en varias partes, revisá cuántas
        te pide tu configuración.
      </p>
      <h2>Cómo guardar una copia que te sirva</h2>
      <p>
        Seguí las instrucciones de tu billetera. Si te indica anotar las
        palabras, copialas en orden y guardalas en un lugar privado, protegido
        del agua y del fuego. Si la app ofrece una prueba de respaldo, usala
        mientras todavía tenés acceso.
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
      photo: "/learn/trezor-source.webp",
    },
    {
      site: "Bitcoin.org",
      title: "Cómo proteger tu billetera",
      lang: "ES",
      url: "https://bitcoin.org/es/asegure-su-monedero",
    },
  ],
} satisfies Article;
