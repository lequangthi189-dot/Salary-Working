import type { SVGProps } from 'react'

/**
 * The clipboard-ledger brand mark, drawn inline so it inherits `currentColor`.
 *
 * The reconcile tick is always `--brand-check` (maroon, re-solved per theme) and never
 * the blue accent. Do not place the mark inside a rounded container tile, and do not
 * rotate it. Below 16px pass `compact` so the three data rows are dropped.
 */
export interface BrandMarkProps extends SVGProps<SVGSVGElement> {
  /** Drop the three faint data rows — use below 16px so the frame does not smear. */
  compact?: boolean
}

export declare function BrandMark(props: BrandMarkProps): JSX.Element
