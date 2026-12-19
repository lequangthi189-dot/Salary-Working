import React from 'react'

/* The clipboard-ledger brand mark. Drawn inline, never as <img src="logo.svg">, so the
   frame and the data rows can use currentColor — the mark then follows the theme (dark ink
   on paper, light ink on a dark ground) with no second file and no JS.

   Anatomy: a hairline frame holding one solid title row, three tick boxes and three data
   rows at 55% — the shape of the app's own shift list. One diagonal reconcile tick crosses
   the last rows: that stroke is the worker's own check, not the system's, and it is the
   only diagonal in the mark, which is why it carries the emphasis with no gradient or glow.

   Rules: never sit the mark in a rounded container tile, never recolour the tick to the
   blue accent, never rotate it. Under 16px drop the data rows (compact) so the frame
   does not smear.
   Ported from src/components/BrandMark.jsx. */
export function BrandMark({ compact = false, ...rest }) {
  return (
    <svg viewBox="0 0 256 256" role="img" aria-label="Salary Working" xmlns="http://www.w3.org/2000/svg" {...rest}>
      <rect x="52" y="56" width="152" height="168" rx="12" fill="none" stroke="currentColor" strokeWidth="9" />
      <g fill="currentColor">
        <rect x="102" y="34" width="52" height="34" rx="7" />
        <rect x="115" y="22" width="26" height="16" rx="5" />
        <rect x="76" y="90" width="104" height="13" rx="2" />
        <rect x="76" y="118" width="13" height="13" rx="2" />
        <rect x="76" y="142" width="13" height="13" rx="2" />
        <rect x="76" y="166" width="13" height="13" rx="2" />
      </g>
      {!compact && (
        <g fill="currentColor" fillOpacity="0.55">
          <rect x="96" y="120" width="72" height="9" rx="2" />
          <rect x="96" y="144" width="54" height="9" rx="2" />
          <rect x="96" y="168" width="64" height="9" rx="2" />
        </g>
      )}
      <path
        fill="none"
        stroke="var(--brand-check)"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M126 180 L148 202 L198 152"
      />
    </svg>
  )
}
