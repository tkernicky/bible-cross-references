/** One row of the list: number, prophecy reference, description, fulfilment references. */
export type ListedProphecy = readonly [
  number: number,
  prophecy: string,
  description: string,
  fulfilment: string,
];
