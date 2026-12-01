import type { VerseIndex } from '../core/bible/verse-ref.ts';
import type { Versification } from '../core/bible/versification.ts';
import type {
  DatasetProvenance,
  ImportNotice,
  TranslationTextFile,
} from '../core/datasets/formats.ts';
import { elementAt } from '../core/lib/array.ts';
import type { TranslationManifest } from './translation-manifest.ts';

export interface TextSearchResult {
  /** Total number of matching verses. */
  readonly totalCount: number;
  /** Matching verses in canonical order, at most `limit` of them. */
  readonly verses: readonly VerseIndex[];
}

/**
 * Normalizes text for case- and quote-style-insensitive matching (`God’s` matches `god's`).
 *
 * Square brackets go too. They mark the words a translator supplied and are kept in the text on
 * purpose, but nobody searching for "the Lord is my shepherd" types the brackets the KJV puts
 * around `[is]` — leaving them in makes every phrase that crosses a supplied word unfindable.
 */
export function normalizeForSearch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** A bundled translation's full text, addressed by verse index. */
export class Translation {
  readonly manifest: TranslationManifest;
  readonly versification: Versification;
  readonly provenance: DatasetProvenance;
  readonly notices: readonly ImportNotice[];

  readonly #verses: readonly string[];
  readonly #file: TranslationTextFile;
  /** Text shown in place of this translation's own, where it has some (the ESV overlay). */
  readonly #override: ((index: VerseIndex) => string | undefined) | undefined;
  #searchableVerses: readonly string[] | undefined;

  /** `file` must be validated against the manifest (see `parseTranslationTextFile`). */
  constructor(
    manifest: TranslationManifest,
    versification: Versification,
    file: TranslationTextFile,
    override?: (index: VerseIndex) => string | undefined,
  ) {
    if (file.verses.length !== versification.verseCount) {
      throw new Error(
        `Translation "${manifest.id}" has ${file.verses.length} verses, ` +
          `expected ${versification.verseCount}.`,
      );
    }
    this.manifest = manifest;
    this.versification = versification;
    this.provenance = file.provenance;
    this.notices = file.notices;
    this.#verses = file.verses;
    this.#file = file;
    this.#override = override;
  }

  /**
   * The same text under another name, with some verses shown from elsewhere. Searching still
   * runs over this translation's own words.
   */
  withOverride(
    manifest: TranslationManifest,
    override: (index: VerseIndex) => string | undefined,
  ): Translation {
    return new Translation(manifest, this.versification, this.#file, override);
  }

  get verseCount(): number {
    return this.#verses.length;
  }

  /** Text of the verse, or an empty string if the translation omits it. */
  verseText(index: VerseIndex): string {
    const own = elementAt(this.#verses, index);
    if (this.#override && own !== '') {
      return this.#override(index) ?? own;
    }
    return own;
  }

  isOmitted(index: VerseIndex): boolean {
    return this.verseText(index) === '';
  }

  /** Finds verses containing `query` (case-insensitive, ignoring quote styles). */
  search(query: string, limit: number): TextSearchResult {
    const needle = normalizeForSearch(query);
    if (needle === '') {
      return { totalCount: 0, verses: [] };
    }
    this.#searchableVerses ??= this.#verses.map(normalizeForSearch);

    const verses: VerseIndex[] = [];
    let totalCount = 0;
    this.#searchableVerses.forEach((text, index) => {
      if (text.includes(needle)) {
        totalCount += 1;
        if (verses.length < limit) {
          verses.push(index);
        }
      }
    });
    return { totalCount, verses };
  }
}
