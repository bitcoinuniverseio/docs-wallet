---
title: Manage your sites
description: See which sites are connected to your wallet, disconnect the ones you do not need, and check that it worked.
sourceRepo: bitcoinuniverseio/wallet
sourcePath: frontend/ui/pages/Approval/ConnectedSitesScreen.tsx, backend/background/service/permission.ts
lifecycle: experimental
lastVerified: 2026-12-27
---

1. Open **Settings**, then **Connected sites**.
2. Look at the address of each site, not at its logo.
3. Disconnect every site you do not know or no longer use.
4. Check that it is gone from the list.

You can always connect again. It takes one tap.

## What the list shows

| You see | What it means |
| --- | --- |
| **Revoke recommended** | The wallet thinks this site is risky. Disconnect it. |
| **Review permission** | Take a closer look. The reason stands beside it. |
| No mark | The wallet found nothing wrong. |

This check runs on your device. With risky sites, the **Revoke** button on top disconnects all of them at once.

**Auto-disconnect** removes sites you do not use. It is set to 30 days, and it counts for all sites.

## If something is not right

| You see | What to do |
| --- | --- |
| **A site you do not know** | Disconnect it. Then look in your activity for anything you did not approve. |
| **Could not load sites** | Press **Retry loading permissions**. Sites may still be connected. |
| **Disconnecting fails** | Try again, then look at the list. The site is connected until it is gone. |
| **A site comes back** | You connected again, or it was not removed. Disconnect it once more. |
| **The site still says connected** | Look at your list. If the site is gone there, reload the page. |

Do not delete the wallet or its data to fix this. [Ask us](/docs-wallet/help/support).

## What stays after you disconnect

Payments you approved and offers you signed stay valid. To cancel an offer,
[send the item to yourself](/docs-wallet/concepts/what-a-signature-authorizes#offer-an-item-for-sale).

If you lost something, go to [If your wallet is compromised](/docs-wallet/safety/compromised-wallet).

## Next

- [What a site can see](/docs-wallet/concepts/connections)
- [Security dashboard](/docs-wallet/tasks/security-dashboard)
