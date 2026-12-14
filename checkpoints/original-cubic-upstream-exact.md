# Sparse cubic integral and exact filtered cut: provenance and replay

2026-12-14 UTC · L-goldbach-cut-5b31165ddb202c44682a5942

**PROVED by specialization of prior work.** The
[short proof and dependency map](../notes/original-cubic-upstream-exact.md)
covers the unrestricted scalar moment and the filtered count. The
[local Lean declarations](../experiments/cubic_upstream/Exact.lean)
have only the polynomial, degree and numerical conditions of the
respective statements. No additional structural, analytic or arithmetic
conjecture is a premise. This is not a first-proof claim.

## Which theorem was already accepted?

Both upstream results are credited to @canmeng-fu. The times below are
**GitHub** verification commits and merges in UTC on 2026-12-13, not
estimates of independent server verdict times.

| Upstream result | Verification commit | Merge | Public record |
|---|---|---|---|
| [PolynomialTripleCollisions](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialTripleCollisions.lean) | [03:15:26](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/15638e9f764de930ec15a9dc857ec208f84beb09) | [03:15:46, #10495](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/10495) | [ACCEPTED](https://www.goldbach.tech/api/record-manifest?run=1797131542592514&attempt=1) |
| [PolynomialEighthMomentSupport](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialEighthMomentSupport.lean#L56-L64) | [06:31:20](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/f76345278f2028c348f3374ab0b32317ebcc6a33) | [06:31:30, #10529](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/10529) | [ACCEPTED](https://www.goldbach.tech/api/record-manifest?run=1797143269077786&attempt=1) |

The public [task for the cut](https://www.goldbach.tech/api/task?lemma=L-goldbach-cut-5b31165ddb202c44682a5942)
showed `proved: false`, `resolved: false`, `latest: null` and
`claims_closed_reason: cut_inactive` on 2026-12-14 UTC.
It names the [eighth-moment task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polynomial-eighth-moment-support)
as `route_parent`. The [triple task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polynomial-triple-collisions)
is a separate input to the parent. The public cut counts a subset of
the original ordered octets; it is not the full integral verbatim.
The earlier accepted parent proves more than the cut requires.
**No external claim or submission was made here.** A local proof of
the cut is not a verdict in its upstream registry.

## Pinned rebuild

- [Checked source revision](https://github.com/CGandGameEngineLearner/goldbach-proofs/tree/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach):
  `4fb56f0a9e99000d2d2399eb32bf9703a6b01a14`. The 78 triple files and 14 eighth-moment files match
  the respective verification commits above, Git blob for Git blob.
  The [source manifest](../experiments/cubic_upstream/sources.txt)
  is the transitive project import closure; external imports are Mathlib.
- Lean 4.36.0 with [Mathlib fc4f59e5](https://github.com/leanprover-community/mathlib4/tree/fc4f59e577feb1a4956671bc04ac18aaaf8cd842).
  The [workflow](../.github/workflows/original-cubic-upstream.yml)
  checks out the pinned trees, checks file hashes, imports only the
  listed Lean sources, installs the pinned Mathlib with its normal cache,
  and rebuilds **all 92** project modules. No upstream proof object is
  copied into this build.
- [Transfer.lean](../experiments/cubic_upstream/Transfer.lean) establishes
  the real-height, integer-alphabet transfer given an explicit
  natural-number bound. [Exact.lean](../experiments/cubic_upstream/Exact.lean)
  proves that bound from the pinned theorem, discharges the transfer
  premise and proves the public cut by orthogonality and inclusion.
- **Verified build:** [GitHub Actions 49406341541](https://github.com/Su-long-ai/math/actions/runs/49406341541/job/152069439226),
  source [f7625b32](https://github.com/Su-long-ai/math/commit/f7625b32be7f67d1348853df446da72204ae8d70).
  The five audited declarations below each report exactly
  `[propext, Classical.choice, Quot.sound]` via `#print axioms`.
  No `sorryAx` or extra axiom appears. An earlier
  [integral-only replay](https://github.com/Su-long-ai/math/actions/runs/49405155087/job/152065215888)
  already checked the first four statements at
  [2c6ff58d](https://github.com/Su-long-ai/math/commit/2c6ff58da733441119375f276ed93f96629ae7f3).

    1. `Conjectures.Goldbach.PolynomialTripleCollisions`
    2. `Conjectures.Goldbach.PolynomialEighthMomentSupport`
    3. `GoldbachResearch.Pinned.natural_cubic`
    4. `GoldbachResearch.Pinned.sparse_cubic_eighth`
    5. `GoldbachResearch.Pinned.cut_5b31165ddb202c44682a5942`

Reproduce on GitHub Actions with the **Pinned scalar cubic cutoff**
workflow at this revision. A different source hash, a missing output,
an unsuccessful Lean check, or a different axiom list fails the job.

## Review boundary

Independent reviews checked the public predicates, quantifiers,
the support injection, the direction of orthogonality,
the non-use of the higher-degree hypothesis in the cubic branch,
the import closure and the source identifiers. This is not a second
kernel, a cold rebuild of Mathlib, or a manual rederivation of every
upstream lemma. The five declarations are checked in **one** Lean
project without an unproved interface between the upstream source
and the target.

**OPEN only on the separate route.** The [generic-fibre checkpoint](original-lang-generic-sequence.md)
describes an alternative argument with a paper-only geometric step.
That step and the historical local-decoder problems are not used in
the pinned proof. No conclusion here concerns the usual Goldbach
conjecture.
