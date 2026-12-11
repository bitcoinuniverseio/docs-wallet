# Release notes | Universe Wallet

What changed between the wallet builds this documentation can verify, and what has and has not reached users.

- Universe Wallet 
- Reference 
 
# Release notes

 Chrome Web Store 2.0.14 live; Web Wallet live at 5367fe4f0ee5
 Chrome Web Store item fjalkkkbjffhgdoheannkodafhemfdba now serves 2.0.14 publicly (CRX SHA-256 bc3060d3be1f84d933d2c63f11ccac54eab9219036f2a7c52b3f991d400db309 ). Separately, Universe Web Wallet is live at
 wallet.bitcoinuniverse.io (commit 5367fe4f0ee5 ) with the
Asset Command Center, strict BIP-321 payment URI support, encrypted Action Queue, self-custody
Collaborative Vaults, confirmation-backed settlement verification, and 11 documented agent skills
(10 callable over uww-broker/1 ) at /.well-known/agent-card.json . See
 Which version you are running and the
 Universe Wallet hub .

 
 
## What is live today (2026-12-03)
 Section titled “What is live today (2026-12-03)” 

 Surface Version / Release Date Where Universe Web Wallet Commit 5367fe4f0ee5 (11 documented / 10 broker-callable skills) 3 December 2026 wallet.bitcoinuniverse.io Universe Bitcoin Wallet (Chrome extension) 2.0.14 6 December 2026 Chrome Web Store item fjalkkkbjffhgdoheannkodafhemfdba 

 
## What exists as historical snapshots and baselines
 Section titled “What exists as historical snapshots and baselines” 

 Version State 2.0.14 Publicly live on Chrome Web Store (committed baseline keeps 0 of 43 protocols authorized until exact-SHA signet-journeys qualification runs). 2.0.0 - 2.0.13 Earlier 2.0 store submissions superseded by 2.0.14. 2.0.14 Historical source snapshot backing this site’s Screen Atlas and simulator ( {snapshot.supportedProtocolCount} of {snapshot.protocolCount} protocols authorized in baseline). 1.7.5.6 Historical readiness record ( BLOCKED ). 1.7.5.5, 1.7.5.4 Historical tagged release records. 1.0.13 Retired 2025 Chrome Web Store release superseded by 2.0.3. 

 Candidate builds are published as pre-releases on the
 wallet releases page , named by their exact
commit. A pre-release is a candidate that has been built, not a build that has been authorized.

 
## Historical August 2026 qualification note
 Section titled “Historical August 2026 qualification note” 

 On 30 August 2026, a campaign scoped to Zordinals (then Zerdinals) and ZRunes completed against a
single candidate commit ( d81346dd ). That historical qualification was superseded by the 2.0
release track and does not authorize 2.0. Chrome Web Store publishing automation has been
established via keyless API v2, and 2.0.3 is now publicly live on the Chrome Web Store.

 
## What changed in 2.0.14 that is visible to a user
 Section titled “What changed in that is visible to a user” 

 Verifiable from the source tree and its own records:

 

- Risk rows in the approval popover now open with a chip reading Warning or Critical . Before
2.0.14 the severity was carried only by colour, which failed the rule that colour
must never be the only signal. 

- The route inventory records 113 routes across 47 areas, with 15 approval variants, laying out at
popup, side panel, and tab widths. 

 
## How to read a release claim
 Section titled “How to read a release claim” 

 A version number tells you which code was built. It does not tell you which operations that build
authorizes. Those are separate facts, and the second one is the one that affects you. See
 Capability evidence .

 
## Related
 Section titled “Related” 

 

- Supported features 

- Known limitations 

 Edit page Last updated: Dec 11, 2026 

 Previous Capability evidence Next Glossary 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path docs/PRODUCTION-RELEASE-1.7.5.4.md, docs/PRODUCTION-RELEASE-1.7.5.5.md, docs/PRODUCTION-READINESS-1.7.5.6.md 
 Applicable release Universe Wallet 2.0.14 
 Lifecycle Experimental 
 Last verified 2026-12-06 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
