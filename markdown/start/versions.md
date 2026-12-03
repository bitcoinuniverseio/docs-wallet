# Which version you are running | Universe Wallet

Evidence-backed distinction between the live Universe Web Wallet (wallet.bitcoinuniverse.io), the live Chrome Web Store build (2.0.7), and the 1.7.5.8 Screen Atlas snapshot.

- Universe Wallet 
- Start here 
 
# Which version you are running

 There are multiple wallet surfaces and version numbers in play. This page separates what is live
for users today from what this site’s Screen Atlas was captured against. For the complete
cross-surface hub covering Web Wallet, Chrome Extension, and Shielded Wallet, also see
 Universe Wallet on docs.bitcoinuniverse.io .

 
## Live surfaces and documented builds (verified 2026-12-03)
 Section titled “Live surfaces and documented builds (verified 2026-12-03)” 

 Surface / Track Version / Release Status Where verified Universe Web Wallet Commit 5367fe4f0ee5 (2026-12-03) Live (Bitcoin mainnet, extension-free, 11 documented / 10 broker-callable skills, confirmation-backed settlement receipts) wallet.bitcoinuniverse.io/release.json Universe Bitcoin Wallet (Chrome Web Store) 2.0.7 (2026-12-03) Live on Chrome Web Store (v2.0.8 submitted / pending review) Chrome Web Store item fjalkkkbjffhgdoheannkodafhemfdba Screen Atlas and simulator snapshot on this site 1.7.5.8 Historical source snapshot ( {snapshot.supportedProtocolCount} of {snapshot.protocolCount} protocols authorized in committed baseline) bitcoinuniverseio/wallet source snapshot 

 What this means for you
 If you installed Universe Bitcoin Wallet from the Chrome Web Store today, you are running 2.0.7 
(upgrading from historical 1.0.13 and 2.0.3). Screens shown in this site’s Screen Atlas and simulator were
captured against the 1.7.5.8 source snapshot and may differ from 2.0.7. Where
documentation and your installed wallet disagree, your wallet is correct . For an extension-free
live Bitcoin mainnet wallet on desktop or mobile Safari today, use
 Universe Web Wallet .

 
 
## Evolution from the 1.7.5.8 snapshot to 2.0.3
 Section titled “Evolution from the 1.7.5.8 snapshot to 2.0.3” 

 Earlier versions of this page recorded two blockers against 1.7.5.8 : release authorization and an
unavailable Chrome Web Store publishing credential. Both historical notes have since changed:

 

- Historical 1.7.5.8 snapshot: Remains the exact pinned snapshot backing this site’s Screen
Atlas and interactive journeys until regenerated from a 2.0.x build. 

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

 Edit page Last updated: Dec 3, 2026 

 Previous Holding your own keys Next Install 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path docs/STORE-LISTING.md, docs/PUBLIC-CAPABILITY-SUMMARY.json 
 Applicable release Universe Wallet 1.7.5.8 
 Lifecycle Experimental 
 Last verified 2026-12-03 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
