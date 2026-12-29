import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "hot-zaps",
  name: "Zaps on Nostr",
  category: "nostr",
  updated: "2026-12-29",
  status: "verified",
  headline: "The profile was made up",
  reveal:
    "The ad promised to introduce you to someone near your home. In a scam like this, the photo can be fake and the payment very real.",
  hook: "What happens to your bitcoin when you send a zap?",
  title: "What happens when you send a zap on Nostr?",
  description:
    "Learn how bitcoin tips work on Nostr, who can read your zap message and how to spot a profile that pressures you to pay.",
  intro:
    "Someone in your running club posted a map of drinking fountains along your route. You want to thank them. Next to the heart, you see a little lightning bolt. What happens if you tap it?",
  content: (
    <>
      <h2>The heart and the lightning bolt</h2>
      <p>
        On Nostr you can post messages and follow people from different apps.
        The heart usually means “like”. The lightning bolt lets you tip someone
        who posted something you enjoyed.{" "}
        <strong>That tip is called a zap and you pay it in bitcoin.</strong>
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>♥ Like</b>
          <span>You react to the post.</span>
          <strong>No money sent</strong>
        </div>
        <div>
          <b>⚡ 100-sat zap</b>
          <span>You tip the person who made the map.</span>
          <strong>You pay in bitcoin</strong>
        </div>
        <figcaption>
          Fictional example. The amount and buttons depend on the app.
        </figcaption>
      </figure>
      <p>
        One bitcoin is divided into 100 million satoshis, also called sats. To
        send those 100 sats, your wallet uses Lightning, a network for making
        small bitcoin payments in seconds.
      </p>
      <p>
        Some apps ask how much you want to send. Others let you set an amount to
        send with one tap.{" "}
        <strong>
          Before tapping the lightning bolt, check the amount and who you’re
          paying.
        </strong>
      </p>
      <h2>Who can read your zap message?</h2>
      <p>
        When you send a public zap, <strong>the message is public too.</strong>{" "}
        Even if you write it for just one person, anyone can read it. They can
        also see your profile and how much you sent.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>Don’t include personal details in a zap message.</strong>{" "}
          Avoid sharing your phone number, address, schedule or places you visit
          often.
        </p>
      </aside>
      <p>
        To thank the person who made the map, “Thanks for the map!” is enough.
        If you add “I run past that fountain every Tuesday at seven”, you’re
        telling everyone where and when to find you.
      </p>
      <h2>What if someone asks for a zap to meet you?</h2>
      <p>
        After you send your zap with the message “Thanks for the map!”, someone
        you don’t know sends you a private message.
      </p>
      <figure className={styles.inbox}>
        <figcaption>Fictional private message</figcaption>
        <blockquote>
          I run there too! Send me <mark>500 sats</mark> so I know you’re not a
          bot and I’ll give you my WhatsApp number.
        </blockquote>
      </figure>
      <p>
        Anyone can see the map. Even someone hundreds of kilometers away can
        name the park where you run.{" "}
        <strong>
          Sending a zap doesn’t prove who’s on the other end or where they live.
        </strong>
      </p>
      <p>
        If they say they train with your club, ask in the group you already
        know. If they pressure you to pay, end the conversation and report the
        profile in the app.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>Would you send those sats even if they never replied?</strong>{" "}
          If the answer is no, stop before paying.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "Nostr.how",
      title: "What are zaps?",
      lang: "ES",
      illustration: "/ads/hot-zaps.png",
      url: "https://nostr.how/es/zaps",
    },
    {
      site: "We Are Bitcoin",
      title: "What is Nostr and what is it for?",
      lang: "ES",
      url: "https://wearebitcoin.org/es/learn/what-is-nostr",
    },
    {
      site: "FTC",
      title: "How to recognize a romance scam",
      lang: "ES",
      illustration: "/learn/scams.webp",
      url: "https://consumidor.ftc.gov/articulos/lo-que-hay-que-saber-sobre-las-estafas-de-romances",
    },
    {
      site: "Nostr",
      title: "How zaps and receipts work (NIP-57)",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://github.com/nostr-protocol/nips/blob/master/57.md",
    },
  ],
} satisfies Article;
