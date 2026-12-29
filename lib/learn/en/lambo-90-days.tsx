import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "lambo-90-days",
  name: "Get-rich-quick promises",
  category: "scams",
  updated: "2026-12-28",
  status: "verified",
  headline: "The Lambo stayed in the ad",
  reveal:
    "We showed you a car and gave you a deadline. Did we tell you how you’d get the money to buy it?",
  hook: "How do you spot a fake investment opportunity?",
  title: "A Lamborghini in 90 days?",
  description:
    "How to spot a bitcoin investment scam behind a luxury car, a promise of fast returns and a balance you can’t withdraw.",
  intro:
    "In a video, a man steps out of a Lamborghini, looks into the camera and says that three months ago he took the bus to work. Today he’s offering to teach you how to invest in bitcoin using the same method he used.",
  content: (
    <>
      <h2>Cover the car with your hand</h2>
      <p>
        Pause the video and cover the car. What information do you have left to
        help you decide whether to trust this person with your money?
      </p>
      <p>
        Maybe he owns the car. He might even have made money buying and selling
        bitcoin.{" "}
        <strong>
          Seeing the car doesn’t tell you how he paid for it or how much you
          could earn.
        </strong>
      </p>
      <p>
        Now think about those 90 days. The timeline sounds precise, but what
        would have to happen for the investment to pay off like that? What if
        the price of bitcoin dropped?{" "}
        <strong>
          Nobody can guarantee what bitcoin will be worth three months from now.
        </strong>
      </p>
      <p>
        At the end of the video, a countdown starts. You get 90 days to get rich
        and just 10 minutes to decide.{" "}
        <strong>
          If they’re rushing you to pay, when will you have time to check their
          claims?
        </strong>
      </p>
      <h2>What if he shows you the profits on a screen?</h2>
      <p>
        Imagine you follow the link in the ad and someone claiming to be an
        advisor gets in touch. He asks you to send him $100 worth of bitcoin to
        get started. Then he gives you access to a website where you can track
        your investment.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>In your wallet</b>
          <span>Payment sent</span>
          <strong>$100 in bitcoin</strong>
        </div>
        <div>
          <b>On the advisor’s website</b>
          <span>Available balance</span>
          <strong>$1,500</strong>
        </div>
        <figcaption>
          Fictional example. The site shows this balance one week later.
        </figcaption>
      </figure>
      <p>
        You’re already making plans for the $1,500. You tap “Withdraw” and the
        advisor tells you to send him another $40 first to cover what he claims
        is a tax.
      </p>
      <p>
        <strong>Whoever controls the website can make up the balance.</strong>{" "}
        Check your wallet’s transaction history. If you pay that extra $40, a
        total of $140 goes out. How much comes in? Zero.
      </p>
      <h2>Before you send money</h2>
      <p>
        Look up the company’s name yourself along with words like “scam” or
        “complaint.” If the advisor claims to work for a well-known company,
        contact it through an official channel you found outside the ad. Ask
        whether that person works there and whether the offer is real.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            If you’ve already sent money and they ask you to pay again to
            release your profits, stop.
          </strong>{" "}
          Save the messages, website address and payment receipts so you can
          report the scam.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "CNV · Argentina",
      title: "How fake investments spread on social media",
      lang: "ES",
      url: "https://www.argentina.gob.ar/noticias/advertencia-al-p%C3%BAblico-inversor-sobre-nuevas-estafas-virtuales",
    },
    {
      site: "FTC",
      title: "How to spot cryptocurrency scams",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-scams",
    },
    {
      site: "QuantaKrypto",
      title: "How to verify a request through a separate channel",
      lang: "EN",
      illustration: "/learn/nostr.webp",
      url: "https://www.quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
    {
      site: "Investor.gov · SEC",
      title: "Luxury cars and other tactics used to sell fake investments",
      lang: "EN",
      illustration: "/ads/lambo-90-days.png",
      url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/dont-fall-investment-scam-investor-alert",
    },
  ],
} satisfies Article;
