The brand mark — use it wherever SalaryWorking identifies itself (app header, login, empty account avatar), never a rounded logo tile.

```jsx
<BrandMark width={28} height={28} style={{ color: 'var(--text)' }} />
<BrandMark compact width={14} height={14} />   {/* under 16px */}
```

- It is an `<svg>`: size it with `width`/`height`, colour the frame and rows with `color` (it uses `currentColor`).
- The diagonal tick is fixed to `var(--brand-check)` — maroon in every theme. Do not override it to the accent.
- `compact` drops the three data rows for small sizes.
- Never rotate it, never wrap it in a rounded coloured tile.
