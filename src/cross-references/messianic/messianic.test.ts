import { describe, expect, it } from 'vitest';
import { messianicLinks, parseListReferences } from './index.ts';
import { messianicLabels } from './labels.ts';
import { PROPHECIES_351 } from './list-351.ts';
import { parseOsisId } from '../../core/bible/verse-ref.ts';
import { CANONICAL_VERSIFICATION } from '../../core/bible/versification.ts';

const index = (id: string) => {
  const ref = parseOsisId(id);
  const found = ref && CANONICAL_VERSIFICATION.indexOf(ref);
  if (found === undefined) throw new Error(id);
  return found;
};

describe('the 351 messianic prophecies', () => {
  it('transcribes all 351 entries, numbered in order', () => {
    expect(PROPHECIES_351.map(([number]) => number)).toEqual(
      Array.from({ length: 351 }, (_, i) => i + 1),
    );
  });

  it('reads the list’s reference forms', () => {
    expect(parseListReferences('Isa 53:3c')).toEqual([
      { book: 'Isa', startChapter: 53, startVerse: 3, endChapter: 53, endVerse: 3 },
    ]);
    expect(
      parseListReferences('Heb. 2:17; 3:1-3, 6').map((s) => [
        s.startChapter,
        s.startVerse,
        s.endVerse,
      ]),
    ).toEqual([
      [2, 17, 17],
      [3, 1, 3],
      [3, 6, 6],
    ]);
    expect(parseListReferences('Psa 88')[0]?.endVerse).toBe(18);
    expect(parseListReferences('Matt 26:47-27:31')[0]).toMatchObject({
      endChapter: 27,
      endVerse: 31,
    });
  });

  it('draws every arc from an Old Testament verse to New Testament verses', () => {
    for (const { from, to } of messianicLinks()) {
      expect(index(from)).toBeLessThan(index('Matt.1.1'));
      for (const end of to.split('-')) expect(index(end)).toBeGreaterThanOrEqual(index('Matt.1.1'));
    }
  });

  it('labels a link with the list’s number and description', () => {
    const link = (from: string, to: string) => ({
      id: 0,
      from: index(from),
      targetStart: index(to.split('-')[0] ?? ''),
      targetEnd: index(to.split('-').at(-1) ?? ''),
      votes: 100,
    });
    expect(messianicLabels(link('Mic.5.2', 'Matt.2.1-Matt.2.6'))).toEqual([
      '312. Born in Bethlehem',
    ]);
    // Psalm 34:20, Numbers 9:12 and Exodus 12:46 each point at John 19:31-36.
    expect(messianicLabels(link('Num.9.12', 'John.19.31-John.19.36'))).toEqual([
      '37. Not a bone of Him broken',
    ]);
  });

  it('applies the corrections', () => {
    const targets = messianicLinks().map(({ to }) => to);
    expect(targets).toContain('Titus.2.13');
    expect(targets).not.toContain('Titus.2.3');
    expect(targets).toContain('Luke.3.27');
  });
});
