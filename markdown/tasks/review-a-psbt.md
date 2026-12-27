# Check a request from a site | Universe Wallet

What to read before you sign a transaction a website prepared, what the wallet refuses for you, and when to press Reject.

- Universe Wallet 
- Everyday tasks 
 
# Check a request from a site

 When you buy, sell or mint on a site, the site prepares the transaction and your wallet asks you to sign it.
Developers call this draft a PSBT. The site chose everything in it, so read it first. 

 The Chrome extension cannot sign for sites yet
 With version 2.0.26 a site can connect and see your address. When it asks you to sign, it gets an error: no window opens, and nothing is signed or sent. So you cannot log in with a signature, buy or sell with it yet.
 
 Sample request: you sell an item for 0.04 BTC Site example-site.test YOU SEND 0.00010000 BTC and 1 inscription YOU RECEIVE 0.04000000 BTC NET CHANGE +0.03990000 BTC 

 
## Check four things
 Section titled “Check four things” 

 

- The site on top is the one you are using. 

- YOU SEND has only what you want to give. 

- YOU RECEIVE is the price you agreed. 

- The mark says Ready . With Review , read the reason below it first. 

 Then press Sign , Sign &#x26; pay or Reject . Rejecting is free.

 
## Press Reject if
 Section titled “Press Reject if” 

 

- the price or the site is wrong, 

- an item leaves that you did not want to sell, 

- you see RESERVED COINS or UNVERIFIED EFFECTS and did not expect it. 

 
## What the wallet refuses for you
 Section titled “What the wallet refuses for you” 

 

- A Bitcoin request from a site that leaves open where the money goes. Developers know these as SIGHASH_NONE and
 SIGHASH_SINGLE . 

- A request that changed after you looked at it, or that belongs to another account or network. Open it again from
the site. 

- A request it cannot read. The button then says why, for example Not valid . 

 A sale offer stays open
 When you list an item for sale, you sign your side in advance. Anyone with that offer can complete it at your price
until the item moves. Taking the listing down is not enough. To cancel for good, send the item to yourself.

 
 
## After you sign
 Section titled “After you sign” 

 The site may wait for the other person before it sends the transaction. Until then you may not see it in your activity.

 
## Read a transaction without signing
 Section titled “Read a transaction without signing” 

 In the Web Wallet, Decode a transaction shows what is inside a PSBT. Paste it as hex or base64. It works offline and
needs no keys.

 If you sign on an offline device, each request works once and expires. The wallet never sends the result by itself.

 
## Next
 Section titled “Next” 

 

- What a signature allows 

- Coins the wallet protects 

 Edit page Last updated: Dec 27, 2026 

 Previous Check before you send Next Sign a message 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path backend/shared/utils/psbt-safety.ts, frontend/ui/pages/Approval/components/SignPsbt 
 Applicable release Universe Wallet 2.0.25 
 Lifecycle Experimental 
 Last verified 2026-12-27 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
