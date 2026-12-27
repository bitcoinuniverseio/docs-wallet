---
title: Chains and networks
description: The networks in the wallet, real money and test money, and what changes when you switch.
sourceRepo: bitcoinuniverseio/wallet
sourcePath: backend/shared/constant/index.ts, frontend/ui/pages/Settings/NetworkTypeScreen.tsx
lifecycle: experimental
lastVerified: 2026-12-27
---

| Real money | Its test network |
| --- | --- |
| Bitcoin (BTC) | Signet, Testnet, Testnet4 |
| Dogecoin (DOGE) | Dogecoin Testnet |
| Zcash (ZEC) | Zcash Testnet |
| Fractal Bitcoin (FB) | Fractal Bitcoin Testnet |

Zcash works with addresses that start with `t`, not with shielded ones.

:::danger[Never send real money to a test address]
It does not come back. Look at the network at the top of the wallet before you copy an address.
:::

## When you switch

| Changes | Stays |
| --- | --- |
| The address | Your 12 words |
| The balance and the assets | Your coins on every network |
| The activity | Your password |

A site you connected stays on its old network. It has to ask you again for the new one.
[What a site can see](/docs-wallet/concepts/connections)

## Practise for free

Test coins have no value, so a mistake costs nothing.

## Next

[Switch the network](/docs-wallet/tasks/switch-chain-and-network)
