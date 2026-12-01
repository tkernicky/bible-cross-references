import { describe, expect, it } from 'vitest';
import { messianicEntryCounts, messianicLinks } from './index.ts';
import { messianicLabel } from './labels.ts';
import { parseOsisId } from '../../core/bible/verse-ref.ts';
import { CANONICAL_VERSIFICATION } from '../../core/bible/versification.ts';

const index = (id: string) => {
  const ref = parseOsisId(id);
  const found = ref && CANONICAL_VERSIFICATION.indexOf(ref);
  if (found === undefined) throw new Error(id);
  return found;
};

describe('messianic prophecies', () => {
  it('draws every arc from an Old Testament verse to New Testament verses', () => {
    for (const { from, to } of messianicLinks()) {
      expect(from).toMatch(/^[1-3]?[A-Za-z]+\.\d+\.\d+$/);
      expect(index(from)).toBeLessThan(index('Matt.1.1'));
      for (const end of to.split('-')) expect(index(end)).toBeGreaterThanOrEqual(index('Matt.1.1'));
    }
  });

  it('counts Torrey’s 65 prophecies and the 40 types that have both ends', () => {
    const counts = messianicEntryCounts();
    expect(counts.prophecy).toBe(65);
    expect(counts.type).toBe(40);
    expect(counts.quotation).toBeGreaterThan(60);
  });

  it('labels a link by what it is about, merging entries that name the same pair', () => {
    const link = (from: string, to: string) => ({
      id: 0,
      from: index(from),
      targetStart: index(to.split('-')[0] ?? ''),
      targetEnd: index(to.split('-').at(-1) ?? ''),
      votes: 100,
    });
    expect(messianicLabel(link('Mic.5.2', 'Matt.2.1'))?.labels).toEqual([
      'His being born in Bethlehem of Judea',
    ]);
    expect(messianicLabel(link('Isa.7.14', 'Matt.1.22-Matt.1.23'))?.labels).toEqual([
      'His being born a virgin',
      'His being called Immanuel',
    ]);
  });

  it('applies the correction to Torrey’s Gentiles reference', () => {
    const targets = messianicLinks()
      .filter(({ labels }) => labels.includes('The conversion of the Gentiles to him'))
      .map(({ to }) => to);
    expect(targets).toContain('Matt.12.17');
    expect(targets).not.toContain('Matt.1.17');
  });
});
