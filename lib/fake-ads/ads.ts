// Each id is shared by the ad artwork, Gotcha route and Learn article.
export const FAKE_ADS = [
  { id: "free-bitcoin", variant: "warning" },
  { id: "hot-zaps", variant: "nostr" },
  { id: "cloud-seed", variant: "secondary" },
  { id: "lambo-90-days", variant: "primary" },
  { id: "browser-miner", variant: "secondary" },
  { id: "sat-faucet", variant: "primary" },
  { id: "double-btc", variant: "error" },
  { id: "scarcity-21m", variant: "warning" },
  { id: "elon-giveaway", variant: "primary" },
  { id: "shitcoin-1000x", variant: "error" },
  { id: "nft-rare", variant: "nostr" },
  { id: "wallet-airdrop", variant: "warning" },
  { id: "telegram-signals", variant: "secondary" },
  { id: "lightning-yield", variant: "warning" },
  { id: "nostr-verify", variant: "nostr" },
  { id: "mining-rig", variant: "secondary" },
  { id: "quantum-safe", variant: "error" },
  { id: "btc-pizza", variant: "primary" },
] as const;

export type FakeAd = (typeof FAKE_ADS)[number];
export const FAKE_AD_IDS = FAKE_ADS.map((ad) => ad.id);
