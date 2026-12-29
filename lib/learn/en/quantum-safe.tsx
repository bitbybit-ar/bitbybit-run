import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "quantum-safe",
  name: "Fake quantum alerts",
  category: "scams",
  updated: "2026-12-29",
  status: "verified",
  headline: "Whose vault is it?",
  reveal:
    "The ad played on fears about quantum computing to get you to send your bitcoin to an address someone else chose. No sats moved in this simulation.",
  hook: "How did the name “Secure vault” get into your wallet?",
  title: "You wanted to protect your bitcoin. Why does your wallet say “Send”?",
  description:
    "How to spot a fake quantum alert and why the “Secure vault” label you see after scanning a payment QR code can come from the scammer.",
  intro:
    "“Quantum is coming for your BTC!” A few days ago you read something about quantum computers, and now you see this ad. You didn’t quite understand the news, but you keep your savings in bitcoin. Just in case, you tap “Protect now”.",
  content: (
    <>
      <figure className={styles.inbox}>
        <figcaption>Fictional message on the page</figcaption>
        <blockquote>
          We’ve detected that your wallet needs a security update. Scan the QR
          code to move your funds to your secure vault{" "}
          <mark>before midnight</mark>.
        </blockquote>
      </figure>
      <p>
        Below the message there’s a link to a news story. You open it and, to
        your surprise, it takes you to a US government agency’s website.
      </p>
      <h2>The news is real. What about the alert?</h2>
      <p>
        In August 2024, the US National Institute of Standards and Technology
        (NIST) published three post-quantum cryptography standards. These
        guidelines are designed to protect information in a future with more
        powerful quantum computers.
      </p>
      <p>
        What does that announcement say about your wallet? Nothing.{" "}
        <strong>
          Anyone can link to a real news story and make up an urgent deadline.
        </strong>{" "}
        Whoever built the page picked midnight.
      </p>
      <h2>One “vault” on two screens</h2>
      <p>
        You return to the page and scan the QR code with the wallet you use
        every day. It’s reassuring to see that even your own app seems to
        recognize the vault.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>On the page</b>
          <span>Destination · Secure vault</span>
          <strong>Activate protection</strong>
        </div>
        <div>
          <b>In your wallet</b>
          <span>Label · Secure vault</span>
          <strong>Send 50,000 sats</strong>
        </div>
        <figcaption>
          Fictional example. Sats are small units of bitcoin.
        </figcaption>
      </figure>
      <p>
        How did that name get into your wallet? Imagine a friend sends you a QR
        code to collect your share of a dinner bill. She can include the address
        where she wants to receive the bitcoin, the amount and a label like
        “Friday dinner”. Some wallets display that label when you scan the code.
      </p>
      <p>
        The scammer did the same thing. They wrote “Secure vault” in the payment
        request.{" "}
        <strong>
          Seeing that name in your wallet doesn’t mean the wallet has verified
          who controls the address.
        </strong>
      </p>
      <p>
        Look at the button. If you confirm, you send the scammer 50,000 sats.
        They don’t even need your recovery phrase. All they need is for you to
        authorize the payment.
      </p>
      <h2>Where did the address come from?</h2>
      <p>
        If you wanted to move bitcoin between two wallets of your own, you’d
        open the second one and tap “Receive”. That’s where you’d find an
        address to receive the bitcoin. In this case,{" "}
        <strong>
          the person who showed you the QR code chose the address.
        </strong>
      </p>
      <p>
        If all you did was scan the QR code in this example and your wallet is
        still waiting for confirmation, cancel the payment. Close the page. If
        you’re concerned about an update, open the app yourself and check its
        official channels. Avoid the support chat in the ad.
      </p>
      <p>
        If the payment has already been confirmed on the Bitcoin network, you
        can’t cancel it. To get those sats back, you’d need the recipient to
        return them.
      </p>
      <aside className={styles.note}>
        <p>
          You don’t need to understand quantum computing to spot the trap.
          Before tapping “Send”, ask yourself{" "}
          <strong>who will receive my bitcoin?</strong>
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "We Are Bitcoin",
      title: "How to create and check a Bitcoin payment request",
      lang: "ES",
      illustration: "/learn/wallet.webp",
      url: "https://www.wearebitcoin.org/es/learn/share-bitcoin-payment-request",
    },
    {
      site: "QuantaKrypto",
      title: "Can QR codes be used for phishing?",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://quantakrypto.com/knowledge/can-qr-codes-be-phishing",
    },
    {
      site: "FTC",
      title: "Never move your money to “protect it”",
      lang: "ES",
      illustration: "/ads/free-bitcoin.png",
      url: "https://consumidor.ftc.gov/alertas-para-consumidores/2024/03/nunca-muevas-tu-dinero-para-protegerlo-eso-es-una-estafa",
    },
    {
      site: "Bitcoin.org",
      title: "What you should know about bitcoin payments",
      lang: "ES",
      illustration: "/ads/double-btc.png",
      url: "https://bitcoin.org/es/debes-saber",
    },
    {
      site: "NIST",
      title:
        "The announcement of the first three post-quantum cryptography standards",
      lang: "EN",
      illustration: "/ads/quantum-safe.png",
      url: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards",
    },
    {
      site: "QuantaKrypto",
      title: "How to recognize manipulation and verify a request",
      lang: "EN",
      illustration: "/ads/telegram-signals.png",
      url: "https://quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
  ],
} satisfies Article;
