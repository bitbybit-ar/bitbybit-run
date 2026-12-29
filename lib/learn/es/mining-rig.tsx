import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "mining-rig",
  name: "Equipos de minería",
  category: "scams",
  updated: "2026-12-29",
  status: "approved",
  headline: "¿Y la factura de luz?",
  reveal:
    "El anuncio te apuraba con un 90 % de descuento. Todavía no sabés si el vendedor tiene el equipo ni cuánto te costaría mantenerlo encendido.",
  hook: "Si te regalaran el equipo, ¿podrías perder plata igual?",
  title: "¿Podés perder plata aunque te regalen un equipo para minar bitcoin?",
  description:
    "Cómo verificar una oferta de equipos para minar bitcoin y calcular cuánto cuesta la electricidad con un ejemplo del Antminer S19 Pro.",
  intro:
    "«Rig de minería -90% HOY». Hace un tiempo que querés probar cómo es minar bitcoin en casa. Justo te aparece este anuncio de un rig, como se les dice a los equipos de minería. Le preguntás al vendedor por qué está tan barato.",
  content: (
    <>
      <figure className={styles.inbox}>
        <figcaption>Mensaje ficticio del vendedor</figcaption>
        <blockquote>
          Estamos liquidando los últimos dos. Con lo que mina, en un mes
          recuperás lo que pagaste. Si me mandás la seña en bitcoin{" "}
          <mark>hoy</mark>, te guardo uno.
        </blockquote>
      </figure>
      <p>
        Te manda una foto de la caja y una ficha técnica. Buscás el modelo en la
        web del fabricante y coinciden hasta los detalles más chicos. ¿Qué
        acabás de comprobar?
      </p>
      <h2>El modelo existe. ¿Y el vendedor?</h2>
      <p>
        BITMAIN, uno de los fabricantes de equipos para minar bitcoin, publicó
        una lista de sitios fraudulentos que usaban su nombre y su logo.
        Cualquiera puede copiar también una foto y las especificaciones del
        producto.
      </p>
      <p>
        <strong>
          Que el modelo exista no demuestra que quien te pide la seña tenga uno
          para venderte.
        </strong>{" "}
        Si dice ser distribuidor oficial, buscá por tu cuenta el contacto del
        fabricante y consultale si lo reconoce. Compará el precio del mismo
        modelo, en el mismo estado, con el de otros vendedores.
      </p>
      <p>
        Ahora supongamos que el equipo llega, funciona y hasta te lo regalan.
        ¿Cuánto ganarías el primer mes?
      </p>
      <h2>La cuenta que falta en el anuncio</h2>
      <p>
        Para minar bitcoin se usan máquinas con chips llamados{" "}
        <strong>ASIC</strong>, diseñados para repetir a gran velocidad los
        cálculos que requiere la minería. Mientras trabajan, consumen
        electricidad.
      </p>
      <p>
        Tomemos un modelo real, el <strong>Antminer S19 Pro 110T</strong>. Según
        la ficha de BITMAIN, a 25 °C su potencia es de unos 3.250 watts, o 3,25
        kilowatts. En una hora de funcionamiento a esa potencia consume 3,25
        kilowatts hora (kWh). Esa es la unidad que aparece en tu factura de luz.
      </p>
      <p>
        Si trabaja a esa potencia las 24 horas durante 30 días, la cuenta es{" "}
        <strong>3,25 × 24 × 30 = 2.340 kWh</strong>.
      </p>
      <p>
        Imaginá que dos personas usan equipos idénticos y que cada una recibe
        ese mes el equivalente a 150 dólares en bitcoin. Lo único que cambia es
        la tarifa de luz.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Con luz a US$ 0,05 por kWh</b>
          <span>Electricidad · US$ 117</span>
          <strong>Quedan US$ 33</strong>
        </div>
        <div>
          <b>Con luz a US$ 0,10 por kWh</b>
          <span>Electricidad · US$ 234</span>
          <strong>Faltan US$ 84</strong>
        </div>
        <figcaption>
          Ejemplo ficticio. Las tarifas y los ingresos son ilustrativos. Solo
          descontamos la electricidad del equipo.
        </figcaption>
      </figure>
      <p>
        <strong>
          La segunda persona pierde plata incluso con el equipo gratis.
        </strong>{" "}
        Tendría que vender todo lo que minó y poner 84 dólares de su bolsillo
        para pagar la luz. Y todavía falta contar la refrigeración y las
        posibles reparaciones.
      </p>
      <p>
        Ahora volvé al mensaje del vendedor. ¿Cómo sabe que vas a recuperar lo
        que pagaste en un mes si ni siquiera te preguntó cuánto pagás por la
        luz?
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            El descuento se aplica una sola vez. La factura de luz llega todos
            los meses.
          </strong>{" "}
          Si te apuran para que mandes una seña antes de poder verificar quién
          vende el equipo y hacer tus propias cuentas, dejá pasar la oferta.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "BITMAIN",
      title: "La advertencia del fabricante sobre las tiendas falsas",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://support.bitmain.com/hc/en-us/articles/10222932129561-Statement-Regarding-Fraudulent-Websites",
    },
    {
      site: "BITMAIN",
      title: "La ficha técnica del Antminer S19 Pro",
      lang: "EN",
      illustration: "/ads/mining-rig.png",
      url: "https://support.bitmain.com/hc/en-us/articles/900000261726-S19-Pro-Specifications",
    },
    {
      site: "We Are Bitcoin",
      title: "Qué hacen los mineros y cómo cobran",
      lang: "ES",
      illustration: "/ads/browser-miner.png",
      url: "https://www.wearebitcoin.org/es/learn/bitcoin-miners",
    },
    {
      site: "Mapping Bitcoin",
      title: "Qué es un ASIC y por qué se usa para minar bitcoin",
      lang: "ES",
      illustration: "/learn/history.webp",
      url: "https://mappingbitcoin.com/es/wiki/glossary/asic",
    },
    {
      site: "FTC",
      title: "Cómo detectar anuncios falsos que ofrecen grandes descuentos",
      lang: "ES",
      illustration: "/ads/scarcity-21m.png",
      url: "https://consumidor.ftc.gov/alertas-para-consumidores/2025/08/ese-anuncio-en-redes-sociales-con-precios-superbajos-en-marcas-reconocidas-podria-ser-una-estafa",
    },
    {
      site: "QuantaKrypto",
      title: "Por qué los estafadores quieren que decidas rápido",
      lang: "EN",
      illustration: "/ads/telegram-signals.png",
      url: "https://quantakrypto.com/knowledge/why-do-scammers-rush-you",
    },
  ],
} satisfies Article;
