import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "scarcity-21m",
  name: "The 21 million limit",
  category: "scams",
  updated: "2026-12-28",
  status: "verified",
  headline: "What do you mean, “left”?",
  reveal:
    "The ad used a real Bitcoin limit to rush you. The number 21 million doesn’t tell you how many bitcoins are for sale.",
  hook: "What do this ad and a concert ticket have in common?",
  title: "Are there really only 21 million bitcoins left?",
  description:
    "Why Bitcoin has a limit of 21 million and how to spot a scam that uses that number to rush you into sending money.",
  intro:
    "Your favorite band announces a limited run of 1,000 vinyl records. The next day, a record store posts “Only a few left!” Can you tell how many records the store has left just by reading the band’s announcement?",
  content: (
    <>
      <p>
        Something similar is going on in the ad you just saw. Read it again.
      </p>
      <figure className={styles.inbox}>
        <figcaption>BitByBit RUN ad</figcaption>
        <blockquote>
          Only 21M <mark>left</mark>! Act NOW
        </blockquote>
      </figure>
      <p>
        The trick is in the word “left.”{" "}
        <strong>
          Bitcoin’s rules allow up to 21 million bitcoins to be created in
          total.
        </strong>{" "}
        That number doesn’t tell you how many are yet to be issued or how many
        are for sale today.
      </p>
      <h2>Why 21 million?</h2>
      <p>
        In 2009, someone asked Bitcoin’s creator, Satoshi Nakamoto, that very
        question. In an email, Satoshi explained that the choice was an
        estimate. He wanted prices in bitcoin to look familiar to people, but it
        was hard to predict how many people would use it.
      </p>
      <p>
        What stops someone from creating more? Miners group transactions into
        blocks. Bitcoin’s rules set a limit in advance on how many new bitcoins
        each block can create. Those limits add up to just under 21 million.
        Computers that check these rules, called <strong>nodes</strong>, reject
        any block that tries to exceed the allowed amount.
      </p>
      <p>
        Back to the vinyl records. Even if the band stops making them, someone
        who owns a record can still sell it. The same goes for bitcoin.{" "}
        <strong>
          Once issuance ends, existing bitcoins can still change hands.
        </strong>
      </p>
      <h2>What if you only have five minutes?</h2>
      <p>
        Now imagine the same band announces a concert. You’re looking for a
        ticket and someone sends you a private message.
      </p>
      <figure className={styles.inbox}>
        <figcaption>Fictional message</figcaption>
        <blockquote>
          I have 3 tickets left. I’ll hold one for you for{" "}
          <mark>5 minutes</mark>. If I don’t get your deposit by then, I’ll sell
          it to someone else.
        </blockquote>
      </figure>
      <p>
        A moment ago, you were asking yourself, “Can I trust this person?” Now
        you’re thinking, “Can I send the money in five minutes?”{" "}
        <strong>That shift in focus is exactly what the scammer wants.</strong>
      </p>
      <p>
        A real concert doesn’t guarantee this person has a ticket to sell you.
        Let those five minutes pass and check the band’s official website for
        authorized ticket sellers.
      </p>
      <p>
        Go back to the Bitcoin ad. “Act NOW” does the same job as that
        five-minute deadline. The ad plays on your fear of missing out so you’ll
        send money before checking who’s behind the offer.
      </p>
      <p>
        The 21 million limit doesn’t guarantee the price will rise, either. If
        demand drops, the price can fall.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            The 21 million limit is real. The pressure comes from the person
            asking for your money.
          </strong>{" "}
          Close the page and don’t send anything. If the message claims to come
          from a company you know, contact it through an official channel you
          find yourself.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "Satoshi Nakamoto · Martti Malmi’s archive",
      title: "The 2009 email about choosing 21 million",
      lang: "EN",
      illustration: "/learn/history.webp",
      url: "https://mmalmi.github.io/satoshi/#:~:text=My%20choice%20for%20the%20number%20of%20coins",
    },
    {
      site: "We Are Bitcoin",
      title: "How nodes check that the rules are followed",
      lang: "EN",
      illustration: "/ads/scarcity-21m.png",
      url: "https://www.wearebitcoin.org/learn/bitcoin-nodes",
    },
    {
      site: "Bitcoin.org",
      title: "How many bitcoins can exist and what determines the price",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://bitcoin.org/en/faq#how-are-bitcoins-created",
    },
    {
      site: "QuantaKrypto",
      title: "Why scammers want you to act quickly",
      lang: "EN",
      illustration: "/ads/lambo-90-days.png",
      url: "https://quantakrypto.com/knowledge/why-do-scammers-rush-you",
    },
    {
      site: "CNV · Argentina",
      title: "How to spot fake investment offers on social media",
      lang: "ES",
      url: "https://www.argentina.gob.ar/noticias/advertencia-al-p%C3%BAblico-inversor-sobre-nuevas-estafas-virtuales",
    },
  ],
} satisfies Article;
