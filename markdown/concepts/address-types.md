# Address types | Universe Wallet

The four kinds of Bitcoin address, how to tell them apart, and what happens when you switch.

- Universe Wallet 
- How it works 
 
# Address types

 One phrase gives you all four. Not sure? Keep Native SegWit , it is already set.

 
- bc1q Native SegWit For everyday bitcoin 
 Fee to spend one coin: 680 sats 
 
- bc1p Taproot For inscriptions and tokens 
 Fee to spend one coin: 575 sats 
 
- 3 Nested SegWit If a service refuses bc1 
 Fee to spend one coin: 910 sats 
 
- 1 Legacy Only if nothing else works 
 Fee to spend one coin: 1,480 sats 
 
 The bar is the fee to spend one coin, at 10 sats per byte. 

 
## Switch the kind
 Section titled “Switch the kind” 

 

- Open Settings , then Address type . 

- Pick one. You see its address and what it holds. 

- Press Switch . 

 This changes the address of every account in the wallet.

 Balance gone after switching?
 Nothing is lost. The wallet shows one kind at a time, and your coins are still at the old address. Switch back to see
and spend them.

 
 With a cold wallet, your signing device sets the kind. You cannot change it here.

 
## Brought in a wallet and it is empty?
 Section titled “Brought in a wallet and it is empty?” 

 The other wallet probably used another kind. Try the four kinds in Address type first.
 Bring in a wallet 

 For experts: the paths 

 Kind Path Native SegWit (P2WPKH) m/84'/0'/0'/0 Nested SegWit (P2SH-P2WPKH) m/49'/0'/0'/0 Taproot (P2TR) m/86'/0'/0'/0 Legacy (P2PKH) m/44'/0'/0'/0 
 Some older wallets made SegWit and Taproot addresses on m/44'/0'/0'/0 . The wallet knows both, but lists them only
when there are coins on them.
 
 Edit page Last updated: Dec 27, 2026 

 Previous Payment and asset addresses Next How coins and change work 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path backend/shared/constant/index.ts 
 Applicable release Universe Wallet 2.0.25 
 Chain bitcoin 
 Lifecycle Experimental 
 Last verified 2026-12-27 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
