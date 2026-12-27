---
title: Privacy
description: What stays on your device, what our servers see, and what everybody can see on the chain.
sourceRepo: bitcoinuniverseio/wallet
sourcePath: backend/shared/constant/private-bitcoin-infrastructure.ts
lifecycle: experimental
lastVerified: 2026-12-27
---

## Who sees what?

| What | Who sees it |
| --- | --- |
| Your 12 words, keys and password | Only you |
| Contacts, labels, limits, connected sites | Only you |
| Your addresses | You and our servers. Everybody, once they are used |
| Your payments | Everybody |

We need your addresses to show your balance. We answer from our own servers and do not pass them to other data
services.

:::caution[Payments are public]
Anyone who knows one of your addresses sees everything it ever received and sent. No wallet can change that.
:::

## What a site sees

Before you connect it: nothing. After that: the one address you share, and what you sign. Not your other accounts.

## Leave fewer traces

- **Do not post an address** next to your name.
- **Use two wallets**, one for savings and one for trying things.
- **Combine coins with care.** Coins spent together look like one owner.

The full text is the [privacy policy](https://bitcoinuniverse.io/privacy). If it says something else, it counts.
