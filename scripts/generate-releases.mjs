#!/usr/bin/env node
// Generate the documentation release catalog.
//
// The catalog is built from verified wallet artifacts only:
//   - the live capability snapshot (capability-snapshot.json) for the
//     source tree this site describes;
//   - docs/STORE-LISTING.md facts for the published store build;
//   - the wallet docs-export provenance (provider contract) for the exact
//     source commit.
//
// Nothing speculative enters the catalog: no roadmap entries, no assumed
// dates. A release without a verified publication date carries null.
//
// Usage:
//   node scripts/generate-releases.mjs [wallet-docs-export-dir]

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const exportDir =
  process.argv[2] ??
  process.env.DOCS_WALLET_EXPORT_DIR ??
  'D:/universe/wallet/.runtime/wt-docs-artifacts-20260902/frontend/docs-export';

const snapshot = JSON.parse(readFileSync(join(root, 'capability-snapshot.json'), 'utf8'));
const snapshotSha256 = createHash('sha256')
  .update(readFileSync(join(root, 'capability-snapshot.json')))
  .digest('hex');

let sourceCommit = null;
const contractPath = join(exportDir, 'provider-contract.json');
if (existsSync(contractPath)) {
  const contract = JSON.parse(readFileSync(contractPath, 'utf8'));
  if (contract.walletVersion === snapshot.walletVersion && contract.walletSourceCommit) {
    sourceCommit = contract.walletSourceCommit;
  }
}

// The store build's version and update date are read from the public Chrome
// Web Store listing (item fjalkkkbjffhgdoheannkodafhemfdba). Update STORE when
// a new build goes live there.
const STORE = { version: '2.0.22', publishedAt: '2026-12-09' };
const chains = snapshot.chains.map((chain) => ({
        chain: chain.id,
        networks: chain.networks.map((network) => network.toLowerCase()),
      }));

const catalog = {
  schemaVersion: 'universe-doc-releases-v1',
  generatedAt: new Date().toISOString(),
  defaultReleaseId: `wallet-${snapshot.walletVersion}`,
  releases: [
    {
      id: `wallet-${STORE.version}-store`,
      version: STORE.version,
      channel: 'store',
      publicationStatus: 'published',
      publishedAt: STORE.publishedAt,
      sourceCommit: null,
      capabilitySnapshotSha256: null,
      chains,
      documentationStatus: 'reference-only',
      knownLimitations: [
        `This source tree authorizes ${snapshot.supportedProtocolCount} of ${snapshot.protocolCount} protocols; every write operation fails closed.`,
        'Built before the art-first screens shown in the atlas and simulator.',
      ],
      notes:
        'The build on the Chrome Web Store. Where this documentation and that build disagree, the installed build is correct for you.',
    },
    {
      id: `wallet-${snapshot.walletVersion}`,
      version: snapshot.walletVersion,
      channel: 'source-development',
      publicationStatus: 'unpublished',
      publishedAt: null,
      sourceCommit,
      capabilitySnapshotSha256: snapshotSha256,
      chains,
      documentationStatus: 'described',
      knownLimitations: [
        `This source tree authorizes ${snapshot.supportedProtocolCount} of ${snapshot.protocolCount} protocols; every write operation fails closed.`,
        'Screens in the atlas and simulator come from this source tree, which can be ahead of the store build.',
      ],
      notes:
        'The source tree every page on this site was verified against. Its capture set, simulator, and provider contract all pin this version.',
    },
    {
      id: 'wallet-1.0.13-store',
      version: '1.0.13',
      channel: 'store',
      publicationStatus: 'superseded',
      publishedAt: '2025-04-15',
      sourceCommit: null,
      capabilitySnapshotSha256: null,
      chains: [{ chain: 'bitcoin', networks: ['mainnet'] }],
      documentationStatus: 'not-described',
      knownLimitations: ['Replaced on the Chrome Web Store by the 2.0 builds.'],
      notes: 'The first store build, kept so the release history is complete.',
    },
  ],
};

const out = join(root, 'src', 'data', 'releases.json');
writeFileSync(out, JSON.stringify(catalog, null, 2) + '\n');
process.stdout.write(
  `release catalog: ${catalog.releases.length} releases, default ${catalog.defaultReleaseId}${sourceCommit ? ` @ ${sourceCommit.slice(0, 12)}` : ''}\n`,
);
