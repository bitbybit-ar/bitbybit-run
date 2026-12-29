import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "double-btc",
  name: "The bitcoin doubling scam",
  category: "scams",
  updated: "2026-12-28",
  status: "verified",
  headline: "You send one. Who sends two back?",
  reveal:
    "This ad was a simulation. If someone asks you to send bitcoin and promises to send back twice as much, it’s a scam.",
  hook: "What if they show you a real transfer of 2 BTC?",
  title: "“Send 1 BTC, get 2 back.” What if Apple posts it?",
  description:
    "What happened when Apple’s account promised to double people’s bitcoin and how even a real transfer can be used to fool you.",
  intro:
    "On July 15, 2020, Apple’s official Twitter account posted an offer that would last just 30 minutes. Anyone who sent bitcoin to the address in the post would get twice as much back.",
  content: (
    <>
      <p>
        Imagine you’re skeptical and decide to look up Apple’s official account.
        There’s <strong>@Apple</strong>, with its verification badge and the
        very same post on its profile.
      </p>
      <p>
        What happened? Someone had taken over the account. The same thing
        happened to Uber and several well-known people.{" "}
        <strong>The account was genuine. The offer was a scam.</strong>
      </p>
      <h2>“I already got paid”</h2>
      <p>
        Now imagine you see a similar ad. In the replies, someone calling
        himself Martín says he sent 1 BTC and got 2 back. To prove it, he shares
        the details of a Bitcoin transaction.
      </p>
      <p>
        Payments recorded on the main Bitcoin network are public. Websites
        called <strong>block explorers</strong> let you look up those records.
        Let’s say the transfer Martín shows you is real and confirmed.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>What the record shows</b>
          <span>An address received</span>
          <strong>2 BTC</strong>
        </div>
        <div>
          <b>What Martín says</b>
          <span>I sent 1 BTC and got back</span>
          <strong>2 BTC</strong>
        </div>
        <figcaption>
          Fictional example. How do you know that address belongs to Martín?
        </figcaption>
      </figure>
      <p>
        Imagine you have two wallets. If you move 2 BTC from one to the other,
        anyone can see that an address received 2 BTC. Did you make any money?
        Across both wallets you have the same amount as before, minus the
        transaction fee.
      </p>
      <p>
        A scammer could do the same with two wallets they control and present it
        as proof that they paid Martín.{" "}
        <strong>
          The record shows how much an address received. On its own, it can’t
          tell you who controls that address or why they received the payment.
        </strong>
      </p>
      <h2>What happens when you tap “Send”?</h2>
      <p>
        The ad mentions two payments. When you confirm the transfer of 1 BTC in
        your wallet, <strong>you only authorize the outgoing payment.</strong>{" "}
        For you to receive 2 BTC, someone would have to make a separate
        transfer. Bitcoin can’t force that person to keep the promise they made
        in the ad.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            If someone asks you for bitcoin and promises to send back double,
            don’t send anything.
          </strong>{" "}
          Report the post.
        </p>
        <p>
          If you’ve already sent bitcoin and the payment has been confirmed, you
          can’t cancel it from your wallet. Save the receipt, messages and link
          to the post to report the scam. Be wary of anyone who asks for another
          payment upfront to recover what you lost.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "U.S. Department of Justice",
      title: "Screenshots of the 2020 posts from Apple and Uber",
      lang: "EN",
      illustration: "/ads/double-btc.png",
      url: "https://www.justice.gov/usao-ndca/press-release/file/1300121/dl#page=8",
    },
    {
      site: "We Are Bitcoin",
      title: "How to read a Bitcoin transaction",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://wearebitcoin.org/learn/read-bitcoin-transaction",
    },
    {
      site: "Mapping Bitcoin",
      title: "What a block explorer shows you",
      lang: "EN",
      illustration: "/ads/mining-rig.png",
      url: "https://mappingbitcoin.com/wiki/glossary/block-explorer",
    },
    {
      site: "Bitcoin.org",
      title: "Privacy and irreversible payments in Bitcoin",
      lang: "EN",
      illustration: "/ads/cloud-seed.png",
      url: "https://bitcoin.org/en/you-need-to-know",
    },
    {
      site: "FTC",
      title: "How to recognize a recovery scam",
      lang: "EN",
      illustration: "/ads/free-bitcoin.png",
      url: "https://consumer.ftc.gov/articles/refund-and-recovery-scams",
    },
    {
      site: "Argentina.gob.ar",
      title: "What evidence to keep when reporting a crime",
      lang: "ES",
      url: "https://www.argentina.gob.ar/justicia/convosenlaweb/denuncia/consejos",
    },
  ],
} satisfies Article;
