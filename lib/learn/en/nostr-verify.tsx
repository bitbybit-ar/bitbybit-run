import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "nostr-verify",
  name: "Identity on Nostr",
  category: "nostr",
  updated: "2026-12-29",
  status: "verified",
  headline: "What does that check mark tell you?",
  reveal:
    "Two profiles can have the same photo and name. A Nostr address gives you another clue to tell them apart.",
  hook: "How can you check which profile a trusted website points to?",
  title: "How to verify a Nostr profile with NIP-05",
  description:
    "Learn how to compare two Nostr profiles, check the domain in a NIP-05 address and understand what your app verifies.",
  intro:
    "Your club announces that its coach uses the address ana@club.example on Nostr. You search for Ana and find two profiles with the same photo. Which one do you follow?",
  content: (
    <>
      <h2>How to tell two profiles apart</h2>
      <p>
        Nostr is a network where you can use different apps to follow the same
        people. Each profile has a <strong>public key</strong>, a long string of
        characters that many apps display with the prefix <code>npub</code>.
        Anyone can copy a name and photo. To tell the profiles apart, look at
        their keys.
      </p>
      <p>
        <strong>
          NIP-05 lets you associate a public key with a name that’s easy to
          remember.
        </strong>{" "}
        The address looks like an email address. Here it lets you look up which
        key a website recognizes for that name.
      </p>
      <h2>What the app checks</h2>
      <p>
        If the profile lists <strong>ana@club.example</strong>, the app
        separates the name “ana” from the domain “club.example”. It asks that
        site which public key it has on file for Ana. Then it compares the
        answer with the key of the profile you’re viewing.
      </p>
      <figure className={styles["key-check"]}>
        <figcaption>Fictional example · Shortened keys</figcaption>
        <div className={styles.registry}>
          <b>club.example</b>
          <span>
            ana → <code>7da2…19be</code>
          </span>
        </div>
        <div className={styles.profiles}>
          {["7da2…19be", "9f40…505c"].map((key, i) => (
            <div key={key}>
              <span className={styles.avatar} aria-hidden="true" />
              <b>Ana</b>
              <code>{key}</code>
              <strong>{i ? "Different key" : "✓ Match"}</strong>
            </div>
          ))}
        </div>
        <p>
          The app compares the full keys. Only the first profile matches the
          club’s records.
        </p>
      </figure>
      <h2>What you can check yourself</h2>
      <p>
        Open the profile and look for the NIP-05 address.{" "}
        <strong>
          Check that the domain after the @ sign matches the one the club
          published on its official website.
        </strong>{" "}
        For example, <code>club.example</code> and{" "}
        <code>club-running.example</code> are different sites. Both could show a
        check mark for their own “ana”.
      </p>
      <p>
        If your app lets you search by address, paste the full address you got
        from the club. If you’re still unsure, ask Ana for her public key
        through a channel you already use to contact her. Compare the full key
        with the one on the profile.
      </p>
      <h2>What if the check mark is missing?</h2>
      <p>
        Ana may never have set up NIP-05, or the site may be down.{" "}
        <strong>A match confirms the connection to that domain.</strong> Who
        runs the site also matters when you decide whether to trust the person.
      </p>
      <p>
        <strong>
          All you need to check someone else’s profile is public information.
        </strong>{" "}
        If an ad asks for your private key, which may start with{" "}
        <code>nsec</code>, close it.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            NIP-05 lets you identify an account, but it doesn’t guarantee a
            person’s identity.
          </strong>
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "Nostr.how",
      title: "How to set up your identifier",
      lang: "ES",
      url: "https://nostr.how/es/guides/get-verified",
      illustration: "/ads/nostr-verify.png",
    },
    {
      site: "LaWallet",
      title: "How LaWallet validates an address",
      lang: "EN",
      url: "https://docs.lawallet.io/docs/architecture/nostr-identity-claims",
    },
    {
      site: "Nostr",
      title: "The original NIP-05 specification",
      lang: "EN",
      url: "https://github.com/nostr-protocol/nips/blob/master/05.md",
    },
  ],
} satisfies Article;
