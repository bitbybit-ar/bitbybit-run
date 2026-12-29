import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "shitcoin-1000x",
  name: "The 1000x promise",
  category: "scams",
  updated: "2026-12-28",
  status: "verified",
  headline: "Who’s buying your coins?",
  reveal:
    "The ad promised a thousandfold price increase. The person rushing you to buy might be waiting to sell you their own coins.",
  hook: "How can your app show $10,000 when you can barely get a dollar?",
  title: "The coin went up 1000x. Who’s buying it from you?",
  description:
    "What a 1000x price increase means, why you might not be able to sell at that price and how a pump-and-dump scam works.",
  intro:
    "“$SCAM does 1000x this week.” That’s what the ad said. It’s a tempting promise. If you put in $10 and the price multiplies by a thousand, you’ll end up with $10,000. Or will you?",
  content: (
    <>
      <p>
        Let’s say the ad got it right. The price went up exactly as promised.
        How much money can you walk away with?
      </p>
      <h2>The $10,000 on your screen</h2>
      <p>
        Imagine you bought 1,000 coins for a penny each. You spent $10 in all.
        Hardly anyone buys or sells this coin.
      </p>
      <p>
        A few days later, someone pays $10 for a single coin. Your app uses the
        price of that last sale to calculate what all your coins are worth.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>What you paid</b>
          <span>1,000 × $0.01</span>
          <strong>$10</strong>
        </div>
        <div>
          <b>What the app shows</b>
          <span>1,000 × $10</span>
          <strong>$10,000</strong>
        </div>
        <figcaption>
          Fictional example using the coin from the ad, excluding fees.
        </figcaption>
      </figure>
      <p>
        You decide to sell. The person who paid $10 for one coin already got the
        one they wanted. The only offer left is from someone who wants to buy
        100 coins for a penny each.
      </p>
      <p>
        If you accept,{" "}
        <strong>
          you get one dollar and you’re left with 900 coins that nobody wants to
          buy right now.
        </strong>{" "}
        Where’s the other $9,999? It was never in your account.
      </p>
      <p>
        When you can sell your coins right away without dropping the price much,
        the market has <strong>liquidity</strong>. In our example, there’s very
        little.
      </p>
      <h2>What if the person telling you to buy wants to sell?</h2>
      <p>
        Low liquidity alone doesn’t mean there’s a scam. But some people take
        advantage of how easy it is to move the price when hardly anyone is
        buying or selling.
      </p>
      <p>
        Imagine a group buys a large number of coins at a very low price. Then
        they start a false rumor that a supermarket chain is about to accept the
        coins as payment. As more people buy, the price rises. The group shares
        screenshots of the chart to convince anyone who’s still unsure.
      </p>
      <p>
        You see the price rise and figure the rumor must be true. You buy before
        it goes any higher.{" "}
        <strong>
          Who sold you those coins? The very person who convinced you to buy
          them.
        </strong>
      </p>
      <p>
        When the organizers sell in bulk, the price can collapse. This scheme of
        driving up the price and then selling is called a{" "}
        <strong>pump and dump</strong>.
      </p>
      <p>
        How long does all this take? In one case documented by the CFTC, a US
        regulator, the buying and selling cycle took{" "}
        <strong>less than eight minutes</strong>.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            A screenshot can show a real price increase and still be part of a
            scam.
          </strong>{" "}
          If someone promises to multiply your money in a week, close the ad.
          Don’t buy out of fear of missing out or pass the tip on to your
          friends.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "CNMV · Spain",
      title: "How scammers drive up a coin’s price before selling",
      lang: "ES",
      illustration: "/ads/shitcoin-1000x.png",
      url: "https://www.cnmv.es/webservices/verdocumento/ver?t=%7Bdb5eded0-6c1a-4f7f-81e5-bedf2c8317bc%7D#page=10",
    },
    {
      site: "CFTC · United States",
      title: "The scheme that took less than eight minutes",
      lang: "EN",
      illustration: "/ads/telegram-signals.png",
      url: "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/beware_virtual_currency_pump_dump.html",
    },
    {
      site: "Kraken",
      title: "How the last sale price differs from what buyers offer now",
      lang: "EN",
      illustration: "/ads/scarcity-21m.png",
      url: "https://support.kraken.com/articles/203053216-price-terminology",
    },
    {
      site: "Coinbase",
      title: "Why you might sell for less than you expected",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://www.coinbase.com/learn/crypto-glossary/what-is-slippage-in-crypto-and-how-to-minimize-its-impact",
    },
    {
      site: "QuantaKrypto",
      title: "Why scammers rush you into action",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://quantakrypto.com/knowledge/why-do-scammers-rush-you",
    },
  ],
} satisfies Article;
