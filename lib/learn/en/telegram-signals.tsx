import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "telegram-signals",
  name: "Telegram trading signals",
  category: "scams",
  updated: "2026-12-28",
  status: "verified",
  headline: "What about the tenth trade?",
  reveal:
    "The ad invited you to join for free. Once you’re in, screenshots of profits can persuade you to pay for tips on when to buy and sell bitcoin.",
  hook: "How can you lose money if the group gets it right 9 times out of 10?",
  title: "The Telegram group got 9 out of 10 right. Why did you lose money?",
  description:
    "How a Bitcoin trading signals group can show nine wins and hide a bigger loss. What to look for in screenshots and how to spot a fake platform.",
  intro:
    "You tap “Join free” and enter a Telegram group. The admin just posted nine screenshots. Each shows how much they claim to have made buying and selling bitcoin. There’s a pinned message at the top of the chat.",
  content: (
    <>
      <figure className={styles.inbox}>
        <figcaption>Fictional message from the admin</figcaption>
        <blockquote>
          We finished the month with a <mark>90% win rate</mark>! Want to get
          signals in real time? Join the VIP group for $20 a month.
        </blockquote>
      </figure>
      <p>
        A <strong>signal</strong> is a recommendation about when to buy or sell.
        In the free group, you see the results after the fact. If you pay, they
        promise to tell you in time for you to make money too.
      </p>
      <h2>The missing screenshot</h2>
      <p>
        Suppose all nine screenshots are genuine and the admin posted ten
        signals over the whole month. Nine trades made money. The advertised 90%
        win rate is accurate.
      </p>
      <p>
        <strong>
          How much did the admin lose on the one trade that went wrong?
        </strong>
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>The 9 they showed you</b>
          <span>Made $2 on each trade</span>
          <strong>+$18</strong>
        </div>
        <div>
          <b>The one they left out</b>
          <span>Lost $30 on a single trade</span>
          <strong>−$30</strong>
        </div>
        <figcaption>
          Fictional example, excluding fees for buying and selling.
        </figcaption>
      </figure>
      <p>
        If you’d bought and sold the same amounts of bitcoin at the same prices
        as the admin, you’d have lost $12. Add the $20 VIP fee.{" "}
        <strong>
          The group got 9 out of 10 right and you’d have ended the month down
          $32.
        </strong>
      </p>
      <p>
        The admin collects the fee even if you lose money. That gives them a
        reason to show how often they got it right and leave out how much they
        lost.{" "}
        <strong>
          To know how they did that month, you need to see every trade,
          including gains, losses and costs.
        </strong>
      </p>
      <h2>What if they ask you to deposit bitcoin?</h2>
      <p>
        Losing money on a trade doesn’t prove there’s a scam. But some groups
        use those screenshots to lure you onto a fake platform.
      </p>
      <p>
        Imagine the admin sends you a private message. They say you can copy
        their trades automatically. All you have to do is open an account
        through their link and send bitcoin to the address shown there.
      </p>
      <p>
        <strong>
          Don’t send bitcoin to an address a stranger gave you on Telegram.
        </strong>{" "}
        If they claim to work for a well-known company, find your own way to
        contact the company and check whether the offer really came from them.
      </p>
      <p>
        What if you’ve already made a deposit? You might see your balance grow
        for a few days. When you try to withdraw it, they tell you to send more
        bitcoin first to cover a supposed tax.{" "}
        <strong>
          The balance on your screen could be made up. The transfer you made was
          real.
        </strong>
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            If they ask for another deposit to release your money, don’t send
            any more.
          </strong>{" "}
          Save the conversations, the address you sent bitcoin to and the
          receipt. Report the message on Telegram and leave the group. In
          Argentina, you can also check{" "}
          <a
            href="https://www.argentina.gob.ar/cnv/proteccion-al-inversor/denuncias"
            target="_blank"
            rel="noopener noreferrer"
          >
            how to file a report with the National Securities Commission
          </a>
          .
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "CNV · Argentina",
      title: "How to spot and report investment offers on Telegram",
      lang: "ES",
      illustration: "/ads/telegram-signals.png",
      url: "https://www.argentina.gob.ar/noticias/advertencia-al-p%C3%BAblico-inversor-sobre-nuevas-estafas-virtuales",
    },
    {
      site: "CNMV · Spain",
      title:
        "How scammers use screenshots of profits to lure you to a fake platform",
      lang: "ES",
      illustration: "/ads/lambo-90-days.png",
      url: "https://www.cnmv.es/webservices/verdocumento/ver?e=vJCPBS%2Fs5vpj2q%2F3DfGieK5dehIxSu4zahhfYaOkxqlixji9EyeRa4lQi1By2gy3#page=2",
    },
    {
      site: "CME Group",
      title: "Why counting wins can’t tell you whether you made money",
      lang: "EN",
      illustration: "/ads/shitcoin-1000x.png",
      url: "https://www.cmegroup.com/education/courses/trading-psychology/the-mathematics-of-trading-success",
    },
    {
      site: "SEC · United States",
      title: "What happens when a group asks you to pay to withdraw your funds",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/gateway-to-investment-scams",
    },
    {
      site: "QuantaKrypto",
      title: "How to verify a request outside the chat",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
    {
      site: "Telegram",
      title: "How to report a message on Telegram",
      lang: "EN",
      illustration: "/learn/nostr.webp",
      url: "https://telegram.org/faq#:~:text=All%20Telegram%20apps%20have",
    },
  ],
} satisfies Article;
