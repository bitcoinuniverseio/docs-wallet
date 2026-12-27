# Dogecoin marketplace | Universe Wallet

What the wallet verifies before signing an integrated Dogecoin marketplace transaction, and what it still leaves for you to check.

- Universe Wallet 
- Assets and protocols 
 
# Dogecoin marketplace

 Universe Wallet implements transaction-specific approval for integrated Dogecoin marketplace flows. The
application supplies a prepared transaction together with a marketplace intent. The wallet validates
the request and signs only the inputs explicitly assigned to the connected account.

 Not available in any released build
 The dogecoin-marketplace entry authorizes nothing in 2.0.25, along with every
other protocol in the registry. A marketplace request fails closed and names what is missing. See
 What is switched on .

 
 
## What the wallet checks
 Section titled “What the wallet checks” 

 For a supported marketplace request, the wallet verifies that:

 

- the request identifies the intended marketplace action; 

- the transaction matches the approved template; 

- the listed signing inputs match the transaction inputs assigned to the connected account; 

- the signature mode commits to the complete transaction; 

- the returned signed transaction is bound to the same intent and input list. 

 These checks reduce the risk of signing a substituted transaction or an unintended input. They do not
replace your own review of the asset, price, recipient, network, and fee.

 
## Where the funding comes from
 Section titled “Where the funding comes from” 

 Funding inputs come from Universe-operated Dogecoin Core and Doginals or DRC-20 indexers. Before
signing, the wallet recalculates every supplied previous transaction id and confirms the exact output
value and script.

 Protocol-bearing or currently reserved outputs are not offered as ordinary funding. If the data
authority is stale, disagrees with Core, or cannot provide enough verified plain DOGE, the transaction
remains unavailable rather than proceeding on partial information.

 
## Review and sign
 Section titled “Review and sign” 

 

- Start the marketplace action in the connected application. 

- When the wallet opens, verify the account and the Dogecoin network are correct. 

- Compare the marketplace summary, amount, recipient, and fee with the order you intended to create
or accept. 

- Approve only if every field is expected. Otherwise reject. 

- Return to the application and wait for its broadcast or confirmation status. 

 Do not retry blindly after an error
 Refresh the marketplace state first, so that you do not approve a stale or duplicate action. A retry
against stale state is how the same trade gets signed twice.

 
 
## The one difference from a Zcash listing
 Section titled “The one difference from a Zcash listing” 

 A Dogecoin marketplace signature commits to the complete transaction. A Zcash listing signature
deliberately does not, which is why a listing stays an open offer and a marketplace approval does not.
See What a signature allows .

 
## Related
 Section titled “Related” 

 

- Check a request from a site 

- Coins and tokens the wallet knows 

 Edit page Last updated: Dec 27, 2026 

 Previous Pictures and large collections Next Zcash market 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path backend/shared/utils/dogecoin-marketplace.ts, frontend/ui/pages/Approval/components/DogecoinMarketplace.tsx 
 Applicable release Universe Wallet 2.0.25 
 Chain dogecoin 
 Lifecycle Not released 
 Last verified 2026-09-01 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
