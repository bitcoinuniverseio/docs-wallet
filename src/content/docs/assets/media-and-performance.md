---
title: Pictures and large collections
description: What a dimmed number, a last known count or a missing picture means, and how to refresh.
sourceRepo: bitcoinuniverseio/wallet
sourcePath: frontend/ui/components, frontend/scripts/perf/
lifecycle: experimental
lastVerified: 2026-12-27
---

## You see

| On the screen | It means |
| --- | --- |
| A dimmed amount | The wallet is checking. This is the last amount it knew |
| "Last known" | We could not be reached just now. Your coins are safe |
| "Media unavailable" | This one picture did not load. The item is still yours |

## Refresh

Pull the home screen down. That always asks again.

## Your balance has three parts

| Part | Meaning |
| --- | --- |
| **Spendable** | You can use it now |
| **Protected** | It carries something, so the wallet holds it back. [Protected coins](/docs-wallet/concepts/protected-outputs) |
| **Pending** | It is on its way |

## A large collection

- The filter above the pictures changes size, order and what is shown.
- With a keyboard, the arrow keys move from picture to picture.
- On a slow connection the wallet loads smaller pictures.

Lists show a small copy from our servers. The original stays on the chain, and you see it when you open the item.
