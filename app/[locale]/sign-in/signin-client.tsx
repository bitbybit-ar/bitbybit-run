"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { BoltIcon, CheckIcon, CopyIcon, FlagIcon } from "@/components/icons";
import { SignerMethodButtons } from "@/components/auth/signer-method-buttons";
import { NsecSignerForm } from "@/components/auth/nsec-signer-form";
import { NostrConnectPanel } from "@/components/auth/nostr-connect-panel";
import {
  useSignerContext,
  type LoginResult,
} from "@/lib/contexts/signer-context";
import { useAuthErrorLookup } from "@/lib/hooks/useAuthErrorLookup";
import { useIsMobile } from "@/lib/hooks/useIsMobile";
import {
  type AuthError,
  loginError,
  isSignerCancellation,
} from "@/lib/nostr/auth-errors";
import { createNewIdentity } from "@/lib/nostr/create-account";
import { makeNsecSigner, type SignerHandle } from "@/lib/nostr/signers";
import type { Locale } from "@/lib/schemas/auth";
import { LockerRoom } from "./locker-room";
import styles from "./signin.module.scss";

type Panel = "picker" | "nsec" | "nip46-qr" | "nip46-bunker";

// Keep the same in-memory key through failures and retries. Only the
// confirmation dialog can reveal it, and it starts masked.
type CreateState =
  | { kind: "idle" }
  | {
      kind: "auth_failed";
      nsec: string;
      signer: SignerHandle;
      error: string | null;
    }
  | { kind: "ready"; nsec: string };

const ALLOWED_NEXT_PREFIXES = ["/play", "/how-to-play"];

function safeNext(raw: string | null): string {
  if (!raw) return "/";
  if (!raw.startsWith("/") || raw.startsWith("//") || raw.includes("..")) {
    return "/";
  }
  if (raw === "/") return "/";
  if (ALLOWED_NEXT_PREFIXES.some((p) => raw.startsWith(p))) return raw;
  return "/";
}

interface SignInClientProps {
  locale: Locale;
}

export function SignInClient({ locale }: SignInClientProps) {
  const t = useTranslations("login");
  const tErr = useTranslations("errors");
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = safeNext(searchParams.get("next"));
  const lookupAuthError = useAuthErrorLookup();
  const isMobile = useIsMobile();
  const { completeLoginWithSigner } = useSignerContext();

  const [panel, setPanel] = useState<Panel>("picker");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isCreating, setIsCreating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [hasSeenKey, setHasSeenKey] = useState(false);
  const [isAcknowledged, setIsAcknowledged] = useState(false);
  const [createState, setCreateState] = useState<CreateState>({
    kind: "idle",
  });
  const createdNsec = createState.kind === "idle" ? null : createState.nsec;
  const isAuthFailed = createState.kind === "auth_failed";

  const messageFor = (
    result: Extract<LoginResult, { ok: false }>
  ): string | null => {
    if (result.reason === "api" && result.code === "auth_clock_skew")
      return t("expiredSignature");
    if (result.reason === "signer") {
      if (
        result.cause instanceof Error &&
        result.cause.message === "signer_mismatch"
      )
        return t("identityChanged");
      if (isSignerCancellation(result.cause)) return null;
      return lookupAuthError(loginError("nostr_signing_rejected"));
    }
    if (result.reason === "rate_limited") {
      return lookupAuthError(loginError("rate_limited"));
    }
    if (result.reason === "network") {
      return tErr("network");
    }
    return lookupAuthError(loginError("error"));
  };

  const handleSigner = async (signer: SignerHandle) => {
    setErrorMessage(null);
    const result = await completeLoginWithSigner(signer, locale);
    if (!result.ok) {
      const msg = messageFor(result);
      if (msg) setErrorMessage(msg);
      return false;
    }
    // Keep the active language, including a manual switch on this screen.
    router.push(nextPath);
    return true;
  };

  const handleError = (err: AuthError) => {
    setErrorMessage(lookupAuthError(err));
  };

  const closePanel = () => {
    setPanel("picker");
    setErrorMessage(null);
  };

  const authenticateNewIdentity = async (
    nsec: string,
    signer: SignerHandle
  ) => {
    setIsCreating(true);
    setCreateState({ kind: "auth_failed", nsec, signer, error: null });
    try {
      const result = await completeLoginWithSigner(signer, locale);
      setCreateState(
        result.ok
          ? { kind: "ready", nsec }
          : {
              kind: "auth_failed",
              nsec,
              signer,
              error: messageFor(result) ?? t("error"),
            }
      );
    } catch {
      setCreateState({ kind: "auth_failed", nsec, signer, error: t("error") });
    } finally {
      setIsCreating(false);
    }
  };

  const handleCreateIdentity = () => {
    setErrorMessage(null);
    try {
      const { secretKey, pubkey, nsec } = createNewIdentity();
      void authenticateNewIdentity(nsec, makeNsecSigner(secretKey, pubkey));
    } catch {
      setErrorMessage(t("error"));
    }
  };

  const handleRetryCreateAuth = () => {
    if (createState.kind === "auth_failed")
      void authenticateNewIdentity(createState.nsec, createState.signer);
  };

  const handleCopyNsec = async () => {
    if (!createdNsec) return;
    try {
      await navigator.clipboard.writeText(createdNsec);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the visible code box is the
      // fallback; nothing else to do.
    }
  };

  const handleContinueAfterCreate = () => {
    if (!isAcknowledged || isCreating) return;
    setCreateState({ kind: "idle" });
    setIsAcknowledged(false);
    setHasSeenKey(false);
    setRevealed(false);
    setIsCopied(false);
    if (!isAuthFailed) router.push(nextPath);
  };

  return (
    <div data-game-scene="" className={styles.lockerRoom}>
      <LockerRoom />
      <Container center>
        <div className={styles.column}>
          <Card variant="default" className={styles.card}>
            <h1 className={styles.title}>{t("title")}</h1>
            <p className={styles.subtitle}>{t("subtitle")}</p>

            <SignerMethodButtons
              onSigner={handleSigner}
              onError={handleError}
              onSelectNip46Qr={() => setPanel("nip46-qr")}
              onSelectNip46Bunker={() => setPanel("nip46-bunker")}
              onSelectNsec={() => setPanel("nsec")}
            />

            <div className={styles.divider}>
              <span>{t("orNew")}</span>
            </div>

            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={handleCreateIdentity}
              disabled={isCreating}
              className={styles.createButton}
            >
              <BoltIcon size={20} />
              <div className={styles.createInfo}>
                <span className={styles.createName}>
                  {isCreating ? t("creatingIdentity") : t("createIdentity")}
                </span>
                <span className={styles.createDescription}>
                  {t("createIdentityDescription")}
                </span>
              </div>
            </Button>

            {errorMessage && panel === "picker" ? (
              <p className={styles.error} role="alert">
                {errorMessage}
              </p>
            ) : null}

            {/* The WoT browser extension can't be installed on phones,
              so the hint only makes sense on desktop. */}
            {!isMobile ? (
              <p className={styles.wotHint}>
                {t("wotHint")}{" "}
                <a
                  href="https://nostr-wot.com/download"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.wotLink}
                >
                  {t("wotExtensionLabel")}
                </a>
                ?
              </p>
            ) : null}
          </Card>
        </div>

        {panel === "nsec" ? (
          <Modal onClose={closePanel} title={t("nsecTitle")} size="sm">
            <NsecSignerForm
              onSigner={handleSigner}
              onError={handleError}
              showWarning
              requireAcceptRisk
              submitLabel={t("nsecSignIn")}
              submittingLabel={t("nsecSigningIn")}
            />
            {errorMessage ? (
              <p className={styles.error} role="alert">
                {errorMessage}
              </p>
            ) : null}
          </Modal>
        ) : null}

        {panel === "nip46-qr" ? (
          <Modal
            onClose={closePanel}
            onBack={closePanel}
            title={
              isMobile ? t("connectAppModalTitle") : t("connectScanModalTitle")
            }
            size="sm"
          >
            <NostrConnectPanel
              mode="qr"
              onSigner={handleSigner}
              onError={handleError}
            />
            {errorMessage ? (
              <p className={styles.error} role="alert">
                {errorMessage}
              </p>
            ) : null}
          </Modal>
        ) : null}

        {panel === "nip46-bunker" ? (
          <Modal
            onClose={closePanel}
            onBack={closePanel}
            title={t("connectBunkerModalTitle")}
            size="sm"
          >
            <NostrConnectPanel
              mode="bunker"
              onSigner={handleSigner}
              onError={handleError}
            />
            {errorMessage ? (
              <p className={styles.error} role="alert">
                {errorMessage}
              </p>
            ) : null}
          </Modal>
        ) : null}

        {createdNsec ? (
          <Modal
            closeDisabled={!isAcknowledged || isCreating}
            onClose={handleContinueAfterCreate}
            title={t("createdTitle")}
            size="sm"
          >
            <div className={styles.createdSuccess}>
              <CheckIcon size={32} />
            </div>
            <p className={styles.createdIntro}>{t("createdIntro")}</p>

            <p className={styles.createdLabel}>{t("createdNsecLabel")}</p>
            <div className={styles.createdNsecBox}>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-expanded={revealed}
                onClick={() => {
                  setRevealed(!revealed);
                  setHasSeenKey(true);
                }}
              >
                {revealed ? t("hideKey") : t("showKey")}
              </Button>
              {revealed && (
                <>
                  <code className={styles.createdNsec}>{createdNsec}</code>
                  <Button
                    variant="ghost"
                    size="sm"
                    type="button"
                    fullWidth
                    onClick={handleCopyNsec}
                    aria-label={t("createdCopy")}
                  >
                    {isCopied ? (
                      <CheckIcon size={14} />
                    ) : (
                      <CopyIcon size={14} />
                    )}
                    {isCopied ? t("createdCopied") : t("createdCopy")}
                  </Button>
                </>
              )}
            </div>

            <div className={styles.createdWarning}>
              <FlagIcon size={16} />
              <span>{t("createdWarning")}</span>
            </div>

            {/*
              Auth-failed branch: the nsec remains available so the user
              can save it, but we couldn't establish a session.
              Render the localised failure + a Retry button that
              re-uses the already-generated signer (NEVER spawns a
              new identity — that would orphan the key the user is
              reading right now).
            */}
            {createState.kind === "auth_failed" ? (
              <div className={styles.createdAuthError}>
                {createState.error ? (
                  <p className={styles.error} role="alert">
                    {createState.error}
                  </p>
                ) : null}
                <Button
                  type="button"
                  variant="primary"
                  fullWidth
                  onClick={handleRetryCreateAuth}
                  disabled={isCreating}
                >
                  {isCreating ? t("creatingIdentity") : t("createdRetryAuth")}
                </Button>
              </div>
            ) : null}

            <label className={styles.createdAck}>
              <input
                type="checkbox"
                disabled={!hasSeenKey}
                checked={isAcknowledged}
                onChange={(e) => setIsAcknowledged(e.target.checked)}
              />
              <span>{t("createdAckLabel")}</span>
            </label>

            <Button
              type="button"
              variant="primary"
              fullWidth
              onClick={handleContinueAfterCreate}
              // Continue is only meaningful in the `ready` variant.
              // Disabling it whenever auth has not succeeded prevents
              // a click from pushing the user into the app with an
              // unauthenticated session.
              disabled={!isAcknowledged || isAuthFailed}
            >
              {t("createdContinue")}
            </Button>
          </Modal>
        ) : null}
      </Container>
    </div>
  );
}
