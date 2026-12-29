import Image from "next/image";
import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "nft-rare",
  name: "NFTs and digital art",
  category: "scams",
  updated: "2026-12-28",
  status: "verified",
  headline: "Three of what?",
  reveal:
    "The ad rushed you to buy an NFT. Two different NFTs can display exactly the same image.",
  hook: "What happened to the NFT advertised on Banksy’s official website?",
  title: "If anyone can save the image, what are you buying with an NFT?",
  description:
    "What it means to mint an NFT, what rights you have to the image and how a collector ended up paying for a work falsely attributed to Banksy.",
  intro:
    "“ULTRA RARE NFT — 3 left.” You like the landscape in the ad. Before tapping “Mint it,” you send a friend the link. Seconds later, she sends back a screenshot of her phone. She already has the same landscape as her wallpaper.",
  content: (
    <>
      <p>If she got it for free, why are they charging you?</p>
      <h2>The same landscape, two different numbers</h2>
      <p>
        Imagine an illustrator makes ten prints of a drawing and numbers them by
        hand. You buy number 8 and your friend buys number 9. Put them side by
        side and the drawing is identical. The number sets each print apart.
      </p>
      <p>
        Now imagine the illustrator offers ten NFTs of the same landscape. An{" "}
        <strong>NFT</strong> is a digital token with its own identifier. The
        letters stand for <em>non-fungible token</em>. “Non-fungible” means that
        even if the two tokens look alike, one can’t take the place of the
        other.
      </p>
      <p>
        The “<strong>Mint it</strong>” button invites you to create and register
        one of those tokens. That’s called <strong>minting</strong>. You can
        look up each token’s number and the address of the wallet that holds it
        in a shared record called a <strong>blockchain</strong>.
      </p>
      <figure className={styles["two-paths"]}>
        {["8", "9"].map((id) => (
          <div key={id}>
            <Image
              src="/ads/nft-rare.png"
              alt="Mountain landscape at sunset in a gold frame"
              width={100}
              height={100}
              unoptimized
            />
            <b>NFT #{id}</b>
            <strong>
              {id === "8" ? "Your wallet" : "Your friend’s wallet"}
            </strong>
          </div>
        ))}
        <figcaption>
          Fictional example. Two NFTs in the same collection point to the same
          file.
        </figcaption>
      </figure>
      <p>
        Your friend can save the landscape a thousand times and still have just
        one NFT, number 9. For her to have number 8 as well, you’d have to
        transfer it to her.
      </p>
      <p>
        Could you print the landscape on T-shirts and sell them?{" "}
        <strong>
          Buying the NFT doesn’t automatically give you the copyright to the
          artwork.
        </strong>{" "}
        To find out whether you can use it commercially, you’d need to check
        what permissions the illustrator gave you.
      </p>
      <h2>How do you know the illustrator was involved?</h2>
      <p>
        That’s something the token number can’t tell you. Anyone could take the
        illustrator’s drawing and create an NFT without her knowledge.
      </p>
      <p>
        In 2021, a link appeared on street artist Banksy’s official website. It
        led to an auction for what looked like his first NFT. A collector bid
        100 ETH. That amount of ether, the currency of the Ethereum network, was
        worth about $336,000 at the time. The seller accepted.
      </p>
      <p>
        Shortly afterward, Banksy’s team said the artist had nothing to do with
        the auction. The seller refunded the collector.{" "}
        <strong>
          The record showed which wallet received the NFT, but it didn’t prove
          that Banksy created the artwork.
        </strong>
      </p>
      <h2>So what does “3 left” mean?</h2>
      <p>
        If the illustrator offers ten NFTs and sells seven, she can honestly say
        she has three left. She could say the same thing if she offered ten
        thousand and sold 9,997.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            “3 left” doesn’t even tell you how many there were to begin with.
          </strong>{" "}
          If an ad rushes you to pay, close it. Find another way to reach the
          artist outside the ad and ask whether the collection is hers and what
          the purchase includes.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "Elliptic",
      title: "The auction that appeared on Banksy’s website",
      lang: "ES",
      illustration: "/ads/nft-rare.png",
      url: "https://www.elliptic.co/es/insights/was-a-fake-banksy-nft-just-sold-for-336000/",
    },
    {
      site: "The Guardian",
      title: "Why the collector thought the NFT was genuine",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://www.theguardian.com/technology/2021/sep/01/collector-buys-fake-banksy-nft-for-244000",
    },
    {
      site: "WIPO",
      title: "What rights do you get when you buy an NFT?",
      lang: "EN",
      illustration: "/learn/history.webp",
      url: "https://www.wipo.int/en/web/wipo-magazine/articles/non-fungible-tokens-nfts-and-copyright-42365",
    },
    {
      site: "Ethereum.org",
      title: "How NFTs are identified and ownership is recorded",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://ethereum.org/en/nft/",
    },
    {
      site: "QuantaKrypto",
      title: "How to verify a request through an independent channel",
      lang: "EN",
      illustration: "/learn/nostr.webp",
      url: "https://quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
  ],
} satisfies Article;
