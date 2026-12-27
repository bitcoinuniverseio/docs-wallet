# Backup and recovery | Universe Wallet

What the recovery phrase restores, what it does not, and which of the five ways to lose a wallet has no way back.

- Universe Wallet 
- How it works 
 
# Backup and recovery

 Your coins are not in the extension. They are on the chain. The extension holds the keys that
authorize moving them, and the recovery phrase reproduces those keys anywhere.

 
 Four of these five situations are recoverable from paper alone. The fifth has no path back, for
anyone.
 

 
## What the phrase restores
 Section titled “What the phrase restores” 

 Everything that is money:

 

- every account in the wallet, 

- every network, 

- every address type, 

- on any device, in any BIP-39 compatible wallet, not only this one. 

 
## What the phrase does not restore
 Section titled “What the phrase does not restore” 

 Everything that is a setting:

 

- your password, 

- connected sites, 

- address labels and contacts, 

- coins you locked yourself, 

- spending limits. 

 These live on the device. After a restore, your funds and assets are all there, and your preferences
are not. Expect to set them up again. Nothing about that indicates a failed restore.

 
## The five situations
 Section titled “The five situations” 

 What happened Recoverable What to do Forgot the password Only with the phrase The password unlocks one installation and is not the backup. Do not remove the wallet unless you have the phrase, and the key of every account that has its own. Then reinstall and restore. Device lost, stolen, or broken Only with the phrase Restore from the phrase on another device, and import every account that has its own key. Your coins were never on the old one. Extension removed or profile wiped Only with the phrase Reinstalling gives you an empty wallet. Restore from the phrase, and import every account that has its own key. Someone else saw the phrase Access is fine, secrecy is not Move everything to a wallet made from a new phrase, immediately. See If your wallet is compromised . Phrase lost and you cannot unlock No There is no path. See below. 

 The one with no way back
 If your recovery phrase is gone and you can no longer unlock the wallet, nobody can recover it. Not
Universe, not the browser vendor, not a support agent, not a recovery service. Anyone offering to do
it is arranging a second theft. There is no exception to this and there never will be.

 
 
## The situation people miss
 Section titled “The situation people miss” 

 Phrase lost, but the wallet still unlocks. This is urgent and it is survivable, and people sit on
it for months because nothing appears to be wrong.

 Do one of these today:

 

- Open Settings , then Export recovery phrase , and write it down properly. See
 Back up your recovery phrase . 

- Or move everything to a wallet whose phrase you do have. 

 The window closes the moment anything happens to that browser profile.

 
## Compatibility and wallet types
 Section titled “Compatibility and wallet types” 

 Recovery depends on how the wallet was created or imported:

 Wallet type What restores it Notes and limits HD wallet (12 or 24-word BIP-39 phrase) Recovery phrase (plus exact BIP-39 passphrase if used) or encrypted uww-backup/1 file Default paths: Native SegWit m/84'/0'/0'/0/{i} for payments and Taproot m/86'/0'/0'/0/{i} for Ordinals. Custom paths must keep payment and Ordinals separate. Single private key (compressed WIF or 64-char hex) Original private key or encrypted uww-backup/1 file Single-key wallets have no recovery phrase and hold one account. Uncompressed WIF keys ( 5... / 9... ) are not supported. Encrypted backup file ( uww-backup/1 ) The .json file plus the password it was encrypted with Uses PBKDF2-HMAC-SHA256 (600,000+ iterations) and AES-256-GCM. When restoring or importing an older extension vault export into Web Wallet, you can unlock with the old password and choose a separate new Web Wallet password. Hardware wallet Hardware device recovery phrase verified on the device itself Universe never stores or asks for a hardware wallet recovery phrase. Watch-only address or BIP-380 public descriptor Public addresses only (no signing keys) Watch-only views cannot sign or back up private keys. Back up the signing wallet or hardware device instead. 

 
## Testing a backup without changing your wallet
 Section titled “Testing a backup without changing your wallet” 

 Open Settings , then Backup , and choose Test a backup file in the extension or Test a backup in the Web Wallet. Pick your .json file and type its password.

 

- It works: the file brings back this wallet, and the wallet is marked as backed up. 

- Different wallet: the file opens, but it belongs to another wallet. Save a new one from this wallet. 

- Wrong password: nothing changes. Try the password you chose when you saved the file. 

 The test runs on your device and changes nothing. Restoring is a separate step: it asks you to confirm before replacing a wallet, and connected sites have to ask for access again.

 
## Restoring, step by step
 Section titled “Restoring, step by step” 

 

- Install the extension from the real store listing, or open the Web Wallet on its official origin. See Install . 

- Choose Import an existing wallet (for a phrase, compressed WIF/hex key, or legacy extension export) or Restore a backup file (for an encrypted .json backup). 

- Enter the phrase in order (plus the BIP-39 passphrase if you used one), or select your .json backup file and enter its backup password. 

- Select the address type you used before (choosing Universe Wallet in the Chrome Extension restore list matches Universe defaults). If the balance looks wrong, check the address type and BIP-39 passphrase. See Address types . 

- Confirm a known address of yours appears. 

- Set a fresh wallet password if migrating from an older backup, then review auto-lock and settings. 

 
## Related
 Section titled “Related” 

 

- Back up your recovery phrase 

- Import an existing wallet 

- Locking and passwords 

 Edit page Last updated: Dec 27, 2026 

 Previous What a site can see Next Chains and networks 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path backend/service/keyring, frontend/ui/pages/Settings/ExportMnemonicsScreen.tsx 
 Applicable release Universe Wallet 2.0.25 
 Lifecycle Experimental 
 Last verified 2026-12-06 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
