import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "cloud-seed",
  name: "Recovery phrase",
  category: "wallet",
  updated: "2026-12-25",
  status: "verified",
  headline: "That backup offer was a trap",
  reveal:
    "The ad offered to store your recovery phrase. Someone else could use those words to open your wallet.",
  hook: "How do you get back into your wallet if you lose your phone?",
  title: "What is a recovery phrase for?",
  description:
    "Learn how to restore a Bitcoin wallet, when you need a passphrase, what your PIN protects and how to keep your recovery phrase safe.",
  intro:
    "Your phone breaks. You buy a new one, install the same wallet app and see a balance of zero. Before you assume your bitcoin is gone, check whether you opened the same wallet.",
  content: (
    <>
      <h2>Where is your bitcoin?</h2>
      <p>
        Bitcoin keeps a shared record of transactions. In this example, your
        phone stores the keys you use to authorize payments. Creating a new
        wallet gives you new keys. That’s why you can see an empty balance even
        though your bitcoin is still where you left it.
      </p>
      <p>
        Many wallets show you a list of words during setup. This list is your{" "}
        <strong>recovery phrase</strong>, also called a seed phrase. To recover
        your keys, you need the right words in the right order.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Create a wallet</b>
          <span>You generate new keys.</span>
          <strong>You start from scratch</strong>
        </div>
        <div>
          <b>Restore a wallet</b>
          <span>You use your original backup.</span>
          <strong>You get your keys back</strong>
        </div>
        <figcaption>
          You may see these two options the first time you open a wallet app.
          The wording varies by app.
        </figcaption>
      </figure>
      <h2>What is a passphrase?</h2>
      <p>
        Some wallets let you choose an extra password called a{" "}
        <em>passphrase</em>. It’s optional.{" "}
        <strong>
          Using the same recovery words with and without a passphrase gives you
          two different wallets.
        </strong>{" "}
        Each has its own keys and balance.
      </p>
      <p>
        Think back to your new phone. If you used a passphrase but entered only
        the recovery words, you opened a different wallet. That could explain
        the zero balance.
      </p>
      <p>
        To get back to the wallet you used, you need{" "}
        <strong>the recovery words and the exact passphrase</strong>. Changing a
        single letter from lowercase to uppercase or adding a space can open
        another wallet without an error message. If you forget the passphrase,
        the words alone won’t get you back in.
      </p>
      <h2>What if I have a PIN?</h2>
      <p>
        <strong>
          Your app’s PIN only protects access to your wallet on that device.
        </strong>
      </p>
      <p>
        Imagine someone finds a photo of your recovery phrase. If you kept your
        bitcoin in the wallet without a passphrase, they could restore it on
        their phone and{" "}
        <strong>access your funds without knowing your PIN</strong>.
      </p>
      <p>
        If you kept your bitcoin in the wallet with a passphrase,{" "}
        <strong>they would also need that exact passphrase</strong>.
      </p>
      <h2>How to keep a backup you can use</h2>
      <p>
        Follow your wallet’s instructions. If it asks you to write down the
        words, copy them in order and keep them somewhere private, safe from
        fire and water. If the app offers a backup check, try it while you still
        have access. If you split your backup into several parts, check how many
        you need to restore your wallet.
      </p>
      <aside className={styles["note"]}>
        <strong>The clue in the ad</strong>
        <p>
          The ad asked you to upload your words to a third-party website. Avoid
          screenshots and never send those words by email or to a support team.
          To restore your wallet, start with its official guide and check that
          the app is genuine.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "Trezor",
      title: "Wallet backups with 12, 20 or 24 words",
      lang: "EN",
      url: "https://trezor.io/learn/security-privacy/personal-security-standards/understanding-trezor-wallet-backups-12-20-or-24-words",
      illustration: "/ads/cloud-seed.png",
    },
    {
      site: "Trezor",
      title: "What is a passphrase?",
      lang: "EN",
      url: "https://trezor.io/guides/backups-recovery/advanced-wallets/what-is-a-passphrase",
    },
    {
      site: "Bitcoin.org",
      title: "Securing your wallet",
      lang: "EN",
      url: "https://bitcoin.org/en/secure-your-wallet",
    },
  ],
} satisfies Article;
