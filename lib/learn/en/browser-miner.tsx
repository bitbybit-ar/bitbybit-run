import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "browser-miner",
  name: "Browser mining",
  category: "scams",
  updated: "2026-12-28",
  status: "verified",
  headline: "Your battery is safe",
  reveal:
    "This ad was a simulation. We didn’t use your device to mine anything.",
  hook: "If a site says you’ve mined 99% of a block, what is it measuring?",
  title: "Can you mine bitcoin in your browser?",
  description:
    "How Bitcoin mining works, what cryptojacking is and what to do if an ad asks you to download a program to get paid.",
  intro:
    "Just as you’re closing your laptop, an ad catches your eye. “Mine BTC in your browser.” You click “Start mining.” The fan kicks in while you prepare some yerba mate. You return to this message.",
  content: (
    <>
      <figure className={styles.inbox}>
        <figcaption>Fictional ad</figcaption>
        <blockquote>
          Block 99% mined
          <progress
            aria-label="Progress shown in the ad"
            value={99}
            max={100}
            style={{
              display: "block",
              width: "100%",
              accentColor: "var(--color-primary)",
            }}
          />
          Don’t close this tab! You’re about to get paid.
        </blockquote>
      </figure>
      <p>Would you leave it open for one more minute?</p>
      <h2>What does 99% mean?</h2>
      <p>
        Once you’ve downloaded 99 MB of a 100 MB file, you know there’s 1 MB
        left. How would you measure progress toward mining a block?
      </p>
      <p>
        Say you send bitcoin from an exchange to your wallet over the main
        Bitcoin network. A miner can group your transfer with others in a block.
        To add it to Bitcoin’s history, the miner adjusts a detail and repeats a
        calculation until the result meets the network’s requirements.
      </p>
      <p>
        Imagine you need all five dice to land on six. You roll four sixes and a
        two. So close! But every turn, you roll all five dice again.{" "}
        <strong>
          Coming that close gives you no advantage on the next roll.
        </strong>
      </p>
      <p>
        You could get lucky on the next try or keep trying for years.{" "}
        <strong>
          That 99% doesn’t tell you how close you are to finding a block.
        </strong>
      </p>
      <h2>Who gets the reward?</h2>
      <p>
        Miners share a block when they find a valid result. Other computers
        verify that the block follows the rules. If the block becomes part of
        Bitcoin’s history, its miner earns the new bitcoins and the included
        transaction fees.
      </p>
      <p>
        Your browser can do those calculations, but it’s competing with
        specialized machines called <strong>ASICs</strong> that make many more
        attempts per second.{" "}
        <strong>
          On a regular computer, your chances of finding a block on your own are
          tiny.
        </strong>
      </p>
      <h2>What do you risk by leaving the tab open?</h2>
      <p>
        A website can use your computer to mine another cryptocurrency and keep
        the reward. You pay for the electricity. Doing this without permission
        is called <strong>cryptojacking</strong>. It can happen without
        installing anything.
      </p>
      <p>
        Fan noise alone doesn’t prove someone is using your computer to mine. If
        your computer slows down when you open a suspicious page, close the tab.
      </p>
      <h2>“Download the program to get paid”</h2>
      <p>
        The ad keeps you on the page by promising payment once you install a
        program.{" "}
        <strong>
          Don’t download the program or disable your antivirus to install it.
        </strong>
      </p>
      <p>
        The file could contain <strong>malware</strong>, harmful software that
        can steal passwords or change what you copy and paste.
      </p>
      <p>
        Say you install it. Days later, you make that transfer. You copy your
        wallet address, but when you paste it into the exchange, the attacker’s
        address appears. Confirming would send them your money.{" "}
        <strong>
          Before you confirm, compare the entire address with the one shown in
          your wallet.
        </strong>
      </p>
      <aside className={styles.note}>
        <p>
          <strong>If you only downloaded the file,</strong> delete it without
          opening it.
        </p>
        <p>
          <strong>If you already opened it,</strong> avoid signing in or moving
          funds on that computer. Run a full scan with up-to-date antivirus
          software. From another device you trust, change any passwords that may
          have been exposed.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "FTC",
      title: "How to detect and remove malware",
      lang: "EN",
      illustration: "/ads/cloud-seed.png",
      url: "https://consumer.ftc.gov/articles/malware-how-protect-against-detect-and-remove-it",
    },
    {
      site: "ESET · WeLiveSecurity",
      title: "How Mekotio swapped bitcoin addresses during copy and paste",
      lang: "ES",
      illustration: "/ads/double-btc.png",
      url: "https://www.welivesecurity.com/la-es/2020/07/14/mekotio-troyano-bancario-dirigido-principalmente-chile-tambien-busca-criptomonedas/",
    },
    {
      site: "We Are Bitcoin",
      title: "What Bitcoin miners do",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://www.wearebitcoin.org/learn/bitcoin-miners",
    },
    {
      site: "Mapping Bitcoin",
      title: "What an ASIC is and why miners use it",
      lang: "EN",
      illustration: "/ads/mining-rig.png",
      url: "https://mappingbitcoin.com/wiki/glossary/asic",
    },
    {
      site: "Bitcoin.org",
      title: "How Bitcoin mining works",
      lang: "EN",
      illustration: "/learn/history.webp",
      url: "https://bitcoin.org/en/faq#how-does-bitcoin-mining-work",
    },
    {
      site: "ESET",
      title: "How to spot unauthorized mining",
      lang: "EN",
      illustration: "/ads/browser-miner.png",
      url: "https://help.eset.com/glossary/en-US/cryptojacking.html",
    },
    {
      site: "FTC",
      title: "Protecting your devices from cryptojacking",
      lang: "EN",
      url: "https://consumer.ftc.gov/consumer-alerts/2022/06/protecting-your-devices-cryptojacking",
    },
  ],
} satisfies Article;
