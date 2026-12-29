# Release 1.3.0 — Fake Ads and Learn

## Scope and experience

Pista is the existing visual direction for BitByBit RUN. This release work covers the fake ad surfaces, their Gotcha routes and the new Learn section. Reuse Pista theme tokens, Pixelify Sans, Nunito Sans, existing buttons, card treatments and game assets in those surfaces. Keep the home page, shared navigation, footer, gameplay and unrelated pages outside this work.

An ad opens its existing `/gotcha/<id>` page. Gotcha shows the reveal, a short explanation, and a primary **Learn more** action that opens the article for that ad. It also gives players a way back to the game. Use link copy that promises a concrete answer, with enough context around the CTA that people know what they will learn.

Gotcha places the fish next to the explanation on desktop and above it on narrow screens. A short splash and hook glint play on entry when motion is enabled. Keep the desktop margins, mobile banner and timed demo interstitial accessible by keyboard.

The Learn landing page introduces the topics and links to articles. Use Nunito Sans throughout the directory and reader, including article titles, headings, topic navigation, figures and notes. Keep the existing pixel artwork and the display type on ads, Gotcha and the rest of the app. Inline article pages use a left topic index on desktop and an expandable index on mobile. Mark the active article and link related articles. Keep the reading section free of fake ads, including the mobile sticky banner. Show a localized **Last updated** date near the headline.

## Editorial review

Run `npm run dev` and open the Spanish index at `/learn`. Review one complete Spanish draft and its sources before translating it. The same slug opens the reveal under `/gotcha/` and the share image under `/es/learn/<slug>/share.png`. Draft routes are available only in development. The release gate requires every ad to have an approved Spanish original and a verified English translation. Version 1.3.0 meets that requirement for all 17 ads.

| Article           | Spanish                                                                                 | English                                                                                             |
| ----------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Recovery phrase   | [Approved](http://localhost:3000/learn/cloud-seed) · Ani · 2026-12-25 · `3ed9bbc`       | [Translation verified](http://localhost:3000/en/learn/cloud-seed) · 2026-12-25 · ES `3ed9bbc`       |
| Bitcoin Pizza Day | [Approved](http://localhost:3000/learn/btc-pizza) · Ani · 2026-12-25 · `1453fd0`        | [Translation verified](http://localhost:3000/en/learn/btc-pizza) · 2026-12-25 · ES `1453fd0`        |
| NIP-05            | [Approved](http://localhost:3000/learn/nostr-verify) · Ani · 2026-12-29 · `873de2a`     | [Translation verified](http://localhost:3000/en/learn/nostr-verify) · 2026-12-29 · ES `873de2a`     |
| Fake prizes       | [Approved](http://localhost:3000/learn/free-bitcoin) · Ani · 2026-12-29 · `a2f4da8`     | [Translation verified](http://localhost:3000/en/learn/free-bitcoin) · 2026-12-29 · ES `a2f4da8`     |
| Zaps on Nostr     | [Approved](http://localhost:3000/learn/hot-zaps) · Ani · 2026-12-29 · `f5a18e3`         | [Translation verified](http://localhost:3000/en/learn/hot-zaps) · 2026-12-29 · ES `f5a18e3`         |
| Fast returns      | [Approved](http://localhost:3000/learn/lambo-90-days) · Ani · 2026-12-28 · `ba391ea`    | [Translation verified](http://localhost:3000/en/learn/lambo-90-days) · 2026-12-28 · ES `ba391ea`    |
| Browser mining    | [Approved](http://localhost:3000/learn/browser-miner) · Ani · 2026-12-28 · `e1f340c`    | [Translation verified](http://localhost:3000/en/learn/browser-miner) · 2026-12-28 · ES `e1f340c`    |
| Sat faucets       | [Approved](http://localhost:3000/learn/sat-faucet) · Ani · 2026-12-28 · `ff7f0db`       | [Translation verified](http://localhost:3000/en/learn/sat-faucet) · 2026-12-28 · ES `ff7f0db`       |
| Double your BTC   | [Approved](http://localhost:3000/learn/double-btc) · Ani · 2026-12-28 · `c0ba9c1`       | [Translation verified](http://localhost:3000/en/learn/double-btc) · 2026-12-28 · ES `c0ba9c1`       |
| Bitcoin supply    | [Approved](http://localhost:3000/learn/scarcity-21m) · Ani · 2026-12-28 · `1156e25`     | [Translation verified](http://localhost:3000/en/learn/scarcity-21m) · 2026-12-28 · ES `1156e25`     |
| Fake livestream   | [Approved](http://localhost:3000/learn/elon-giveaway) · Ani · 2026-12-28 · `3d8fc8a`    | [Translation verified](http://localhost:3000/en/learn/elon-giveaway) · 2026-12-28 · ES `3d8fc8a`    |
| 1000x promise     | [Approved](http://localhost:3000/learn/shitcoin-1000x) · Ani · 2026-12-28 · `7452c88`   | [Translation verified](http://localhost:3000/en/learn/shitcoin-1000x) · 2026-12-28 · ES `7452c88`   |
| Rare NFT          | [Approved](http://localhost:3000/learn/nft-rare) · Ani · 2026-12-28 · `fb2d3a6`         | [Translation verified](http://localhost:3000/en/learn/nft-rare) · 2026-12-28 · ES `fb2d3a6`         |
| Telegram signals  | [Approved](http://localhost:3000/learn/telegram-signals) · Ani · 2026-12-29 · `f21f40d` | [Translation verified](http://localhost:3000/en/learn/telegram-signals) · 2026-12-29 · ES `f21f40d` |
| Lightning fees    | [Approved](http://localhost:3000/learn/lightning-yield) · Ani · 2026-12-29 · `b1c392b`  | [Translation verified](http://localhost:3000/en/learn/lightning-yield) · 2026-12-29 · ES `b1c392b`  |
| Mining equipment  | [Approved](http://localhost:3000/learn/mining-rig) · Ani · 2026-12-29 · `650c9e5`       | [Translation verified](http://localhost:3000/en/learn/mining-rig) · 2026-12-29 · ES `650c9e5`       |
| Quantum scare     | [Approved](http://localhost:3000/learn/quantum-safe) · Ani · 2026-12-29 · `768831d`     | [Translation verified](http://localhost:3000/en/learn/quantum-safe) · 2026-12-29 · ES `768831d`     |

The catalog in `lib/learn/catalog.ts` pairs each article with its existing ad ID. Each locale has a separate file per article. Record Ani’s approval of each Spanish original with its revision and date. Set the Spanish status to `approved`. After checking the English translation against that revision, mark the English status `verified`. Ani reviews Spanish only. If the Spanish meaning changes, return both versions to `draft` until the new original is approved and the translation is checked again. An English-only correction requires a new translation check. Set the publication date in the release commit once all 17 pairs are ready and check the update dates.

For Bitcoin Pizza Day, the CriptoNoticias card links to the full story with the photograph credited to Laszlo Hanyecz. The card uses the project’s pizza illustration because we could not verify permission to reproduce that photograph. The links to forum messages 8 and 11, the photo credit, and the Bitcoin.org discussion of value were checked on 2026-12-25.

On 2026-12-28, the fake prize draft added two English QuantaKrypto guides alongside the Spanish FTC references. The Zaps draft uses Nostr.how, We Are Bitcoin, FTC and NIP-57. The club map, messages and example amounts are fictional. The reading cards use project illustrations.

For the “Lambo en 90 días” article, the fictional ad, amounts and payment comparison illustrate patterns described by the Argentine CNV, the FTC and the SEC. The QuantaKrypto guide covers checking requests through a separate channel. Links checked on 2026-12-28. The article uses the existing car artwork and reference illustrations.

The browser mining article uses a fictional 99% progress bar. We Are Bitcoin, Mapping Bitcoin and Bitcoin.org cover mining and specialized hardware. The example follows a Bitcoin mainnet withdrawal to a personal wallet. The FTC and ESET cover unauthorized browser mining and malicious downloads. ESET’s Mekotio research documents clipboard address substitution. The fictional ad illustrates the risk without attributing that campaign to Mekotio. Links checked on 2026-12-28.

The sat faucet article warns readers to leave unsolicited click-for-bitcoin offers. Its fictional balance, withdrawal threshold and verification deposit illustrate how task scams use time already spent to pressure victims. The ad supplies the 4,587 clicks. Argentina’s UFECI and the FTC document initial trust-building payments. The historical example links to Gavin Andresen’s June 2010 forum post and reply #7. The donation is the forum user’s own account. It was voluntary and followed receipt of the coins. Mapping Bitcoin and We Are Bitcoin explain sats. Links checked on 2026-12-28.

The double-your-bitcoin article opens with the July 2020 Twitter incident documented in the US Department of Justice filing, paragraphs 19–23. The transaction attributed to a participant is a separate fictional example. We Are Bitcoin, Mapping Bitcoin and Bitcoin.org explain what public records show. The FTC and Argentina’s government cover recovery scams and evidence preservation. Links checked on 2026-12-28.

The supply article shows how a real supply cap can lend credibility to an invented deadline. The vinyl edition and the five-minute demand for a concert ticket deposit are fictional. Satoshi’s 2009 correspondence explains the choice of 21 million. We Are Bitcoin and Bitcoin.org cover verification, supply and prices. QuantaKrypto and Argentina’s CNV cover urgency and fraudulent offers. Links checked on 2026-12-28.

The livestream article draws on DFRLab’s investigation of the June 18, 2024 YouTube broadcast. The comparison uses the reported stream length and the duration of the repeated clip. It includes no working QR codes or scam links. QuantaKrypto and the FTC cover QR risks and independent verification. Links checked on 2026-12-28.

The 1000x article uses a fictional last trade and a single remaining bid, before fees. The app values all 1,000 coins at the last price. Only 100 have a buyer at one cent each. Kraken and Coinbase explain prices and liquidity. The CNMV and CFTC cover pump-and-dump schemes. The under-eight-minute cycle comes from the CFTC example. QuantaKrypto covers urgency. Links checked on 2026-12-28.

The rare NFT article uses the ad’s original landscape twice to show that two numbered tokens can point to one file. The collection sizes are fictional. Ethereum.org and WIPO explain token identifiers and copyright. Elliptic and The Guardian document the 2021 auction, the artist’s denial and the refund. QuantaKrypto covers independent verification. Links checked on 2026-12-28.

The Telegram signals article uses a fictional pinned message and ten trades. Nine gains of $2 and one loss of $30 give a $12 loss, or $32 including the $20 subscription before trading fees. CME Group explains how the size of each gain or loss affects the total. The CNV, CNMV and SEC document investment scams in messaging groups. QuantaKrypto and Telegram cover independent verification and reporting. Links checked on 2026-12-28.

The Lightning article assumes one intermediary charging a flat fee of 1 sat per successful payment. A 50% annual yield on 100,000 sats would require 50,000 sats, equivalent to about 137 such forwards a day before expenses. The example illustrates the arithmetic behind the ad. We Are Bitcoin, Mapping Bitcoin and Lightning Labs explain payment channels, forwarding fees and liquidity. See the [APY definition](https://www.law.cornell.edu/cfr/text/12/1030.2#c), the SEC on custody risk and the FTC on guarantees. Links checked on 2026-12-29.

The mining equipment article uses a fictional seller and illustrative revenue and electricity prices. BITMAIN lists the S19 Pro 110T at 3,250 W at 25 °C with a ±5% tolerance. At constant nominal power for 720 hours, consumption is 2,340 kWh. With $150 in revenue, electricity at $0.05 or $0.10 per kWh leaves $33 or a loss of $84 before other costs. BITMAIN and the FTC cover fraudulent shops. We Are Bitcoin and Mapping Bitcoin explain mining and ASICs. QuantaKrypto explains pressure tactics. Links checked on 2026-12-29.

The quantum scare article pairs a real NIST announcement from August 2024 with a fictional deadline and payment request. The two screens illustrate how a wallet can display a label supplied by the requester. Neither screen contains a payment address or a working QR code. We Are Bitcoin covers payment fields, QuantaKrypto covers QR phishing and independent verification, the FTC warns about requests to move money for protection and Bitcoin.org covers irreversible payments. Links checked on 2026-12-29.

The Nostr.how and Trezor cards use the project’s own Nostr and wallet illustrations. The external screenshots were removed because reuse permission was unconfirmed. The cards still link to both original guides.

On 2026-12-29, Ani approved the corrected Spanish NIP-05, fake prize and zap articles. The English versions retain the domain comparison, the two QuantaKrypto links, the public zap warning, the example amounts and the original source languages. The first production deploy succeeded at `2026-12-29T18:47:19Z` for all 34 pages. Google’s Rich Results Test validated the article and breadcrumbs but flagged date-only values. Use that deployment timestamp for first publication and full UTC timestamps for future substantive updates. The reader displays a localized calendar date.

## Article inventory

Each row is an editorial brief. All articles start as drafts.

| Ad ID              | Proposed article angle                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------- |
| `free-bitcoin`     | How to recognize a fake prize and check whether a giveaway exists                           |
| `hot-zaps`         | How zaps work and how to spot profiles using them as bait                                   |
| `cloud-seed`       | What a recovery phrase does and why a service asking for it is a warning sign               |
| `lambo-90-days`    | How investment ads use luxury imagery and fast timelines to make promises feel credible     |
| `browser-miner`    | What Bitcoin mining does and how that differs from a browser ad promising easy rewards      |
| `sat-faucet`       | How fake balances and small real payments lure people into task scams                       |
| `double-btc`       | How a send-first giveaway works and how to recognize the payment request                    |
| `scarcity-21m`     | What Bitcoin's supply limit means and how ads turn scarcity into pressure                   |
| `elon-giveaway`    | How impersonators borrow celebrity credibility and how to verify the source of a livestream |
| `shitcoin-1000x`   | How to evaluate a claim of extraordinary returns and recognize promotional hype             |
| `nft-rare`         | What a token purchase may include and how to assess a scarcity claim                        |
| `telegram-signals` | How to assess evidence for a paid or private trading group                                  |
| `lightning-yield`  | What a Lightning channel does and what questions to ask about purported yield               |
| `nostr-verify`     | How Nostr identity and domain verification differ from a prompt asking for a private key    |
| `mining-rig`       | How to evaluate a mining-hardware offer and check the seller                                |
| `quantum-safe`     | How to respond to pressure to move funds to someone else's wallet                           |
| `btc-pizza`        | Bitcoin Pizza Day and what makes it a milestone                                             |

## Content and image review

1. Agree on the beginner's question, lesson and sources for each ad. Start with Cloud Seed, Nostr Verify and Bitcoin Pizza to test the template on three different kinds of articles.
2. Draft the Spanish original. Use plain language, define terms on first use, give a concrete example and offer a practical takeaway. Check each factual claim against a primary or authoritative source. Include friendly-project links to specific relevant articles, after checking that they support the topic. Track Vaca Inteligente, QuantaKrypto, Mapping Bitcoin, WeAreBitcoin.org, Liberture, Obelisk, Wapu, La Crypta, LaWallet and Nostr WoT as candidates.
3. Use a lead image and as many in-body figures as the explanation warrants. Use original illustration for the concept, annotated mockups for what a reader may see, and exact HTML diagrams for steps or relationships. Use clearly labeled mockups with fictional details. Keep important labels and takeaways available as text. Record asset credit or provenance, verify the right to publish it, and write meaningful localized alt text and captions. Deliver appropriately sized responsive sources and reserve their layout space.
4. Ani reviews each Spanish article, its claims, sources and figures one at a time. After approval, translate it and check each section against the approved revision. Preserve the meaning of examples, quantities, warnings, qualifications and bold takeaways. Check the Gotcha text, links, image labels, alt text, metadata and reading time. Record the English fidelity check in the table and proceed to the next Spanish draft without requesting English sign-off.
5. Store first publication and last substantive update separately. Keep the displayed date, metadata dates and sitemap dates consistent with the published locale. The first public date is the earliest displayed update. After launch, a copy edit or rebuild does not reset the substantive update date.

### Reading time and article structure

Use semantic bold emphasis (`<strong>`) for the main lessons of every article in both languages. Read just the headings and bold passages during review. They should convey the takeaway and preserve any condition that changes its meaning. Keep the examples and supporting details in regular text.

Aim for two minutes and cap the estimated reading time at three minutes in each language. Estimate from the rendered title, introduction, body, figure labels, captions and optional explanations at 180 words per minute. Include visual inspection time in the editorial read-through. Trim material that distracts from the main question and link to deeper sources. Use the layout that fits each lesson, such as a profile comparison, annotated message, historical account or two recovery choices. Reserve numbered steps for an actual sequence.

### Further reading

Use image cards with the publisher, article title, language and direct link. During editorial review, check for a relevant page image, including the Open Graph image or an illustration from the article. Check its source and use rights. Keep a checked, optimized local copy when permitted. If the publisher provides no suitable image or it fails to load, use the topic's Pista artwork. Prepare distinct defaults for wallet security, Bitcoin history, Nostr and scam awareness, adding categories as the catalog expands. Check image crops and link labels at mobile sizes and with images disabled.

## SEO and social previews

- Give every article a stable, crawlable URL and a single visible headline. Use the existing Next.js metadata and next-intl locale routing conventions. Serve Spanish without a prefix and English under `/en/`. If a published slug changes, permanently redirect its previous URL.
- Generate a unique localized title and description, self-referencing absolute canonical and reciprocal `hreflang` for approved Spanish originals and verified English translations. Point `x-default` at Spanish. Ensure translated URLs display the matching locale.
- Set article Open Graph metadata with distinct localized title, description, URL, locale, publication and update dates. Render a distinct article-specific OG image at 1200 × 630 with localized title if artwork contains text. Use publicly accessible absolute image URLs, dimensions, MIME type and localized alt text. Add Twitter/X `summary_large_image` metadata for the corresponding card.
- Generate `BlogPosting` JSON-LD from the content record. Include headline, description, representative image, credited author or organization, publication and modification dates, language and canonical URL. Match visible dates and bylines. Add `BreadcrumbList` where the page shows breadcrumbs.
- List the Learn landing pages and approved localized articles in the XML sitemap. Use the actual modification date for article entries and keep their alternates aligned with page metadata. Keep drafts and Gotcha pages non-indexable and outside the sitemap. Restrict access to review builds so crawlers cannot discover draft copy.
- Before launch, inspect the generated HTML for every article and locale. Verify unique metadata, canonical and alternate URLs, reciprocal links, sitemap inclusion and status codes. Fetch each OG image directly, check its dimensions and language, and spot-check share previews. Validate representative structured data with Google's Rich Results Test and inspect production URLs in Search Console once deployed.

References: [Next.js metadata and OG images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) · [Google Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article) · [Google localized pages](https://developers.google.com/search/docs/specialty/international/localized-versions)

## Pre-release checks on 2026-12-29

- Verified both local directories and the 31 available article routes (17 Spanish, 14 English) with the matching Gotcha destinations. These checks preceded approval of NIP-05, fake prizes and zaps.
- Fetched 31 different localized 1200 × 630 PNGs directly from the development server. Confirmed the review pages and images carry noindex and the sitemap omits Learn and Gotcha.
- Tested desktop banner navigation, keyboard navigation, Spanish-to-English switching and the mobile banner. Checked the 375 px article index from Zaps to Fake prizes and back through Gotcha. After a local demo finish, Keep playing opened the timed ad. The artwork and CTA both linked to the same English Gotcha. The skip control started disabled, enabled after the countdown and returned focus to the game on Enter. The public sitemap is registered in Google Search Console for bitbybit.com.ar.
- Tested a production build locally with the gate closed. Both directories, the final article and its share image returned 404 in both locales. The corresponding Gotcha pages stayed available without a Learn link. No deployment was performed.

## Release candidate validation on 2026-12-29

- Built v1.3.0 with all 17 approved pairs enabled. The local production server returned both directories, 34 article pages and 34 matching Gotcha pages in the requested language even with an opposite language preference and cookie. Learn and Gotcha resolve by URL. Other routes keep browser language negotiation.
- Checked a single visible heading, distinct localized titles and descriptions, canonical and reciprocal language links (including Spanish x-default), Open Graph and Twitter metadata, BlogPosting and BreadcrumbList JSON-LD, dates and sitemap entries. All 34 share images returned distinct 1200 × 630 PNGs. Gotcha routes were noindex and excluded from the sitemap.
- Build, lint, formatting, type checks, 310 unit tests and two local multiplayer tests passed. Recheck the deployed URLs after merging. Search Console indexing is a separate post-release check.

## Release gates

- Review the implemented Pista layouts on desktop and mobile before release.
- Each of the 17 ad IDs has one approved Spanish original and a verified English translation in the same category. Each Gotcha CTA opens the right article in the current locale.
- Desktop ads, mobile banner, interstitial and Gotcha work through their normal entry points. Keyboard navigation, focus, contrast and the mobile article index are checked. Published article images and previews load independently.
- Document the published ad-to-article flow and editorial workflow. Update the relevant README and project tour entries, and add the shipped changes to the changelog.
- Use the v1.2.1 baseline and the compact zap dialog fix on the 1.3 branch.
