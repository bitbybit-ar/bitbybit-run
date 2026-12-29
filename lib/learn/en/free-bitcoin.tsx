import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "free-bitcoin",
  name: "Fake prizes",
  category: "scams",
  updated: "2026-12-29",
  status: "verified",
  headline: "The prize was the bait",
  reveal:
    "They promised you one bitcoin. In a fake giveaway, the next message may ask you to pay to release the prize.",
  hook: "What should you check before replying?",
  title: "How to spot a fake prize",
  description:
    "A fictional giveaway shows how to spot requests for payment, copycat accounts and messages designed to steal a login code.",
  intro:
    "You commented on a post to enter a giveaway. The next day, an account with the brand’s logo sends you a message. You know the giveaway is real. How do you know who wrote to you?",
  content: (
    <>
      <figure className={styles.inbox}>
        <figcaption>Fictional message</figcaption>
        <blockquote>
          You won 1 BTC! You have <mark>10 minutes</mark> to claim it. Send{" "}
          <mark>5,000 sats</mark> to cover processing fees. We’ll refund them
          along with your prize.
        </blockquote>
      </figure>
      <h2>The request tells you more than the logo</h2>
      <p>
        One bitcoin (BTC) equals 100 million satoshis, also called sats. With a
        prize that big, paying 5,000 sats might seem like a tiny risk. That’s
        exactly why the comparison works.{" "}
        <strong>If you’re asked to pay to collect a prize, stop.</strong> When
        you confirm the transfer, you’re the one making a payment. The prize is
        still just a promise.
      </p>
      <p>
        There’s a reason for the deadline, too. If you start counting the
        minutes, you’re less likely to take the time to check who sent the
        message.
      </p>
      <h2>Find the original announcement yourself</h2>
      <p>
        <strong>
          Leave the message and open the post from the account you already
          followed.
        </strong>{" "}
        Look for the rules. When will they announce the winner? Where? If the
        giveaway closes on Friday and someone tells you on Wednesday that you
        won, you’ve already spotted a contradiction.
      </p>
      <figure className={styles.handles}>
        <figcaption>
          Two fictional accounts with the same display name
        </figcaption>
        <div>
          <b>Club de Running</b>
          <code>@clubderunning</code>
          <small>Runs the giveaway</small>
        </div>
        <div>
          <b>Club de Running</b>
          <code>
            @clubderunning<mark>_</mark>
          </code>
          <small>Sent the message</small>
        </div>
      </figure>
      <p>
        <strong>The underscore makes it a different account.</strong> Anyone who
        sees your public comment can tell which giveaway you entered and use
        that detail to make the message sound convincing.
      </p>
      <h2>What if they ask for a code instead of money?</h2>
      <p>
        A login code could let someone else access your account.{" "}
        <strong>Never share your login code.</strong> To confirm the result,
        contact the organizer through a channel you know. Avoid the link and
        phone number that came with the supposed prize.
      </p>
      <aside className={styles.note}>
        <strong>If you already replied</strong>
        <p>
          Save screenshots and report the account. If you shared a password,
          change it in the official app and review your active sessions. If you
          paid, contact the payment service you used as soon as possible and
          explain what happened.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "QuantaKrypto",
      title: "How to spot a phishing email in ten seconds",
      lang: "EN",
      url: "https://www.quantakrypto.com/knowledge/spot-a-phishing-email-in-ten-seconds",
    },
    {
      site: "QuantaKrypto",
      title:
        "How to recognize social engineering and verify suspicious requests",
      lang: "EN",
      illustration: "/learn/nostr.webp",
      url: "https://www.quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
    {
      site: "FTC",
      title: "How to spot a fake giveaway",
      illustration: "/ads/free-bitcoin.png",
      lang: "ES",
      url: "https://consumidor.ftc.gov/articulos/estafas-de-premios-sorteos-y-loterias-falsas",
    },
    {
      site: "FTC",
      title: "How to recognize phishing messages",
      illustration: "/ads/telegram-signals.png",
      lang: "ES",
      url: "https://consumidor.ftc.gov/articulos/como-reconocer-y-evitar-las-estafas-de-phishing",
    },
  ],
} satisfies Article;
