import { parseOsisId } from '../../core/bible/verse-ref.ts';
import { CANONICAL_VERSIFICATION } from '../../core/bible/versification.ts';
import type { CrossReferenceLink } from '../cross-reference-index.ts';
import { messianicLinks } from './index.ts';

let byLink: Map<string, readonly string[]> | undefined;

function keyOf(from: number, targetStart: number, targetEnd: number): string {
  return `${String(from)}:${String(targetStart)}:${String(targetEnd)}`;
}

function indexOf(id: string): number {
  const ref = parseOsisId(id);
  const index = ref && CANONICAL_VERSIFICATION.indexOf(ref);
  if (index === undefined) throw new Error(`Messianic prophecies: unknown verse "${id}".`);
  return index;
}

/** What a link of the messianic set is about, as the list describes it ("312. Born in Bethlehem"). */
export function messianicLabels(link: CrossReferenceLink): readonly string[] | undefined {
  if (!byLink) {
    byLink = new Map();
    for (const { from, to, labels } of messianicLinks()) {
      const [start = '', end = start] = to.split('-');
      byLink.set(keyOf(indexOf(from), indexOf(start), indexOf(end)), labels);
    }
  }
  return byLink.get(keyOf(link.from, link.targetStart, link.targetEnd));
}
