"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button/button";
import { useSignerContext } from "@/lib/contexts/signer-context";
import styles from "./play-modes.module.scss";

export function PlayModes() {
  const t = useTranslations("landing");
  const { session } = useSignerContext();
  const demo = { href: "/demo", title: t("demo"), hint: t("demoHint") };
  const race = {
    href: "/play",
    title: session ? t("rooms") : t("multiplayer"),
    hint: session ? t("multiplayer") : t("nostrHint"),
  };
  const modes = session ? [race, demo] : [demo, race];
  return (
    <div className={styles.modes}>
      {modes.map(({ href, title, hint }, index) => (
        <Button
          variant={index === 0 ? "primary" : "ghost"}
          href={href}
          key={href}
          prefetch={false}
        >
          <span>
            {index === 0 && <span aria-hidden="true">▶ </span>}
            {title}
          </span>
          <small>{hint}</small>
        </Button>
      ))}
    </div>
  );
}
