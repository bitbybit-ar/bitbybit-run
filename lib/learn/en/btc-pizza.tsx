import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "btc-pizza",
  name: "Bitcoin Pizza Day",
  category: "history",
  updated: "2026-12-25",
  status: "verified",
  headline: "That was some expensive pizza",
  reveal:
    "The ad was a joke. The trade of 10,000 bitcoins for two pizzas really happened in 2010.",
  hook: "How did they pay with bitcoin if the pizza shop charged dollars?",
  title: "The two pizzas that made history",
  description:
    "How Laszlo Hanyecz got two pizzas for 10,000 bitcoins in 2010 and why people celebrate the exchange every May 22.",
  intro:
    "Three days after offering 10,000 bitcoins for two pizzas, Laszlo Hanyecz went back to the forum with a question. Had he offered too little?",
  content: (
    <>
      <h2>An unusual order</h2>
      <p>
        On May 18, 2010, Laszlo posted a message on Bitcointalk, a forum where
        early Bitcoin users gathered. He wanted two large pizzas so he’d have a
        few slices left over for the next day.
      </p>
      <p>
        He didn’t mind whether someone made the pizzas from scratch or ordered
        them over the phone.{" "}
        <strong>
          He wanted to see if he could pay in bitcoin and get food delivered to
          his home
        </strong>{" "}
        without having to arrange the order himself.
      </p>
      <figure className={styles["dispatch"]}>
        <span className={styles.pizzeria} aria-hidden="true" />
        <div>
          <time dateTime="2010-05-22">May 22, 2010</time>
          <strong>The pizzas arrived!</strong>
          <p>
            Four days after posting his offer, Laszlo returned to the forum to
            confirm the trade, share photos and thank “jercos.”
          </p>
        </div>
      </figure>
      <h2>Who got the bitcoins?</h2>
      <p>
        The person behind the username “jercos” was Jeremy Sturdivant, another
        forum member.{" "}
        <strong>
          Jeremy received Laszlo’s bitcoins, ordered the pizzas and paid for
          them.
        </strong>
      </p>
      <p>
        The pizza shop could take payment in dollars as usual. The bitcoin
        changed hands between the two forum members.
      </p>
      <h2>Why celebrate every year?</h2>
      <p>
        It’s tempting to multiply those 10,000 bitcoins by today’s price. But in
        2010, to use bitcoin as money, you first had to find someone who would
        accept it. If you’d been in Jeremy’s shoes, what could you have bought
        with those bitcoins the next day?
      </p>
      <p>
        <strong>
          Every May 22, Bitcoin Pizza Day commemorates one of the earliest
          documented purchases of physical goods with bitcoin.
        </strong>{" "}
        You can still read the exchange. In{" "}
        <a
          href="https://bitcointalk.org/index.php?topic=137.msg1181#msg1181"
          target="_blank"
          rel="noopener noreferrer"
        >
          post 8
        </a>
        , Laszlo wonders if he’s offering too little. By{" "}
        <a
          href="https://bitcointalk.org/index.php?topic=137.msg1195#msg1195"
          target="_blank"
          rel="noopener noreferrer"
        >
          post 11
        </a>
        , dinner has arrived.
      </p>
    </>
  ),
  links: [
    {
      site: "Bitcointalk",
      title: "Laszlo’s original request",
      lang: "EN",
      url: "https://bitcointalk.org/index.php?topic=137.0",
    },
    {
      site: "Mapping Bitcoin",
      illustration: "/ads/scarcity-21m.png",
      title: "The story of Bitcoin Pizza Day",
      lang: "ES / EN",
      url: "https://mappingbitcoin.com/es/wiki/glosario/dia-de-la-pizza-bitcoin",
    },
    {
      site: "CriptoNoticias",
      illustration: "/ads/btc-pizza.png",
      title: "Laszlo’s two pizzas and the photo he shared on the forum",
      lang: "ES",
      url: "https://www.criptonoticias.com/comunidad/bitcoin-pizza-day-primera-compra-btc-historia/",
    },
    {
      site: "Bitcoin.org",
      illustration: "/learn/wallet.webp",
      title: "Why do bitcoins have value?",
      lang: "EN",
      url: "https://bitcoin.org/en/faq#why-do-bitcoins-have-value",
    },
  ],
} satisfies Article;
