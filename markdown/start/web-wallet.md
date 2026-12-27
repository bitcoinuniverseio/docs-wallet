# Universe Web Wallet | Universe Wallet

The extension-free Universe Web Wallet and Universe Shielded Wallet, how they differ from the extension, and what a wallet stored in a browser page can lose.

- Universe Wallet 
- Start here 
 
# Universe Web Wallet

 Status: early release. The web wallet runs at wallet.bitcoinuniverse.io , and Core links to it
from its Wallet page. Only type a recovery phrase on that exact address. Any other page asking for it
is a scam.

 
## What it is
 Section titled “What it is” 

 Universe Web Wallet is a Bitcoin wallet that runs in a normal browser window instead of an
extension. Core opens it in its own window when you pick Universe Web Wallet under
 Connect Wallet . Nothing is installed.

 Universe Shielded Wallet opens in the same way, with its own recovery phrase. It is described at the
end of this page.

 
## How it differs from the extension
 Section titled “How it differs from the extension” 

 

 Universe extension Universe Web Wallet Install From the Chrome Web Store Nothing to install Where keys are kept Extension storage Storage of the wallet page in this browser Chains Bitcoin, Dogecoin, Zcash, Fractal Bitcoin Bitcoin only What it can do See What this release authorizes View, receive, and send bitcoin. See your collectibles and tokens Addresses from the same phrase Payment and ordinals addresses The same payment and ordinals addresses 

 You can import your extension’s recovery phrase, or an export of the extension’s encrypted keys, and
see the same addresses. The two stay separate: connecting one never connects the other.

 
## What you can do
 Section titled “What you can do” 

 

- Create a 12 or 24 word recovery phrase. The wallet asks for three of the words back before it saves
anything. 

- Import a recovery phrase (with an optional passphrase and custom paths), a single private key, or
an extension export. 

- Receive, with a QR code for the Bitcoin address and for the ordinals address. 

- Send bitcoin. The review shows what leaves, the fee, and the change, before you approve. 

- Add accounts, name them, see the balance of each, and switch with one tap. Names stay in this
browser. 

- Show the recovery phrase again, after entering your password. Change the password. 

- See which sites are connected, and disconnect them. 

 
## Screens
 Section titled “Screens” 

 On a computer the screens sit in a side rail. On a phone they sit in tabs at the bottom.

 

- Home. Your balance, Send, Receive, Payment link and Coins, with a preview of your collectibles,
tokens and recent activity. 

- Collectibles. Your inscriptions and other collectibles as a gallery. Open one to see its art,
number and type, copy its ID, pin it, or view it on Universe. 

- Tokens. Runes, BRC-20 and the other token balances Universe can read for your addresses. 

- Activity. Your payments, with filters and a plain explanation of each one. 

- Pending. Shows on Home and Activity while a payment you sent is not in your history yet. If it
says Needs checking , choose Check and send again . It checks first and only ever sends the same
payment, so it cannot be paid twice. 

- Explore. Universe apps, protocol hubs and featured collections. It works without a wallet. 

 If Universe cannot check one kind of asset, the wallet says so and offers Retry. A missing answer is
never shown as a zero balance.

 The wallet locks after 15 minutes without use.

 
## Coins that are not checked yet
 Section titled “Coins that are not checked yet” 

 A send uses coins that Universe has checked for inscriptions, runes and other assets. New coins wait
for that check, and sometimes the check does not answer.

 You can still send. On Send , open Use coins not checked yet and choose the coins yourself.
Nothing is chosen for you, and the last screen names each unchecked coin.

 An unchecked coin may hold something valuable, and sending it gives that away for good. Small coins
often hold inscriptions. If you are not sure, wait for the check.

 
## Signing for an app
 Section titled “Signing for an app” 

 When an app asks you to sign a transaction that spends from the address holding your collectibles and
tokens, the wallet warns you and lists every coin. Check that list before you approve.

 
## Backups
 Section titled “Backups” 

 Your recovery phrase is the backup. Write it down when you create the wallet.

 The wallet can also download an encrypted backup file, which you can restore in another browser
with your password. The file is protected by that password, so a weak password makes it weak.

 
## Browser storage can disappear
 Section titled “Browser storage can disappear” 

 The encrypted keys live in this browser’s storage for the wallet page. That storage is erased when
you clear site data, when a private window closes, and sometimes when the browser needs space. The
wallet asks the browser to keep its storage, but that request is not a backup.

 If the storage is gone and you have no recovery phrase or backup file, the funds cannot be
recovered.

 
## Risks
 Section titled “Risks” 

 

- It is a hot wallet. Malware on your device, a malicious extension, or a tampered copy of the
wallet page could steal your funds. 

- Every signature is reviewed in the wallet window. A site that is connected can ask, but cannot
sign on its own. 

- Encrypting keys is not privacy. Your addresses and payments are public on the chain. 

 
## Universe Shielded Wallet
 Section titled “Universe Shielded Wallet” 

 The shielded wallet has its own recovery phrase and its own storage. It is meant for shielded token
protocols, and today it cannot be used:

 

- SBRC-20. The official specification is a draft that is not live. No circuit, verifying key, or
source code is published. 

- Bitshield (BSH). No licensed source code is published. Its transfers and market start only at
a future mainnet block, and its market runs on servers Bitshield operates. 

 The shielded wallet refuses every connection request until one of these can be used safely.

 
## Next
 Section titled “Next” 

 

- Holding your own keys 

- Privacy 

 Edit page Last updated: Dec 27, 2026 

 Previous Send for the first time Next Guided journeys 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path backend/shared/web-wallet/, frontend/web-wallet/ 
 Applicable release Universe Wallet 2.0.25 
 Lifecycle Experimental 
 Last verified 2026-12-23 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
