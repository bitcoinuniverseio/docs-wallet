# Payment and asset addresses | Universe Wallet

Which of your Bitcoin addresses to give to whom, and why an inscription can leave by accident.

- Universe Wallet 
- How it works 
 
# Payment and asset addresses

 You have several Bitcoin addresses. All are yours, and all come from the same 12 words.

 
## Which one do I give?
 Section titled “Which one do I give?” 

 Look at how it begins.

 
- bc1q Native SegWit For everyday bitcoin 
 Fee to spend one coin: 680 sats 
 
- bc1p Taproot For inscriptions and tokens 
 Fee to spend one coin: 575 sats 
 
- 3 Nested SegWit If a service refuses bc1 
 Fee to spend one coin: 910 sats 
 
- 1 Legacy Only if nothing else works 
 Fee to spend one coin: 1,480 sats 
 
 The bar is the fee to spend one coin, at 10 sats per byte. 

 
## Is one of them safer?
 Section titled “Is one of them safer?” 

 No. An inscription sits on one coin, not on an address. Spend that coin, and the inscription goes with it.

 Two habits help
 Keep inscriptions on bc1p and everyday bitcoin on bc1q . The wallet also holds back coins that carry something.
 Protected coins 

 
 
## Next
 Section titled “Next” 

 Receive · Address types 

 Edit page Last updated: Dec 27, 2026 

 Previous Emergency handbook Next Address types 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path backend/shared/constant/index.ts 
 Applicable release Universe Wallet 2.0.25 
 Lifecycle Experimental 
 Last verified 2026-12-27 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
