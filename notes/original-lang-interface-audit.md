# Dependency audit: which Lang statement is needed?

2026-12-14 · companion to [the cubic moment argument](original-cubic-lang-global-argument.md)

**The formal boundary.** The argument in the companion note proves
$\mathrm{WBL}_{\mathbb Q}\Rightarrow T_6\ll_{f,\epsilon} M^\epsilon n^3
\Rightarrow T_8\ll_{f,\epsilon} M^\epsilon n^5$. Below are two ways to
supply this first input using a recent external preprint. They are not
two independent proofs of the preprint. We identify the precise publicly released
files, distinguish the original authors' claims from the independent
replay report, and check the quantifiers of the implications. Neither
our finite regression nor that replay formalizes this whole argument.

## The arithmetic input

Throughout, WBL means [Davidson–Wooley, Conjecture 1.1, p. 2](https://hexagonmath.org/pdf/2612.01182v1).
Let $X/\mathbb Q$ be smooth, projective and geometrically integral, with
$\dim X>0$ and $K_X$ big. We need a proper Zariski closed subset containing
all of $X(\mathbb Q)$, with **no** uniformity in $X$ at this step.

Source: OpenAI, *Vojta's conjecture and strong Bombieri–Lang*, December 11
edition, [manuscript](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf),
pinned throughout to 0a7d702ba75db81ba09de7600adeefcd637588c1.
The following does not use an announcement of a result or a file of theorem
statements with proof placeholders.

1. **By Theorem C(i).** Take $K=K'=\mathbb Q$, $D=\varnothing$.
   Both extension hypotheses hold trivially. The identity on the smooth
   geometric variety is a resolution; its reduced inverse boundary is empty
   and its log canonical divisor is the canonical divisor. Bigness persists
   after base change (dimensions of section spaces are unchanged after
   scalar extension). Thus we have the required projective pair of log
   general type. The [geometric theorem](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L6772-L6780)
   makes the geometric exceptional set proper and closed. It descends, as
   in the [definition](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L370-L389).
   [Theorem C(i)](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L435-L452)
   leaves only finitely many rational points outside it. Each is a closed
   point. Adjoin them: integrality and positive dimension keep the resulting
   closed subset proper. This is WBL.
2. **By Theorem A, without the geometric exceptional-locus theorem.**
   In [the truncated inequality](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L251-L289)
   take $K=\mathbb Q$, degree bound one, $D=\varnothing$, big line bundle
   $K_X$, tolerance $1/2$. Use a projective model, omitting finitely many
   primes as necessary, and the same height presentation for the two
   canonical heights. The discriminant term for $\mathbb Q$ and the count
   for the empty divisor vanish. Outside the resulting proper closed set
   $h_{K_X}\le \tfrac12 h_{K_X}+O(1)$. By Kodaira's lemma write
   $mK_X\sim H+E$ with $H$ ample and $E$ effective. Off the support of $E$
   its height is bounded below, so $h_H$ is bounded above. Northcott gives
   finitely many remaining rational points. Again add those points and
   the support to the original exceptional set. This uses the standard
   height machine only in its projective case.

## Checking the formal interface

The source [scope statement](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md)
links to *challenge* files. The [configuration](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/TruncatedVojta.json)
names the actual solution module. In that module:

* [Main, Theorem A](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Main.lean#L44-L65)
  gives the truncated inequality. [Main, Theorem C](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Main.lean#L97-L122)
  counts morphisms over the base field, not geometric points of an
  unrelated field. For the identity extension the source is
  $\operatorname{Spec}\mathbb Q$ and the required range is in the
  complement of $E$. The empty boundary selects part (i), not the ring of
  integral sections in part (ii).
* Finiteness off an arbitrary $E$ would be vacuous if $E=X$.
  [The setup theorem](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Main.lean#L19-L37)
  supplies [projective and geometric facts](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Statements.lean#L612-L644).
  The [pair facts](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Statements.lean#L548-L576)
  assert closedness and non-universality of that very same $E$.
  These fields are [proved](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Comparison/Projective.lean#L91-L104)
  via [the exceptional-locus result](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Geometry/HeightAndFiniteness.lean#L23-L42),
  not new hypotheses about $X$. The setup is in the solution module,
  not one of the seven separately targeted comparison theorems.
* [Resolution, general type and pair](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Statements.lean#L308-L341)
  use the birational definition. For $X$ as above use the identity,
  [empty-boundary facts](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Statements.lean#L440-L450),
  and the equivalence of pair and general type. The [definition of big](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Statements.lean#L78-L96)
  is section growth of full dimension along an unbounded sequence, not
  ampleness of the canonical bundle or hyperbolicity of all subvarieties.

**Verification limits.** [Andrew Sutherland's independent report](https://math.mit.edu/~drew/vojta/)
at the same source revision reports successful module replays and the
usual three Lean axioms for the seven target theorems. It also records
a failure of the strict Lean 4.36.0 lake comparator on the three
challenges: the identified discrepancy in the truncated challenge is
the proof term for an auxiliary local-ring instance, not a different
statement. Statement-based comparisons passed. This is not an all-green
comparator report and does not by itself identify the formal concepts
with the mathematical ones. The discussion above addresses the
specialization actually used. The external [repository](https://github.com/openai/math/tree/0a7d702ba75db81ba09de7600adeefcd637588c1)
itself cautions about differing verification stages. No claim of independent
refereeing of the whole release is made.

## Family uniformity

This is a separate input from rational-point non-density. The precise
result used is [DW, Proposition 2.1 and proof, pp. 3–6](https://hexagonmath.org/pdf/2612.01182v1).
Its output is one open in the **total space** and a constant, not a
choice of independent opens in each fibre. Here are the crucial
dependencies and checks.

1. In bounded ambient dimension and degree, DW Lemma 2.2 gives a
   uniform degree bound for a proper hypersurface cutting out all rational
   points on a positive-dimensional geometrically integral general-type
   variety over $\mathbb Q$. Bounded families and Noetherian induction
   reduce to a smooth projective family of resolutions over a dense open.
   [Abramovich's fibre-power theorem, Theorem 0.1](https://arxiv.org/pdf/alg-geom/9604024)
   gives a dominant rational map from some fibre power to a
   positive-dimensional variety of general type over $\mathbb C$.
   Maximal variation is **not** required for this assertion.
   [The Lang map, Theorem 1.1](https://arxiv.org/pdf/alg-geom/9512015)
   has the requisite extension-field factorization, so its target over
   $\mathbb Q$ has positive dimension. The fibre power is geometrically
   integral after shrinking, hence so is the target; on a smooth
   projective model WBL applies. Indeterminacy loci are proper and
   are included in the discarded set. On specialization a nonzero
   multihomogeneous relation on tuples of rational points yields a
   nonzero single-block relation: otherwise evaluation vectors span the
   dual of each block's form space modulo the fibre ideal, and their
   tensors span the full dual. Shrink the base to retain nonvanishing on
   the fibre power; apply induction on the complement.
2. DW Lemma 2.3 handles non-general-type subvarieties of **bounded**
   degree in a general-type fibre. They form a constructible union
   (bounded Hilbert strata, resolution and invariance of plurigenera).
   If an incidence family swept out the fibre, cutting the parameter
   space transversely to the kernel of evaluation would give a
   generically finite cover. The kernel projects injectively to the
   parameter tangent space since each member is embedded. The cover
   has big canonical class on a smooth projective model by ramification.
   A general fibre of its projection to the cut parameter space inherits
   bigness by restricting an ample-plus-effective decomposition, a
   contradiction. Here one selects a sweeping stratum already consisting
   of non-general-type members.
3. Iterating the bounded-degree cuts drops dimension. If a geometric
   component is not defined over $\mathbb Q$, its rational points are in
   its intersection with a distinct conjugate, so dimension still drops.
   Bézout bounds the number and degrees of all terminal components.
   Positive-dimensional terminal components are covered by step 2.
   The constructible union has smaller dimension in the total space
   by the fibre-dimension bound, so its closure is proper; conjugation
   invariance gives descent. Delete that closure **and** restrict to
   the chosen good base open. The remaining rational points per fibre
   are among the bounded number of zero-dimensional terminal components.

Thus using the cited results, the block argument has one uniform
constant and one polynomial independent of the level. Nothing here
asserts a bound for the number of rational points on *entire* fibres.
