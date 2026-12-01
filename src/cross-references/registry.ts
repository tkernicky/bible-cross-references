import type { CrossReferenceSourceId } from '../core/datasets/ids.ts';
import type { CrossReferenceSourceManifest } from './source-manifest.ts';

const CROSS_REFERENCE_SOURCES: Readonly<
  Record<CrossReferenceSourceId, CrossReferenceSourceManifest>
> = {
  openbible: {
    id: 'openbible',
    name: 'OpenBible.info Cross References',
    description:
      'About 345,000 cross-references, drawn mostly from the public-domain Treasury of ' +
      'Scripture Knowledge and ranked by community votes.',
    license: { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
    attribution:
      'Cross-reference data: OpenBible.info (CC BY 4.0), largely from the public-domain ' +
      'Treasury of Scripture Knowledge. Modified: re-indexed to KJV verse numbering.',
    homepage: 'https://www.openbible.info/labs/cross-references/',
    versification: 'kjv',
    enabledByDefault: true,
  },
  septuagint: {
    id: 'septuagint',
    name: 'Shared Greek with the Septuagint',
    description:
      'New Testament passages that share a run of three or more Greek words with the ' +
      'Septuagint, found by comparing the SBL Greek New Testament with Swete’s Septuagint. ' +
      'The strength (shown as votes) weighs how long and how rare the shared wording is.',
    license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    attribution:
      'Links computed from Swete’s Septuagint (Open Greek and Latin, CC BY-SA 4.0) and the ' +
      'SBL Greek New Testament with MorphGNT (CC BY 4.0, CC BY-SA 3.0). Old Testament verse ' +
      'numbers converted from Septuagint numbering, so some may be off by a verse.',
    homepage: 'https://github.com/nathans/lxx-swete',
    versification: 'kjv',
    enabledByDefault: false,
  },
  messianic: {
    id: 'messianic',
    name: 'Messianic prophecies fulfilled',
    description:
      'Old Testament prophecies of the Messiah drawn to their New Testament fulfilment: ' +
      'Torrey’s “Prophecies Respecting Christ” (1897), the places where the New Testament ' +
      'itself quotes the Old as fulfilled in Jesus, and Torrey’s “Types of Christ”. The ' +
      'strength (shown as votes) is the kind: 100 Torrey’s prophecies, 50 quotations, 20 types.',
    license: {
      name: 'Public domain',
      url: 'https://www.ccel.org/ccel/torrey/ttt',
      publicDomain: true,
    },
    attribution:
      'Prophecies and types from R. A. Torrey, The New Topical Textbook (1897, public domain), ' +
      'via the Christian Classics Ethereal Library; New Testament quotations compiled for this ' +
      'fork. References only.',
    homepage: 'https://www.ccel.org/ccel/torrey/ttt',
    versification: 'kjv',
    enabledByDefault: false,
  },
};

export const CROSS_REFERENCE_SOURCE_MANIFESTS: readonly CrossReferenceSourceManifest[] =
  Object.values(CROSS_REFERENCE_SOURCES);

/** The manifest for a cross-reference source, by id. */
export function getCrossReferenceSourceManifest(
  id: CrossReferenceSourceId,
): CrossReferenceSourceManifest {
  return CROSS_REFERENCE_SOURCES[id];
}
