import { getTranslations } from "next-intl/server";
import { StartingLine } from "@/components/landing/starting-line";
import { RunnerSprite } from "@/components/common/runner-sprite/runner-sprite";
import { getCharacter } from "@/lib/game/characters";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { faqJsonLd } from "@/lib/seo";
import { FOODS, GOOD_IDS, BAD_IDS, BOOST_IDS } from "@/lib/game/foods";
import { GuideControls } from "./guide-controls";
import styles from "./how-to-play-content.module.scss";

function FoodChips({
  ids,
  kind,
}: {
  ids: string[];
  kind: "good" | "bad" | "boost";
}) {
  const valueClass =
    kind === "good"
      ? styles.chipGood
      : kind === "boost"
        ? styles.chipBoost
        : styles.chipBad;
  return (
    <ul className={styles.chips}>
      {ids.map((id) => {
        const f = FOODS[id];
        const label = f.points >= 0 ? `+${f.points}` : `${f.points}`;
        return (
          <li key={id} className={styles.chip}>
            <span className={styles.chipIcon}>{f.icon}</span>
            <span className={valueClass}>{label}</span>
          </li>
        );
      })}
    </ul>
  );
}

const pickups = [
  { name: "energy", kind: "good", ids: GOOD_IDS },
  { name: "poison", kind: "bad", ids: BAD_IDS },
  { name: "boost", kind: "boost", ids: BOOST_IDS },
] as const;

export async function HowToPlayContent() {
  const t = await getTranslations("howToPlay");
  const game = await getTranslations("game");
  const signs = game.raw("signs") as string[];
  const questions = [
    {
      question: t("rankQuestion"),
      answer: t("rankingText") + " " + t("rankMore"),
    },
    { question: t("zapQuestion"), answer: t("zapAnswer") },
    { question: t("accountQuestion"), answer: t("accountAnswer") },
  ];
  return (
    <div className={styles.page}>
      <script type="application/ld+json">{faqJsonLd(questions)}</script>
      <Container className={styles.intro}>
        <h1>{t("title")}</h1>
        <p>{t("intro")}</p>
        <div className={styles.goal}>
          <h2>{t("goalTitle")}</h2>
          <p>{t("goalText")}</p>
        </div>
      </Container>
      <StartingLine guideSigns={[signs[2], signs[6]]} />
      <Container className={styles.content}>
        <GuideControls />
        <div className={styles.foodGrid}>
          {pickups.map(({ name, kind, ids }) => (
            <article key={name}>
              <h2>{t(`${name}Title`)}</h2>
              <p>{t(`${name}Text`)}</p>
              <FoodChips kind={kind} ids={ids} />
            </article>
          ))}
        </div>
        <article className={styles.zap}>
          <RunnerSprite
            character={getCharacter("coin")}
            className={styles.coin}
          />
          <div>
            <h2>{t("zapTitle")}</h2>
            <p>{t("zapText")}</p>
          </div>
        </article>
        <section className={styles.faq} id="faq">
          <h2>{t("faqTitle")}</h2>
          {questions.map(({ question, answer }, index) => (
            <details key={question} open={index === 0}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <div className={styles.actions}>
          <Button href="/demo" variant="outline" size="lg">
            {t("demo")}
          </Button>
          <Button href="/play" size="lg">
            {t("cta")}
          </Button>
        </div>
      </Container>
    </div>
  );
}
