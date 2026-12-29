import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "lightning-yield",
  name: "Lightning fees",
  category: "scams",
  updated: "2026-12-29",
  status: "verified",
  headline: "Who pays you that 50%?",
  reveal:
    "The ad offered to turn on earnings at the tap of a button. Leaving your sats in a Lightning channel doesn’t earn interest.",
  hook: "When you pay with Lightning, who gets the fee?",
  title: "Where would that promised 50% annual return on Lightning come from?",
  description:
    "Follow a 10,000-sat payment to learn who gets the fee, what a Lightning channel does and why opening one doesn’t guarantee a return.",
  intro:
    "“50% APY on your Lightning channel.” The ad offers an “Enable yield” button. If you already use Lightning, you might wonder if there’s a setting in your wallet you’ve missed.",
  content: (
    <>
      <p>
        <strong>APY</strong> stands for <em>annual percentage yield</em>. It
        tells you how much your money would earn in a year if interest were
        added to your balance and earned interest too.
      </p>
      <p>
        Imagine you have 100,000 satoshis, or sats. They’re fractions of a
        bitcoin. If the promise held, you’d have 150,000 sats after a year.{" "}
        <strong>Who would put up the extra 50,000 sats?</strong>
      </p>
      <h2>Who pays the fee?</h2>
      <p>
        There’s a way to earn sats on Lightning that helps explain the trick in
        the ad. Let’s follow a payment to see how it works.
      </p>
      <p>
        Luz buys a used book from Nico for 10,000 sats. She pays with{" "}
        <strong>Lightning</strong>, a network that lets people make bitcoin
        payments without recording each one separately on the blockchain.
      </p>
      <p>
        Imagine you, Luz and Nico each run a <strong>node</strong>, a program
        that takes part in the network. Two nodes can open a{" "}
        <strong>payment channel</strong>. They set aside bitcoin for the channel
        and update each side’s share with every payment.
      </p>
      <p>
        You have a channel with Luz and another with Nico. They don’t have one
        with each other. This time, Luz’s wallet chooses to send the payment
        through your node. Let’s say you charge 1 sat to forward it.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>Channel with Luz</b>
          <span>Your balance goes up</span>
          <strong>+10,001 sats</strong>
        </div>
        <div>
          <b>Channel with Nico</b>
          <span>Your balance goes down</span>
          <strong>−10,000 sats</strong>
        </div>
        <figcaption>
          Example with a single intermediary. Luz pays 10,001 sats and Nico
          receives the 10,000 he asked for the book.
        </figcaption>
      </figure>
      <p>
        Add up both balances and you have 1 sat more than before.{" "}
        <strong>
          Luz paid you that sat as a fee for forwarding her payment.
        </strong>{" "}
        If the payment fails or takes another route, your node earns nothing.
      </p>
      <h2>What if you leave the channel open for a whole year?</h2>
      <p>
        If your node doesn’t forward any payments,{" "}
        <strong>you earn zero sats in fees</strong>, even if the channel stays
        open all 365 days.
      </p>
      <p>
        At 1 sat per payment, you’d need to forward{" "}
        <strong>50,000 successful payments</strong> to earn the 50,000 sats from
        the ad. That’s about 137 a day, before expenses.
      </p>
      <p>
        Each payment to Nico also reduces your balance in that channel. If every
        payment goes in that direction, eventually you won’t have enough to
        forward the next one. Rebalancing your channels can cost more than you
        earned in fees.
      </p>
      <h2>What happens if you tap “Enable yield”?</h2>
      <p>
        Imagine the ad takes you to a page asking you to send your 100,000 sats
        to a company’s wallet. Where will the company get the money to pay you
        that 50%?
      </p>
      <p>
        It could lend your sats to others. If the company controls the wallet,{" "}
        <strong>you depend on it to give your funds back.</strong> If it goes
        bankrupt, you could even lose the 100,000 sats you sent.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            Lightning doesn’t pay you interest for leaving sats in a channel.
          </strong>{" "}
          If an ad guarantees a risk-free 50% annual return and asks you to
          transfer your sats to activate it, close the page and don’t send
          anything.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "We Are Bitcoin",
      title: "What Lightning is and how a payment channel works",
      lang: "EN",
      illustration: "/ads/lightning-yield.png",
      url: "https://www.wearebitcoin.org/learn/lightning-network-basics",
    },
    {
      site: "Mapping Bitcoin",
      title: "How a payment gets through without a direct channel",
      lang: "ES",
      illustration: "/ads/hot-zaps.png",
      url: "https://mappingbitcoin.com/es/wiki/glossary/lightning-network",
    },
    {
      site: "Lightning Labs",
      title: "Who earns the fee and how it’s calculated",
      lang: "EN",
      illustration: "/learn/wallet.webp",
      url: "https://docs.lightning.engineering/the-lightning-network/pathfinding/channel-fees",
    },
    {
      site: "Lightning Labs",
      title: "Why a channel can run out of funds to send payments",
      lang: "EN",
      illustration: "/ads/sat-faucet.png",
      url: "https://docs.lightning.engineering/the-lightning-network/liquidity/manage-liquidity",
    },
    {
      site: "SEC · United States",
      title:
        "What a company can do with funds you hand over in exchange for interest",
      lang: "EN",
      illustration: "/ads/lambo-90-days.png",
      url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-crypto-asset-interest-bearing-accounts",
    },
    {
      site: "FTC",
      title: "How to spot a scam promising guaranteed returns",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://consumer.ftc.gov/features/investment-scams",
    },
  ],
} satisfies Article;
