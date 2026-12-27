---
title: Diagram conventions
description: How to draw a diagram for this site so that it reads well on a phone, in dark mode and without colour.
sourceRepo: bitcoinuniverseio/docs-wallet
sourcePath: src/components/diagrams
lifecycle: experimental
lastVerified: 2026-12-27
---

For people who write these guides.

| Rule | Why |
| --- | --- |
| One idea in one drawing | A second idea gets its own drawing |
| Draw it 340 wide, class `u-dg--phone` | It fits a phone without scrolling |
| Colour only for warnings | It stays noticeable where it matters |
| Say it in words as well | It works without seeing colour |
| Use the `dg-` classes and our colour variables | Light and dark both work |
| Draw arrowheads as paths, not as a `<marker>` | A marker does not follow the theme |
| Add a `<title>` and a `<desc>` | A screen reader tells the point, not the shapes |
| Invent every address and amount | Nothing comes from a real wallet |

Screens of the wallet are welcome. They show sample data and say so.

## Add one

1. Put the component in `src/components/diagrams/`.
2. Wrap it in `Diagram`, with a title and a caption.
3. Run `npm run check:diagrams` and `npm run check:copy`.

## See them in use

- [How coins and change work](/docs-wallet/concepts/inputs-outputs-fees)
- [Backup and recovery](/docs-wallet/concepts/backup-and-recovery)
