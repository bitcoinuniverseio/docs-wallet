# Which version you are running | Universe Wallet

Evidence-backed distinction between the live Universe Web Wallet (wallet.bitcoinuniverse.io), the live Chrome Web Store build (2.0.14), and the committed capability snapshot.

- Universe Wallet 
- Start here 
 
# Which version you are running

 There are multiple wallet surfaces and version numbers in play. This page separates what is live
for users today from what this site’s Screen Atlas was captured against. For the complete
cross-surface hub covering Web Wallet, Chrome Extension, and Shielded Wallet, also see
 Universe Wallet on docs.bitcoinuniverse.io .

 
## Live surfaces and documented builds (verified 2026-12-06)
 Section titled “Live surfaces and documented builds (verified 2026-12-06)” 

 Surface / Track Version / Release Status Where verified Universe Web Wallet Commit 5367fe4f0ee5 (2026-12-03) Live (Bitcoin mainnet, extension-free, 11 documented / 10 broker-callable skills, confirmation-backed settlement receipts) wallet.bitcoinuniverse.io/release.json Universe Bitcoin Wallet (Chrome Web Store) 2.0.14 (2026-12-06) Live on Chrome Web Store (CRX SHA-256 bc3060d3be1f...0db309 ) Chrome Web Store item fjalkkkbjffhgdoheannkodafhemfdba Screen Atlas and simulator snapshot on this site 2.0.14 Historical source snapshot ( {snapshot.supportedProtocolCount} of {snapshot.protocolCount} protocols authorized in committed baseline) bitcoinuniverseio/wallet source snapshot 

 What this means for you
 If you installed Universe Bitcoin Wallet from the Chrome Web Store today, you are running 2.0.14 
(upgrading from historical 1.0.13 and 2.0.3). Screens shown in this site’s Screen Atlas and simulator were
synchronized with the 2.0.14 source snapshot. Where
documentation and your installed wallet disagree, your wallet is correct . For an extension-free
live Bitcoin mainnet wallet on desktop or mobile Safari today, use
 Universe Web Wallet .

 
 
## Evolution to 2.0.14
 Section titled “Evolution to 2.0.14” 

 Earlier versions of this page recorded two historical blockers: release authorization and an
unavailable Chrome Web Store publishing credential. Both historical notes have since changed:

 

- Capability snapshot ( 2.0.14 ): Regenerated directly from bitcoinuniverseio/wallet docs/PUBLIC-CAPABILITY-SUMMARY.json ( 43 protocol rows, 0 authorized in committed baseline). 

- Chrome Web Store API v2 publishing: Automated keyless publishing was configured and
 Universe Bitcoin Wallet 2.0.3 passed Google Chrome Web Store review and is now publicly live
on item fjalkkkbjffhgdoheannkodafhemfdba . 

- Universe Web Wallet: Shipped live at https://wallet.bitcoinuniverse.io/ 
for desktop and mobile browsers without requiring an extension install, including the Asset
Command Center, strict BIP-321 payment URIs, non-secret diagnostics export, confirmation-backed
settlement verification, and 11 documented agent skills (10 callable over uww-broker/1 ,
 /.well-known/agent-card.json ). 

 
## Why committed source baselines authorize nothing
 Section titled “Why committed source baselines authorize nothing” 

 The baseline committed in the bitcoinuniverseio/wallet repository (both {snapshot.walletVersion} 
captured here and the 2.0.3 PUBLIC-CAPABILITY-SUMMARY.json baseline) reports 0 authorized
protocols on purpose.

 Authorization is never hard-coded into the source branch. It is attached at release time to one
exact artifact after end-to-end verification covering the wallet, API, indexer, confirmation policy,
and reconciliation. If an unauthorized build is run directly, Send reports "This build cannot send" 
and provider signing fails closed. See
 What this release authorizes and
 Why an action is unavailable .

 
## How to check your own build
 Section titled “How to check your own build” 

 

- For the Chrome extension: open the extension, go to Settings , then About , and read the version shown there. 

- For Universe Web Wallet: inspect https://wallet.bitcoinuniverse.io/release.json . 

 That live build version, and the screens you can actually reach, are always the authoritative answer for you.

 
## What this site does with that
 Section titled “What this site does with that” 

 Every page carries provenance metadata stating the source snapshot and verification date. Anything
that could not be verified in source is stated as unavailable rather than described. See
 Known limitations and the
 portal version matrix .

 Edit page Last updated: Dec 11, 2026 

 Previous Holding your own keys Next Install 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path docs/STORE-LISTING.md, docs/PUBLIC-CAPABILITY-SUMMARY.json 
 Applicable release Universe Wallet 2.0.14 
 Lifecycle Experimental 
 Last verified 2026-12-06 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
