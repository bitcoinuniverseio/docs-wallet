---
title: How your wallet is protected
description: Where your keys are, what the wallet stops for you, and the three things only you can protect.
sourceRepo: bitcoinuniverseio/wallet
sourcePath: backend/service/keyring, backend/shared/constant/auto-lock.ts, frontend/ui/pages/Settings/SecurityDashboardScreen.tsx
lifecycle: experimental
lastVerified: 2026-12-27
---

Your recovery phrase and keys are made on your device, locked with your password, and stay there. Universe never gets
them. With a [hardware wallet](/docs-wallet/tasks/hardware-wallet) they never even reach your computer.

So nobody at Universe can move, freeze or bring back your money, and nobody can undo a confirmed payment.

## What the wallet does for you

| Protection | How it works |
| --- | --- |
| **It locks itself** | After 30 minutes. **5 minutes** is safer: [change it](/docs-wallet/tasks/lock-and-password). |
| **It asks every time** | No site can spend or sign without your approval. |
| **It guards inscriptions and tokens** | Their coins never pay for something else. [Protected coins](/docs-wallet/concepts/protected-outputs) |
| **It notices a switch** | If a request changes after you saw it, it stops with **Request replaced**. |
| **It blocks known bad sites** | On your device, without telling anyone what you visit. |

You can turn on more: **Trusted addresses** and **Send limits** are in the [Security screen](/docs-wallet/tasks/security-dashboard).

## What only you can protect

- **The paper with your phrase.** Who reads it, owns your money.
- **Your computer.** A virus can use a wallet that is unlocked. For larger amounts, use a hardware wallet.
- **Your yes.** The wallet shows what a request does. If you cannot say it in one sentence, reject it.

:::caution[Signed is signed]
An offer you signed stays valid until its coin is spent or it expires, even if you disconnect the site.
[How to end one](/docs-wallet/concepts/what-a-signature-authorizes)
:::

Using the same phrase in another wallet too? None of this protects you there.
