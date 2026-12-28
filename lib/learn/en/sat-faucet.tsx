import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "sat-faucet",
  name: "The free sats trap",
  category: "scams",
  updated: "2026-12-28",
  status: "verified",
  headline: "We saved you 4,586 clicks",
  reveal:
    "This ad was a simulation. In a task scam, they ask for clicks first. Then they ask for money.",
  hook: "Why would a scammer pay you for the first task?",
  title: "Free sats for clicking. What’s the catch?",
  description:
    "The story of the faucet that gave away 5 BTC and how scammers use repetitive tasks, fake balances and small payments to earn your trust.",
  intro:
    "“FREE SATS 💧 click 4587 times.” Who would give away bitcoin online? In 2010, a programmer did just that so more people could try it.",
  content: (
    <>
      <h2>Why did a website give away 5 BTC per person?</h2>
      <p>
        Back then, buying bitcoin was complicated. Mining on your computer could
        mean a long wait for your first bitcoins.
      </p>
      <p>
        On June 11, 2010, programmer Gavin Andresen announced on the BitcoinTalk
        forum that he’d built a website to solve that problem. He started with
        1,100 BTC and offered <strong>5 BTC per person</strong> so anyone could
        make their first transactions.
      </p>
      <p>
        These sites are called <em>faucets</em>. Picture a dripping tap giving
        out bitcoin one drop at a time.
      </p>
      <p>
        That day, a forum member said they’d donated 50 BTC after trying the
        site. Notice the order.{" "}
        <strong>First they received 5 BTC. Then they chose to donate.</strong>
      </p>
      <p>
        Gavin’s giveaway in 2010 tells you nothing about whether you can trust
        the ad you just saw.{" "}
        <strong>
          If someone offers you bitcoin for clicking today, treat the offer as a
          scam and close the page.
        </strong>
      </p>
      <h2>What’s the catch with those 4,587 clicks?</h2>
      <p>
        Imagine the site promises you 100 sats for completing 4,587 clicks. One
        bitcoin (BTC) divides into <strong>100 million satoshis</strong>, or
        sats. Those 100 sats equal 0.000001 BTC.
      </p>
      <p>
        You finish the round and see 100 sats on the screen. Only when you tap
        “Withdraw” do you find out you need 1,000 sats.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>After one round</b>
          <span>4,587 clicks</span>
          <strong>100 sats on screen</strong>
        </div>
        <div>
          <b>After ten rounds</b>
          <span>45,870 clicks</span>
          <strong>1,000 sats on screen</strong>
        </div>
        <figcaption>Fictional example. Your wallet received 0 sats.</figcaption>
      </figure>
      <p>
        At one click per second, you’ve spent <strong>almost 13 hours</strong>{" "}
        at the screen. You finally reach the minimum and another message pops
        up.
      </p>
      <figure className={styles.inbox}>
        <figcaption>Fictional message</figcaption>
        <blockquote>
          Send <mark>500 sats</mark> to verify your account. We’ll return them
          with your reward.
        </blockquote>
      </figure>
      <p>
        Remember the donation on the forum? Here they demand money before you
        get paid. After all those hours, it’s easy to think, “How can I quit
        when I’m about to get paid?” The scammer is counting on that.
      </p>
      <p>
        <strong>The scammer can make up the balance on your screen.</strong> If
        you send those 500 sats, they really do leave your wallet.
      </p>
      <h2>What if the first 100 sats reached your wallet?</h2>
      <p>
        A small payment can earn your trust before someone asks you for a larger
        sum.
      </p>
      <p>
        Argentina’s specialized cybercrime prosecution unit (UFECI) documented
        cases where scammers paid people to like posts. They then asked victims
        to put up their own money to access supposedly higher-paying tasks.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>Never send money to unlock a reward.</strong> Close the page.
          If you’ve already sent money, don’t pay again to get it back. Save the
          messages, website address and receipts to report the scam.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "UFECI · Argentina",
      title: "Real messages from scammers offering money for likes",
      lang: "ES",
      url: "https://www.fiscales.gob.ar/ciberdelincuencia/la-unidad-fiscal-especializada-en-ciberdelincuencia-advierte-sobre-fraudes-en-linea-a-traves-de-plataformas-que-ofrecen-supuestas-oportunidades-laborales-o-de-inversion/",
    },
    {
      site: "FTC",
      title: "How to spot a task scam",
      lang: "EN",
      illustration: "/ads/free-bitcoin.png",
      url: "https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-avoid-task-scams",
    },
    {
      site: "BitcoinTalk · Gavin Andresen",
      title: "The original post offering 5 BTC per person",
      lang: "EN",
      illustration: "/learn/history.webp",
      url: "https://bitcointalk.org/index.php?topic=183.0",
    },
    {
      site: "BitcoinTalk · lachesis",
      title: "The forum member who reported receiving 5 BTC and donating 50",
      lang: "EN",
      illustration: "/ads/double-btc.png",
      url: "https://bitcointalk.org/index.php?topic=183.msg1501#msg1501",
    },
    {
      site: "Mapping Bitcoin",
      title: "What sats are and how they relate to bitcoin",
      lang: "EN",
      illustration: "/ads/sat-faucet.png",
      url: "https://mappingbitcoin.com/wiki/glossary/sats",
    },
    {
      site: "We Are Bitcoin",
      title: "What Bitcoin is and how a bitcoin is divided",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://wearebitcoin.org/learn/getting-started-bitcoin",
    },
  ],
} satisfies Article;
