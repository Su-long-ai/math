# math

## Current state

**Read first:** [CURRENT.md](CURRENT.md). The former sparse cubic target is closed; the current board now tracks small upstream OPEN jumps separately.

## Sparse cubic eighth moment: proved by prior work, replayed here

Target: `L-goldbach-cut-5b31165ddb202c44682a5942` and its full scalar estimate.

For every fixed degree-three $f\in\mathbb Z[X]$, $\epsilon>0$,
real $M\ge1$ and $A\subseteq[1,M]\cap\mathbb Z$,

$$
\int_0^1 \left|\sum_{x\in A}\exp(2\pi i\theta f(x))\right|^8
\,d\theta\ \ll_{f,\epsilon}\ M^\epsilon |A|^5 .
$$

**Read first:** [short proof](notes/original-cubic-upstream-exact.md)
· [Lean theorems](experiments/cubic_upstream/Exact.lean)
· [rebuild, provenance and limits](checkpoints/original-cubic-upstream-exact.md).

The hard input is @canmeng-fu's earlier
[ordered triple bound](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/10495).
Orthogonality gives the sixth moment; $|S|\le|A|$ supplies the
remaining two powers. The [accepted upstream eighth-moment theorem](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/10529)
already includes the full cubic estimate. We rebuild its 92 source
modules, specialize to degree three, and prove the stated version and
the exact [filtered cut](https://www.goldbach.tech/api/task?lemma=L-goldbach-cut-5b31165ddb202c44682a5942)
in the same Lean project. The cut was inactive without a separate
verdict when checked. This is not a first-proof claim, an external
submission, or a proof of the usual Goldbach conjecture.

## Separate geometric route

- [Paper argument](notes/original-cubic-lang-global-argument.md)
  and [external theorem audit](notes/original-lang-interface-audit.md).
- [Single generic fibre and affine gradients](notes/original-lang-generic-sequence.md)
  · [remaining geometric step](checkpoints/original-lang-generic-sequence.md).
- [Direct eighth-moment argument](notes/original-lang-lean-specialization.md)
  · [family proof](notes/original-lang-family-generic.md)
  · [verification boundary](checkpoints/original-lang-specialization.md).

This alternative uses weak Bombieri–Lang over $\mathbb Q$ from the
cited December 2026 result. Its projective and birational geometry
is still on paper. The pinned proof above does not depend on the
alternative route.

## Historical elementary route

The previous fixed-defect approach left the global nonzero-defect sum
open in the sparse regime $M^{\varepsilon/2}< |A|<M^{1-\varepsilon/2}$.
Both proofs bypass that summation rather than proving all of
its auxiliary conjectures.

## Layout

- `CURRENT.md`: single source of truth for the live frontier.
- `STATUS.md`: historical research ledger; its older OPEN labels are not current task state.
- `checkpoints/`: durable research checkpoints.
- `notes/`: proof reductions and literature notes.
- `experiments/`: reproducible computational probes.
- `.github/workflows/`: proof replays and regression checks.

## Provenance rule

This repository stores research notes, proofs and experiments. Never commit Goldbach claim/lease tokens, credentials, or other private submission material. Statements copied from a private claim receipt must be marked as such and should not be published unless already public.

## External reference

A key comparison is Hughes--Wooley, *Discrete Restriction for (x,x^3) and Related Topics* (IMRN 2022, arXiv:1911.12262). Their proof isolates zero/nonzero cubic fibers and obtains divisor-function control for fixed simultaneous linear/cubic defects.
