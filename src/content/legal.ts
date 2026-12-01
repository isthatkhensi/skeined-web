// ─────────────────────────────────────────────────────────────────────────────
// LEGAL COPY — verbatim source provided by the founder (MalHQ / Skeined).
// TODO(founder): set the real "Last updated" date in each document below, and
// have a lawyer glance over the subscriptions/refund/liability/governing-law
// sections before taking real payments.
// ─────────────────────────────────────────────────────────────────────────────

export const LEGAL_READY = true;

export const privacyMarkdown = `**Last updated:** 1 December 2026

Skeined ("we," "us") is a knitting and crochet companion app, made by MalHQ, based in Johannesburg, South Africa. This policy explains what we collect, why, and what your rights are. Questions: **privacy@skeined.com**.

## What we collect

**Account information.** Email address, a username, an optional display name and avatar, and which craft you make (knitting/crochet/both). Handled through our authentication provider (Supabase). You can start using Skeined anonymously with limited features before creating a full account.

**Your content.** The patterns you import (PDF files, pasted text, or YouTube links), your projects and row progress, your yarn stash entries — including any photos you take to scan a yarn label — and your notes. This is yours; we store it to run the app, not to use it for anything else.

**Purchase information.** Whether you're on Free or Pro, or hold a Founding Member lifetime purchase. Payment itself is handled entirely by Apple's App Store or Google Play — **we never see or store your card details.** We receive only a confirmation of your subscription/purchase status.

**Usage data.** Session activity, rows counted, streaks — the numbers that power Skeined's own progress features (XP, badges, streaks). Used to run those features and to understand which parts of the app are actually useful, not shared with advertisers.

**Device information.** A push-notification token, if you've enabled notifications, so we can send you the reminders you've asked for. When the app crashes, basic diagnostic data — device model, operating-system version, app version, and the error trace — is sent to our crash-reporting provider (Sentry) so we can find and fix the problem. It's tied to crashes, not used to track you, and carries no advertising identifiers.

**How you use the app.** We record a small number of product events — which steps of setup you finished, and whether you came back to Skeined a few days after installing. These are linked to your account so we can tell one person returning from ten people arriving, and they tell us whether the app is actually helping. Your email address and anything you type are stripped out before they are sent. We do not record what you make, what you count, or what your patterns say.

## How pattern content is processed

Some features are powered by a third-party AI provider (Anthropic). When you import a pattern (PDF, pasted text, or a YouTube link), scan a yarn label, or ask the in-app craft assistant a question, that content is sent from our own servers to Anthropic to be read and turned into a structured pattern or an answer. This always happens through our backend — never directly from your device to Anthropic — and your content is not used by Anthropic to train their models under our agreement with them. This is genuinely how the "paste a messy pattern, get a clean counter" feature (and the craft assistant) work — we're telling you plainly rather than burying it.

We also learn from how imported patterns parse. When a pattern's structure trips the importer — an unusual repeat, a section layout we didn't handle well — we may review that pattern's *structure* to improve the parser for everyone. That's how "paste a messy pattern, get a clean counter" keeps getting better, and your imports are what make it better for the next maker. It never means your patterns are sold, published, shared with other users, or used to train third-party AI models.

## Who else sees your data

- **Supabase** — hosts our database and handles authentication.
- **Anthropic** — processes pattern/photo content you submit for import or scanning, as above.
- **Apple App Store / Google Play / RevenueCat** — process purchases and report back your subscription status. They handle your payment details under their own privacy policies; we never receive them.
- **Expo** — delivers push notifications you've opted into, and over-the-air app updates.
- **Sentry** — receives crash diagnostics (device/OS/app version and error traces) when the app crashes, so we can fix it. Only active in released builds, never in advertising.
- **PostHog** — receives the product events described above (setup steps, and whether you returned), linked to your account ID so the counts are honest. No emails, no free text, no advertising identifiers, and nothing that follows you to other apps or websites.
- **Google Analytics** — on the skeined.com **website only**, not in the app. It tells us how many people visited and which pages they read, using cookies set by Google. We use it to understand whether the site explains Skeined well, and for nothing else. You can opt out for every site you visit with [Google's browser add-on](https://tools.google.com/dlpage/gaoptout), or by blocking cookies in your browser — the site works exactly the same either way.
- **Meta (Facebook and Instagram)** — on the skeined.com **website only**, not in the app. We advertise Skeined on Facebook and Instagram, and use the Meta Pixel on the website to see whether those ads work: whether someone who saw an ad visited the site, and whether they tapped through to the App Store or Google Play. The Pixel uses cookies and sends Meta the pages you visit on skeined.com, those store-button taps, and basic browser and device information. If you're signed in to Facebook or Instagram, Meta may link this to your account, under [Meta's Privacy Policy](https://www.facebook.com/privacy/policy/). You can control how Meta uses it for ads in [Meta's ad preferences](https://accountscenter.facebook.com/ad_preferences), or stop it by blocking cookies or third-party trackers in your browser — the site works exactly the same either way.

**We do not sell your data, ever, to anyone.** The app contains no advertising SDKs and no advertising identifiers, and nothing you make in it — your patterns, photos, projects, yarn or notes — is ever shared with Meta or any other ad network. The only advertising tracking we use is the Meta Pixel on the skeined.com website, described above, to measure our own Facebook and Instagram ads. The website's Google Analytics cookies are only for our own understanding of the site. We don't share your patterns, photos, or projects with other Skeined users unless a future feature explicitly asks you to publish or share something, and you choose to.

## How long we keep it

We keep your data while your account is active. Deleting your account (Settings → Delete account) permanently removes your account and its data from our systems; Settings → Reset clears specific content without deleting the account. Some records — like purchase receipts — may be kept longer where Apple, Google, or the law requires it.

## Your rights

- **Export** your data (Settings → Export data).
- **Delete** your account and content (Settings → Delete account).
- **Reset** selected categories of your data without deleting your account (Settings → Reset).
- **Correct** your account info anytime by editing your profile.

## Your rights under privacy laws

Wherever you live, you can use the tools above (export, delete, reset, correct) or email **privacy@skeined.com** and we'll help. Depending on where you are, you may also have specific legal rights:

- **South Africa (POPIA).** MalHQ is the responsible party for your information. You may access or correct it, object to its processing, or lodge a complaint with the Information Regulator.
- **EU / UK (GDPR).** You have rights of access, correction, erasure, portability, and objection. We process your data to provide the app (our contract with you), with your consent (e.g. push notifications), and for our legitimate interest in keeping Skeined working and secure.
- **California (CCPA/CPRA).** You have rights to know, delete, and correct your information. We do **not** sell or "share" personal information, and never have.

## Children

Skeined isn't directed at children, and we don't knowingly collect data from anyone under 13 (or 16, where local law sets a higher age). If you believe a child has created an account, contact us and we'll remove it.

## Security

We take reasonable technical and organisational measures to protect your data. No method of storage or transmission is 100% secure, and we can't guarantee absolute security — but we treat your craft data with the same care we'd want for our own.

## Changes to this policy

If we make a material change, we'll let you know — through the app or by email — before it takes effect.

## Contact

**privacy@skeined.com**
`;

export const termsMarkdown = `**Last updated:** 23 August 2026

These terms govern your use of Skeined, made by MalHQ. By creating an account or using the app, you agree to them. Questions: **legal@skeined.com** (or privacy@skeined.com — your call whether to run one shared inbox for both).

## What Skeined is

A companion app for knitters and crocheters: row counting, pattern import (PDF/paste/YouTube), yarn stash tracking, and progress/gamification features. Free to use, with an optional Pro subscription, and a limited-time Founding Member lifetime offer.

## Accounts

You must be at least 13 years old (or the minimum age of digital consent where you live, if that's higher) to use Skeined. You're responsible for the accuracy of your account information and for keeping your credentials secure. One account per person. You can use core features anonymously before creating a full account; some features require a signed-in account.

## Subscriptions and purchases

- **Pro** is an auto-renewing subscription (monthly or annual), billed through the Apple App Store or Google Play. If a free trial is offered, it is offered by the store at the moment you subscribe, and its length and price are shown to you before you confirm. A subscription renews automatically until you cancel it, which you do through your App Store or Play Store account settings — we can't cancel it from our side.
- **Founding Member** is a **one-time, non-recurring purchase**, limited to the first 50 buyers, granting **permanent Pro access** — never billed again.
- Refunds are handled by Apple or Google per their own policies, not directly by us — we're not able to issue refunds ourselves for purchases made through their stores.

## Your content

You keep ownership of the patterns, designs, and notes you create or import into Skeined. You're responsible for having the right to use any pattern you import — Skeined is a tool for working with patterns you're entitled to use, not a claim over pattern designers' own copyright. You agree not to import or share content you don't have the right to use, and you're responsible for any claim that arises from content you bring into Skeined.

## Using Skeined fairly

Please don't: attempt to circumvent purchase or subscription checks; use the craft assistant for anything outside knitting/crochet/craft questions (it's built and restricted to stay that way); scrape, reverse-engineer, or resell access to the app; or use the service in a way that disrupts it for other makers.

## The pattern engine is a tool, not a guarantee

Pattern parsing and chart generation are automated, best-effort tools. They read your pattern and build a working structure from it — but they can occasionally misread ambiguous instructions, especially in prose that doesn't follow a common convention. Always keep an eye on your work against the original pattern, particularly for anything load-bearing (fit, sizing, stitch counts at a critical row). We're always working to make this more accurate, but craft mistakes happen to the best tools and the best crafters alike, and we can't be liable for them.

## Ending your account

You can delete your account anytime (Settings → Delete account). We may suspend or terminate accounts that violate these terms.

## Disclaimers and liability

Skeined is provided "as is." We work hard to make it reliable, but we don't guarantee it will be error-free or uninterrupted. To the extent permitted by law, MalHQ isn't liable for indirect damages arising from your use of the app, including craft outcomes, and our total liability for any claim relating to Skeined is limited to what you paid us for it in the 12 months before the claim. Some places don't allow certain limits, so parts of this may not apply to you.

## Governing law

These terms are governed by the laws of South Africa. Nothing here removes mandatory consumer protections you're entitled to under the laws of the country where you live — where those apply, they take precedence over anything inconsistent in these terms.

## Changes to these terms

We'll notify you of material changes before they take effect.

## Contact

**legal@skeined.com**
`;
