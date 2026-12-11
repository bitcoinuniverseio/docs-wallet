# Connection permissions | Universe Wallet

What a connected site is granted, the five things it is never granted, and how the idle window ends access on its own.

- Universe Wallet 
- How it works 
 
# Connection permissions

 Connecting a site is the smallest permission in the product, and it is routinely mistaken for the
largest one. It is worth being precise about.

 
 Being connected is permission to ask . It is never permission to sign . Every
signature is its own screen, every time, for the life of the connection.
 

 
## Granted
 Section titled “Granted” 

 

- One address, on one network. Not your wallet, not your accounts, not your other networks. The
one you selected when you approved. 

- The public data at that address: balance, assets, history. All of this is public on the chain
already, and anyone could read it without asking you. 

- The right to put a signature request in front of you. 

 
## Never granted
 Section titled “Never granted” 

 

- Your recovery phrase. 

- Your private keys. 

- The ability to move a coin without a fresh approval. 

- Your other accounts and other networks. 

- The contents of the pages you visit. The wallet reads the origin the browser reports, not the page. 

 
## The origin is what the browser says it is
 Section titled “The origin is what the browser says it is” 

 The approval screen shows the origin the browser reports, not a name the page chose for itself. A page
can print any brand it likes in its own body. It cannot change the origin line in the wallet. When you
are checking whether you are on the real site, that line is the one to read.

 
## How access ends
 Section titled “How access ends” 

 You choose an idle window when you connect. Options are 24 hours, 7 days, 30 days, which is the
default, or until you disconnect.

 It is an idle window, not an age limit. Each time you use the site, the window restarts. A site you
use every day never expires on its own; a site you tried once in March is gone by April.

 When the window passes, access ends. The site has to ask again from the beginning, and you get the
full approval screen again.

 
## Ending it yourself
 Section titled “Ending it yourself” 

 Open Connected sites in Settings (or Agent -> Active origin permissions in Web Wallet). You can see every connection, its exact origin, network, account, what it can read, when it lapses, and revoke any site or all of them at once. A site that lost access has to start over.

 Every web origin, including Bitcoin Universe apps such as Inscribe and the main website, requires your explicit consent before reading addresses or receiving account events. Visiting a page without connecting reveals zero private wallet data.

 
## When disconnect cannot confirm remote revocation
 Section titled “When disconnect cannot confirm remote revocation” 

 If you disconnect from a connected website while the wallet tab or provider channel is closed or unreachable, the site immediately clears its local display and shows Disconnected here. Check access in Wallet. Follow the link to Wallet Settings to verify or finish revoking that site’s grant.

 
## Spending limits and Check a payment
 Section titled “Spending limits and Check a payment” 

 In the Chrome extension ( Lightning -> NWC App Permissions and Agent Profiles &#x26; Grants ), you can attach local spending guardrails to an app permission without giving away automatic signing:

 

- Whole satoshis and ordered budgets. Cap fields accept positive whole satoshis and enforce per-payment maximum (including fees) less than or equal to the daily budget, with cumulative windows ordered from shortest to longest. 

- High-value review. Any spending cap of 1,000,000 sats (0.01 BTC) or more requires an explicit second confirmation bound to the exact values, account, and network. 

- Check a payment (read-only). Before paying, you can test any proposed amount and maximum fee against live committed spend and unresolved holds. The check never signs, reserves, or sends funds. Unresolved holds count against remaining budget across UTC day resets until settled or voided with evidence. 

- Pause, edit, resume, revoke, and emergency pause. Editing a paused permission keeps it paused unless you explicitly review resuming it. Revoked permissions are permanent and can be archived from the default list without deleting receipts or holds. Global emergency pause stops every payment grant across all apps at once and cannot be cleared by resuming a single grant. 

 
## What disconnecting does not do
 Section titled “What disconnecting does not do” 

 Disconnecting stops a site from asking for anything new. It does not:

 

- reverse a transaction you already approved, 

- revoke a signature you already gave, including a partial signature that someone can still complete
(see What a signature authorizes ), 

- undo an approval on the chain. 

 If you are disconnecting because something went wrong, disconnecting is the second step. The first is
 If your wallet is compromised .

 
## Related
 Section titled “Related” 

 

- Connect an application 

- Manage connections 

- Provider API 

 Edit page Last updated: Dec 11, 2026 

 Previous What a signature authorizes Next Backup and recovery 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path frontend/ui/pages/Approval/components/Connect.tsx, frontend/ui/pages/ConnectedSites 
 Applicable release Universe Wallet 2.0.14 
 Lifecycle Experimental 
 Last verified 2026-12-09 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
