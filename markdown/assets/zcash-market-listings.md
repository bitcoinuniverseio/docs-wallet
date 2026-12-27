# Buy and sell on the Zcash market | Universe Wallet

What the wallet shows before you buy or list a Zerdinal, ZRune or ZRC-20 token, and how to really end a listing.

- Universe Wallet 
- Assets and protocols 
 
# Buy and sell on the Zcash market

 You pick a listing on a market site. The wallet then shows what you pay or get, and you decide there.

 Not in every version yet
 If your wallet says this is unavailable, nothing is wrong with your setup.
 See what your version can do .

 
 
## Buy
 Section titled “Buy” 

 Check four lines, then press Approve and sign purchase :

 Line What to look for Full lot How much you get. You always buy all of it. Buyer debit What leaves your wallet, fees included. It can never pass Maximum debit . Receive at Your address for the token. Change returns to Your address for the rest of your ZEC. 

 Full lot counts the smallest units
 A token with 18 decimals shows 100 tokens as 100000000000000000000 . Compare with the amount on the market.

 
 It is yours once the transaction is confirmed. If the page closes before that, open that purchase on the market again and
look at its state. Do not buy a second time until you know what happened.

 ZRC-20 comes in two kinds , zord and zecscriptions. The same ticker in both is two different tokens. The wallet names
the kind.

 
## Sell
 Section titled “Sell” 

 Check three lines, then press Approve and sign the listing :

 Line What to look for You are paid exactly Your money. It goes to your connected address. Expires at block When the offer ends. No expiry means it does not end by itself. Outpoint The coin you sell. Everything on it goes along, its ZEC too. 

 You keep the token until someone buys. Anyone can buy at that price, and nobody asks you again.

 
## End a listing for good
 Section titled “End a listing for good” 

 Cancelling on the market is not enough
 It hides the offer. Your signature still counts, and someone who kept it can still buy at the old price. Disconnecting
the site does not change that.

 
 It ends when the block in Expires at block has passed, or when the coin you listed is spent and that is confirmed. You
can do that yourself: send the token to your own address.

 
## The wallet says no
 Section titled “The wallet says no” 

 It stops when something does not match: another account or network, an asset it cannot verify, or a price above your
maximum. Go back to the market and open the listing again.

 What a signature allows 

 Edit page Last updated: Dec 27, 2026 

 Previous Dogecoin marketplace Next How your wallet is protected 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path backend/shared/utils/zcash-market-settlement.ts, frontend/ui/pages/Approval/components/ZcashSignMarketSettlement/index.tsx, frontend/ui/pages/Approval/components/ZcashSignMarketListing/index.tsx 
 Applicable release Universe Wallet 2.0.25 
 Chain zcash 
 Lifecycle Not released 
 Last verified 2026-12-27 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
