# math

Shared research workspace for the current Goldbach lemma and related experiments.

## Current target

- Goldbach task: `L-goldbach-cut-5b31165ddb202c44682a5942`
- Current formal state from the latest recovered checkpoint: one remaining `sorry`.
- Residual regime:
  [
  0 < \varepsilon \le \tfrac12,\qquad
  M^{\varepsilon/2} < |A| < M^{1-\varepsilon/2}.
  ]
- The local/fixed-defect estimates are already available; the unresolved issue is the global nonzero-defect aggregation without losing an extra factor of (M).

## Layout

- `STATUS.md`: single source of truth for current progress.
- `checkpoints/`: durable research checkpoints.
- `notes/`: proof reductions and literature notes.
- `experiments/`: reproducible computational probes.
- `.github/workflows/`: CI experiments once enabled.

## Provenance rule

This repository stores research notes and experiments only. Never commit Goldbach claim/lease tokens, credentials, or other private submission material. Statements copied from a private claim receipt must be marked as such and should not be published unless already public.

## External reference

A key comparison is Hughes--Wooley, *Discrete Restriction for (x,x^3) and Related Topics* (IMRN 2022, arXiv:1911.12262). Their proof isolates zero/nonzero cubic fibers and obtains divisor-function control for fixed simultaneous linear/cubic defects.
