import type { BookId } from '../../core/bible/books.ts';
import { getBook } from '../../core/bible/books.ts';
import { CANONICAL_VERSIFICATION } from '../../core/bible/versification.ts';
import { PROPHECIES_351 } from './list-351.ts';

/** One arc: from a single Old Testament verse to a New Testament verse or range. */
export interface MessianicLink {
  /** OSIS verse id, e.g. `Mic.5.2`. */
  readonly from: string;
  /** OSIS verse id or range, e.g. `Matt.2.1-Matt.2.6`. */
  readonly to: string;
  /** The list's descriptions of this pair, numbered as in the list ("312. Born in Bethlehem"). */
  readonly labels: readonly string[];
}

/** Every link is drawn at full strength: the list does not rank its entries. */
export const MESSIANIC_VOTES = 100;

/** When the list was transcribed; bump it with any change to the references. */
export const MESSIANIC_SNAPSHOT_DATE = '2026-12-01';

/** The list's book abbreviations, as printed. */
const BOOKS: Readonly<Record<string, BookId>> = {
  Gen: 'Gen',
  Ex: 'Exod',
  Lev: 'Lev',
  Num: 'Num',
  Deut: 'Deut',
  Joshua: 'Josh',
  Ruth: 'Ruth',
  '1 Sam': '1Sam',
  '2 Sam': '2Sam',
  '2 Ki': '2Kgs',
  '1 Chr': '1Chr',
  Job: 'Job',
  Psa: 'Ps',
  Prov: 'Prov',
  Song: 'Song',
  Isa: 'Isa',
  Jer: 'Jer',
  Ezek: 'Ezek',
  Dan: 'Dan',
  Hos: 'Hos',
  Joel: 'Joel',
  Jonah: 'Jonah',
  Mic: 'Mic',
  Hag: 'Hag',
  Zech: 'Zech',
  Mal: 'Mal',
  Matt: 'Matt',
  Mark: 'Mark',
  Luke: 'Luke',
  John: 'John',
  Acts: 'Acts',
  Act: 'Acts',
  Rom: 'Rom',
  '1 Cor': '1Cor',
  '2 Cor': '2Cor',
  Gal: 'Gal',
  Eph: 'Eph',
  Phil: 'Phil',
  Col: 'Col',
  '1 Tim': '1Tim',
  Titus: 'Titus',
  Heb: 'Heb',
  '1 Pet': '1Pet',
  '2 Pet': '2Pet',
  '1 John': '1John',
  Rev: 'Rev',
};

/**
 * Corrections to the list's references, by entry number. Each replaces a reference that cannot
 * be what the list meant; anything merely debatable is left as printed.
 */
const CORRECTIONS: Readonly<Record<number, { readonly from: string; readonly to: string }>> = {
  // "The Mighty God": Titus 2:3 is about older women; 2:13 is "our great God and Saviour".
  180: { from: 'Titus 2:3', to: 'Titus 2:13' },
  // "Descendant of Zerubbabel": the printed Luke 2:27-32 repeats entry 315's; Zerubbabel is in
  // Luke's genealogy at 3:27.
  316: { from: 'Luke 2:27-32', to: 'Luke 3:27' },
};

/** A parsed reference: a verse range within one book (chapters may differ). */
interface Span {
  readonly book: BookId;
  readonly startChapter: number;
  readonly startVerse: number;
  readonly endChapter: number;
  readonly endVerse: number;
}

const BOOK_PATTERN = /^((?:[1-3] )?[A-Z][a-z]+)\.?\s+(.*)$/;

function verseCount(book: BookId, chapter: number): number {
  const count = CANONICAL_VERSIFICATION.verseCountOf(book, chapter);
  if (count === undefined) throw new Error(`Messianic prophecies: no ${book} ${String(chapter)}.`);
  return count;
}

/**
 * Parses the list's references: `Gen 3:15`, `Isa 53:3c` (the letter marks a part of the verse
 * and is dropped), `Psa 88` (a whole chapter), `Matt 26:47-27:31`, and lists that carry the book
 * and chapter forward: `John 19:34-37; 20:27`, `Heb 10:10-12, 14, 18`.
 */
export function parseListReferences(text: string): Span[] {
  const spans: Span[] = [];
  let book: BookId | undefined;
  let chapter: number | undefined;
  for (const group of text.split(';')) {
    let rest = group.trim();
    const named = BOOK_PATTERN.exec(rest);
    if (named) {
      const id = BOOKS[named[1] ?? ''];
      if (!id) throw new Error(`Messianic prophecies: unknown book in "${text}".`);
      book = id;
      chapter = undefined;
      rest = named[2] ?? '';
    }
    if (!book) throw new Error(`Messianic prophecies: no book in "${text}".`);
    for (const piece of rest.split(',')) {
      const part = piece.trim().replace(/(\d)[a-f]\b/g, '$1');
      let match: RegExpExecArray | null;
      if ((match = /^(\d+)$/.exec(part)) && !part.includes(':') && chapter === undefined) {
        const whole = Number(match[1]);
        spans.push({
          book,
          startChapter: whole,
          startVerse: 1,
          endChapter: whole,
          endVerse: verseCount(book, whole),
        });
      } else if ((match = /^(?:(\d+):)?(\d+)(?:-(?:(\d+):)?(\d+))?$/.exec(part))) {
        const [, c1, v1 = '', c2, v2] = match;
        const startChapter = c1 === undefined ? chapter : Number(c1);
        if (startChapter === undefined) {
          throw new Error(`Messianic prophecies: no chapter for "${part}" in "${text}".`);
        }
        const endChapter = c2 === undefined ? startChapter : Number(c2);
        spans.push({
          book,
          startChapter,
          startVerse: Number(v1),
          endChapter,
          endVerse: v2 === undefined ? Number(v1) : Number(v2),
        });
        chapter = endChapter;
      } else {
        throw new Error(`Messianic prophecies: cannot read "${part}" in "${text}".`);
      }
    }
  }
  for (const span of spans) {
    if (
      span.startVerse > verseCount(span.book, span.startChapter) ||
      span.endVerse > verseCount(span.book, span.endChapter)
    ) {
      throw new Error(`Messianic prophecies: "${text}" names a verse that does not exist.`);
    }
  }
  return spans;
}

function osis(book: BookId, chapter: number, verse: number): string {
  return `${book}.${String(chapter)}.${String(verse)}`;
}

/** Each verse of a span, for the Old Testament end, where every verse gets its own arc. */
function versesOf(span: Span): string[] {
  const verses: string[] = [];
  for (let chapter = span.startChapter; chapter <= span.endChapter; chapter += 1) {
    const first = chapter === span.startChapter ? span.startVerse : 1;
    const last = chapter === span.endChapter ? span.endVerse : verseCount(span.book, chapter);
    for (let verse = first; verse <= last; verse += 1) verses.push(osis(span.book, chapter, verse));
  }
  return verses;
}

/** A span as one OSIS verse or range, for the New Testament end. */
function rangeOf(span: Span): string {
  const start = osis(span.book, span.startChapter, span.startVerse);
  const end = osis(span.book, span.endChapter, span.endVerse);
  return start === end ? start : `${start}-${end}`;
}

function assertTestament(spans: readonly Span[], testament: 'OT' | 'NT', entry: number): void {
  for (const { book } of spans) {
    if (getBook(book).testament !== testament) {
      throw new Error(
        `Messianic prophecies: entry ${String(entry)} has ${book} on the wrong side.`,
      );
    }
  }
}

/**
 * Every arc: each Old Testament verse of an entry to each New Testament passage of it. The same
 * pair named by several entries is drawn once, with each entry's description.
 */
export function messianicLinks(): MessianicLink[] {
  const byPair = new Map<string, { from: string; to: string; labels: string[] }>();
  for (const [number, prophecy, description, printed] of PROPHECIES_351) {
    const correction = CORRECTIONS[number];
    const fulfilment = correction ? printed.replace(correction.from, correction.to) : printed;
    if (correction && fulfilment === printed) {
      throw new Error(`Messianic prophecies: correction to entry ${String(number)} not applied.`);
    }
    const ot = parseListReferences(prophecy);
    const nt = parseListReferences(fulfilment);
    assertTestament(ot, 'OT', number);
    assertTestament(nt, 'NT', number);
    const label = `${String(number)}. ${description}`;
    for (const from of ot.flatMap(versesOf)) {
      for (const to of nt.map(rangeOf)) {
        const key = `${from}>${to}`;
        const existing = byPair.get(key);
        if (existing) existing.labels.push(label);
        else byPair.set(key, { from, to, labels: [label] });
      }
    }
  }
  return [...byPair.values()];
}

/** The links in OpenBible's TSV layout, which the cross-reference importer reads. */
export function messianicLinksTsv(snapshotDate: string): string {
  const rows = messianicLinks().map(({ from, to }) => `${from}\t${to}\t${String(MESSIANIC_VOTES)}`);
  return [
    `From Verse\tTo Verse\tVotes\t# 351 Old Testament prophecies fulfilled in Jesus Christ, built ${snapshotDate}`,
    ...rows,
  ].join('\n');
}
