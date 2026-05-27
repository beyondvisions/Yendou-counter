## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build   
npm run preview 
```

## Tech stack

| Tool | Version | Why |
|------|---------|-----|
| React | 19 | Latest stable |
| TypeScript | 5 | Full type safety |
| Vite | 6 | Fast HMR, ESM-first |
| Chakra UI | 3 | Toast system (matches Figma spec) |
| Framer Motion | 12 | Spring animations |

## Architecture

```
src/
├── context/
│   └── CounterContext.tsx   # React context + CounterProvider
├── hooks/
│   └── useCounter.ts        # useCounter() — throws outside provider
├── components/
│   ├── Counter.tsx          # UI: count display + +1 button
│   ├── Counter.module.css   # Scoped styles matching Figma
│   └── AppToaster.tsx       # Chakra v3 Toaster singleton
├── App.tsx                  # Provider composition root
├── main.tsx                 # Entry point with null guard
└── index.css                # Design tokens (CSS vars) + global reset
```

### State flow

```
CounterProvider (global state)
  └── Counter
        ├── reads: count via useCounter()
        ├── calls: increment() on click → count + 1
        └── fires: toaster.create({ title, description }) → AppToaster renders toast
```

### Why useRef for the toast count

`toaster.create` is called inside `handleIncrement` which is memoised with `useCallback`. To read the *current* count at call time without re-creating the callback, we mirror `count` into a `useRef`. This avoids a stale-closure bug where the toast would always show "Counter is now 1".

## Design decisions

### Toast styling
The toast is rendered via Chakra v3's render-prop `Toaster` with fully custom JSX — no Chakra slot overrides needed. CSS matches the Figma spec:
- `radial-gradient` dark background from the Figma extract
- `box-shadow` layered depth from the Figma extract  
- Gradient border via `mask-composite: exclude` trick (no extra DOM node)
- Icon color `#74C898` as specified

### Animations
- **Count change**: `AnimatePresence` + `motion.span` with `mode="popLayout"` — old number slides out downward while new one enters from above.
- **Button press**: Framer Motion `whileTap` scale + CSS `@keyframes ripple` overlay for tactile feedback.
- **Toast entry**: CSS `@keyframes toastIn` — upward translate + scale from 0.96 → 1.

### Accessibility
- `aria-live="polite" aria-atomic="true"` on the count wrapper announces changes to screen readers.
- `aria-label` on the button includes current count: *"Increment counter, current value is 4"*.
- `:focus-visible` ring on the button (2px accent outline + glow) — invisible on mouse click, visible on keyboard Tab.
- No `outline: none` without a keyboard-safe fallback.

### Edge cases
- `useCounter` throws a descriptive `Error` if used outside `<CounterProvider>` — fails fast in development.
- `main.tsx` throws if `#root` is missing from the DOM instead of silently passing `null` to `createRoot`.
- `CounterProvider` accepts an `initialCount` prop (defaults `0`) for easy testing or deep-linking.
- The toaster `pauseOnPageIdle: true` — toasts do not expire while the tab is backgrounded.
