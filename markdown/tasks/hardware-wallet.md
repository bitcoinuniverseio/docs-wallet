# Hardware wallets and offline signing | Universe Wallet

How Universe Wallet reviews unsigned PSBTs, enforces one-use offline signing sessions, and verifies returned signatures before finalization.

- Universe Wallet 
- Everyday tasks 
 
# Hardware wallets and offline signing

 Intended reader: someone keeping signing keys on a hardware device or offline computer while using Universe Wallet to review and verify Bitcoin transactions.
 Goal: review an unsigned PSBT locally, sign it on an external signer, and cryptographically verify the returned signature before finalization or broadcast.
 Prerequisites: a watch-only public account export or a connected Keystone signer.
 Safety: verify recipient addresses, amounts, and fees on your hardware device screen. A verified signature alone never triggers automatic broadcast.

 
## Qualified offline signing lane
 Section titled “Qualified offline signing lane” 

 

- First qualified lane: single-signer native SegWit P2WPKH , PSBT v0 , SIGHASH_ALL . 

- File and text workflows: Web Wallet and the Chrome extension support local unsigned PSBT inspection, .psbt file export, and returned signed .psbt verification with no camera required. 

- Keystone: supports USB, air-gapped QR, and local UR text/file intake ( ur:crypto-account , ur:crypto-hdkey , ur:account-descriptor for enrollment; ur:crypto-psbt only for signing return). 

- Honest device capability labels: static hardware profiles report what a device model can display (for example, can show recipient, amount, and fee) while reserving actual device claims for dated physical hardware verification. Protocol assets (Ordinals, Runes, BRC-20) are verified in Universe Wallet only. 

 Pre-finalization return verification
 Before exporting an unsigned PSBT, Universe Wallet creates a cryptographically random, expiring, one-use signing session bound to the exact unsigned transaction bytes and a SHA-256 review digest over all prevouts, scripts, derivation paths, sighash flags, and map fields. Returned PSBTs are verified before finalization.

 
 
## What gets checked on return
 Section titled “What gets checked on return” 

 

- Active one-use session: expired, cancelled, missing, wrong-network, wrong-transport, or already-consumed (replayed) sessions are rejected. 

- Prevout and structure integrity: truncated or malformed files return "This file is incomplete. Export it again." without leaking raw hex. nonWitnessUtxo hashes are checked against the spending outpoint, and conflicts with witnessUtxo block signing. 

- Immutable context agreement: changes to amounts, destinations, prevouts, derivation paths, sighash types, or extra map fields are rejected even if the unsigned txid is unchanged. 

- Fresh cryptographic signatures: pre-existing signatures never count as new signatures, already-finalized inputs are rejected before combination, and every new P2WPKH signature is cryptographically verified over its BIP-143 SIGHASH_ALL digest. 

- Separate broadcast confirmation: verifying a returned signature never broadcasts automatically. Relay requires a separate explicit confirmation step. 

 
## Common failures
 Section titled “Common failures” 

 What you see What it means What to do This file is incomplete. Export it again. Truncated or invalid PSBT bytes Re-export the complete .psbt file or restart the QR sequence Replay detected One-use session was already completed or cancelled Start a fresh PSBT review to create a new session Metadata, prevout, or map fields modified Signer or file altered PSBT fields after review Reject the file and inspect the unsigned PSBT again Missing or conflicting prevout Unknown input value or mismatched nonWitnessUtxo Export a complete PSBT with valid prevouts before signing 

 
## Related
 Section titled “Related” 

 

- Watch-only wallets 

- Back up your recovery phrase or private key 

- What it cannot do yet 

 Edit page Last updated: Dec 27, 2026 

 Previous Watch-only wallets Next Security screen 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/wallet 
 Source path frontend/ui/pages/HardwareSigners/HardwareAirgapScreen.tsx, frontend/ui/pages/Wallet/KeystoneSignScreen.tsx 
 Applicable release Universe Wallet 2.0.25 
 Lifecycle Experimental 
 Last verified 2026-12-09 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
