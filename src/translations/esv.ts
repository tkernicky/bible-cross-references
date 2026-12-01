import { useMemo, useSyncExternalStore } from 'react';
import { getBook } from '../core/bible/books.ts';
import type { VerseIndex } from '../core/bible/verse-ref.ts';
import { CANONICAL_VERSIFICATION } from '../core/bible/versification.ts';
import type { TranslationManifest } from './translation-manifest.ts';
import type { Translation } from './translation.ts';

/**
 * The ESV, shown over the English text for a reader who brings their own key from api.esv.org.
 *
 * Crossway's terms shape all of it: the text is fetched from their API in the reader's own
 * browser, only for the verses on screen, and never written anywhere. What is kept in memory is
 * capped below the 500 verses the terms allow a cache to hold, and goes when the page closes.
 * The key is the reader's, stored in their browser like any other setting; it is sent only to
 * api.esv.org. Everything else (search, the links, the original words) still runs on the BSB.
 */

const KEY_STORAGE = 'esv-api-key';
const ON_STORAGE = 'esv-on';
const MAX_CACHED_VERSES = 450;
/** Verses asked for in one request, which the API caps at 500 and a reader rarely needs. */
const MAX_VERSES_PER_REQUEST = 120;
/** Wait for the screen to settle (a hover, a scroll) before asking, to stay within rate limits. */
const DEBOUNCE_MS = 350;

export const ESV_NOTICE =
  'Scripture quotations marked “ESV” are from the ESV® Bible (The Holy Bible, English Standard ' +
  'Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by ' +
  'permission. All rights reserved.';

function readStorage(key: string): string {
  try {
    return localStorage.getItem(key) ?? '';
  } catch {
    return '';
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Kept for this visit only.
  }
}

export type EsvStatus =
  | { readonly kind: 'off' }
  | { readonly kind: 'needs-key' }
  | { readonly kind: 'on' }
  | { readonly kind: 'failed'; readonly message: string };

interface EsvState {
  readonly key: string;
  readonly wanted: boolean;
  readonly status: EsvStatus;
  /** Bumped whenever new text arrives, so the screen redraws with it. */
  readonly version: number;
}

let state: EsvState = (() => {
  const key = readStorage(KEY_STORAGE);
  const wanted = readStorage(ON_STORAGE) === 'true';
  return {
    key,
    wanted,
    status: wanted ? (key ? { kind: 'on' } : { kind: 'needs-key' }) : { kind: 'off' },
    version: 0,
  };
})();

const listeners = new Set<() => void>();
function setState(next: Partial<EsvState>): void {
  state = { ...state, ...next };
  for (const listener of listeners) listener();
}
function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useEsvState(): EsvState {
  return useSyncExternalStore(subscribe, () => state);
}

export function setEsvKey(key: string): void {
  const trimmed = key.trim().replace(/^Token\s+/i, '');
  writeStorage(KEY_STORAGE, trimmed);
  cache.clear();
  missing.clear();
  setState({
    key: trimmed,
    status: state.wanted ? (trimmed ? { kind: 'on' } : { kind: 'needs-key' }) : { kind: 'off' },
  });
}

export function setEsvWanted(wanted: boolean): void {
  writeStorage(ON_STORAGE, String(wanted));
  setState({
    wanted,
    status: wanted ? (state.key ? { kind: 'on' } : { kind: 'needs-key' }) : { kind: 'off' },
  });
}

// ---- the text, in memory only ----

const cache = new Map<VerseIndex, string>(); // insertion order = age
const queued = new Set<VerseIndex>();
const inFlight = new Set<VerseIndex>();
/** Asked for and not returned (a verse the ESV leaves out): not asked again this visit. */
const missing = new Set<VerseIndex>();
let timer: ReturnType<typeof setTimeout> | undefined;
const versification = CANONICAL_VERSIFICATION;

function remember(index: VerseIndex, text: string): void {
  cache.delete(index);
  cache.set(index, text);
  while (cache.size > MAX_CACHED_VERSES) {
    const oldest = cache.keys().next().value;
    if (oldest === undefined) break;
    cache.delete(oldest);
  }
}

function lookup(index: VerseIndex): string | undefined {
  const text = cache.get(index);
  if (text !== undefined) return text;
  if (state.status.kind === 'on' && !inFlight.has(index) && !missing.has(index)) {
    queued.add(index);
    clearTimeout(timer);
    timer = setTimeout(() => void flush(), DEBOUNCE_MS);
  }
  return undefined;
}

/** Consecutive verses as `[first, last]` runs, at most `MAX_VERSES_PER_REQUEST` in total. */
function runsOf(indices: readonly VerseIndex[]): (readonly [VerseIndex, VerseIndex])[] {
  const runs: [VerseIndex, VerseIndex][] = [];
  for (const index of [...indices].sort((a, b) => a - b)) {
    const last = runs.at(-1);
    if (last && index === last[1] + 1) last[1] = index;
    else runs.push([index, index]);
  }
  return runs;
}

function refOf(index: VerseIndex): string {
  const ref = versification.refAt(index);
  return `${getBook(ref.book).name} ${String(ref.chapter)}:${String(ref.verse)}`;
}

interface EsvResponse {
  readonly passages?: readonly string[];
  readonly parsed?: readonly (readonly [number, number])[];
}

async function flush(): Promise<void> {
  if (state.status.kind !== 'on' || queued.size === 0) return;
  const batch = [...queued].slice(0, MAX_VERSES_PER_REQUEST);
  for (const index of batch) {
    queued.delete(index);
    inFlight.add(index);
  }
  const runs = runsOf(batch);
  const q = runs
    .map(([a, b]) => (a === b ? refOf(a) : `${refOf(a)}-${refOf(b).replace(/^.* /, '')}`))
    .join(';');
  const url =
    'https://api.esv.org/v3/passage/text/?' +
    new URLSearchParams({
      q,
      'include-passage-references': 'false',
      'include-verse-numbers': 'true',
      'include-first-verse-numbers': 'true',
      'include-footnotes': 'false',
      'include-footnote-body': 'false',
      'include-headings': 'false',
      'include-short-copyright': 'false',
      'include-copyright': 'false',
      'include-selahs': 'true',
      'indent-paragraphs': '0',
      'indent-poetry': 'false',
      'indent-declares': '0',
      'indent-psalm-doxology': '0',
    }).toString();
  try {
    const response = await fetch(url, { headers: { Authorization: `Token ${state.key}` } });
    if (response.status === 401 || response.status === 403) {
      throw new Error('api.esv.org did not accept the key');
    }
    if (response.status === 429) {
      throw new Error('api.esv.org asked to slow down; try again in a minute');
    }
    if (!response.ok) {
      throw new Error(`api.esv.org answered ${String(response.status)}`);
    }
    const body = (await response.json()) as EsvResponse;
    const passages = body.passages ?? [];
    runs.forEach(([first, last], i) => {
      // Each passage reads "[16] For God so loved … [17] For God did not send …". Verse numbers
      // restart when a run crosses into the next chapter, so position, not number, is used.
      const parts = [...(passages[i] ?? '').matchAll(/\[(\d+)\]\s*([^[]*)/g)].map((m) =>
        (m[2] ?? '').replace(/\s+/g, ' ').trim(),
      );
      for (let index = first, k = 0; index <= last; index++, k++) {
        const text = parts[k];
        if (text) remember(index, text);
        else missing.add(index);
      }
    });
    setState({ version: state.version + 1 });
  } catch (error) {
    const message =
      error instanceof TypeError
        ? 'could not reach api.esv.org from this page'
        : (error as Error).message;
    setState({ status: { kind: 'failed', message } });
  } finally {
    for (const index of batch) inFlight.delete(index);
    if (queued.size > 0) timer = setTimeout(() => void flush(), DEBOUNCE_MS);
  }
}

/** The ESV as a manifest, so every credit line and label names it while it is on. */
function esvManifest(base: TranslationManifest): TranslationManifest {
  return {
    ...base,
    name: 'English Standard Version',
    abbreviation: 'ESV',
    license: { name: 'ESV API terms', url: 'https://api.esv.org/' },
    attribution: ESV_NOTICE,
    homepage: 'https://www.esv.org/',
  };
}

/**
 * The text to put on screen: the ESV over an English translation while it is on and working,
 * the translation itself otherwise. Redraws as passages arrive.
 */
export function useEsvOverlay(translation: Translation): Translation {
  const { status, version } = useEsvState();
  const english = translation.manifest.language.toLowerCase().startsWith('en');
  const on = status.kind === 'on' && english;
  // A new object per arrival, so memoized views redraw with the new text.
  return useMemo(
    () =>
      on
        ? translation.withOverride(esvManifest(translation.manifest), (index) =>
            // `version` ties this object to the text that has arrived so far.
            version >= 0 ? lookup(index) : undefined,
          )
        : translation,
    [on, translation, version],
  );
}
