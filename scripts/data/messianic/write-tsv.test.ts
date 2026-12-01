import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import {
  MESSIANIC_SNAPSHOT_DATE,
  messianicLinksTsv,
} from '../../../src/cross-references/messianic/index.ts';
import { rawFilePath } from '../lib/paths.ts';

describe('data/raw/messianic-prophecies.tsv', () => {
  it('is what the references in src/cross-references/messianic/ produce', async () => {
    // The build reads the pinned file, and the app labels links from the references, so the two
    // must not drift: rerun scripts/data/messianic/write-tsv.ts and re-pin after an edit.
    const committed = await readFile(rawFilePath('messianic-prophecies.tsv'), 'utf8');
    expect(committed).toBe(messianicLinksTsv(MESSIANIC_SNAPSHOT_DATE));
  });
});
