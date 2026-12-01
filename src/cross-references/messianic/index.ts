import { getBook } from '../../core/bible/books.ts';
import { parseOsisId } from '../../core/bible/verse-ref.ts';
import { QUOTATIONS } from './quotations.ts';
import { TORREY_PROPHECIES, TORREY_TYPES } from './torrey.ts';
import type { MessianicKind } from './types.ts';

export type { MessianicKind } from './types.ts';

/** One arc: from a single Old Testament verse to a New Testament verse or range. */
export interface MessianicLink {
  /** OSIS verse id, e.g. `Mic.5.2`. */
  readonly from: string;
  /** OSIS verse id or range, e.g. `Matt.2.5-Matt.2.6`. */
  readonly to: string;
  readonly kind: MessianicKind;
  /** What the link is about, e.g. "His being born in Bethlehem of Judea". */
  readonly labels: readonly string[];
}

/**
 * The strength each kind is drawn with, in the "votes" slot every link set has. It makes the
 * vote filter a kind filter: at least 100 keeps Torrey's prophecies, at least 50 adds the New
 * Testament's own quotations, and anything lower adds the types.
 */
export const MESSIANIC_VOTES: Readonly<Record<MessianicKind, number>> = {
  prophecy: 100,
  quotation: 50,
  type: 20,
};

/**
 * Corrections to the CCEL transcription, by Torrey label. Each replaces a reference that cannot
 * be what Torrey meant.
 */
const CORRECTIONS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  // CCEL reads "Mt 1:17,21": the genealogy and the angel to Joseph, neither about the Gentiles.
  // Matthew 12:17–21 quotes the Isaiah 42:1 cited on the prophecy line and ends "in his name
  // shall the Gentiles trust", so "1" is a dropped "2".
  'The conversion of the Gentiles to him': { 'Matt.1.17': 'Matt.12.17', 'Matt.1.21': 'Matt.12.21' },
};

function testamentOf(ref: string): 'OT' | 'NT' {
  const verse = parseOsisId(ref.split('-')[0] ?? '');
  if (!verse) throw new Error(`Messianic prophecies: bad reference "${ref}".`);
  return getBook(verse.book).testament;
}

/** The single verses of an OSIS verse or same-chapter range. */
function versesOf(ref: string): string[] {
  const [startId = '', endId = startId] = ref.split('-');
  const start = parseOsisId(startId);
  const end = parseOsisId(endId);
  if (start?.book !== end?.book || start?.chapter !== end?.chapter || !start || !end) {
    throw new Error(`Messianic prophecies: unsupported range "${ref}".`);
  }
  const verses: string[] = [];
  for (let verse = start.verse; verse <= end.verse; verse += 1) {
    verses.push(`${start.book}.${String(start.chapter)}.${String(verse)}`);
  }
  return verses;
}

/** Torrey writes "Matt 3:1,3" as two references; consecutive verses read better as one range. */
function joinConsecutive(refs: readonly string[]): string[] {
  const joined: string[] = [];
  for (const ref of refs) {
    const previous = joined.at(-1);
    const [startId = ''] = ref.split('-');
    const start = parseOsisId(startId);
    const last = previous && parseOsisId(previous.split('-').at(-1) ?? '');
    if (
      previous &&
      start &&
      last &&
      last.book === start.book &&
      last.chapter === start.chapter &&
      last.verse + 1 === start.verse
    ) {
      joined[joined.length - 1] = `${previous.split('-')[0] ?? ''}-${ref.split('-').at(-1) ?? ''}`;
    } else {
      joined.push(ref);
    }
  }
  return joined;
}

interface Entry {
  readonly kind: MessianicKind;
  readonly label: string;
  readonly ot: readonly string[];
  readonly nt: readonly string[];
}

function entries(): Entry[] {
  const all: Entry[] = [];
  for (const { label, prophecy, fulfilment } of TORREY_PROPHECIES) {
    const fixes = CORRECTIONS[label] ?? {};
    all.push({
      kind: 'prophecy',
      label,
      ot: prophecy,
      nt: joinConsecutive(fulfilment.map((ref) => fixes[ref] ?? ref)),
    });
  }
  for (const { label, refs } of TORREY_TYPES) {
    // A type with no New Testament reference (the scapegoat, pointing to Isaiah 53) or no Old
    // Testament one (Adam, given only Romans and 1 Corinthians) has no arc to draw.
    all.push({
      kind: 'type',
      label: `Type: ${label}`,
      ot: refs.filter((ref) => testamentOf(ref) === 'OT'),
      nt: joinConsecutive(refs.filter((ref) => testamentOf(ref) === 'NT')),
    });
  }
  for (const { label, ot, nt } of QUOTATIONS) {
    all.push({ kind: 'quotation', label, ot, nt });
  }
  return all;
}

const RANK: Readonly<Record<MessianicKind, number>> = { prophecy: 0, quotation: 1, type: 2 };

/**
 * Every arc: each Old Testament verse of an entry to each New Testament passage of it. The same
 * pair named by two entries is drawn once, as the stronger kind, with both labels.
 */
export function messianicLinks(): MessianicLink[] {
  const byPair = new Map<
    string,
    { from: string; to: string; kind: MessianicKind; labels: string[] }
  >();
  for (const entry of entries()) {
    for (const ref of [...entry.ot, ...entry.nt]) {
      const expected = entry.ot.includes(ref) ? 'OT' : 'NT';
      if (testamentOf(ref) !== expected) {
        throw new Error(`Messianic prophecies: "${ref}" in "${entry.label}" is not ${expected}.`);
      }
    }
    for (const from of entry.ot.flatMap(versesOf)) {
      for (const to of entry.nt) {
        versesOf(to); // validates the range
        const key = `${from}>${to}`;
        const existing = byPair.get(key);
        if (!existing) {
          byPair.set(key, { from, to, kind: entry.kind, labels: [entry.label] });
          continue;
        }
        if (RANK[entry.kind] < RANK[existing.kind]) existing.kind = entry.kind;
        if (!existing.labels.includes(entry.label)) existing.labels.push(entry.label);
      }
    }
  }
  return [...byPair.values()];
}

/** How many entries each source contributes, for the credits and the README. */
export function messianicEntryCounts(): Readonly<Record<MessianicKind, number>> {
  const counts: Record<MessianicKind, number> = { prophecy: 0, quotation: 0, type: 0 };
  for (const entry of entries()) {
    if (entry.ot.length > 0 && entry.nt.length > 0) counts[entry.kind] += 1;
  }
  return counts;
}

/** When the references were last changed; bump it with them. */
export const MESSIANIC_SNAPSHOT_DATE = '2026-12-01';

/** The links in OpenBible's TSV layout, which the cross-reference importer reads. */
export function messianicLinksTsv(snapshotDate: string): string {
  const rows = messianicLinks().map(
    ({ from, to, kind }) => `${from}\t${to}\t${String(MESSIANIC_VOTES[kind])}`,
  );
  return [
    `From Verse\tTo Verse\tVotes\t# Messianic prophecies, built ${snapshotDate}`,
    ...rows,
  ].join('\n');
}
