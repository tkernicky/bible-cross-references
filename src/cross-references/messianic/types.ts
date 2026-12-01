/** A prophecy as Torrey lists it: Old Testament references and the "Fulfilled." line after them. */
export interface TorreyProphecy {
  readonly label: string;
  /** OSIS verse ids or ranges (`Isa.53.4-Isa.53.6`). */
  readonly prophecy: readonly string[];
  readonly fulfilment: readonly string[];
}

/** A type as Torrey lists it: one line whose references mix both testaments. */
export interface TorreyType {
  readonly label: string;
  readonly refs: readonly string[];
}

/** A New Testament passage that quotes or cites an Old Testament one as said of Christ. */
export interface Quotation {
  readonly label: string;
  readonly ot: readonly string[];
  readonly nt: readonly string[];
}

/**
 * - `prophecy`: a prediction and its fulfilment, from Torrey's "Prophecies Respecting Christ".
 * - `quotation`: a New Testament passage that itself quotes the Old Testament as fulfilled in, or
 *   spoken of, Jesus.
 * - `type`: a person, object or rite that foreshadows him, from Torrey's "Types of Christ". These
 *   are interpretive rather than predictive, so they are kept apart and can be filtered out.
 */
export type MessianicKind = 'prophecy' | 'quotation' | 'type';
