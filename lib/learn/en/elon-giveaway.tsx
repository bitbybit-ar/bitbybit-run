import type { Article } from "../catalog";
import styles from "@/components/learn/story.module.scss";

export default {
  id: "elon-giveaway",
  name: "Fake livestream giveaways",
  category: "scams",
  updated: "2026-12-28",
  status: "verified",
  headline: "Who’s live?",
  reveal:
    "This ad was a simulation. Anyone can stream a recording and add a request for money.",
  hook: "How did they make a gaming channel look like Tesla’s?",
  title: "The fake Elon Musk livestream that lasted over seven hours",
  description:
    "How a gaming channel impersonated Tesla to ask for bitcoin and what you can check without scanning a livestream’s QR code.",
  intro:
    "You open YouTube and see Elon Musk on stage. The channel is called Tesla. It has a verification checkmark and 420,000 subscribers. A QR code appears on the screen. If you send bitcoin, they promise to send back twice as much.",
  content: (
    <>
      <p>
        This happened on June 18, 2024. If you watched for a few minutes, you
        might have noticed something odd. Musk repeated the exact same words
        with the exact same gestures.
      </p>
      <figure className={styles["two-paths"]}>
        <div>
          <b>The livestream</b>
          <span>Lasted more than</span>
          <strong>7 hours</strong>
        </div>
        <div>
          <b>The clip of Musk</b>
          <span>Lasted just</span>
          <strong>3 minutes and 20 seconds</strong>
        </div>
        <figcaption>
          Researchers at DFRLab documented how the recording played on a loop.
        </figcaption>
      </figure>
      <p>
        The scammers took footage from a Tesla event and used artificial
        intelligence to make it look like Musk was asking viewers to send
        cryptocurrency. This kind of imitation is called a{" "}
        <strong>deepfake</strong>.
      </p>
      <p>
        What about the red “LIVE” label?{" "}
        <strong>
          It tells you the channel is broadcasting right now. It doesn’t tell
          you when the footage was recorded.
        </strong>
      </p>
      <h2>Where did the 420,000 subscribers come from?</h2>
      <p>
        The channel already had an audience. It was a gaming channel called
        Champs Network. The scammers changed its name, logo and banner to make
        it look like Tesla’s channel.
      </p>
      <p>
        They’d also hidden the older videos. But they missed one detail. Posts
        about video games were still visible in the Community tab.
      </p>
      <p>
        What if you tried asking someone in the chat whether they’d received
        their prize? Comments were disabled. The only messages came from a
        moderator using the name “Elon Musk” who claimed that many viewers had
        already been paid.
      </p>
      <h2>What if the video convinces you?</h2>
      <p>
        Imagine you only watched for twenty seconds. You missed the loop and the
        voice sounded perfect.{" "}
        <strong>
          You can spot the scam without figuring out which part of the video was
          manipulated.
        </strong>
      </p>
      <p>
        In this case, the QR code led to a page listing supposed payments to
        winners. The payments were made up. The video, the chat and the page all
        seemed to confirm the same story because the scammers controlled all
        three.
      </p>
      <p>
        <strong>How can you check for yourself?</strong> Leave the stream and go
        to the company’s official website. Find the link to its channel there
        and check whether it announced the giveaway. Avoid the links and QR code
        in the video.
      </p>
      <aside className={styles.note}>
        <p>
          <strong>
            If you’re asked to send bitcoin first to receive a gift, it’s a
            scam.
          </strong>{" "}
          Don’t send anything. Report the stream. If someone shared the video
          with you, let them know so they don’t keep passing it along.
        </p>
      </aside>
    </>
  ),
  links: [
    {
      site: "DFRLab · Atlantic Council",
      title: "How researchers investigated the fake Elon Musk livestream",
      lang: "EN",
      illustration: "/ads/elon-giveaway.png",
      url: "https://dfrlab.org/2024/09/25/musk-deepfake-crypto-scam/",
    },
    {
      site: "Chequeado",
      title:
        "How scammers used images of Argentine public figures to promote fake investments",
      lang: "ES",
      illustration: "/ads/lambo-90-days.png",
      url: "https://chequeado.com/nota/estafas-en-x-como-usan-la-imagen-de-luis-caputo-y-nicolas-winazki-para-promocionar-falsas-inversiones/",
    },
    {
      site: "QuantaKrypto",
      title: "How to verify a request through an independent channel",
      lang: "EN",
      illustration: "/learn/nostr.webp",
      url: "https://quantakrypto.com/knowledge/recognizing-social-engineering-and-verifying",
    },
    {
      site: "FTC",
      title: "What a QR code can hide",
      lang: "EN",
      illustration: "/learn/scams.webp",
      url: "https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information",
    },
    {
      site: "FTC",
      title: "Why you should never pay to claim a prize",
      lang: "EN",
      illustration: "/ads/free-bitcoin.png",
      url: "https://consumer.ftc.gov/consumer-alerts/2025/06/dont-pay-prize-scam",
    },
  ],
} satisfies Article;
