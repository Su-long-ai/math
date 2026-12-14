# math

Shared research workspace for the current Goldbach lemma and related experiments.

## Current target

- Goldbach task: `L-goldbach-cut-5b31165ddb202c44682a5942`
- [Paper proof for all integral cubics](notes/original-cubic-lang-global-argument.md)
  and [external theorem audit](notes/original-lang-interface-audit.md).
- [Direct eighth-moment proof and formalization map](notes/original-lang-lean-specialization.md)
  · [independent family proof](notes/original-lang-family-generic.md)
  · [checked revisions and open formalization boundary](checkpoints/original-lang-specialization.md).

The paper proof gives the unrestricted sparse estimate using weak
Bombieri–Lang over $\mathbb Q$, with the latter supplied by the cited
December 2026 result. Reading that result as provisional makes the
conclusion conditional on it. The pinned weak Lang specialization and
the implication from a uniform rational open to the eighth-moment
integral are checked in **separate** Lean projects. The intervening
algebraic geometry is on paper. This is not an end-to-end Lean proof,
upstream acceptance or the usual Goldbach conjecture.

## Historical elementary route

The previous fixed-defect approach left the global nonzero-defect sum
open in the sparse regime $M^{\varepsilon/2}< |A|<M^{1-\varepsilon/2}$.
The Lang argument bypasses that summation rather than proving all of
its auxiliary conjectures.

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
