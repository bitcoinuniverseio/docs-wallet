---
title: Inscriptions, tokens and rare sats
description: What an inscription, a token and a rare sat are, and why an ordinary wallet can lose them.
sourceRepo: bitcoinuniverseio/wallet
sourcePath: backend/shared/protocol-registry.ts
lifecycle: experimental
lastVerified: 2026-12-27
---

Bitcoin only knows coins and amounts. Collectibles are an extra layer on top.

| You own | What it is | Where it sits |
| --- | --- | --- |
| **An inscription** | A picture, text or file written to the chain | On one coin, often of only 546 sats |
| **A token** | An amount that is counted from the payments on the chain | On a coin or an address, depending on the token |
| **A rare sat** | A sat with a special place, such as the first of a block | Inside one of your coins |

:::caution[An ordinary wallet cannot see them]
It sees 546 sats and may spend them as a fee. Then the picture is gone. The same can happen when you open your 12 words
in another wallet.
:::

Universe Wallet looks at each coin first and holds back those that carry something.
[Protected coins](/docs-wallet/concepts/protected-outputs)

## Can I send them?

Not with the Chrome extension yet. You can see and receive them.
[What is switched on](/docs-wallet/assets/support-state)

## Next

[Which address do I give?](/docs-wallet/concepts/addresses) · [Coins and tokens the wallet knows](/docs-wallet/assets/protocol-registry)
