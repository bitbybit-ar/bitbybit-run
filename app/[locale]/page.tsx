import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { HeroTitle } from "@/components/landing/hero-title";
import { StartingLine } from "@/components/landing/starting-line";
import { PlayModes } from "@/components/landing/play-modes";
import { pageMetadata } from "@/lib/seo";
import styles from "./page.module.scss";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return pageMetadata({ locale, path: "/", description: t("description") });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("landing");

  return (
    <StartingLine>
      <Container className={styles.copy}>
        <HeroTitle label={t("title")} />
        <p className={styles.tagline}>{t("tagline")}</p>
        <PlayModes />
      </Container>
    </StartingLine>
  );
}
