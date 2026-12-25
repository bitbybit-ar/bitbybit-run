"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { QRCodeSVG } from "qrcode.react";
import { BoltIcon } from "@/components/icons/BoltIcon";
import { CopyIcon } from "@/components/icons/CopyIcon";
import { GithubIcon } from "@/components/icons/github-icon";
import { Button } from "@/components/ui/button/button";
import { Modal } from "@/components/ui/modal";
import { encodeLnurlPay } from "@/lib/lightning/zap";
import styles from "./footer.module.scss";

const LIGHTNING_ADDRESS = "anix@lawallet.io";
const LNURL = encodeLnurlPay(LIGHTNING_ADDRESS);

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const studioUrl = `https://bitbybit.com.ar/${locale === "es" ? "es" : "en"}`;
  const cryptaUrl =
    locale === "es" ? "https://lacrypta.ar/" : "https://lacrypta.ar/en";
  const [zapOpen, setZapOpen] = useState(false);

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.credit}>
          {t.rich("credit", {
            studio: (chunks) => (
              <a
                href={studioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {chunks}
              </a>
            ),
            crypta: (chunks) => (
              <a
                href={cryptaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {chunks}
              </a>
            ),
          })}
        </p>

        <button
          type="button"
          className={styles.zap}
          aria-haspopup="dialog"
          onClick={() => setZapOpen(true)}
        >
          <span aria-hidden="true">
            <BoltIcon size={14} />
          </span>
          {t("zap")}
        </button>

        <nav className={styles.links} aria-label={t("ariaLabel")}>
          <a
            href="https://cursats.bitbybit.com.ar"
            aria-label={t("cursats")}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span aria-hidden="true" className={styles.bit} />
            Cursats
          </a>
          <a
            href="https://habits.bitbybit.com.ar"
            aria-label={t("habits")}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span aria-hidden="true" className={styles.bit} />
            Habits
          </a>
          <a
            href="https://arena.bitbybit.com.ar"
            aria-label={t("arena")}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span aria-hidden="true" className={styles.bit} />
            Arena
          </a>
          <a
            href="https://github.com/bitbybit-ar/bitbybit-run"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            aria-label={t("githubAria")}
          >
            <GithubIcon size={16} />
            {t("github")}
          </a>
        </nav>
      </div>
      {zapOpen && <ZapDialog onClose={() => setZapOpen(false)} />}
    </footer>
  );
}

function ZapDialog({ onClose }: { onClose: () => void }) {
  const t = useTranslations("footer");
  const addressRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(LIGHTNING_ADDRESS);
      setCopied(true);
    } catch {
      addressRef.current?.focus();
      addressRef.current?.select();
    }
  }

  return (
    <Modal onClose={onClose} title={t("zap")} size="sm">
      <div className={styles.zapDialog}>
        <p>{t("zapHint")}</p>
        <QRCodeSVG
          value={LNURL}
          size={172}
          marginSize={4}
          title={t("zapQr", { address: LIGHTNING_ADDRESS })}
          className={styles.zapQr}
        />
        <div className={styles.addressRow}>
          <input
            ref={addressRef}
            type="text"
            readOnly
            aria-label={t("zapAddress")}
            value={LIGHTNING_ADDRESS}
            onFocus={(event) => event.currentTarget.select()}
          />
          <Button type="button" variant="ghost" size="sm" onClick={copyAddress}>
            <span aria-hidden="true">
              <CopyIcon size={16} />
            </span>
            <span aria-live="polite">
              {t(copied ? "zapCopied" : "zapCopy")}
            </span>
          </Button>
        </div>
        <Button
          external
          href={`lightning:${LNURL}`}
          variant="outline"
          size="sm"
        >
          {t("zapOpenWallet")}
        </Button>
      </div>
    </Modal>
  );
}

export default Footer;
