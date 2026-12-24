"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button/button";
import { Modal } from "@/components/ui/modal";
import { PlayerAvatar } from "@/components/common/player-avatar/player-avatar";
import {
  BoltIcon,
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
} from "@/components/icons";
import {
  ZAP_SATS,
  getZapInvoice,
  hasWebln,
  payWithWebln,
} from "@/lib/lightning/zap";
import styles from "./zap-winner.module.scss";

// "confirm" = WebLN is present but the recipient's LNURL clamped the amount to
// something other than what the viewer typed — we show the real figure and wait
// for an explicit OK before paying, so a hostile lud16 can't make the wallet
// charge more than intended. "invoice" = no wallet (or WebLN pay failed): we
// show the BOLT11 invoice as a QR / copyable string for any wallet.
type Status = "idle" | "zapping" | "sent" | "error" | "confirm" | "invoice";

/** Preset amounts (sats) offered on the postcard. */
const PRESETS = [21, 100, 1000, 5000] as const;

/** Map a thrown zap error code to a localized message key (with a fallback). */
function errorKeyFor(code: string | null): string {
  return code === "no_webln" ? "zapNoWebln" : "zapFailed";
}

/** Inline Lightning tip. Only invoice review and QR payment need a modal. */
export function ZapWinner({
  winnerPubkey,
  winnerName,
  avatarUrl,
}: {
  winnerPubkey: string;
  winnerName: string;
  avatarUrl?: string | null;
}) {
  const t = useTranslations("play.results");
  const common = useTranslations("common");
  const [address, setAddress] = useState<
    { value: string | null } | "error" | null
  >(null);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/lud16?pubkey=${encodeURIComponent(winnerPubkey)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("lookup_failed");
        const { lud16 } = await response.json();
        if (!controller.signal.aborted)
          setAddress({
            value: typeof lud16 === "string" ? lud16.trim() : null,
          });
      })
      .catch(() => {
        if (!controller.signal.aborted) setAddress("error");
      });
    return () => controller.abort();
  }, [winnerPubkey, attempt]);

  return (
    <aside className={styles.postal}>
      <div className={styles.heading}>
        <h2>{t("zapTitle", { name: winnerName })}</h2>
        <PlayerAvatar name={winnerName} url={avatarUrl} />
      </div>
      {!address ? (
        <p role="status" className={styles.note}>
          {t("zapLoading")}
        </p>
      ) : address === "error" ? (
        <>
          <p role="alert" className={styles.note}>
            {t("zapLookupFailed")}
          </p>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setAddress(null);
              retry((n) => n + 1);
            }}
          >
            {common("retry")}
          </Button>
        </>
      ) : address.value ? (
        <ZapForm lud16={address.value} winnerName={winnerName} />
      ) : (
        <p className={styles.note} role="status">
          {t("zapNoWallet")}
        </p>
      )}
    </aside>
  );
}

function ZapForm({ lud16, winnerName }: { lud16: string; winnerName: string }) {
  const t = useTranslations("play.results");
  const [amount, setAmount] = useState<number>(ZAP_SATS);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [invoice, setInvoice] = useState<string | null>(null);
  // The amount the invoice is actually for (clamped to the recipient's range),
  // which can differ from `amount` the viewer typed.
  const [invoiceSats, setInvoiceSats] = useState<number>(ZAP_SATS);
  const [copied, setCopied] = useState(false);

  if (status === "sent") {
    return (
      <p role="status" className={styles.sent}>
        {t("zapSent", { name: winnerName })}
      </p>
    );
  }

  const suggestions = t.raw("zapMessages") as string[];

  const valid =
    Number.isSafeInteger(amount * 1000) &&
    Number.isInteger(amount) &&
    amount > 0;
  const busy = status === "zapping";
  const send = async () => {
    if (!valid || busy) return;
    setStatus("zapping");
    setErrorCode(null);
    try {
      // Always fetch the invoice first — that part needs no wallet. If WebLN is
      // present, pay it in-browser; otherwise (or if that pay fails) fall back
      // to showing the invoice so the viewer can pay from any wallet.
      const { invoice: inv, sats } = await getZapInvoice(
        lud16,
        amount,
        message.trim() || undefined
      );
      setInvoice(inv);
      setInvoiceSats(sats);
      if (hasWebln()) {
        // The recipient's LNURL can clamp the amount to its own min/max. If it
        // came back as something other than the viewer asked for, don't pay
        // silently — confirm the real figure first.
        if (sats !== amount) {
          setStatus("confirm");
          return;
        }
        try {
          await payWithWebln(inv);
          setStatus("sent");
          return;
        } catch {
          // Wallet missing/declined/errored — degrade to the QR fallback
          // rather than dead-ending, since we already have a payable invoice.
        }
      }
      setStatus("invoice");
    } catch (err) {
      setErrorCode(err instanceof Error ? err.message : null);
      setStatus("error");
    }
  };

  // Pay the already-fetched invoice after the viewer confirmed a clamped amount.
  const confirmPay = async () => {
    if (!invoice) return;
    setStatus("zapping");
    try {
      await payWithWebln(invoice);
      setStatus("sent");
    } catch {
      setStatus("invoice"); // declined/failed → fall back to the QR
    }
  };

  const copyInvoice = async () => {
    if (!invoice) return;
    try {
      await navigator.clipboard.writeText(invoice);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Insecure context / no clipboard — the QR is the fallback.
    }
  };

  // Keep the message and requested amount if the player returns to edit.
  const close = () => {
    setStatus("idle");
    setInvoice(null);
    setErrorCode(null);
    setCopied(false);
  };

  return (
    <>
      <fieldset
        disabled={busy || status === "invoice" || status === "confirm"}
        className={styles.fields}
      >
        <legend className={styles.fieldLabel}>{t("zapAmountLabel")}</legend>
        <div className={styles.presets}>
          {PRESETS.map((sats) => (
            <Button
              type="button"
              variant={amount === sats ? "secondary" : "ghost"}
              size="sm"
              key={sats}
              aria-pressed={amount === sats}
              onClick={() => setAmount(sats)}
            >
              {sats}
            </Button>
          ))}
        </div>
        <input
          className={styles.input}
          type="number"
          min={1}
          step={1}
          aria-label={t("zapAmountLabel")}
          inputMode="numeric"
          value={amount || ""}
          onChange={(e) => setAmount(e.currentTarget.valueAsNumber || 0)}
        />
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("zapMessageLabel")}</span>
          <input
            className={styles.input}
            maxLength={200}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t("zapMessagePlaceholder")}
          />
        </label>
        <div className={styles.suggestions}>
          {suggestions.map((msg) => (
            <Button
              type="button"
              size="xs"
              variant={message === msg ? "secondary" : "ghost"}
              key={msg}
              aria-pressed={message === msg}
              onClick={() => setMessage(message === msg ? "" : msg)}
            >
              {msg}
            </Button>
          ))}
        </div>
        {status === "error" && (
          <p role="alert" className={styles.error}>
            {t(errorKeyFor(errorCode))}
          </p>
        )}
        <Button
          variant="accent"
          fullWidth
          type="button"
          onClick={send}
          disabled={busy || !valid}
        >
          <BoltIcon size={20} />
          {busy
            ? t("zapping")
            : valid
              ? t("zapSend", { sats: amount })
              : t("zapWinner")}
        </Button>
      </fieldset>
      {(status === "confirm" || status === "invoice") && (
        <Modal
          onClose={close}
          title={t("zapTitle", { name: winnerName })}
          ariaLabel={t("zapTitle", { name: winnerName })}
          size="sm"
        >
          {status === "confirm" ? (
            <div className={styles.dialog}>
              <p className={styles.note}>
                {t("zapClampNote", { sats: invoiceSats, requested: amount })}
              </p>
              <Button type="button" variant="accent" onClick={confirmPay}>
                {t("zapSend", { sats: invoiceSats })}
              </Button>
            </div>
          ) : status === "invoice" && invoice ? (
            <div className={styles.dialog}>
              <p className={styles.note}>
                {t("zapScanToPay", { sats: invoiceSats, name: winnerName })}
              </p>

              <div
                className={styles.qrWrapper}
                role="img"
                aria-label={t("zapQrAlt", { name: winnerName })}
              >
                <QRCodeSVG
                  value={invoice}
                  size={200}
                  level="M"
                  bgColor="#ffffff"
                  marginSize={4}
                  fgColor="#000000"
                />
              </div>

              <div className={styles.invoiceField}>
                <input
                  type="text"
                  readOnly
                  value={invoice}
                  className={styles.invoiceInput}
                  aria-label={t("zapCopyInvoice")}
                  onFocus={(e) => e.currentTarget.select()}
                />
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  onClick={copyInvoice}
                  aria-label={
                    copied ? t("zapCopiedInvoice") : t("zapCopyInvoice")
                  }
                >
                  {copied ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
                </Button>
              </div>
              <Button external href={`lightning:${invoice}`} variant="accent">
                <ExternalLinkIcon size={18} />
                {t("zapOpenInWallet")}
              </Button>
            </div>
          ) : null}
        </Modal>
      )}
    </>
  );
}

export default ZapWinner;
