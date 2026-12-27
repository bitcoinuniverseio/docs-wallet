# Back up your recovery phrase or private key | Universe Wallet

How to record recovery phrases and case-sensitive WIF private keys accurately, and how Universe Wallet protects secrets on screen.

- Universe Wallet 
- Start here 
 
# Back up your recovery phrase or private key

 Intended reader: anyone whose wallet holds, or will hold, funds they would mind losing.
 Goal: an exact offline record of your recovery phrase or single-key WIF backup that restores reliably.
 Prerequisites: an HD or single-key wallet, your local password, pen and paper, and a private screen.
 Safety: watch-only and hardware accounts do not store private keys in Universe Wallet and never offer private export or recovery phrase reveal.

 
## The rule
 Section titled “The rule” 

 Your recovery phrase (or single-key WIF private key) is the wallet. Whoever holds it can move the funds.

 
 What the phrase carries: every account, every network, every address type, on any device and
in any BIP-39 compatible wallet. What it does not carry: your password, your connected
sites, your labels, contacts, frozen coins, and spending limits. Those are device settings and
have to be set up again after a restore.
 

 
## Exact case and reveal safeguards
 Section titled “Exact case and reveal safeguards” 

 

- Masked by default after unlock: entering your password unlocks a timed reveal session, while keeping WIF keys, hex keys, recovery words, and optional BIP-39 passphrases masked until you deliberately select Reveal . 

- Case-exact WIF rendering: Base58Check WIF private keys are case-sensitive. Universe Wallet renders WIF and hex values in monospace with no uppercase transform, ligatures, ellipsis, or browser translation ( translate="no" ). Copy upper and lower case exactly when writing a WIF key by hand. 

- Dedicated copy controls: use the explicit Copy button rather than clicking raw secret text. Browsers cannot guarantee automatic clipboard clearing, so clear your clipboard yourself after pasting. 

- Private local WIF check: inside the unlocked Private Key screen, select Verify backup locally to type or paste your handwritten WIF key in memory and immediately detect exact case match or uppercase corruption. Nothing is uploaded, logged, or stored, and the input wipes automatically on hide, blur, print, or expiry. 

- Automatic masking: revealed secrets hide immediately on window blur, tab hide, navigation, account change, print ( beforeprint and @media print rules covering both legacy and v3 secret cards and word grids), explicit Hide , or session expiry (45s for private keys, 60s for recovery phrases). 

 
## Where to write it
 Section titled “Where to write it” 

 Do Do not Pen on paper, or stamped metal Photograph or screenshot it Copy WIF upper and lower case verbatim Convert WIF characters to all uppercase Two copies, in two separate places Store it in cloud notes, email, or chat Numbered recovery words, in exact order Type it into any website 

 
## Steps
 Section titled “Steps” 

 

- Open Settings , then Export recovery phrase (for HD wallets) or Export private key (for single-key accounts). 

- Enter your wallet password to start the timed session. 

- Select Reveal only when your screen is private, write the words or exact-case WIF on paper, and verify every character. 

- Select Hide as soon as you finish. 

 
## How to verify the backup works
 Section titled “How to verify the backup works” 

 

- Note the first receiving address of your wallet. 

- In a separate browser profile or Web Wallet read-only backup check, verify your encrypted portable backup or restore from your paper copy. 

- Confirm the exact same first address appears. 

 
## Common failures
 Section titled “Common failures” 

 What happens What it means A handwritten WIF key fails to import One or more letters had the wrong upper/lower case; re-export and check each character carefully The restored HD wallet shows a different address Different address type or derivation path; compare all four in Address types Export option is unavailable Watch-only and hardware accounts do not store signing keys locally 

 
## Related
 Section titled “Related” 

 

- Backup and recovery 

- Watch-only wallets 

- If your wallet is compromised 

 Edit page Last updated: Dec 27, 2026 

 Previous Import an existing wallet Next Receive for the first time 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path frontend/ui/pages/Settings/ExportMnemonicsScreen.tsx, frontend/ui/pages/Settings/ExportPrivateKeyScreen.tsx 
 Applicable release Universe Wallet 2.0.25 
 Lifecycle Experimental 
 Last verified 2026-12-20 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
