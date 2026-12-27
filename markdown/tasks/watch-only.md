# Watch-only wallets | Universe Wallet

Watch a Bitcoin address, extended public key, public descriptor, COLDCARD Generic JSON, or Sparrow export without moving private keys or using a camera.

- Universe Wallet 
- Everyday tasks 
 
# Watch-only wallets

 Intended reader: someone who wants to check a Bitcoin wallet or hardware account without placing signing keys in the browser.
 Goal: verify derived addresses locally, run bounded balance checks, and optionally save an encrypted watch-only list with no signing keys.
 Prerequisites: a public Bitcoin address, public extended key, public BIP-380 descriptor, COLDCARD Generic JSON, Sparrow or Bitcoin Core descriptor file, or public Keystone UR text.
 Safety: watch-only accounts hold public data only. Private keys, WIF strings, xprv / tprv / yprv / zprv , and recovery phrases are blocked locally before any network request or storage write.

 
## What it supports
 Section titled “What it supports” 

 You can open Watch a wallet directly from Add wallet or Restore wallet in the Chrome extension (developer mode is not required) or from the Web Wallet welcome screen. Every supported format works without a camera through paste or local file selection. Watch-only accounts hold zero signing privileges across every provider, deep-link, and agent route.

 

- Single Bitcoin address: Base58Check or SegWit address validated locally and shown as One address . Universe Wallet never expands a single address into a wallet or invents fake public keys. 

- Public extended keys: xpub , tpub , ypub , upub , zpub , and vpub . Depth-3 account keys derive receive ( /0/i ) and change ( /1/i ) branches; depth-4 external keys derive /i receive-only; depth-4 change keys are marked change-only and excluded from Receive. Neutral xpub / tpub keys always ask you to pick a script type explicitly instead of guessing. 

- Public BIP-380 descriptors: pkh() , sh(wpkh()) , wpkh() , key-path-only tr() , and inspect-only rawtr() (untweaked output key). Original checksums are validated before normalization; unchecked descriptors require local address comparison before saving. Multisig descriptors route to Vaults instead of single-key watch accounts. 

- COLDCARD Generic JSON: selects an explicit bip44 , bip49 , or bip84 entry (never assumes the first property), keeps the root master fingerprint separate from node fingerprints, verifies xpub against _pub and embedded first address, and stops if first disagrees with locally derived /0/0 . 

- Sparrow and Bitcoin Core descriptor files: imports .json or .txt public descriptor exports directly with no Wallet-specific wrapper required. 

- Keystone local UR text or file: accepts ur:crypto-account , ur:crypto-hdkey , and ur:account-descriptor payloads without opening a camera. Secret UR types and transaction URs are blocked during enrollment. 

 Local preview first, bounded lookup second
 Previewing and comparing addresses makes zero network requests. When you choose Check balance , Universe Wallet sends only the derived addresses for the requested page (1 address or at most 5 per branch, capped at 100 total) to Universe endpoints. Xpubs, descriptors, derivation paths, and local labels stay on your device.

 
 
## Steps
 Section titled “Steps” 

 

- Choose Watch a wallet in Web Wallet or Add wallet -> Watch a wallet in the Chrome extension. 

- Paste a public address, extended key, or descriptor, open a local .json / .txt export file, or click Scan QR code only if you want camera input. 

- For neutral xpub / tpub keys or multi-entry COLDCARD/Sparrow files, pick the exact script type or account entry. 

- Use Compare on your device to confirm the first derived address matches what your other wallet or hardware device displays. Mismatches block saving. 

- Choose Check balance for a bounded lookup, or Save watch-only to store the record in an authenticated AES-256-GCM encrypted local container protected by your password (no signing keys are created). Encrypted per-account monitoring cursors reconcile chain reorganizations, suppress stale alarms, and redact external notifications so addresses, xpubs, and amounts never leak. 

 
## Common failures
 Section titled “Common failures” 

 What you see What it means What to do Private material blocked Input contains a seed phrase, WIF, xprv , or secret JSON field Export a public address, xpub/ypub/zpub, or public descriptor instead Payment request URI detected Input starts with bitcoin: Open the Payment Request Checker instead of Watch a wallet Address mismatch on comparison Different script type, network, or derivation path Do not save or receive until the first address matches your device COLDCARD first address mismatch Embedded first address disagrees with derived /0/0 Re-export Generic JSON from your COLDCARD for the matching network 

 
## Related
 Section titled “Related” 

 

- Hardware wallets and offline signing 

- Back up your recovery phrase or private key 

- Security model 

 Edit page Last updated: Dec 27, 2026 

 Previous Read your activity Next Hardware wallets 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path frontend/ui/pages/Account/CreateColdWalletScreen/index.tsx, frontend/web-wallet/FindAssetsPanel.tsx 
 Applicable release Universe Wallet 2.0.25 
 Lifecycle Experimental 
 Last verified 2026-12-20 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
