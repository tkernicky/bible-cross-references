/**
 * Writes `data/raw/messianic-prophecies.tsv` from the references in
 * `src/cross-references/messianic/`, in OpenBible's layout. Run after changing them, then update
 * the pin in `data/sources.json` (its digest is printed here):
 *
 *   node scripts/data/messianic/write-tsv.ts
 *
 * The file is committed and pinned like any other raw source, so the build verifies what it
 * reads; a test keeps it equal to what the references produce.
 */
import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import {
  MESSIANIC_SNAPSHOT_DATE,
  messianicLinksTsv,
} from '../../../src/cross-references/messianic/index.ts';

const tsv = messianicLinksTsv(MESSIANIC_SNAPSHOT_DATE);
await writeFile(new URL('../../../data/raw/messianic-prophecies.tsv', import.meta.url), tsv);
console.log(
  `✓ data/raw/messianic-prophecies.tsv, sha256 ${createHash('sha256').update(tsv).digest('hex')}`,
);
