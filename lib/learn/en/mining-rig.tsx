import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "mining-rig",
  name: "Mining equipment",
  category: "scams",
  updated: "2026-12-29",
  status: "verified",
  headline: "What about the electricity bill?",
  reveal:
    "The ad rushed you with a 90% discount. You still don’t know whether the seller has the machine or how much it would cost to keep it running.",
  hook: "Could you still lose money if you got the machine for free?",
  title: "Could you lose money even if you got a Bitcoin mining rig for free?",
  description:
    "How to check an offer for Bitcoin mining equipment and calculate electricity costs using an Antminer S19 Pro as an example.",
  intro:
    "“Mining rig -90% TODAY.” You’ve been wanting to try mining bitcoin at home for a while. Now you see this ad for a rig, the equipment used for mining. You ask the seller why it’s so cheap.",
  content: (
    <>
      <figure className={styles.inbox}>
        <figcaption>Fictional message from the seller</figcaption>
        <blockquote>
          We’re clearing out our last two units. You’ll earn back what you paid
          in a month of mining. Send me a deposit in bitcoin <mark>today</mark>{" "}
          and I’ll hold one for you.
        </blockquote>
      </figure>
      <p>
        The seller sends you a photo of the box and a spec sheet. You look up
        the model on the manufacturer’s website and even the smallest details
        match. What have you actually verified?
      </p>
      <h2>The model exists. What about the seller?</h2>
      <p>
        BITMAIN, a manufacturer of Bitcoin mining equipment, published a list of
        fraudulent websites that used its name and logo. Anyone can copy a
        product photo and its specifications too.
      </p>
      <p>
        <strong>
          Knowing the model exists doesn’t prove that the person asking for a
          deposit has one to sell you.
        </strong>{" "}
        If they claim to be an authorized distributor, look up the
        manufacturer’s contact details yourself and ask if they recognize the
        seller. Compare prices from other sellers for the same model in the same
        condition.
      </p>
      <p>
        Now suppose the machine arrives, works and you even get it for free. How
        much would you earn in the first month?
      </p>
      <h2>The calculation missing from the ad</h2>
      <p>
        Bitcoin mining machines use chips called <strong>ASICs</strong>,
        designed to repeat the calculations mining requires at high speed. They
        consume electricity as they work.
      </p>
      <p>
        Let’s take a real model, the <strong>Antminer S19 Pro 110T</strong>.
        According to BITMAIN’s spec sheet, it draws about 3,250 watts, or 3.25
        kilowatts, at 25 °C. Running at that power for an hour uses 3.25
        kilowatt-hours (kWh). That’s the unit on your electricity bill.
      </p>
      <p>
        If it runs at that power 24 hours a day for 30 days, the calculation is{" "}
        <strong>3.25 × 24 × 30 = 2,340 kWh</strong>.
      </p>
      <p>
        Imagine two people use identical machines and each receives $150 worth
        of bitcoin that month. The only difference is their electricity rate.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>At $0.05 per kWh</b>
          <span>Electricity · $117</span>
          <strong>$33 left over</strong>
        </div>
        <div>
          <b>At $0.10 per kWh</b>
          <span>Electricity · $234</span>
          <strong>$84 short</strong>
        </div>
        <figcaption>
          Fictional example with illustrative rates and earnings. We’ve only
          deducted the cost of the electricity the machine uses.
        </figcaption>
      </figure>
      <p>
        <strong>The second person loses money even with a free machine.</strong>{" "}
        They’d have to sell all the bitcoin they mined and pay another $84 out
        of pocket to cover the electricity bill. We still haven’t counted
        cooling or possible repairs.
      </p>
      <p>
        Now look back at the seller’s message. How do they know you’ll earn your
        money back in a month if they haven’t even asked how much you pay for
        electricity?
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            You get the discount once. The electricity bill comes every month.
          </strong>{" "}
          If someone rushes you to send a deposit before you can verify who’s
          selling the machine and do your own math, pass on the offer.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "BITMAIN",
      title: "The manufacturer’s warning about fake stores",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://support.bitmain.com/hc/en-us/articles/10222932129561-Statement-Regarding-Fraudulent-Websites",
    },
    {
      site: "BITMAIN",
      title: "The Antminer S19 Pro spec sheet",
      lang: "EN",
      illustration: "/ads/mining-rig.png",
      url: "https://support.bitmain.com/hc/en-us/articles/900000261726-S19-Pro-Specifications",
    },
    {
      site: "We Are Bitcoin",
      title: "What miners do and how they get paid",
      lang: "EN",
      illustration: "/ads/browser-miner.png",
      url: "https://www.wearebitcoin.org/learn/bitcoin-miners",
    },
    {
      site: "Mapping Bitcoin",
      title: "What an ASIC is and why it’s used to mine bitcoin",
      lang: "EN",
      illustration: "/learn/history.webp",
      url: "https://mappingbitcoin.com/wiki/glossary/asic",
    },
    {
      site: "FTC",
      title: "How to spot fake ads offering huge discounts",
      lang: "EN",
      illustration: "/ads/scarcity-21m.png",
      url: "https://consumer.ftc.gov/consumer-alerts/2025/08/social-media-ad-super-low-prices-well-known-brands-could-be-scam",
    },
    {
      site: "QuantaKrypto",
      title: "Why scammers want you to decide quickly",
      lang: "EN",
      illustration: "/ads/telegram-signals.png",
      url: "https://quantakrypto.com/knowledge/why-do-scammers-rush-you",
    },
  ],
} satisfies Article;
