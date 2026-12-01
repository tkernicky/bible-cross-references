import { parseOsisId } from '../../core/bible/verse-ref.ts';
import { CANONICAL_VERSIFICATION } from '../../core/bible/versification.ts';
import type { CrossReferenceLink } from '../cross-reference-index.ts';
import { messianicLinks, type MessianicKind } from './index.ts';

export interface MessianicLabel {
  readonly kind: MessianicKind;
  readonly labels: readonly string[];
}

let byLink: Map<string, MessianicLabel> | undefined;

function keyOf(from: number, targetStart: number, targetEnd: number): string {
  return `${String(from)}:${String(targetStart)}:${String(targetEnd)}`;
}

function indexOf(id: string): number {
  const ref = parseOsisId(id);
  const index = ref && CANONICAL_VERSIFICATION.indexOf(ref);
  if (index === undefined) throw new Error(`Messianic prophecies: unknown verse "${id}".`);
  return index;
}

/** What a link of the messianic set is about ("His being born in Bethlehem of Judea"). */
export function messianicLabel(link: CrossReferenceLink): MessianicLabel | undefined {
  if (!byLink) {
    byLink = new Map();
    for (const { from, to, kind, labels } of messianicLinks()) {
      const [start = '', end = start] = to.split('-');
      byLink.set(keyOf(indexOf(from), indexOf(start), indexOf(end)), { kind, labels });
    }
  }
  return byLink.get(keyOf(link.from, link.targetStart, link.targetEnd));
}
