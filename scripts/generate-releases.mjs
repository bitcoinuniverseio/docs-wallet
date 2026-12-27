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
const STORE = { version: '2.0.26', publishedAt: '2026-12-23' };

// Store builds that a newer one has replaced. The version this site documents
// can be one of them: it was released, so it must never be called unreleased.
const REPLACED = { '2.0.25': '2026-12-22' };
const chains = snapshot.chains.map((chain) => ({
        chain: chain.id,
        networks: chain.networks.map((network) => network.toLowerCase()),
      }));

// When the store serves the version this site documents, they are one release.
// Listing it twice made the header call a published build "(source)".
const documentedIsLive = STORE.version === snapshot.walletVersion;
const replacedAt = REPLACED[snapshot.walletVersion] ?? null;
const wasReleased = documentedIsLive || replacedAt !== null;
const protocolLimit = `${snapshot.supportedProtocolCount} of ${snapshot.protocolCount} protocols are authorized; every other protocol write fails closed.`;

const documented = {
  id: `wallet-${snapshot.walletVersion}`,
  version: snapshot.walletVersion,
  channel: wasReleased ? 'store' : 'source-development',
  publicationStatus: documentedIsLive ? 'published' : replacedAt ? 'superseded' : 'unpublished',
  publishedAt: documentedIsLive ? STORE.publishedAt : replacedAt,
  sourceCommit,
  capabilitySnapshotSha256: snapshotSha256,
  chains,
  documentationStatus: 'described',
  knownLimitations: [
    protocolLimit,
    wasReleased
      ? 'Screens in the atlas and simulator come from the same version, built from source.'
      : 'Screens in the atlas and simulator come from this source tree, which can be ahead of the store build.',
  ],
  notes: documentedIsLive
    ? 'The build on the Chrome Web Store, and the version every page here was checked against.'
    : replacedAt
      ? `An earlier build on the Chrome Web Store, replaced by ${STORE.version}. The pictures and the simulator show it.`
      : 'The source tree every page on this site was verified against. Its capture set, simulator, and provider contract all pin this version.',
};

const storeOnly = {
  id: `wallet-${STORE.version}-store`,
  version: STORE.version,
  channel: 'store',
  publicationStatus: 'published',
  publishedAt: STORE.publishedAt,
  sourceCommit: null,
  capabilitySnapshotSha256: null,
  chains,
  documentationStatus: 'reference-only',
  knownLimitations: [protocolLimit],
  notes:
    'The build on the Chrome Web Store. Where this documentation and that build disagree, the installed build is correct for you.',
};

const catalog = {
  schemaVersion: 'universe-doc-releases-v1',
  generatedAt: new Date().toISOString(),
  defaultReleaseId: documented.id,
  releases: [
    ...(documentedIsLive ? [] : [storeOnly]),
    documented,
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
