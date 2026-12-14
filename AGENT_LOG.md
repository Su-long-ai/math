# Lang specialization: integrator branch

# Rebuilt weak Lang; direct octets; uniformity without degree strata

2026-12-14 · L-goldbach-cut-5b31165ddb202c44682a5942

**CLAIM / PROVED on paper with the cited external results.**
For arbitrary fixed integral cubic $f$, all real $M\ge1$, all finite
$A\subseteq [1,M]\cap\mathbb Z$ and every $\epsilon>0$,
$T_8\ll_{f,\epsilon}M^\epsilon |A|^5$. The
[paper argument](../notes/original-cubic-lang-global-argument.md)
also gives the sixth moment. The [direct proof](../notes/original-lang-lean-specialization.md)
of the eighth needs no divisor estimate. There is no restriction to a
proper subinventory, large amplitudes, or a critical range of $M$.
See [the external theorem audit](../notes/original-lang-interface-audit.md)
for dependencies, including the recent preprint and the limits of
the external replay checks. Treating the new result as provisional
makes the paper conclusion conditional on that result.

**PROOF / EXPONENTS.** For every $d\ge2$ the lift of $3d-2$ variables
uses one uniform rational open in the graph. Clear denominators, apply
the inverse polynomial shift and keep one nonzero coefficient. With
$Q=\lceil M^{1/d}\rceil+2K$, the good ternary fibres have
$G=O_{f,d}(Q^2)$ elements. The **total** bad stock has $B=O_{f,d}(n^2)$
elements. The ordered octet upper is $2Gn^5+3B^2n$; choose $2/d\le\epsilon$.
The projective fibre calculation also works with columns $(1,h,h^2)$
for distinct positive integers $h$, without selecting a prime.

**INDEPENDENT FAMILY ARGUMENTS.**
The [generic-point argument](../notes/original-lang-family-generic.md)
derives the single uniform open from WBL over $\mathbb Q$ plus
Abramovich's fibre-power and Lang-map theorems, bypassing bounded-degree
Hilbert strata. Unbounded fibres avoiding any given closed set would
create infinitely many individually generic points over one parameter
in a rationally approximable field. A component of their closure is of
general type by a differential rank calculation, yet every relative
power after spreading out would have dense rational points.
The [exceptional-locus version](../notes/original-lang-family-alternative.md)
uses more of the strong Lang input and no Lang-map descent instead.
Neither alternative assumes a uniform bound for whole fibres.

**FORMALLY CHECKED endpoints (GitHub Actions).**

1. [Full-source job](https://github.com/Su-long-ai/math/actions/runs/49395760752/job/152031778386)
   on [d2aba033](https://github.com/Su-long-ai/math/commit/d2aba0338c5d6fb1f27681ac52585a3c4565d062)
   rebuilt the dependency closure of the published
   [solution module](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Main.lean)
   from source in an isolated Lean 4.34.1 project with Mathlib pinned to
   d13f23b723b8a846827a245b89c10fc7d3f11612. The log lists 1,266 OAI
   modules built, including Main. The geometric setup, strong
   Bombieri–Lang, and [weakBL_Q_fromRelease](../experiments/lang_bridge/FromRelease.lean)
   **each** use only propext, Classical.choice, Quot.sound. The last has
   no assumed setup or strong Lang premise. Reproduce using the
   [source workflow](../.github/workflows/original-lang-source.yml).
2. The [smaller interface job](https://github.com/Su-long-ai/math/actions/runs/49398038278/job/152039873738)
   on [3b2c15a0](https://github.com/Su-long-ai/math/commit/3b2c15a0cb6e9eed92effc29e1ce3a25fdad59bf)
   checked the weak rational consequence and both alternative
   [family inputs](../experiments/lang_bridge/FamilyInputs.lean) with
   setup and/or strong Lang **explicit hypotheses**. It is not a
   replacement for the preceding full-source test.
3. [Counting and local algebra job](https://github.com/Su-long-ai/math/actions/runs/49400720739/job/152049458989)
   on [35821749](https://github.com/Su-long-ai/math/commit/3582174919f36c7d23fc34b129d2b8cc4d1eb947)
   built [the Lean 4.36 modules](../GoldbachResearch/Lang). In particular
   [sparse_cubic_eighth_of_rational_open](../GoldbachResearch/Lang/Rational.lean)
   is the literal integral estimate with **RationalGraphOpen** as
   hypothesis. It, the principal-open lemma, and the two formal
   [partial derivative tests](../GoldbachResearch/Lang/Partials.lean)
   also list only those three axioms. The source and counting projects
   have different toolchains; these checks do not compose automatically.
4. Mathematical review: in addition to the
   [four reviews of the main draft](original-cubic-lang-global-argument.md),
   two independent reads checked the alternative exceptional-locus
   argument at e360cefb, and two checked the generic-point manuscript
   at 35821749, including the finite specialization, the two different
   base fields in the differential step and the fibre-power contradiction.
   The graph and counting interface was independently checked against the
   paper, including its rational-open version at 35821749. No blocking
   gap was reported. These are project reviews, not external refereeing.

**OPEN / NEXT.** This is not an end-to-end formalization of the
intervening algebraic geometry or an upstream submission. The precise
next check is whether failure of the one rational open in
[Rational.lean](../GoldbachResearch/Lang/Rational.lean) produces a
single characteristic-zero field reflecting every finite rational
polynomial test and an infinite injective family over **one** translate
and level, each point individually outside every nonzero rational
polynomial zero set in the affine graph. An implication allowing the
parameter to change between columns would not suffice.
