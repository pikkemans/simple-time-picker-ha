## What this changes

<!-- What and why. If it's a bug fix, how did you reproduce it? -->

## Checklist

- [ ] `npm test` passes
- [ ] `npm run typecheck` passes
- [ ] `npm run build` run, and the updated `dist/` is committed
- [ ] Checked in both a light and a dark theme
- [ ] Testable logic went into `src/time.ts` with a unit test

<!--
CI rebuilds dist/ and fails if it doesn't match src/, since that bundle is what
runs in people's browsers. If the dist check fails, run `npm run build` and
commit the result.
-->
