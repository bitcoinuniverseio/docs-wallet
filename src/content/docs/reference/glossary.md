---
title: Glossary
description: The words you meet in Universe Wallet, each explained in one or two sentences.
sourceRepo: bitcoinuniverseio/docs-wallet
sourcePath: .
lifecycle: experimental
lastVerified: 2026-12-27
---

## Your wallet

| Word | Meaning |
| --- | --- |
| **Recovery phrase** | Your 12 or 24 words. They are the wallet. [Back up](/docs-wallet/start/back-up) |
| **Address** | Where others send you coins. One phrase makes many. [Address types](/docs-wallet/concepts/address-types) |
| **Derivation path** | The recipe that makes addresses from your words, such as `m/84'/0'/0'/0` |
| **BIP-39** | The standard for the words. That is why they work in other wallets too |
| **Watch-only** | A wallet that can look but not sign. [Watch a wallet](/docs-wallet/tasks/watch-only) |

## Your money

| Word | Meaning |
| --- | --- |
| **Sat** | The smallest part of a bitcoin. 100,000,000 sats are 1 BTC |
| **Coin**, UTXO, output | One amount you received. Your balance is the sum of them. [How coins work](/docs-wallet/concepts/inputs-outputs-fees) |
| **Input** | A coin that a payment spends, always whole |
| **Change** | What comes back to you from a coin that was too large |
| **Total** and **available** | Everything you have, and the part you can spend now |
| **Protected** | A coin the wallet holds back, mostly because something sits on it. [Protected coins](/docs-wallet/concepts/protected-outputs) |
| **Inscription** | A picture or text written to the chain. It sits on one coin |
| **Dust** | A coin so small that spending it costs more than it is worth |

## Payments

| Word | Meaning |
| --- | --- |
| **Transaction ID**, txid | The public number of a payment. Anyone can look it up |
| **Confirmation** | Your payment is in a block. Every new block adds one |
| **Mempool** | Where payments wait for a block |
| **Fee rate**, sat per vB | What you pay for each byte of your payment. Higher is faster |
| **RBF** | Replacing a waiting payment with one that pays more. The wallet cannot do this yet |

## Sites and signing

| Word | Meaning |
| --- | --- |
| **Connection** | A site may see one address and ask you. It may never spend. [What a site can see](/docs-wallet/concepts/connections) |
| **Idle window** | How long a connection lasts when you do not use it. 30 days if you change nothing |
| **Approval** | The screen where you say yes or no. [Check before you send](/docs-wallet/tasks/review-a-transaction) |
| **PSBT** | A payment somebody prepared and you still have to sign. [Check a request](/docs-wallet/tasks/review-a-psbt) |
| **Sighash** | Says which parts of a payment your signature fixes. [What a signature allows](/docs-wallet/concepts/what-a-signature-authorizes) |
| **EXACT, ESTIMATED, UNKNOWN** | How sure the wallet is. [The three marks](/docs-wallet/concepts/confidence-marks) |

## Networks

| Word | Meaning |
| --- | --- |
| **Testnet, Signet** | Networks with play money. Never send real money there |
| **Switched on** | Tested from start to finish in your version. [How that works](/docs-wallet/reference/capability-evidence) |
