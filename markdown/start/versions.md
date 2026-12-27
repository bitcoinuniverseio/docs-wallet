# Which version you are running | Universe Wallet

Evidence-backed distinction between the live Universe Web Wallet (wallet.bitcoinuniverse.io), the live Chrome Web Store build (2.0.25), and the committed capability snapshot.

- Universe Wallet 
- Start here 
 
# Which version you are running

 In the extension, open Settings , then About . The version is shown there.

 
## Live today
 Section titled “Live today” 

 Wallet Version Updated Chrome extension 2.0.25 22 December 2026 Web Wallet bacbbbdc8956 23 December 2026 

 What this means for you
 If you installed Universe Bitcoin Wallet from the Chrome Web Store, you are running 2.0.25 or
later. The Screen Atlas and simulator show 2.0.25 with sample data. Where this site
and your installed wallet disagree, your wallet is correct . For a wallet on desktop or mobile without an extension, use
 Universe Web Wallet .

 
 
## How releases reach you
 Section titled “How releases reach you” 

 

- Source: every change lands on the develop branch, where the docs simulator and captures are built. 

- Chrome Web Store: a release build is uploaded through the Chrome Web Store API and goes live after Google’s review. Earlier store builds include 1.0.13 (April 2025), 2.0.3 and 2.0.14. 

- Universe Web Wallet: promoted separately to wallet.bitcoinuniverse.io , with its exact commit in release.json . 

 
## Why committed source baselines authorize nothing
 Section titled “Why committed source baselines authorize nothing” 

 The baseline committed in the bitcoinuniverseio/wallet repository (the {snapshot.walletVersion} 
 PUBLIC-CAPABILITY-SUMMARY.json baseline captured here) reports 0 authorized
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

 Edit page Last updated: Dec 27, 2026 

 Previous Holding your own keys Next Install 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path docs/STORE-LISTING.md, docs/PUBLIC-CAPABILITY-SUMMARY.json 
 Applicable release Universe Wallet 2.0.25 
 Lifecycle Experimental 
 Last verified 2026-12-22 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
