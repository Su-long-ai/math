# One generic fibre: verified boundary of the geometric route

2026-12-14 · L-goldbach-cut-5b31165ddb202c44682a5942

**Prior upstream coverage.** On 2026-12-13, before the argument recorded
here, @canmeng-fu supplied
[PolynomialTripleCollisions](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/15638e9f764de930ec15a9dc857ec208f84beb09)
and [PolynomialEighthMomentSupport](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/f76345278f2028c348f3374ab0b32317ebcc6a33/lean/Conjectures/Goldbach/PolynomialEighthMomentSupport.lean#L56-L64).
The latter already includes the arbitrary sparse cubic estimate:
the exponent is five in degree three. This is a different public
theorem identifier, not evidence of the administrative status of the
specific cut. Our general-type route is an alternative proof, not a
claim of priority.

**CLAIM / PROVED.** The [paper argument](../notes/original-cubic-lang-global-argument.md)
gives the requested unrestricted bound using the [cited inputs](../notes/original-lang-interface-audit.md).
For the separate route in this repository the Lean implication now starts
at [NoDominantPiece](../GoldbachResearch/Lang/DominantPiece.lean).
It ends at the literal original integral, without omitting any heights,
exceptional levels or sparse sets. The premise has no uniform bounds,
exception degrees, height cutoffs, or estimates on additive energies.
Its [geometric exclusion](../notes/original-lang-generic-sequence.md)
is proved on paper using the above inputs, **not** yet in Lean by this route.

**MECHANISM / EXPONENTS.** Failure of any uniform rational open on
the actual affine polynomial graph supplies, via a rational ultrapower,
an infinite list of distinct individually generic points in the same fibre.
Maximize the vanishing ideal on infinite sublists. It extends to the
vanishing ideal of the lifted points over **every** extension, stays
prime, and lies strictly below a point ideal. Every finite power satisfies
the density test. The common base coordinates are algebraically independent:
for the first column the coefficient of degree $3d$ in the specialized
univariate graph is $3\operatorname{lc}(f)$.
A level derivation over $\mathbb Q$ gives the nonzero gradient tests
on the full affine fibre and on the last blow-up chart, including after
extension. Excluding this piece yields the uniform principal open.
For $D=3d-2$, the good ternary stock per level is $O(M^{2/d})$, the
entire bad inventory is $O(n^2)$, and the octet bound is $2Gn^5+3B^2n$.
Choose $d$ so $2/d\le\epsilon$ before any height or set.

**GITHUB ACTIONS.** The [first geometric reduction](https://github.com/Su-long-ai/math/actions/runs/49402981122)
passed on [60bf7f37](https://github.com/Su-long-ai/math/commit/60bf7f377f43a240d16d2856acd7038e8bc7492f).
The [full strengthened reduction](https://github.com/Su-long-ai/math/actions/runs/49404584838/job/152063217924)
passed on [bdf20f80](https://github.com/Su-long-ai/math/commit/bdf20f805d72be7b32d7243594846a18c9b225d8):
all 31 printed Lang axiom lists, including the terminal integral,
are exactly propext, Classical.choice, Quot.sound. The earlier
[external-source build](original-lang-specialization.md) checks the
arithmetic non-density input in a different Lean version. Combining
two separate jobs is **not** an end-to-end formal proof of this route.

**INDEPENDENT REVIEW.** Two independent checks at [9b0694a5](https://github.com/Su-long-ai/math/commit/9b0694a5617e858db60e00bf2f229e9582389bc8)
covered the mathematical quantifiers, aggregate dominance after clearing
denominators, the geometry after extension, the common levels, and the
two gradient tests. Subsequent changes fixed an identity-image rewrite
in the proof of density, removed a redundant tactic, clarified total-space
density, and added a reverse check from Davidson–Wooley's uniform open.
The specialized analytic conclusion and the input type were unchanged.

**OBSTRUCTIONS / NEXT.** A prime ideal merely containing an extended
vanishing ideal is not enough; equality is proved. A reducible union is
not enough, since positive dimension and dominance can occur on different
components. For the external route, the next falsifiable check is a
fresh source rebuild of the upstream support theorem, followed by the
exact real-height transfer and an audit of the resulting axioms. Neither
an upstream submission nor exact node registration is asserted.
